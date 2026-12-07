import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

// Where the server (GroceriesApp/server) runs.
// - Android emulator: 10.0.2.2 is the computer itself.
// - iOS simulator: localhost works.
// - Real phone (Expo Go): put your computer's Wi-Fi IP here, e.g. '192.168.1.5'. Phone and computer must be on the same Wi-Fi.
const LAN_IP = 'localhost';
const HOST = LAN_IP || (Platform.OS === 'android' ? '10.0.2.2' : 'localhost');
export const BASE_URL = `http://${HOST}:4000/api`;

const KEY = 'auth_token';
let token = null;

export const setToken = async (t) => {
  token = t;
  if (t) await SecureStore.setItemAsync(KEY, t);
  else await SecureStore.deleteItemAsync(KEY);
};
export const loadToken = async () => {
  token = await SecureStore.getItemAsync(KEY);
  return token;
};

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(BASE_URL + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(auth && token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || 'Something went wrong');
      err.status = res.status;
      err.fields = data.fields;
      throw err;
    }
    return data;
  } catch (e) {
    if (e.status) throw e;
    const err = new Error('Cannot reach the server. Make sure it is running and the address in api.js is correct.');
    err.network = true;
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  register: ({ name, email, password }) => request('/auth/register', { method: 'POST', body: { name, email, password } }),
  login: ({ email, password }) => request('/auth/login', { method: 'POST', body: { email, password } }),
  me: () => request('/auth/me', { auth: true }),
  updateMe: (patch) => request('/auth/me', { method: 'PATCH', body: patch, auth: true }),
  logout: () => request('/auth/logout', { method: 'POST', auth: true }),
  createOrder: (payload) => request('/orders', { method: 'POST', body: payload, auth: true }),
  getOrders: () => request('/orders', { auth: true }),
  forgot: (email) => request('/auth/forgot', { method: 'POST', body: { email } }),
};