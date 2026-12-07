// Tiny auth API for GroceriesApp. Uses only Node built-ins (no npm install needed).
// Passwords: scrypt + random salt. Sessions: random opaque tokens (only their SHA-256 hash is stored).
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);
const PORT = Number(process.env.PORT) || 4000;
const DB_FILE = path.join(__dirname, 'data.json');
const SESSION_DAYS = 30;
const DELIVERY_FEES = { standard: 0, express: 2.99, pickup: 0 };
const PROMOS = { NECTAR10: 0.1, WELCOME20: 0.2, FRESH15: 0.15 };
const money = (n) => Math.round(n * 100) / 100;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ---------- storage (JSON file) ---------- */
let db = { users: [], sessions: [], orders: [] };
try { db = { ...db, ...JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) }; } catch (e) { /* first run */ }
const save = () => {
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, DB_FILE);
};
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const pruneSessions = () => { const now = Date.now(); db.sessions = db.sessions.filter((x) => x.exp > now); };

/* ---------- helpers ---------- */
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, phone: u.phone || '', av: u.av, bg: u.bg });
const hashPassword = async (pw) => {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(pw, salt, 64);
  return `${salt.toString('hex')}:${key.toString('hex')}`;
};
const DUMMY_HASH = `${'00'.repeat(16)}:${'00'.repeat(64)}`;
const checkPassword = async (pw, stored) => {
  const [saltHex, keyHex] = stored.split(':');
  const key = await scrypt(pw, Buffer.from(saltHex, 'hex'), 64);
  const real = Buffer.from(keyHex, 'hex');
  return real.length === key.length && crypto.timingSafeEqual(real, key);
};
const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS' });
  res.end(JSON.stringify(body));
};
const readJson = (req) => new Promise((resolve, reject) => {
  let size = 0; const chunks = [];
  req.on('data', (c) => { size += c.length; if (size > 100000) { reject(Object.assign(new Error('Body too large'), { status: 413 })); req.destroy(); } else chunks.push(c); });
  req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { reject(Object.assign(new Error('Invalid JSON'), { status: 400 })); } });
  req.on('error', reject);
});
const hits = new Map(); // simple in-memory rate limit: 20 requests / 15 min per IP for auth routes
const limited = (ip) => {
  const now = Date.now(), win = 15 * 60 * 1000, arr = (hits.get(ip) || []).filter((t) => now - t < win);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 20;
};
const authUser = (req) => {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || '');
  if (!m) return null;
  const h = sha(m[1]), s = db.sessions.find((x) => x.h === h && x.exp > Date.now());
  const user = s && db.users.find((u) => u.id === s.uid);
  return user ? { user, hash: h } : null;
};
const fail = (status, error, fields) => Object.assign(new Error(error), { status, fields });
const newSession = (uid) => {
  pruneSessions();
  const token = crypto.randomBytes(32).toString('hex');
  db.sessions.push({ h: sha(token), uid, exp: Date.now() + SESSION_DAYS * 864e5 });
  return token;
};
const cleanName = (n) => (typeof n === 'string' ? n.trim() : '');
const cleanEmail = (e) => (typeof e === 'string' ? e.trim().toLowerCase() : '');

/* ---------- routes ---------- */
const routes = {
  'GET /api/health': async () => ({ ok: true }),

  'POST /api/auth/register': async (req, body) => {
    const name = cleanName(body.name), email = cleanEmail(body.email), pw = body.password;
    const fields = {};
    if (name.length < 2 || name.length > 30) fields.name = 'Username must be 2-30 characters';
    if (!EMAIL_RE.test(email) || email.length > 254) fields.email = 'Enter a valid email address';
    if (typeof pw !== 'string' || pw.length < 6 || pw.length > 128) fields.pw = 'Password must be 6-128 characters';
    if (Object.keys(fields).length) throw fail(400, 'Please check the highlighted fields', fields);
    if (db.users.some((u) => u.email === email)) throw fail(409, 'This email is already registered', { email: 'This email is already registered' });
    const user = { id: crypto.randomUUID(), name, email, phone: '', av: '🧑', bg: '#BFE0F0', passwordHash: await hashPassword(pw), createdAt: new Date().toISOString() };
    db.users.push(user);
    const token = newSession(user.id);
    save();
    return { token, user: publicUser(user) };
  },

  'POST /api/auth/login': async (req, body) => {
    const email = cleanEmail(body.email), pw = body.password;
    if (!EMAIL_RE.test(email) || typeof pw !== 'string' || !pw) throw fail(400, 'Enter your email and password');
    const user = db.users.find((u) => u.email === email);
    const ok = await checkPassword(pw, user ? user.passwordHash : DUMMY_HASH); // same work either way
    if (!user || !ok) throw fail(401, 'Wrong email or password');
    const token = newSession(user.id);
    save();
    return { token, user: publicUser(user) };
  },

  'GET /api/auth/me': async (req) => {
    const a = authUser(req);
    if (!a) throw fail(401, 'Please log in again');
    return { user: publicUser(a.user) };
  },

  'PATCH /api/auth/me': async (req, body) => {
    const a = authUser(req);
    if (!a) throw fail(401, 'Please log in again');
    const u = a.user, fields = {}, patch = {};
    if (body.name !== undefined) { const n = cleanName(body.name); if (n.length < 2 || n.length > 30) fields.name = 'Username must be 2-30 characters'; else patch.name = n; }
    if (body.email !== undefined) {
      const e = cleanEmail(body.email);
      if (!EMAIL_RE.test(e) || e.length > 254) fields.email = 'Enter a valid email address';
      else if (db.users.some((x) => x.email === e && x.id !== u.id)) fields.email = 'This email is already registered';
      else patch.email = e;
    }
    if (body.phone !== undefined) { if (typeof body.phone !== 'string' || body.phone.length > 30) fields.phone = 'Phone is too long'; else patch.phone = body.phone.trim(); }
    if (body.av !== undefined) { if (typeof body.av !== 'string' || !body.av || body.av.length > 16) fields.av = 'Invalid avatar'; else patch.av = body.av; }
    if (body.bg !== undefined) { if (typeof body.bg !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(body.bg)) fields.bg = 'Invalid colour'; else patch.bg = body.bg; }
    if (Object.keys(fields).length) throw fail(400, Object.values(fields)[0], fields);
    Object.assign(u, patch); // only applied when every field is valid
    save();
    return { user: publicUser(u) };
  },

  'POST /api/auth/logout': async (req) => {
    const a = authUser(req);
    if (a) { db.sessions = db.sessions.filter((x) => x.h !== a.hash); save(); }
    return { ok: true };
  },


  // Orders: the server recomputes every amount itself, so the client cannot fake prices or totals.
  'POST /api/orders': async (req, body) => {
    const a = authUser(req);
    if (!a) throw fail(401, 'Please log in again');
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) throw fail(400, 'Your cart is empty');
    const items = body.items.map((i) => ({
      id: String((i && i.id) || '').slice(0, 64),
      n: String((i && i.n) || '').slice(0, 80),
      u: String((i && i.u) || '').slice(0, 80),
      e: String((i && i.e) || '').slice(0, 16),
      p: Number(i && i.p),
      q: Number(i && i.q),
    }));
    if (items.some((i) => !i.id || !i.n || !Number.isFinite(i.p) || i.p < 0 || i.p > 10000 || !Number.isInteger(i.q) || i.q < 1 || i.q > 99)) throw fail(400, 'Some items in your cart are invalid');
    const delivery = Object.prototype.hasOwnProperty.call(DELIVERY_FEES, body.delivery) ? body.delivery : 'standard';
    const promoCode = typeof body.promo === 'string' ? body.promo.trim().toUpperCase() : '';
    const disc = PROMOS[promoCode] || 0;
    const subtotal = money(items.reduce((s, i) => s + i.p * i.q, 0));
    const discount = money(subtotal * disc);
    const deliveryFee = DELIVERY_FEES[delivery];
    const total = money(subtotal - discount + deliveryFee);
    const payment = typeof body.payment === 'string' && body.payment.trim() ? body.payment.trim().slice(0, 40) : 'Cash on delivery';
    const number = db.orders.reduce((m, o) => Math.max(m, o.number), 10000) + 1;
    const order = { id: crypto.randomUUID(), number, uid: a.user.id, items, subtotal, discount, promoCode: disc ? promoCode : '', delivery, deliveryFee, total, payment, status: 'Processing', createdAt: new Date().toISOString() };
    db.orders.push(order);
    save();
    return { order };
  },

  'GET /api/orders': async (req) => {
    const a = authUser(req);
    if (!a) throw fail(401, 'Please log in again');
    const orders = db.orders.filter((o) => o.uid === a.user.id).sort((x, y) => y.number - x.number);
    return { orders };
  },

  // Demo only: always answers the same way so it does not reveal which emails exist. No email is sent.
  'POST /api/auth/forgot': async () => ({ message: 'If an account exists for this email, a reset link has been sent. (Demo: no email is actually sent.)' }),
};

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  const url = new URL(req.url, 'http://x');
  const handler = routes[`${req.method} ${url.pathname}`];
  if (!handler) return send(res, 404, { error: 'Not found' });
  try {
    if (url.pathname.startsWith('/api/auth/') && limited(req.socket.remoteAddress)) throw fail(429, 'Too many attempts. Try again later');
    const body = req.method === 'GET' ? {} : await readJson(req);
    send(res, 200, await handler(req, body));
  } catch (e) {
    if (e.status) return send(res, e.status, { error: e.message, fields: e.fields });
    console.error(e);
    send(res, 500, { error: 'Server error' });
  }
});
server.listen(PORT, '0.0.0.0', () => console.log(`Groceries API running on http://0.0.0.0:${PORT}`));