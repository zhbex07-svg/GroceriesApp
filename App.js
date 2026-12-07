import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { View, Text, TextInput, ScrollView, FlatList, TouchableOpacity as TO, StyleSheet as SS, Modal, Switch, Alert, Share } from 'react-native';
import { NavigationContainer, useIsFocused, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons as I, MaterialCommunityIcons as MCI } from '@expo/vector-icons';
import { api, setToken, loadToken } from './api';

const navRef = createNavigationContainerRef();
const G = '#6BB07C', D = '#181725', GR = '#7C7C7C', BG = '#F2F3F2', BR = '#E2E2E2';

/* ---------- data ---------- */
const P = {
  banana: { id: 'banana', e: '🍌', n: 'Organic Bananas', u: '7pcs, Priceg', p: 4.99 },
  apple: { id: 'apple', e: '🍎', n: 'Red Apple', u: '1kg, Priceg', p: 4.99 },
  pepper: { id: 'pepper', e: '🌶️', n: 'Bell Pepper Red', u: '1kg, Priceg', p: 4.99 },
  ginger: { id: 'ginger', e: '🫚', n: 'Ginger', u: '250gm, Priceg', p: 2.99 },
  beef: { id: 'beef', e: '🥩', n: 'Beef Bone', u: '1kg, Priceg', p: 4.99 },
  chicken: { id: 'chicken', e: '🍗', n: 'Broiler Chicken', u: '1kg, Priceg', p: 4.99 },
  eggred: { id: 'eggred', e: '🥚', n: 'Egg Chicken Red', u: '4pcs, Price', p: 1.99 },
  eggwhite: { id: 'eggwhite', e: '🥚', n: 'Egg Chicken White', u: '180g, Price', p: 1.5 },
  pasta: { id: 'pasta', e: '🍝', n: 'Egg Pasta', u: '30gm, Price', p: 15.99 },
  noodles: { id: 'noodles', e: '🍜', n: 'Egg Noodles', u: '2L, Price', p: 15.99 },
  coke: { id: 'coke', e: '🥤', n: 'Diet Coke', u: '355ml, Price', p: 1.99 },
  sprite: { id: 'sprite', e: '🥤', n: 'Sprite Can', u: '325ml, Price', p: 1.5 },
  grape: { id: 'grape', e: '🧃', n: 'Apple & Grape Juice', u: '2L, Price', p: 15.99 },
  orange: { id: 'orange', e: '🍊', n: 'Orenge Juice', u: '2L, Price', p: 15.99 },
  cola: { id: 'cola', e: '🥫', n: 'Coca Cola Can', u: '325ml, Price', p: 4.99 },
  pepsi: { id: 'pepsi', e: '🥫', n: 'Pepsi Can', u: '330ml, Price', p: 4.99 },
  tomato: { id: 'tomato', e: '🍅', n: 'Fresh Tomato', u: '1kg, Price', p: 2.49 },
  broccoli: { id: 'broccoli', e: '🥦', n: 'Broccoli', u: '500g, Price', p: 3.29 },
  carrot: { id: 'carrot', e: '🥕', n: 'Carrot', u: '1kg, Price', p: 1.89 },
  potato: { id: 'potato', e: '🥔', n: 'Potato', u: '2kg, Price', p: 2.2 },
  grapes: { id: 'grapes', e: '🍇', n: 'Green Grapes', u: '1kg, Price', p: 5.49 },
  orangef: { id: 'orangef', e: '🍊', n: 'Orange', u: '1kg, Price', p: 3.99 },
  olive: { id: 'olive', e: '🫒', n: 'Olive Oil', u: '1L, Price', p: 9.99 },
  sunflower: { id: 'sunflower', e: '🌻', n: 'Sunflower Oil', u: '1L, Price', p: 4.5 },
  ghee: { id: 'ghee', e: '🧈', n: 'Pure Ghee', u: '500g, Price', p: 8.99 },
  coconut: { id: 'coconut', e: '🥥', n: 'Coconut Oil', u: '500ml, Price', p: 7.49 },
  fish: { id: 'fish', e: '🐟', n: 'Fresh Fish', u: '1kg, Price', p: 11.99 },
  shrimp: { id: 'shrimp', e: '🦐', n: 'Shrimp', u: '500g, Price', p: 12.5 },
  lamb: { id: 'lamb', e: '🍖', n: 'Lamb Meat', u: '1kg, Price', p: 14.99 },
  sausage: { id: 'sausage', e: '🌭', n: 'Sausages', u: '500g, Price', p: 6.49 },
  bread: { id: 'bread', e: '🥖', n: 'Baguette', u: '1pc, Price', p: 1.2 },
  croissant: { id: 'croissant', e: '🥐', n: 'Croissant', u: '4pcs, Price', p: 3.5 },
  cookies: { id: 'cookies', e: '🍪', n: 'Chocolate Cookies', u: '200g, Price', p: 2.99 },
  donut: { id: 'donut', e: '🍩', n: 'Donuts', u: '6pcs, Price', p: 5.99 },
  cake: { id: 'cake', e: '🍰', n: 'Cake Slice', u: '1pc, Price', p: 4.2 },
  pretzel: { id: 'pretzel', e: '🥨', n: 'Pretzels', u: '150g, Price', p: 1.99 },
  milk: { id: 'milk', e: '🥛', n: 'Fresh Milk', u: '1L, Price', p: 1.79 },
  cheese: { id: 'cheese', e: '🧀', n: 'Cheddar Cheese', u: '300g, Price', p: 5.25 },
  butter: { id: 'butter', e: '🧈', n: 'Butter', u: '200g, Price', p: 3.1 },
  chips: { id: 'chips', e: '🍟', n: 'Potato Chips', u: '150g, Price', p: 2.49 },
  crisps: { id: 'crisps', e: '🌽', n: 'Corn Crisps', u: '120g, Price', p: 1.99 },
  burger: { id: 'burger', e: '🍔', n: 'Beef Burger', u: '1pc, Price', p: 5.99 },
  pizza: { id: 'pizza', e: '🍕', n: 'Pizza Slice', u: '1pc, Price', p: 3.49 },
  fries: { id: 'fries', e: '🍟', n: 'French Fries', u: '400g, Price', p: 3.99 },
  instant: { id: 'instant', e: '🍜', n: 'Instant Noodles', u: '5pcs, Price', p: 4.5 },
  spaghetti: { id: 'spaghetti', e: '🍝', n: 'Spaghetti', u: '500g, Price', p: 2.2 },
};
const META = {
  eggred: { c: 'Eggs', b: 'Ifad' }, eggwhite: { c: 'Eggs', b: 'Kazi Farmas' },
  pasta: { c: 'Noodles & Pasta', b: 'Ifad' }, noodles: { c: 'Noodles & Pasta' }, instant: { c: 'Noodles & Pasta', b: 'Kazi Farmas' }, spaghetti: { c: 'Noodles & Pasta' },
  chips: { c: 'Chips & Crisps', b: 'Ifad' }, crisps: { c: 'Chips & Crisps', b: 'Kazi Farmas' }, pretzel: { c: 'Chips & Crisps' },
  burger: { c: 'Fast Food' }, pizza: { c: 'Fast Food', b: 'Kazi Farmas' }, fries: { c: 'Fast Food', b: 'Ifad' },
  coke: { b: 'Cocola' }, sprite: { b: 'Cocola' }, cola: { b: 'Cocola' }, grape: { b: 'Ifad' }, orange: { b: 'Kazi Farmas' },
};
const passFilter = (it, f) => {
  const m = META[it.id] || {};
  return (!f.cats.length || f.cats.includes(m.c)) && (!f.brands.length || f.brands.includes(m.b || 'Individual Collection'));
};
const DESC = {
  apple: 'Apples are nutritious. Apples may be good for weight loss. Apples may be good for your heart, as part of a healthful and varied diet.',
  banana: 'Bananas are a quick source of energy and are rich in potassium. A handy snack as part of a healthful and varied diet.',
  tomato: 'Tomatoes are juicy and low in calories, a great base for salads, sauces and soups.',
  carrot: 'Carrots are crunchy and rich in beta-carotene. Enjoy them raw, roasted or in soups.',
  potato: 'Potatoes are a filling, versatile staple. Boil, bake, roast or mash them.',
  broccoli: 'Broccoli is rich in fibre and vitamin C and is delicious steamed, roasted or stir-fried.',
  milk: 'Fresh milk is a good source of calcium and protein.',
  eggred: 'Fresh chicken eggs, a good source of protein for breakfast and baking.',
  eggwhite: 'Fresh chicken eggs, a good source of protein for breakfast and baking.',
  coke: 'A refreshing zero-sugar cola. Best served cold.',
};
const descOf = (it) => DESC[it.id] || `${it.n}, carefully selected and delivered fresh. Best enjoyed as part of a healthful and varied diet.`;
const NUT = { // per 100 g: kcal, fat g, carbs g, protein g (approximate)
  apple: [52, 0.2, 13.8, 0.3], banana: [89, 0.3, 22.8, 1.1], tomato: [18, 0.2, 3.9, 0.9], carrot: [41, 0.2, 9.6, 0.9],
  potato: [77, 0.1, 17, 2], broccoli: [34, 0.4, 6.6, 2.8], grapes: [69, 0.2, 18, 0.7], orangef: [47, 0.1, 11.8, 0.9],
  ginger: [80, 0.8, 17.8, 1.8], pepper: [31, 0.3, 6, 1], milk: [61, 3.3, 4.8, 3.2], butter: [717, 81, 0.1, 0.9],
  eggred: [143, 9.5, 0.7, 12.6], eggwhite: [143, 9.5, 0.7, 12.6],
};
const L = (...k) => k.map((x) => P[x]);
const userToProfile = (u) => ({ name: u.name, email: u.email, phone: u.phone || '', av: u.av || '🧑', bg: u.bg || '#BFE0F0' });
const cats = [
  { n: 'Frash Fruits\n& Vegetable', e: '🧺', c: '#EEF7F1', b: '#CDE6D5', k: ['banana', 'apple', 'tomato', 'broccoli', 'carrot', 'potato', 'grapes', 'orangef', 'pepper', 'ginger'] },
  { n: 'Cooking Oil\n& Ghee', e: '🫒', c: '#FEF6ED', b: '#F8DFC3', k: ['olive', 'sunflower', 'ghee', 'coconut'] },
  { n: 'Meat & Fish', e: '🥩', c: '#FDE8E4', b: '#F6C6BD', k: ['beef', 'chicken', 'fish', 'shrimp', 'lamb', 'sausage'] },
  { n: 'Bakery & Snacks', e: '🥐', c: '#F4EBF7', b: '#E3CCEB', k: ['bread', 'croissant', 'cookies', 'donut', 'cake', 'pretzel'] },
  { n: 'Dairy & Eggs', e: '🥛', c: '#FFF8E5', b: '#FBE9B0', k: ['milk', 'cheese', 'butter', 'eggred', 'eggwhite', 'pasta'] },
  { n: 'Beverages', e: '🧃', c: '#EDF7FC', b: '#C5E4F3', k: ['coke', 'sprite', 'grape', 'orange', 'cola', 'pepsi'] },
  { n: 'Noodles & Pasta', e: '🍝', c: '#EEE8FA', b: '#D5C9F0', k: ['pasta', 'noodles', 'instant', 'spaghetti'] },
  { n: 'Chips & Fast Food', e: '🍟', c: '#FDE9EE', b: '#F6C5D0', k: ['chips', 'crisps', 'burger', 'pizza', 'fries', 'pretzel'] },
];
const cartInit = [
  { ...P.pepper, q: 1 }, { ...P.eggred, q: 1, p: 1.99 },
  { ...P.banana, n: 'Organic Bananas', u: '12kg, Price', p: 3.0, q: 1 }, { ...P.ginger, q: 1 },
];

/* ---------- cart context ---------- */
const DELIVERY = [
  { id: 'standard', n: 'Standard', t: 'Within 1 hour', fee: 0 },
  { id: 'express', n: 'Express', t: 'Within 30 minutes', fee: 2.99 },
  { id: 'pickup', n: 'Store pickup', t: 'Ready in 15 minutes', fee: 0 },
];
const PROMOS = { NECTAR10: 0.1, WELCOME20: 0.2, FRESH15: 0.15 };
const CartCtx = createContext(null);
const useCart = () => useContext(CartCtx);
function CartProvider({ children }) {
  const [items, setItems] = useState(cartInit);
  const [promo, setPromo] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [cards, setCards] = useState([]);
  const [pay, setPay] = useState('cash');
  const [delivery, setDelivery] = useState('standard');
  const addCard = (c) => { const id = String(Date.now()); setCards((p) => [...p, { ...c, id }]); setPay(id); };
  const removeCard = (id) => { setCards((p) => p.filter((c) => c.id !== id)); setPay((p) => (p === id ? 'cash' : p)); };
  const applyPromo = (raw) => {
    const k = raw.trim().toUpperCase();
    if (PROMOS[k]) { setPromo(PROMOS[k]); setPromoCode(k); return { ok: true, msg: `Promo ${k} applied: ${Math.round(PROMOS[k] * 100)}% off` }; }
    return { ok: false, msg: k ? 'Invalid promo code' : 'Enter a promo code' };
  };
  const removePromo = () => { setPromo(0); setPromoCode(''); };
  const [profile, setProfile] = useState({ name: 'Afsar Hossen', email: 'Imshuvo97@gmail.com', phone: '+7 700 000 00 00', av: '🧑', bg: '#BFE0F0' });
  const [otp, setOtp] = useState('');
  const [favs, setFavs] = useState(['sprite', 'coke', 'grape', 'cola', 'pepsi']);
  const toggleFav = (id) => setFavs((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const [ratings, setRatings] = useState({});
  const setRating = (id, n) => setRatings((p) => ({ ...p, [id]: n }));
  const [filters, setFilters] = useState({ cats: [], brands: [] });
  const [loc, setLoc] = useState({ zone: 'Banasree', area: '' });
  const [toast, setToast] = useState(null);
  useEffect(() => { if (!toast) return undefined; const tm = setTimeout(() => setToast(null), 3000); return () => clearTimeout(tm); }, [toast]);
  const add = (item, qty = 1, silent = false) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) return prev.map((i) => (i.id === item.id ? { ...i, q: i.q + qty } : i));
      return [...prev, { ...item, q: qty }];
    });
    if (!silent) setToast({ k: Date.now() });
  };
  const openCart = () => { setToast(null); if (navRef.isReady()) navRef.navigate('Main', { screen: 'Cart' }); };
  return (
    <CartCtx.Provider value={{ items, setItems, add, promo, promoCode, applyPromo, removePromo, cards, pay, setPay, addCard, removeCard, delivery, setDelivery, profile, setProfile, otp, setOtp, favs, toggleFav, ratings, setRating, filters, setFilters, loc, setLoc }}>
      <View style={{ flex: 1 }}>
        {children}
        {!!toast && (
          <View pointerEvents="box-none" style={{ position: 'absolute', left: 20, right: 20, bottom: 96, zIndex: 99 }}>
            <View style={{ backgroundColor: G, borderRadius: 14, height: 56, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', elevation: 8 }}>
              <View style={{ width: 26, height: 26, borderRadius: 8, backgroundColor: '#ffffffe6', alignItems: 'center', justifyContent: 'center' }}><I name="checkmark" size={18} color={G} /></View>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 12, flex: 1 }}>Add to Cart</Text>
              <TO onPress={openCart} hitSlop={10} style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ color: '#fff', fontSize: 13 }}>Open Cart </Text><I name="chevron-forward" size={14} color="#fff" /></TO>
            </View>
          </View>)}
      </View>
    </CartCtx.Provider>
  );
}

/* ---------- small components ---------- */
const Btn = ({ t, onPress, style, tc, dis }) => (
  <TO style={[s.btn, style, dis && { opacity: 0.6 }]} onPress={dis ? undefined : onPress} disabled={dis}><Text style={[s.btnT, tc && { color: tc }]}>{t}</Text></TO>
);
const Plus = ({ onPress, size = 46 }) => (
  <TO onPress={onPress} style={[s.plus, { width: size, height: size }]}><I name="add" size={size * 0.5} color="#fff" /></TO>
);
const Head = ({ nav, title, right, left = 'chevron-back', onLeft }) => (
  <View style={s.head}>
    <TO onPress={onLeft || (() => nav.goBack())} style={{ width: 40 }}>{left && <I name={left} size={26} color={D} />}</TO>
    <Text style={s.headT}>{title}</Text>
    <View style={{ minWidth: 40, alignItems: 'flex-end' }}>{right}</View>
  </View>
);
const Card = ({ it, nav, w = 173 }) => {
  const { add } = useCart();
  return (
  <TO activeOpacity={0.8} onPress={() => nav.navigate('Detail', { it })} style={[s.card, { width: w }]}>
    <Text style={{ fontSize: 64, textAlign: 'center', marginVertical: 12 }}>{it.e}</Text>
    <Text style={s.cn}>{it.n}</Text>
    <Text style={s.cu}>{it.u}</Text>
    <View style={s.row}><Text style={s.price}>${it.p.toFixed(2)}</Text><Plus onPress={() => add(it, 1)} /></View>
  </TO>
  );
};
const Row = ({ title, data, nav }) => (
  <View style={{ marginTop: 22 }}>
    <View style={s.sec}><Text style={s.secT}>{title}</Text><TO onPress={() => nav.navigate('Beverages', { title, keys: data.map((i) => i.id) })}><Text style={s.see}>See all</Text></TO></View>
    <FlatList horizontal nestedScrollEnabled directionalLockEnabled data={data} keyExtractor={(i) => i.id} showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }} renderItem={({ item }) => <Card it={item} nav={nav} />} />
  </View>
);
const Grid = ({ data, nav }) => (
  <FlatList numColumns={2} data={data} keyExtractor={(i) => i.id} contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
    columnWrapperStyle={{ gap: 14 }} ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
    renderItem={({ item }) => <View style={{ flex: 1 }}><Card it={item} nav={nav} w="100%" /></View>} />
);
const Field = ({ label, value, ...r }) => (
  <View style={{ marginTop: 26 }}>
    <Text style={s.lab}>{label}</Text>
    <TextInput value={value} style={s.inp} placeholderTextColor={GR} {...r} />
  </View>
);
const Carrot = ({ size = 56, color }) => <Text style={{ fontSize: size, color }}>🥕</Text>;

/* ---------- auth flow ---------- */
const Logo = ({ size = 1 }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <MCI name="carrot" size={64 * size} color="#fff" style={{ transform: [{ rotate: '25deg' }] }} />
    <View style={{ marginLeft: 8 * size }}>
      <Text style={{ color: '#fff', fontSize: 56 * size, fontWeight: '600', letterSpacing: -1 }}>nectar</Text>
      <Text style={{ color: '#fff', fontSize: 11 * size, letterSpacing: 5 * size, marginTop: -6 * size }}>online groceriet</Text>
    </View>
  </View>
);
function Splash({ navigation }) {
  const { setProfile } = useCart();
  useEffect(() => {
    let alive = true;
    (async () => {
      const minWait = new Promise((r) => setTimeout(r, 2000));
      let user = null;
      try {
        if (await loadToken()) user = (await api.me()).user;
      } catch (e) {
        if (e.status === 401) await setToken(null); // saved session expired
      }
      await minWait;
      if (!alive) return;
      if (user) { setProfile(userToProfile(user)); navigation.replace('Main'); } else navigation.replace('Onboarding');
    })();
    return () => { alive = false; };
  }, []);
  return (
    <View style={[s.fill, { backgroundColor: G, alignItems: 'center', justifyContent: 'center' }]}>
      <Logo />
    </View>
  );
}
function Onboarding({ navigation }) {
  return (
    <View style={[s.fill, { backgroundColor: G, justifyContent: 'space-between', padding: 24, paddingTop: 110, paddingBottom: 50 }]}>
      <View style={{ alignItems: 'center' }}><Logo size={0.8} /></View>
      <View>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ color: '#fff', fontSize: 46, fontWeight: '600', textAlign: 'center', lineHeight: 52 }}>Welcome{'\n'}to our store</Text>
          <Text style={{ color: '#ffffffd0', marginTop: 8, marginBottom: 28 }}>Ger your groceries in as fast as one hour</Text>
        </View>
        <Btn t="Get Started" tc={G} style={{ backgroundColor: '#fff' }} onPress={() => navigation.navigate('SignIn')} />
      </View>
    </View>
  );
}
const Flag = () => <View style={{ width: 34, height: 22, borderRadius: 3, backgroundColor: '#0B7A4B', alignItems: 'center', justifyContent: 'center' }}><View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#E03A3E' }} /></View>;
function SignIn({ navigation }) {
  return (
    <View style={s.fill}>
      <View style={{ height: 330, backgroundColor: '#FBF7F0', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 120 }}>🛍️</Text>
      </View>
      <View style={{ padding: 25 }}>
        <Text style={{ fontSize: 26, fontWeight: '600', color: D, lineHeight: 32 }}>Get your groceries{'\n'}with nectar</Text>
        <TO onPress={() => navigation.navigate('Number')} style={s.numRow}><Text style={{ fontSize: 26 }}>🇰🇿</Text><Text style={{ marginLeft: 12, fontSize: 18 }}>+7</Text></TO>
        <Text style={{ textAlign: 'center', color: GR, fontSize: 14, marginVertical: 22 }}>Or connect with social media</Text>
        <TO style={[s.social, { backgroundColor: '#5383EC' }]} onPress={() => navigation.navigate('Login')}><Text style={s.socT}>G   Continue with Google</Text></TO>
        <TO style={[s.social, { backgroundColor: '#4A66AC' }]} onPress={() => navigation.navigate('Signup')}><Text style={s.socT}>f   Continue with Facebook</Text></TO>
      </View>
    </View>
  );
}
const Next = ({ onPress }) => <TO onPress={onPress} style={s.next}><I name="chevron-forward" size={26} color="#fff" /></TO>;
const COUNTRIES = [
  { c: 'KZ', n: 'Kazakhstan', d: '+7', f: '🇰🇿' }, { c: 'RU', n: 'Russia', d: '+7', f: '🇷🇺' },
  { c: 'UZ', n: 'Uzbekistan', d: '+998', f: '🇺🇿' }, { c: 'KG', n: 'Kyrgyzstan', d: '+996', f: '🇰🇬' },
  { c: 'TR', n: 'Turkey', d: '+90', f: '🇹🇷' }, { c: 'US', n: 'United States', d: '+1', f: '🇺🇸' },
  { c: 'GB', n: 'United Kingdom', d: '+44', f: '🇬🇧' }, { c: 'DE', n: 'Germany', d: '+49', f: '🇩🇪' },
  { c: 'AE', n: 'UAE', d: '+971', f: '🇦🇪' }, { c: 'CN', n: 'China', d: '+86', f: '🇨🇳' },
  { c: 'BD', n: 'Bangladesh', d: '+880', f: '🇧🇩' },
];
const detectCountry = (v, manual) => {
  if (v.startsWith('+7')) return manual === 'RU' || v.startsWith('+79') ? COUNTRIES[1] : COUNTRIES[0];
  return [...COUNTRIES].sort((a, b) => b.d.length - a.d.length).find((x) => v.startsWith(x.d)) || null;
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const Err = ({ t }) => (t ? <Text style={{ color: '#F3603F', marginTop: 6, fontSize: 13 }}>{t}</Text> : null);
const PField = ({ label, value, onChangeText, error }) => {
  const [sh, setSh] = useState(false);
  return (
    <View>
      <View>
        <Field label={label} value={value} onChangeText={onChangeText} secureTextEntry={!sh} autoCapitalize="none" autoCorrect={false} />
        <TO onPress={() => setSh(!sh)} hitSlop={10} style={{ position: 'absolute', right: 0, bottom: 12 }}><I name={sh ? 'eye-outline' : 'eye-off-outline'} size={22} color={GR} /></TO>
      </View>
      <Err t={error} />
    </View>
  );
};
const rnd4 = () => String(1000 + Math.floor(Math.random() * 9000));
const KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']];
const Keypad = ({ onKey }) => {
  const Key = ({ k, l, flat }) => (
    <View style={{ width: '33.333%', padding: 3 }}>
      <TO activeOpacity={0.6} onPress={() => onKey(k)} style={{ height: 50, borderRadius: 7, backgroundColor: flat ? 'transparent' : '#fff', alignItems: 'center', justifyContent: 'center', elevation: flat ? 0 : 1 }}>
        {k === 'del' ? <I name="backspace-outline" size={26} color={D} /> : (<>
          <Text style={{ fontSize: 24, color: D }}>{k}</Text>
          {!!l && <Text style={{ fontSize: 9, fontWeight: '700', letterSpacing: 2, color: D, marginTop: -2 }}>{l}</Text>}
        </>)}
      </TO>
    </View>
  );
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#D1D3D9', padding: 5, paddingBottom: 24, flexDirection: 'row', flexWrap: 'wrap' }}>
      {KEYS.map(([k, l]) => <Key key={k} k={k} l={l} />)}
      <View style={{ width: '33.333%' }} />
      <Key k="0" l="" />
      <Key k="del" l="" flat />
    </View>
  );
};
function Number_({ navigation }) {
  const { setOtp } = useCart();
  const [v, setV] = useState('+7');
  const [manual, setManual] = useState(null);
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState('');
  const country = detectCountry(v, manual);
  const onKey = (k) => {
    setErr('');
    setV((p) => (k === 'del' ? (p.length > 1 ? p.slice(0, -1) : p) : p.replace(/\D/g, '').length < 15 ? p + k : p));
  };
  const next = () => {
    const n = v.replace(/\D/g, '').length;
    if (n < 8 || n > 15) { setErr('Enter a valid phone number'); return; }
    const code = rnd4();
    setOtp(code);
    Alert.alert('Verification code', `Demo SMS: your code is ${code}`);
    navigation.navigate('Verify', { phone: v });
  };
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="" />
      <View style={{ padding: 25 }}>
        <Text style={s.big}>Enter your mobile number</Text>
        <Text style={[s.lab, { marginTop: 30 }]}>Mobile Number</Text>
        <View style={[s.numRow, { marginTop: 8 }]}>
          <TO onPress={() => setOpen(true)} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 26 }}>{country ? country.f : '🌐'}</Text><I name="chevron-down" size={16} color={GR} />
          </TO>
          <Text style={{ marginLeft: 12, fontSize: 18, flex: 1 }}>{v}<Text style={{ color: G }}>|</Text></Text>
        </View>
        {country && <Text style={{ color: GR, marginTop: 8 }}>{country.n}</Text>}
        <Err t={err} />
      </View>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, backgroundColor: '#00000080', justifyContent: 'flex-end' }}>
          <View style={[s.sheet, { maxHeight: '70%' }]}>
            <View style={[s.row, { marginBottom: 6 }]}><Text style={{ fontSize: 22, fontWeight: '600' }}>Select country</Text><TO onPress={() => setOpen(false)}><I name="close" size={26} /></TO></View>
            <ScrollView>
              {COUNTRIES.map((x) => (
                <TO key={x.c} style={s.sheetRow} onPress={() => { setManual(x.c); setV(x.d); setOpen(false); setErr(''); }}>
                  <Text style={{ fontSize: 26 }}>{x.f}</Text>
                  <Text style={{ flex: 1, marginLeft: 14, fontSize: 16 }}>{x.n}</Text>
                  <Text style={{ color: GR, fontSize: 16 }}>{x.d}</Text>
                </TO>))}
            </ScrollView>
          </View>
        </View>
      </Modal>
      <View style={{ position: 'absolute', right: 25, bottom: 285 }}><Next onPress={next} /></View>
      <Keypad onKey={onKey} />
    </View>
  );
}
function Verify({ navigation, route }) {
  const { otp, setOtp } = useCart();
  const [c, setC] = useState(''), [err, setErr] = useState(''), [sec, setSec] = useState(30);
  useEffect(() => { if (sec <= 0) return undefined; const tm = setTimeout(() => setSec((x) => x - 1), 1000); return () => clearTimeout(tm); }, [sec]);
  const onKey = (k) => { setErr(''); setC((p) => (k === 'del' ? p.slice(0, -1) : p.length < 4 ? p + k : p)); };
  const resend = () => {
    if (sec > 0) return;
    const code = rnd4(); setOtp(code); setC(''); setErr(''); setSec(30);
    Alert.alert('Verification code', `Demo SMS: your new code is ${code}`);
  };
  const next = () => {
    if (c.length < 4) { setErr('Enter the 4-digit code'); return; }
    if (c !== otp) { setErr('Wrong code. Please try again'); return; }
    navigation.navigate('Location');
  };
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="" />
      <View style={{ padding: 25 }}>
        <Text style={s.big}>Enter your 4-digit code</Text>
        {!!(route.params && route.params.phone) && <Text style={{ color: GR, marginTop: 8 }}>Code sent to {route.params.phone}</Text>}
        <Text style={[s.lab, { marginTop: 30 }]}>Code</Text>
        <View style={[s.numRow, { marginTop: 8 }]}><Text style={{ fontSize: 24, letterSpacing: 10 }}>{[0, 1, 2, 3].map((i) => c[i] || '-').join(' ')}</Text></View>
        <Err t={err} />
      </View>
      <View style={{ position: 'absolute', left: 25, right: 25, bottom: 285, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <TO onPress={resend}><Text style={{ color: sec > 0 ? GR : G, fontSize: 18 }}>{sec > 0 ? `Resend Code (${sec}s)` : 'Resend Code'}</Text></TO>
        <Next onPress={next} />
      </View>
      <Keypad onKey={onKey} />
    </View>
  );
}
const ZONES = {
  Banasree: ['Block A', 'Block B', 'Block C', 'Block D', 'Road 5'],
  Gulshan: ['Gulshan 1', 'Gulshan 2', 'Baridhara'],
  Dhanmondi: ['Road 27', 'Road 32', 'Satmasjid Road'],
  Mirpur: ['Mirpur 1', 'Mirpur 10', 'Mirpur 12'],
  Uttara: ['Sector 3', 'Sector 7', 'Sector 10'],
};
function PickerModal({ visible, title, options, selected, onSelect, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#00000080', justifyContent: 'flex-end' }}>
        <View style={[s.sheet, { maxHeight: '70%' }]}>
          <View style={[s.row, { marginBottom: 6 }]}><Text style={{ fontSize: 22, fontWeight: '600' }}>{title}</Text><TO onPress={onClose}><I name="close" size={26} /></TO></View>
          <ScrollView>
            {options.map((o) => (
              <TO key={o} style={s.sheetRow} onPress={() => { onSelect(o); onClose(); }}>
                <Text style={{ fontSize: 16, color: o === selected ? G : D, fontWeight: o === selected ? '700' : '400' }}>{o}</Text>
                {o === selected && <I name="checkmark" size={20} color={G} />}
              </TO>))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
function Location({ navigation }) {
  const { loc, setLoc } = useCart();
  const [pk, setPk] = useState(null), [err, setErr] = useState('');
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="" />
      <View style={{ flex: 1, justifyContent: 'center', padding: 25 }}>
        <Text style={{ fontSize: 80, textAlign: 'center' }}>📍</Text>
        <Text style={[s.big, { textAlign: 'center', marginTop: 20 }]}>Select Your Location</Text>
        <Text style={{ textAlign: 'center', color: GR, marginTop: 14, marginBottom: 50, lineHeight: 20 }}>Swithch on your location to stay in tune with{'\n'}what’s happening in your area</Text>
        <Text style={s.lab}>Your Zone</Text>
        <TO style={s.sel} onPress={() => setPk('zone')}><Text style={{ fontSize: 18 }}>{loc.zone}</Text><I name="chevron-down" size={20} color={D} /></TO>
        <Text style={[s.lab, { marginTop: 28 }]}>Your Area</Text>
        <TO style={s.sel} onPress={() => setPk('area')}><Text style={{ fontSize: 18, color: loc.area ? D : GR }}>{loc.area || 'Types of your area'}</Text><I name="chevron-down" size={20} color={D} /></TO>
        <Err t={err} />
        <Btn t="Submit" style={{ marginTop: 40 }} onPress={() => { if (!loc.area) { setErr('Please select your area'); return; } navigation.navigate('Login'); }} />
      </View>
      <PickerModal visible={pk === 'zone'} title="Your Zone" options={Object.keys(ZONES)} selected={loc.zone} onSelect={(z) => { setLoc({ zone: z, area: '' }); setErr(''); }} onClose={() => setPk(null)} />
      <PickerModal visible={pk === 'area'} title="Your Area" options={ZONES[loc.zone]} selected={loc.area} onSelect={(a) => { setLoc({ ...loc, area: a }); setErr(''); }} onClose={() => setPk(null)} />
    </View>
  );
}
function Login({ navigation }) {
  const { setProfile } = useCart();
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [er, setEr] = useState({}), [busy, setBusy] = useState(false);
  const submit = async () => {
    const e = {}, em = email.trim();
    if (!EMAIL_RE.test(em)) e.email = 'Enter a valid email address';
    if (pw.length < 6) e.pw = 'Password must be at least 6 characters';
    setEr(e);
    if (e.email || e.pw) return;
    setBusy(true);
    try {
      const { token, user } = await api.login({ email: em, password: pw });
      await setToken(token);
      setProfile(userToProfile(user));
      navigation.replace('Main');
    } catch (x) {
      setEr(x.fields || { form: x.message });
    } finally {
      setBusy(false);
    }
  };
  return (
    <ScrollView style={s.fill} contentContainerStyle={{ padding: 25, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <View style={{ alignItems: 'center', marginTop: 70 }}><Carrot /></View>
      <Text style={[s.big, { marginTop: 60 }]}>Loging</Text>
      <Text style={{ color: GR, fontSize: 16, marginTop: 10 }}>Enter your emails and password</Text>
      <Field label="Email" value={email} onChangeText={(x) => { setEmail(x); setEr({}); }} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} placeholder="imshuvo97@gmail.com" />
      <Err t={er.email} />
      <PField label="Password" value={pw} onChangeText={(x) => { setPw(x); setEr({}); }} error={er.pw} />
      <TO onPress={() => navigation.navigate('Forgot')} style={{ alignSelf: 'flex-end', marginTop: 16 }}><Text>Forgot Password?</Text></TO>
      <Btn t={busy ? 'Please wait…' : 'Log In'} dis={busy} style={{ marginTop: 26 }} onPress={submit} />
      <Err t={er.form} />
      <Text style={{ textAlign: 'center', marginTop: 24 }}>Don’t have an account? <Text style={{ color: G }} onPress={() => navigation.navigate('Signup')}>Signup</Text></Text>
    </ScrollView>
  );
}
function Signup({ navigation }) {
  const { setProfile } = useCart();
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [pw, setPw] = useState(''), [er, setEr] = useState({}), [busy, setBusy] = useState(false);
  const okEmail = EMAIL_RE.test(email.trim());
  const submit = async () => {
    const e = {};
    if (name.trim().length < 2) e.name = 'Enter your username (at least 2 characters)';
    if (!okEmail) e.email = 'Enter a valid email address';
    if (pw.length < 6) e.pw = 'Password must be at least 6 characters';
    setEr(e);
    if (e.name || e.email || e.pw) return;
    setBusy(true);
    try {
      const { token, user } = await api.register({ name: name.trim(), email: email.trim(), password: pw });
      await setToken(token);
      setProfile(userToProfile(user));
      navigation.replace('Main');
    } catch (x) {
      setEr(x.fields || { form: x.message });
    } finally {
      setBusy(false);
    }
  };
  return (
    <ScrollView style={s.fill} contentContainerStyle={{ padding: 25, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <View style={{ alignItems: 'center', marginTop: 70 }}><Carrot /></View>
      <Text style={[s.big, { marginTop: 40 }]}>Sign Up</Text>
      <Text style={{ color: GR, fontSize: 16, marginTop: 10 }}>Enter your credentials to continue</Text>
      <Field label="Username" value={name} onChangeText={(x) => { setName(x); setEr({}); }} placeholder="Afsar Hossen" />
      <Err t={er.name} />
      <View>
        <Field label="Email" value={email} onChangeText={(x) => { setEmail(x); setEr({}); }} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} placeholder="imshuvo97@gmail.com" />
        {okEmail && <View style={{ position: 'absolute', right: 0, bottom: 12 }}><I name="checkmark" size={22} color={G} /></View>}
      </View>
      <Err t={er.email} />
      <PField label="Password" value={pw} onChangeText={(x) => { setPw(x); setEr({}); }} error={er.pw} />
      <Text style={{ color: GR, marginTop: 18, lineHeight: 20 }}>By continuing you agree to our <Text style={{ color: G }}>Terms of Service</Text> and <Text style={{ color: G }}>Privacy Policy.</Text></Text>
      <Btn t={busy ? 'Please wait…' : 'Sing Up'} dis={busy} style={{ marginTop: 22 }} onPress={submit} />
      <Err t={er.form} />
      <Text style={{ textAlign: 'center', marginTop: 20 }}>Already have an account? <Text style={{ color: G }} onPress={() => navigation.navigate('Login')}>Signup</Text></Text>
    </ScrollView>
  );
}
function Forgot({ navigation }) {
  const [email, setEmail] = useState(''), [msg, setMsg] = useState(''), [ok, setOk] = useState(false), [busy, setBusy] = useState(false);
  const send = async () => {
    if (!EMAIL_RE.test(email.trim())) { setOk(false); setMsg('Enter a valid email address'); return; }
    setBusy(true);
    try { const r = await api.forgot(email.trim()); setOk(true); setMsg(r.message); } catch (x) { setOk(false); setMsg(x.message); } finally { setBusy(false); }
  };
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="Forgot Password" />
      <View style={{ padding: 25 }}>
        <Text style={{ color: GR, fontSize: 16, lineHeight: 22 }}>Enter your email and we will send you a link to reset your password.</Text>
        <Field label="Email" value={email} onChangeText={(x) => { setEmail(x); setMsg(''); }} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} placeholder="imshuvo97@gmail.com" />
        {!!msg && <Text style={{ marginTop: 14, color: ok ? G : '#F3603F', fontWeight: '600', lineHeight: 20 }}>{msg}</Text>}
        <Btn t={busy ? 'Please wait…' : 'Send Reset Link'} dis={busy} style={{ marginTop: 30 }} onPress={send} />
      </View>
    </View>
  );
}

/* ---------- main tabs ---------- */
function Home({ navigation }) {
  const { loc } = useCart();
  return (
    <ScrollView style={s.fill} nestedScrollEnabled directionalLockEnabled contentContainerStyle={{ paddingTop: 54, paddingBottom: 110 }}>
      <View style={{ alignItems: 'center' }}><Carrot size={30} />
        <View style={{ flexDirection: 'row', marginTop: 4 }}><I name="location-sharp" size={18} color={GR} /><Text style={{ fontSize: 17, fontWeight: '600', marginLeft: 4 }}>Dhaka, {loc.zone}</Text></View>
      </View>
      <TO style={s.search} onPress={() => navigation.navigate('Explore')}><I name="search" size={20} color={D} /><Text style={{ color: GR, marginLeft: 10 }}>Search Store</Text></TO>
      <View style={s.banner}><Text style={{ fontSize: 60 }}>🥗</Text>
        <View style={{ marginLeft: 12 }}><Text style={{ fontSize: 22, fontWeight: '700' }}>Fresh Vegetables</Text><Text style={{ color: G, fontWeight: '600' }}>Get Up To 40% OFF</Text></View></View>
      <Row title="Exclusive Offer" data={L('banana', 'apple', 'pepper', 'ginger', 'tomato', 'carrot')} nav={navigation} />
      <Row title="Best Selling" data={L('pepper', 'ginger', 'apple', 'broccoli', 'grapes', 'orangef')} nav={navigation} />
      <View style={[s.sec, { marginTop: 22 }]}><Text style={s.secT}>Groceries</Text><TO onPress={() => navigation.navigate('Beverages', { title: 'Groceries', keys: Object.keys(P) })}><Text style={s.see}>See all</Text></TO></View>
      <ScrollView horizontal nestedScrollEnabled directionalLockEnabled showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}>
        {[['🫘', 'Pulses', '#FEF1E4'], ['🍚', 'Rice', '#E5F3EA'], ['🥖', 'Bread', '#FDE598']].map(([e, n, c]) => (
          <View key={n} style={[s.pill, { backgroundColor: c }]}><Text style={{ fontSize: 40 }}>{e}</Text><Text style={{ fontSize: 20, fontWeight: '600', marginLeft: 14, marginRight: 30 }}>{n}</Text></View>))}
      </ScrollView>
      <ScrollView horizontal nestedScrollEnabled directionalLockEnabled showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 14 }}>
        {L('beef', 'chicken', 'apple').map((i) => <Card key={i.id} it={i} nav={navigation} />)}
      </ScrollView>
    </ScrollView>
  );
}
function Explore({ navigation }) {
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="Find Products" left={null} />
      <TO style={[s.search, { marginTop: 4 }]} onPress={() => navigation.navigate('Search')}><I name="search" size={20} /><Text style={{ color: GR, marginLeft: 10 }}>Search Store</Text></TO>
      <FlatList numColumns={2} data={cats} keyExtractor={(i) => i.n} contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        columnWrapperStyle={{ gap: 14 }} ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        renderItem={({ item }) => (
          <TO onPress={() => navigation.navigate('Beverages', { title: item.n.replace('\n', ' '), keys: item.k })} style={[s.cat, { backgroundColor: item.c, borderColor: item.b }]}>
            <Text style={{ fontSize: 64 }}>{item.e}</Text><Text style={{ fontSize: 16, fontWeight: '600', textAlign: 'center', marginTop: 12 }}>{item.n}</Text>
          </TO>)} />
    </View>
  );
}
const FilterBtn = ({ nav }) => {
  const { filters } = useCart();
  const n = filters.cats.length + filters.brands.length;
  return (
    <TO onPress={() => nav.navigate('Filters')} hitSlop={8}>
      <I name="options-outline" size={24} />
      {n > 0 && <View style={{ position: 'absolute', top: -2, right: -2, width: 10, height: 10, borderRadius: 5, backgroundColor: G }} />}
    </TO>
  );
};
const FilterBar = () => {
  const { filters, setFilters } = useCart();
  if (!filters.cats.length && !filters.brands.length) return null;
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginTop: 8 }}>
      <Text style={{ color: GR, flex: 1, marginRight: 12 }} numberOfLines={1}>Filters: {[...filters.cats, ...filters.brands].join(', ')}</Text>
      <TO onPress={() => setFilters({ cats: [], brands: [] })}><Text style={{ color: G, fontWeight: '600' }}>Clear</Text></TO>
    </View>
  );
};
function Beverages({ navigation, route }) {
  const { filters } = useCart();
  const { title = 'Beverages', keys = ['coke', 'sprite', 'grape', 'orange', 'cola', 'pepsi'] } = route.params || {};
  const list = L(...keys).filter((i) => passFilter(i, filters));
  return (
    <View style={s.fill}>
      <Head nav={navigation} title={title} right={<FilterBtn nav={navigation} />} />
      <FilterBar />
      {list.length ? <Grid data={list} nav={navigation} /> : <Text style={{ textAlign: 'center', color: GR, marginTop: 60, fontSize: 16 }}>No products match the selected filters</Text>}
    </View>
  );
}
function Search({ navigation }) {
  const { filters } = useCart();
  const [q, setQ] = useState('');
  const catOf = {};
  cats.forEach((c) => c.k.forEach((k) => { catOf[k] = (catOf[k] || '') + ' ' + c.n.replace('\n', ' '); }));
  const w = q.trim().toLowerCase();
  const res = Object.values(P).filter((i) => (!w || `${i.n} ${i.id} ${catOf[i.id] || ''} ${(META[i.id] || {}).c || ''}`.toLowerCase().includes(w)) && passFilter(i, filters));
  return (
    <View style={[s.fill, { paddingTop: 50 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }}>
        <TO onPress={() => navigation.goBack()} style={{ paddingRight: 10, paddingVertical: 8 }}><I name="chevron-back" size={26} color={D} /></TO>
        <View style={[s.search, { flex: 1, marginHorizontal: 0, marginTop: 0 }]}><I name="search" size={20} />
          <TextInput autoFocus value={q} onChangeText={setQ} placeholder="Search Store" placeholderTextColor={GR} style={{ flex: 1, marginLeft: 10 }} />
          {!!q && <TO onPress={() => setQ('')}><I name="close-circle" size={18} color={GR} /></TO>}</View>
        <View style={{ marginLeft: 14 }}><FilterBtn nav={navigation} /></View>
      </View>
      <FilterBar />
      {res.length ? <Grid data={res} nav={navigation} /> : <Text style={{ textAlign: 'center', color: GR, marginTop: 60, fontSize: 16 }}>No products found</Text>}
    </View>
  );
}
const RadioDot = ({ on }) => <View style={[s.chk, { borderRadius: 12 }, on && { borderColor: G }]}>{on && <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: G }} />}</View>;
function CardForm({ onSave, onCancel }) {
  const [num, setNum] = useState(''), [name, setName] = useState(''), [exp, setExp] = useState(''), [cvv, setCvv] = useState(''), [err, setErr] = useState('');
  const fmtNum = (x) => x.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const fmtExp = (x) => { const d = x.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; };
  const digits = num.replace(/\D/g, '');
  const brand = digits[0] === '4' ? 'Visa' : /^(5[1-5]|2[2-7])/.test(digits) ? 'Mastercard' : 'Card';
  const save = () => {
    if (digits.length !== 16) return setErr('Card number must have 16 digits');
    if (!name.trim()) return setErr('Enter the name on the card');
    const m = +exp.slice(0, 2), y = 2000 + +exp.slice(3, 5), now = new Date();
    if (exp.length !== 5 || m < 1 || m > 12 || y < now.getFullYear() || (y === now.getFullYear() && m < now.getMonth() + 1)) return setErr('Invalid or expired date');
    if (cvv.length < 3) return setErr('Invalid CVV');
    onSave({ brand, last4: digits.slice(-4), holder: name.trim().toUpperCase(), exp });
  };
  return (
    <View>
      <View style={{ backgroundColor: G, borderRadius: 18, padding: 18, height: 110, justifyContent: 'space-between' }}>
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>{brand}</Text>
        <Text style={{ color: '#fff', fontSize: 20, letterSpacing: 2 }}>{(digits + '••••••••••••••••').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()}</Text>
        <View style={s.row}><Text style={{ color: '#fff' }}>{name.trim().toUpperCase() || 'CARD HOLDER'}</Text><Text style={{ color: '#fff' }}>{exp || 'MM/YY'}</Text></View>
      </View>
      <Field label="Card number" value={fmtNum(num)} onChangeText={(x) => { setNum(x); setErr(''); }} keyboardType="number-pad" placeholder="0000 0000 0000 0000" maxLength={19} />
      <Field label="Name on card" value={name} onChangeText={(x) => { setName(x); setErr(''); }} autoCapitalize="characters" placeholder="NAME SURNAME" />
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <View style={{ flex: 1 }}><Field label="Expiry" value={exp} onChangeText={(x) => { setExp(fmtExp(x)); setErr(''); }} keyboardType="number-pad" placeholder="MM/YY" maxLength={5} /></View>
        <View style={{ flex: 1 }}><Field label="CVV" value={cvv} onChangeText={(x) => { setCvv(x.replace(/\D/g, '').slice(0, 4)); setErr(''); }} keyboardType="number-pad" secureTextEntry placeholder="•••" maxLength={4} /></View>
      </View>
      {!!err && <Text style={{ color: '#F3603F', marginTop: 12 }}>{err}</Text>}
      <Btn t="Save Card" style={{ marginTop: 24 }} onPress={save} />
      {onCancel && <Text style={{ textAlign: 'center', marginTop: 16, fontSize: 16, fontWeight: '600' }} onPress={onCancel}>Cancel</Text>}
    </View>
  );
}
function Checkout({ visible, onClose, onLeave, sub, navigation }) {
  const c = useCart();
  const [step, setStep] = useState('main');
  const [busy, setBusy] = useState(false), [orderErr, setOrderErr] = useState('');
  const dOpt = DELIVERY.find((d) => d.id === c.delivery) || DELIVERY[0];
  const total = sub * (1 - c.promo) + dOpt.fee;
  const card = c.cards.find((x) => x.id === c.pay);
  const payLabel = card ? `${card.brand} •••• ${card.last4}` : 'Cash on delivery';
  const close = () => { setStep('main'); setOrderErr(''); onClose(); };
  const placeOrder = async () => {
    if (!sub || busy) return;
    setBusy(true); setOrderErr('');
    try {
      await api.createOrder({ items: c.items.map(({ id, n, u, e, p, q }) => ({ id, n, u, e, p, q })), delivery: c.delivery, promo: c.promoCode, payment: payLabel });
      c.setItems([]); c.removePromo(); close(); navigation.navigate('OrderOk');
    } catch (x) { setOrderErr(x.message); } finally { setBusy(false); }
  };
  const back = () => setStep('main');
  const titles = { main: 'Checkout', delivery: 'Delivery', payment: 'Payment' };
  const leaveTo = (name, params) => { onLeave(); close(); navigation.navigate(name, params); };
  const rows = [
    ['Delivery', dOpt.n, () => setStep('delivery')],
    ['Payment', payLabel, () => setStep('payment')],
    ['Promo Code', c.promoCode ? `${c.promoCode} (-${Math.round(c.promo * 100)}%)` : 'Add code', () => leaveTo('AccountPage', { kind: 'Promo Cord' })],
  ];
  return (
    <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={step === 'main' ? close : back}>
      <View style={{ flex: 1, backgroundColor: '#00000080', justifyContent: 'flex-end' }}>
        <View style={[s.sheet, { maxHeight: '92%' }]}>
          <View style={[s.row, { marginBottom: 10 }]}>
            {step !== 'main' ? <TO onPress={back} style={{ width: 30 }}><I name="chevron-back" size={26} /></TO> : <View style={{ width: 30 }} />}
            <Text style={{ fontSize: 24, fontWeight: '600' }}>{titles[step]}</Text>
            <TO onPress={close} style={{ width: 30, alignItems: 'flex-end' }}><I name="close" size={26} /></TO>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {step === 'main' && (<View>
              {rows.map(([a, b2, fn]) => (
                <TO key={a} style={s.sheetRow} onPress={fn}><Text style={{ color: GR, fontSize: 16 }}>{a}</Text><View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ fontSize: 14 }}>{b2}  </Text><I name="chevron-forward" size={16} /></View></TO>))}
              <View style={s.sheetRow}><Text style={{ color: GR, fontSize: 16 }}>Subtotal</Text><Text style={{ fontSize: 14 }}>${sub.toFixed(2)}</Text></View>
              {c.promo > 0 && <View style={s.sheetRow}><Text style={{ color: GR, fontSize: 16 }}>Discount</Text><Text style={{ fontSize: 14, color: G }}>-${(sub * c.promo).toFixed(2)}</Text></View>}
              {dOpt.fee > 0 && <View style={s.sheetRow}><Text style={{ color: GR, fontSize: 16 }}>Delivery fee</Text><Text style={{ fontSize: 14 }}>${dOpt.fee.toFixed(2)}</Text></View>}
              <View style={s.sheetRow}><Text style={{ fontSize: 16, fontWeight: '700' }}>Total Cost</Text><Text style={{ fontSize: 16, fontWeight: '700' }}>${total.toFixed(2)}</Text></View>
              <Text style={{ fontSize: 12, color: GR, marginVertical: 18 }}>By placing an order you agree to our <Text style={{ color: D }}>Terms</Text> And <Text style={{ color: D }}>Conditions</Text></Text>
              {!!orderErr && <Text style={{ color: '#E2231A', marginBottom: 12 }}>{orderErr}</Text>}
              <Btn t={busy ? 'Placing order...' : 'Place Order'} onPress={placeOrder} />
            </View>)}
            {step === 'delivery' && DELIVERY.map((d) => (
              <TO key={d.id} style={s.sheetRow} onPress={() => { c.setDelivery(d.id); back(); }}>
                <RadioDot on={c.delivery === d.id} /><View style={{ flex: 1, marginLeft: 16 }}><Text style={{ fontSize: 16, fontWeight: '600' }}>{d.n}</Text><Text style={{ color: GR }}>{d.t}</Text></View>
                <Text style={{ fontSize: 16 }}>{d.fee ? `$${d.fee.toFixed(2)}` : 'Free'}</Text>
              </TO>))}
            {step === 'payment' && (<View>
              <TO style={s.sheetRow} onPress={() => { c.setPay('cash'); back(); }}><RadioDot on={c.pay === 'cash'} /><Text style={{ flex: 1, marginLeft: 16, fontSize: 16 }}>Cash on delivery</Text></TO>
              {c.cards.map((x) => (
                <TO key={x.id} style={s.sheetRow} onPress={() => { c.setPay(x.id); back(); }}>
                  <RadioDot on={c.pay === x.id} /><View style={{ flex: 1, marginLeft: 16 }}><Text style={{ fontSize: 16 }}>{x.brand} •••• {x.last4}</Text><Text style={{ color: GR }}>{x.holder} · {x.exp}</Text></View>
                  <TO onPress={() => c.removeCard(x.id)} hitSlop={10}><I name="trash-outline" size={20} color={GR} /></TO>
                </TO>))}
              <Btn t="Add New Card" style={{ marginTop: 24 }} onPress={() => leaveTo('AddCard')} />
            </View>)}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
function AddCard({ navigation }) {
  const { addCard } = useCart();
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="Add Card" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 25, paddingBottom: 60 }}>
        <CardForm onSave={(c) => { addCard(c); navigation.goBack(); }} onCancel={() => navigation.goBack()} />
      </ScrollView>
    </View>
  );
}
function Cart({ navigation }) {
  const { items, setItems, promo, delivery } = useCart();
  const [m, setM] = useState(false);
  const resume = useRef(false), focused = useIsFocused();
  useEffect(() => { if (focused && resume.current) { resume.current = false; setM(true); } }, [focused]);
  const fee = (DELIVERY.find((d) => d.id === delivery) || DELIVERY[0]).fee;
  const sub = items.reduce((a, i) => a + i.p * i.q, 0);
  const total = items.length ? sub * (1 - promo) + fee : 0;
  const upd = (id, d) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, q: Math.max(1, i.q + d) } : i)));
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="My Cart" left={null} />
      <FlatList data={items} keyExtractor={(i) => i.id} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 170 }}
        ListEmptyComponent={<Text style={{ textAlign: 'center', color: GR, marginTop: 80, fontSize: 16 }}>Your cart is empty</Text>}
        renderItem={({ item }) => (
          <View style={s.cartRow}>
            <Text style={{ fontSize: 50, width: 80 }}>{item.e}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.cn}>{item.n}</Text><Text style={s.cu}>{item.u}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                <TO style={s.qb} onPress={() => upd(item.id, -1)}><I name="remove" size={22} color={GR} /></TO>
                <Text style={{ width: 40, textAlign: 'center', fontSize: 16 }}>{item.q}</Text>
                <TO style={s.qb} onPress={() => upd(item.id, 1)}><I name="add" size={22} color={G} /></TO>
              </View>
            </View>
            <View style={{ alignItems: 'flex-end', justifyContent: 'space-between', height: 80 }}>
              <TO onPress={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}><I name="close" size={22} color={GR} /></TO>
              <Text style={s.price}>${(item.p * item.q).toFixed(2)}</Text>
            </View>
          </View>)} />
      {items.length > 0 && (
        <View style={{ position: 'absolute', left: 20, right: 20, bottom: 88 }}>
          <TO style={[s.btn, { flexDirection: 'row', justifyContent: 'center' }]} onPress={() => setM(true)}>
            <Text style={s.btnT}>Go to Checkout</Text>
            <View style={s.tot}><Text style={{ color: '#fff', fontSize: 12 }}>${total.toFixed(2)}</Text></View>
          </TO>
        </View>)}
      <Checkout visible={m} onClose={() => setM(false)} onLeave={() => { resume.current = true; }} sub={sub} navigation={navigation} />
    </View>
  );
}
function Fav({ navigation }) {
  const { add, favs } = useCart();
  const data = favs.map((id) => P[id]).filter(Boolean);
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="Favorurite" left={null} />
      <FlatList data={data} keyExtractor={(i) => i.id} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 170 }}
        ListEmptyComponent={<Text style={{ textAlign: 'center', color: GR, marginTop: 80, fontSize: 16, lineHeight: 24 }}>No favourites yet.{'\n'}Tap the heart on a product to add it here.</Text>}
        renderItem={({ item }) => (
          <TO onPress={() => navigation.navigate('Detail', { it: item })} style={[s.cartRow, { alignItems: 'center', paddingVertical: 16 }]}>
            <Text style={{ fontSize: 40, width: 60 }}>{item.e}</Text>
            <View style={{ flex: 1 }}><Text style={s.cn}>{item.n}</Text><Text style={s.cu}>{item.u}</Text></View>
            <Text style={[s.price, { marginRight: 10 }]}>${item.p.toFixed(2)}</Text><I name="chevron-forward" size={18} />
          </TO>)} />
      {data.length > 0 && <View style={{ position: 'absolute', left: 20, right: 20, bottom: 88 }}><Btn t="Add All To Cart" onPress={() => { data.forEach((i) => add(i, 1, true)); navigation.navigate('Cart'); }} /></View>}
    </View>
  );
}
function Account({ navigation }) {
  const { profile } = useCart();
  const rows = [['bag-handle-outline', 'Orders'], ['id-card-outline', 'My Details'], ['location-outline', 'Delivery Address'], ['card-outline', 'Payment Methods'], ['pricetag-outline', 'Promo Cord'], ['notifications-outline', 'Notefications'], ['help-circle-outline', 'Help'], ['alert-circle-outline', 'About']];
  return (
    <ScrollView style={s.fill} contentContainerStyle={{ paddingTop: 56, paddingBottom: 30 }}>
      <TO activeOpacity={0.7} onPress={() => navigation.navigate('AccountPage', { kind: 'My Details' })} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 18 }}>
        <View style={[s.ava, { backgroundColor: profile.bg }]}><Text style={{ fontSize: 30 }}>{profile.av}</Text></View>
        <View style={{ marginLeft: 16, flex: 1 }}><Text style={{ fontSize: 20, fontWeight: '700' }}>{profile.name}  <I name="pencil" size={14} color={G} /></Text><Text style={{ color: GR }}>{profile.email}</Text></View>
      </TO>
      {rows.map(([ic, t]) => (
        <TO key={t} style={s.acRow} onPress={() => navigation.navigate('AccountPage', { kind: t })}><I name={ic} size={22} /><Text style={{ flex: 1, marginLeft: 18, fontSize: 16, fontWeight: '600' }}>{t}</Text><I name="chevron-forward" size={18} /></TO>))}
      <TO style={s.logout} onPress={async () => { try { await api.logout(); } catch (e) { /* offline: still log out locally */ } await setToken(null); navigation.getParent().replace('Login'); }}><I name="log-out-outline" size={22} color={G} /><Text style={{ color: G, fontSize: 18, fontWeight: '600', flex: 1, textAlign: 'center', marginRight: 22 }}>Log Out</Text></TO>
    </ScrollView>
  );
}
const T = createBottomTabNavigator();
const Tabs = () => {
  const ic = { Shop: 'storefront-outline', Explore: 'search-outline', Cart: 'cart-outline', Favourite: 'heart-outline', Account: 'person-outline' };
  return (
    <T.Navigator screenOptions={({ route }) => ({ headerShown: false, tabBarActiveTintColor: G, tabBarInactiveTintColor: D,
      tabBarStyle: { height: 72, paddingTop: 8, paddingBottom: 12, borderTopLeftRadius: 18, borderTopRightRadius: 18, position: 'absolute' },
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600' }, tabBarIcon: ({ color }) => <I name={ic[route.name]} size={24} color={color} /> })}>
      <T.Screen name="Shop" component={Home} /><T.Screen name="Explore" component={Explore} /><T.Screen name="Cart" component={Cart} />
      <T.Screen name="Favourite" component={Fav} /><T.Screen name="Account" component={Account} />
    </T.Navigator>
  );
};

/* ---------- account pages ---------- */
function AccountPage({ navigation, route }) {
  const kind = route.params.kind;
  const { promoCode, applyPromo, removePromo, cards, pay, setPay, addCard, removeCard, profile, setProfile } = useCart();
  const [showForm, setShowForm] = useState(false), [pmOk, setPmOk] = useState(true);
  const [name, setName] = useState(profile.name), [email, setEmail] = useState(profile.email), [phone, setPhone] = useState(profile.phone);
  const [av, setAv] = useState(profile.av), [bg, setBg] = useState(profile.bg), [err, setErr] = useState(''), [saving, setSaving] = useState(false);
  const [addrs, setAddrs] = useState(['Dhaka, Banassre, Road 5', 'Almaty, Abay Ave 10']), [selA, setSelA] = useState(0), [newA, setNewA] = useState('');
  const [code, setCode] = useState(''), [msg, setMsg] = useState(promoCode ? `Promo ${promoCode} is active` : '');
  const [nt, setNt] = useState({ 'Order updates': true, 'Offers & promotions': true, 'New products': false });
  const [open, setOpen] = useState(-1);
  const faq = [['How fast is delivery?', 'We deliver groceries in as fast as one hour.'], ['How can I pay?', 'By card or cash on delivery.'], ['Can I cancel an order?', 'Yes, before it is handed to the courier.']];
  const [orders, setOrders] = useState([]), [ordLoading, setOrdLoading] = useState(kind === 'Orders'), [ordErr, setOrdErr] = useState('');
  const loadOrders = async () => {
    setOrdLoading(true); setOrdErr('');
    try { setOrders((await api.getOrders()).orders); } catch (x) { setOrdErr(x.message); } finally { setOrdLoading(false); }
  };
  useEffect(() => { if (kind === 'Orders') loadOrders(); }, [kind]);
  const Radio = RadioDot;
  let body = null;
  if (kind === 'Orders') {
    if (ordLoading) body = <Text style={{ textAlign: 'center', color: GR, marginTop: 60, fontSize: 16 }}>Loading orders...</Text>;
    else if (ordErr) body = (<View style={{ paddingHorizontal: 25, marginTop: 40 }}><Text style={{ color: '#E2231A', textAlign: 'center', marginBottom: 20 }}>{ordErr}</Text><Btn t="Try again" onPress={loadOrders} /></View>);
    else if (!orders.length) body = <Text style={{ textAlign: 'center', color: GR, marginTop: 60, fontSize: 16 }}>You have no orders yet</Text>;
    else body = orders.map((o) => (
      <TO key={o.id} style={s.acRow} onPress={() => o.status === 'Failed' && navigation.navigate('OrderFail')}>
        <View style={{ flex: 1 }}>
          <Text style={s.cn}>Order #{o.number}</Text>
          <Text style={s.cu}>{new Date(o.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} · {o.items.reduce((a, i) => a + i.q, 0)} items</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}><Text style={s.price}>${o.total.toFixed(2)}</Text><Text style={{ color: o.status === 'Failed' ? '#F3603F' : o.status === 'Processing' ? '#E5A500' : G, fontWeight: '600' }}>{o.status}</Text></View>
      </TO>));
  }
  if (kind === 'My Details') body = (<View style={{ paddingHorizontal: 25, paddingBottom: 40 }}>
    <View style={{ alignItems: 'center', marginTop: 10 }}>
      <View style={[s.ava, { width: 110, height: 110, borderRadius: 40, backgroundColor: bg }]}><Text style={{ fontSize: 60 }}>{av}</Text></View>
      <Text style={{ color: GR, marginTop: 10 }}>Choose your avatar</Text>
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 12 }}>
      {['🧑', '👩', '👨', '🧔', '👧', '👦', '🧓', '👵', '🦸', '🧙', '🐱', '🐶', '🦊', '🐼', '🐯', '🦁'].map((e) => (
        <TO key={e} onPress={() => setAv(e)} style={{ width: 52, height: 52, margin: 4, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: BG, borderWidth: 2, borderColor: av === e ? G : 'transparent' }}><Text style={{ fontSize: 28 }}>{e}</Text></TO>))}
    </View>
    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 14 }}>
      {['#BFE0F0', '#FDE8E4', '#E5F3EA', '#FDE598', '#F4EBF7', '#FEF1E4', '#E2E2E2'].map((c) => (
        <TO key={c} onPress={() => setBg(c)} style={{ width: 34, height: 34, borderRadius: 17, marginHorizontal: 5, backgroundColor: c, borderWidth: 3, borderColor: bg === c ? G : '#fff', elevation: 1 }} />))}
    </View>
    <Field label="Name" value={name} onChangeText={(x) => { setName(x); setErr(''); }} maxLength={30} />
    <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
    <Field label="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
    {!!err && <Text style={{ color: '#F3603F', marginTop: 12 }}>{err}</Text>}
    <Btn t={saving ? 'Saving…' : 'Save'} dis={saving} style={{ marginTop: 30 }} onPress={async () => {
      if (!name.trim()) { setErr('Name cannot be empty'); return; }
      setSaving(true);
      try {
        const { user } = await api.updateMe({ name: name.trim(), email: email.trim(), phone: phone.trim(), av, bg });
        setProfile(userToProfile(user)); navigation.goBack();
      } catch (x) { setErr(x.message); } finally { setSaving(false); }
    }} /></View>);
  if (kind === 'Delivery Address') body = (<View>
    {addrs.map((a, i) => (<TO key={a} style={s.acRow} onPress={() => setSelA(i)}><Radio on={selA === i} /><Text style={{ marginLeft: 16, fontSize: 16, flex: 1 }}>{a}</Text></TO>))}
    <View style={{ paddingHorizontal: 25 }}><Field label="New address" value={newA} onChangeText={setNewA} placeholder="Street, city" />
      <Btn t="Add Address" style={{ marginTop: 24 }} onPress={() => { if (newA.trim()) { setAddrs([...addrs, newA.trim()]); setSelA(addrs.length); setNewA(''); } }} /></View></View>);
  if (kind === 'Payment Methods') body = (<View>
    <TO style={s.acRow} onPress={() => setPay('cash')}><Radio on={pay === 'cash'} /><Text style={{ marginLeft: 16, fontSize: 16, flex: 1 }}>Cash on delivery</Text></TO>
    {cards.map((c) => (<TO key={c.id} style={s.acRow} onPress={() => setPay(c.id)}>
      <Radio on={pay === c.id} /><View style={{ flex: 1, marginLeft: 16 }}><Text style={{ fontSize: 16 }}>{c.brand} •••• {c.last4}</Text><Text style={{ color: GR }}>{c.holder} · {c.exp}</Text></View>
      <TO onPress={() => removeCard(c.id)} hitSlop={10}><I name="trash-outline" size={20} color={GR} /></TO></TO>))}
    <View style={{ paddingHorizontal: 25, paddingBottom: 40 }}>
      {showForm ? <View style={{ marginTop: 20 }}><CardForm onSave={(c) => { addCard(c); setShowForm(false); }} onCancel={() => setShowForm(false)} /></View>
        : <Btn t="Add New Card" style={{ marginTop: 24 }} onPress={() => setShowForm(true)} />}
    </View></View>);
  if (kind === 'Promo Cord') body = (<View style={{ paddingHorizontal: 25 }}>
    <Field label="Promo code" value={code} onChangeText={setCode} autoCapitalize="characters" placeholder="NECTAR10" />
    {!!msg && <Text style={{ marginTop: 14, color: pmOk ? G : '#F3603F', fontWeight: '600' }}>{msg}</Text>}
    <Text style={{ color: GR, marginTop: 12 }}>Try: NECTAR10, WELCOME20, FRESH15</Text>
    <Btn t="Apply" style={{ marginTop: 30 }} onPress={() => { const r = applyPromo(code); setMsg(r.msg); setPmOk(r.ok); }} />
    {!!promoCode && <Text style={{ textAlign: 'center', marginTop: 16, fontSize: 16, fontWeight: '600', color: '#F3603F' }} onPress={() => { removePromo(); setMsg('Promo removed'); setPmOk(true); setCode(''); }}>Remove {promoCode}</Text>}</View>);
  if (kind === 'Notefications') body = Object.keys(nt).map((k) => (<View key={k} style={s.acRow}><Text style={{ flex: 1, fontSize: 16 }}>{k}</Text><Switch value={nt[k]} onValueChange={(x) => setNt({ ...nt, [k]: x })} trackColor={{ true: G }} /></View>));
  if (kind === 'Help') body = faq.map(([q, a], i) => (<TO key={q} style={[s.acRow, { flexDirection: 'column', alignItems: 'stretch' }]} onPress={() => setOpen(open === i ? -1 : i)}>
    <View style={s.row}><Text style={{ fontSize: 16, fontWeight: '600', flex: 1 }}>{q}</Text><I name={open === i ? 'chevron-up' : 'chevron-down'} size={18} /></View>
    {open === i && <Text style={{ color: GR, marginTop: 8, lineHeight: 20 }}>{a}</Text>}</TO>));
  if (kind === 'About') body = (<View style={{ alignItems: 'center', padding: 30 }}><MCI name="carrot" size={64} color={G} /><Text style={{ fontSize: 28, fontWeight: '600', marginTop: 10 }}>nectar</Text><Text style={{ color: GR, marginTop: 6 }}>online groceries, v1.0.0</Text></View>);
  return (
    <View style={s.fill}>
      <Head nav={navigation} title={kind === 'Promo Cord' ? 'Promo Code' : kind === 'Notefications' ? 'Notifications' : kind} />
      <ScrollView keyboardShouldPersistTaps="handled">{body}</ScrollView>
    </View>
  );
}

/* ---------- detail / filters / results ---------- */
function Detail({ navigation, route }) {
  const it = route.params.it, [q, setQ] = useState(1);
  const [o, setO] = useState({ d: true, n: false, r: false });
  const { add, favs, toggleFav, ratings, setRating } = useCart();
  const fav = favs.includes(it.id), rating = ratings[it.id] === undefined ? 5 : ratings[it.id], nut = NUT[it.id];
  const tog = (k) => setO({ ...o, [k]: !o[k] });
  const share = async () => { try { await Share.share({ message: `${it.n} (${it.u.split(',')[0]}) for $${it.p.toFixed(2)} on nectar` }); } catch (e) { /* closed */ } };
  const Stars = ({ size, onPick }) => (
    <View style={{ flexDirection: 'row' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <TO key={n} disabled={!onPick} onPress={() => onPick && onPick(n)} hitSlop={4}><I name={n <= rating ? 'star' : 'star-outline'} size={size} color="#F3603F" style={{ marginRight: 2 }} /></TO>))}
    </View>
  );
  return (
    <ScrollView style={s.fill} contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
      <View style={{ backgroundColor: BG, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, height: 320, justifyContent: 'center', alignItems: 'center' }}>
        <View style={[s.head, { position: 'absolute', top: 40, left: 0, right: 0 }]}>
          <TO onPress={() => navigation.goBack()}><I name="chevron-back" size={26} /></TO>
          <TO onPress={share} hitSlop={8}><I name="share-outline" size={24} /></TO>
        </View>
        <Text style={{ fontSize: 150 }}>{it.e}</Text>
      </View>
      <View style={{ padding: 22 }}>
        <View style={s.row}><View><Text style={{ fontSize: 24, fontWeight: '700' }}>{it.n}</Text><Text style={{ color: GR, marginTop: 4 }}>{it.u}</Text></View>
          <TO onPress={() => toggleFav(it.id)} hitSlop={8}><I name={fav ? 'heart' : 'heart-outline'} size={26} color={fav ? '#F3603F' : GR} /></TO></View>
        <View style={[s.row, { marginTop: 22 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TO onPress={() => setQ(Math.max(1, q - 1))}><I name="remove" size={26} color={GR} /></TO>
            <View style={s.qBox}><Text style={{ fontSize: 16 }}>{q}</Text></View>
            <TO onPress={() => setQ(q + 1)}><I name="add" size={26} color={G} /></TO>
          </View>
          <Text style={{ fontSize: 24, fontWeight: '700' }}>${(it.p * q).toFixed(2)}</Text>
        </View>
        <View style={s.dRow}>
          <TO onPress={() => tog('d')} style={s.row}><Text style={s.dT}>Product Detail</Text><I name={o.d ? 'chevron-down' : 'chevron-forward'} size={18} /></TO>
          {o.d && <Text style={{ color: GR, fontSize: 12, lineHeight: 18, marginTop: 8 }}>{descOf(it)}</Text>}
        </View>
        <View style={s.dRow}>
          <TO onPress={() => tog('n')} style={s.row}>
            <Text style={s.dT}>Nutritions</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ backgroundColor: BG, borderRadius: 5, paddingHorizontal: 6, paddingVertical: 2, marginRight: 8 }}><Text style={{ fontSize: 10, color: GR }}>100gr</Text></View>
              <I name={o.n ? 'chevron-down' : 'chevron-forward'} size={18} />
            </View>
          </TO>
          {o.n && (nut ? (
            <View style={{ marginTop: 10 }}>
              {[['Calories', `${nut[0]} kcal`], ['Fat', `${nut[1]} g`], ['Carbs', `${nut[2]} g`], ['Protein', `${nut[3]} g`]].map(([a, b]) => (
                <View key={a} style={[s.row, { paddingVertical: 5 }]}><Text style={{ color: GR }}>{a}</Text><Text style={{ fontWeight: '600' }}>{b}</Text></View>))}
              <Text style={{ color: GR, fontSize: 11, marginTop: 4 }}>Approximate values per 100 g</Text>
            </View>
          ) : <Text style={{ color: GR, fontSize: 12, marginTop: 8 }}>Nutrition information is not available for this product.</Text>)}
        </View>
        <View style={[s.dRow, { borderBottomWidth: 0 }]}>
          <TO onPress={() => tog('r')} style={s.row}>
            <Text style={s.dT}>Review</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}><Stars size={14} /><I name={o.r ? 'chevron-down' : 'chevron-forward'} size={18} /></View>
          </TO>
          {o.r && (
            <View style={{ marginTop: 12, alignItems: 'center' }}>
              <Text style={{ color: GR, marginBottom: 8 }}>Tap a star to rate this product</Text>
              <Stars size={34} onPick={(n) => setRating(it.id, n)} />
            </View>)}
        </View>
        <Btn t="Add To Basket" style={{ marginTop: 8 }} onPress={() => { add(it, q, true); navigation.navigate('Main', { screen: 'Cart' }); }} />
      </View>
    </ScrollView>
  );
}
function Filters({ navigation }) {
  const { filters, setFilters } = useCart();
  const [cs, setCs] = useState(filters.cats), [bs, setBs] = useState(filters.brands);
  const tg = (arr, set, x) => set(arr.includes(x) ? arr.filter((y) => y !== x) : [...arr, x]);
  const Group = ({ title, items, sel, set }) => (<>
    <Text style={{ fontSize: 24, fontWeight: '600', marginTop: 20, marginBottom: 10 }}>{title}</Text>
    {items.map((x) => (
      <TO key={x} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10 }} onPress={() => tg(sel, set, x)}>
        <View style={[s.chk, sel.includes(x) && { backgroundColor: G, borderColor: G }]}>{sel.includes(x) && <I name="checkmark" size={16} color="#fff" />}</View>
        <Text style={{ marginLeft: 14, fontSize: 16, color: sel.includes(x) ? G : D }}>{x}</Text></TO>))}
  </>);
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="Filters" left="close" right={<TO onPress={() => { setCs([]); setBs([]); }}><Text style={{ color: G, fontWeight: '600' }}>Reset</Text></TO>} />
      <View style={{ flex: 1, backgroundColor: BG, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24 }}>
        <Group title="Categories" items={['Eggs', 'Noodles & Pasta', 'Chips & Crisps', 'Fast Food']} sel={cs} set={setCs} />
        <Group title="Brand" items={['Individual Collection', 'Cocola', 'Ifad', 'Kazi Farmas']} sel={bs} set={setBs} />
        <Btn t="Apply Filter" style={{ position: 'absolute', left: 24, right: 24, bottom: 30 }} onPress={() => { setFilters({ cats: cs, brands: bs }); navigation.goBack(); }} />
      </View>
    </View>
  );
}
function OrderOk({ navigation }) {
  return (
    <View style={[s.fill, { padding: 25, justifyContent: 'flex-end', paddingBottom: 50 }]}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View style={s.bigCheck}><I name="checkmark" size={80} color="#fff" /></View>
        <Text style={[s.big, { textAlign: 'center', marginTop: 50 }]}>Your Order has been{'\n'}accepted</Text>
        <Text style={{ color: GR, textAlign: 'center', marginTop: 14, lineHeight: 20 }}>Your items has been placcd and is on{'\n'}it’s way to being processed</Text>
      </View>
      <Btn t="Track Order" onPress={() => navigation.navigate('AccountPage', { kind: 'Orders' })} />
      <Text style={{ textAlign: 'center', marginTop: 24, fontSize: 16, fontWeight: '600' }} onPress={() => navigation.navigate('Main')}>Back to home</Text>
    </View>
  );
}
function OrderFail({ navigation }) {
  return (
    <View style={[s.fill, { backgroundColor: '#00000080', justifyContent: 'center', padding: 20 }]}>
      <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 22, alignItems: 'center' }}>
        <TO style={{ alignSelf: 'flex-start' }} onPress={() => navigation.goBack()}><I name="close" size={26} /></TO>
        <View style={{ width: 180, height: 180, borderRadius: 90, backgroundColor: '#E5F3EA', alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 90 }}>🛍️</Text></View>
        <Text style={[s.big, { marginTop: 24 }]}>Oops! Order Failed</Text>
        <Text style={{ color: GR, marginTop: 10, marginBottom: 30 }}>Something went tembly wrong.</Text>
        <Btn t="Please Try Again" style={{ alignSelf: 'stretch' }} onPress={() => navigation.goBack()} />
        <Text style={{ marginTop: 20, fontSize: 16, fontWeight: '600' }} onPress={() => navigation.navigate('Main')}>Back to home</Text>
      </View>
    </View>
  );
}

/* ---------- root ---------- */
const St = createNativeStackNavigator();
export default function App() {
  return (
    <CartProvider>
    <NavigationContainer ref={navRef}>
      <St.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#fff' } }}>
        <St.Screen name="Splash" component={Splash} />
        <St.Screen name="Onboarding" component={Onboarding} />
        <St.Screen name="SignIn" component={SignIn} />
        <St.Screen name="Number" component={Number_} />
        <St.Screen name="Verify" component={Verify} />
        <St.Screen name="Location" component={Location} />
        <St.Screen name="Login" component={Login} />
        <St.Screen name="Signup" component={Signup} />
        <St.Screen name="Forgot" component={Forgot} />
        <St.Screen name="Main" component={Tabs} />
        <St.Screen name="Detail" component={Detail} />
        <St.Screen name="Beverages" component={Beverages} />
        <St.Screen name="Search" component={Search} />
        <St.Screen name="Filters" component={Filters} />
        <St.Screen name="AccountPage" component={AccountPage} />
        <St.Screen name="AddCard" component={AddCard} />
        <St.Screen name="OrderOk" component={OrderOk} />
        <St.Screen name="OrderFail" component={OrderFail} options={{ presentation: 'transparentModal', contentStyle: { backgroundColor: 'transparent' } }} />
      </St.Navigator>
    </NavigationContainer>
    </CartProvider>
  );
}

const s = SS.create({
  fill: { flex: 1, backgroundColor: '#fff' },
  btn: { backgroundColor: G, height: 64, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  btnT: { color: '#fff', fontSize: 18, fontWeight: '600' },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 14 },
  headT: { fontSize: 20, fontWeight: '700' },
  big: { fontSize: 26, fontWeight: '600', color: D },
  lab: { color: GR, fontSize: 16 },
  inp: { fontSize: 18, borderBottomWidth: 1, borderColor: BR, paddingVertical: 10 },
  numRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: BR, paddingVertical: 14, marginTop: 20 },
  social: { height: 64, borderRadius: 19, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  socT: { color: '#fff', fontSize: 18, fontWeight: '600' },
  next: { width: 66, height: 66, borderRadius: 33, backgroundColor: G, alignItems: 'center', justifyContent: 'center' },
  sel: { borderBottomWidth: 1, borderColor: BR, paddingVertical: 12, flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: BG, borderRadius: 15, marginHorizontal: 20, marginTop: 20, paddingHorizontal: 15, height: 52 },
  banner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F3EA', borderRadius: 18, marginHorizontal: 20, marginTop: 18, padding: 20, height: 115 },
  sec: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 14, alignItems: 'center' },
  secT: { fontSize: 24, fontWeight: '600' }, see: { color: G, fontSize: 16, fontWeight: '600' },
  card: { borderWidth: 1, borderColor: BR, borderRadius: 18, padding: 14 },
  cn: { fontSize: 16, fontWeight: '700', color: D }, cu: { color: GR, marginTop: 4, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 18, fontWeight: '700', color: D },
  plus: { backgroundColor: G, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  pill: { flexDirection: 'row', alignItems: 'center', borderRadius: 18, padding: 16 },
  cat: { flex: 1, height: 190, borderWidth: 1, borderRadius: 18, alignItems: 'center', justifyContent: 'center', padding: 10 },
  cartRow: { flexDirection: 'row', paddingVertical: 20, borderBottomWidth: 1, borderColor: BR },
  qb: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, borderColor: BR, alignItems: 'center', justifyContent: 'center' },
  tot: { position: 'absolute', right: 16, backgroundColor: '#489E67', borderRadius: 5, paddingHorizontal: 6, paddingVertical: 2 },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 36 },
  sheetRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 18, borderTopWidth: 1, borderColor: BR },
  ava: { width: 62, height: 62, borderRadius: 24, backgroundColor: '#BFE0F0', alignItems: 'center', justifyContent: 'center' },
  acRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, paddingHorizontal: 20, borderTopWidth: 1, borderColor: BR },
  logout: { flexDirection: 'row', alignItems: 'center', backgroundColor: BG, borderRadius: 19, height: 64, marginHorizontal: 20, marginTop: 30, paddingHorizontal: 20 },
  qBox: { width: 46, height: 46, borderRadius: 17, borderWidth: 1, borderColor: BR, alignItems: 'center', justifyContent: 'center', marginHorizontal: 6 },
  dRow: { borderBottomWidth: 1, borderColor: BR, paddingVertical: 14 }, dT: { fontSize: 16, fontWeight: '600' },
  chk: { width: 24, height: 24, borderRadius: 8, borderWidth: 1.5, borderColor: BR, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  bigCheck: { width: 150, height: 150, borderRadius: 75, backgroundColor: G, alignItems: 'center', justifyContent: 'center' },
});