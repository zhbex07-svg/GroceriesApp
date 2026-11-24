import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { View, Text, TextInput, ScrollView, FlatList, TouchableOpacity as TO, StyleSheet as SS, Modal, Switch } from 'react-native';
import { NavigationContainer, useIsFocused } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons as I, MaterialCommunityIcons as MCI } from '@expo/vector-icons';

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
};
const L = (...k) => k.map((x) => P[x]);
const cats = [
  { n: 'Frash Fruits\n& Vegetable', e: '🧺', c: '#EEF7F1', b: '#CDE6D5', k: ['banana', 'apple', 'tomato', 'broccoli', 'carrot', 'potato', 'grapes', 'orangef', 'pepper', 'ginger'] },
  { n: 'Cooking Oil\n& Ghee', e: '🫒', c: '#FEF6ED', b: '#F8DFC3', k: ['olive', 'sunflower', 'ghee', 'coconut'] },
  { n: 'Meat & Fish', e: '🥩', c: '#FDE8E4', b: '#F6C6BD', k: ['beef', 'chicken', 'fish', 'shrimp', 'lamb', 'sausage'] },
  { n: 'Bakery & Snacks', e: '🥐', c: '#F4EBF7', b: '#E3CCEB', k: ['bread', 'croissant', 'cookies', 'donut', 'cake', 'pretzel'] },
  { n: 'Dairy & Eggs', e: '🥛', c: '#FFF8E5', b: '#FBE9B0', k: ['milk', 'cheese', 'butter', 'eggred', 'eggwhite', 'pasta'] },
  { n: 'Beverages', e: '🧃', c: '#EDF7FC', b: '#C5E4F3', k: ['coke', 'sprite', 'grape', 'orange', 'cola', 'pepsi'] },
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
  const add = (item, qty = 1) => setItems((prev) => {
    const found = prev.find((i) => i.id === item.id);
    if (found) return prev.map((i) => (i.id === item.id ? { ...i, q: i.q + qty } : i));
    return [...prev, { ...item, q: qty }];
  });
  return <CartCtx.Provider value={{ items, setItems, add, promo, promoCode, applyPromo, removePromo, cards, pay, setPay, addCard, removeCard, delivery, setDelivery, profile, setProfile }}>{children}</CartCtx.Provider>;
}

/* ---------- small components ---------- */
const Btn = ({ t, onPress, style, tc }) => (
  <TO style={[s.btn, style]} onPress={onPress}><Text style={[s.btnT, tc && { color: tc }]}>{t}</Text></TO>
);
const Plus = ({ onPress, size = 46 }) => (
  <TO onPress={onPress} style={[s.plus, { width: size, height: size }]}><I name="add" size={size * 0.5} color="#fff" /></TO>
);
const Head = ({ nav, title, right, left = 'chevron-back', onLeft }) => (
  <View style={s.head}>
    <TO onPress={onLeft || (() => nav.goBack())} style={{ width: 40 }}>{left && <I name={left} size={26} color={D} />}</TO>
    <Text style={s.headT}>{title}</Text>
    <View style={{ width: 40, alignItems: 'flex-end' }}>{right}</View>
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
  useEffect(() => { const t = setTimeout(() => navigation.replace('Onboarding'), 2500); return () => clearTimeout(t); }, []);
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
function Number_({ navigation }) {
  const [v, setV] = useState('+7');
  const [manual, setManual] = useState(null);
  const [open, setOpen] = useState(false);
  const country = detectCountry(v, manual);
  const onText = (x) => setV('+' + x.replace(/\D/g, ''));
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
          <TextInput autoFocus keyboardType="phone-pad" value={v} onChangeText={onText} style={{ marginLeft: 12, fontSize: 18, flex: 1 }} />
        </View>
        {country && <Text style={{ color: GR, marginTop: 8 }}>{country.n}</Text>}
      </View>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, backgroundColor: '#00000080', justifyContent: 'flex-end' }}>
          <View style={[s.sheet, { maxHeight: '70%' }]}>
            <View style={[s.row, { marginBottom: 6 }]}><Text style={{ fontSize: 22, fontWeight: '600' }}>Select country</Text><TO onPress={() => setOpen(false)}><I name="close" size={26} /></TO></View>
            <ScrollView>
              {COUNTRIES.map((x) => (
                <TO key={x.c} style={s.sheetRow} onPress={() => { setManual(x.c); setV(x.d); setOpen(false); }}>
                  <Text style={{ fontSize: 26 }}>{x.f}</Text>
                  <Text style={{ flex: 1, marginLeft: 14, fontSize: 16 }}>{x.n}</Text>
                  <Text style={{ color: GR, fontSize: 16 }}>{x.d}</Text>
                </TO>))}
            </ScrollView>
          </View>
        </View>
      </Modal>
      <View style={{ position: 'absolute', right: 25, bottom: 40 }}><Next onPress={() => navigation.navigate('Verify')} /></View>
    </View>
  );
}
function Verify({ navigation }) {
  const [c, setC] = useState('');
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="" />
      <View style={{ padding: 25 }}>
        <Text style={s.big}>Enter your 4-digit code</Text>
        <Text style={[s.lab, { marginTop: 30 }]}>Code</Text>
        <TextInput autoFocus maxLength={4} keyboardType="number-pad" value={c} onChangeText={setC} placeholder="- - - -" placeholderTextColor={D}
          style={[s.numRow, { fontSize: 18, letterSpacing: 6, marginTop: 8, paddingVertical: 12 }]} />
      </View>
      <View style={{ position: 'absolute', left: 25, right: 25, bottom: 40, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: G, fontSize: 18 }}>Resend Code</Text><Next onPress={() => navigation.navigate('Location')} />
      </View>
    </View>
  );
}
function Location({ navigation }) {
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="" />
      <View style={{ flex: 1, justifyContent: 'center', padding: 25 }}>
        <Text style={{ fontSize: 80, textAlign: 'center' }}>📍</Text>
        <Text style={[s.big, { textAlign: 'center', marginTop: 20 }]}>Select Your Location</Text>
        <Text style={{ textAlign: 'center', color: GR, marginTop: 14, marginBottom: 50, lineHeight: 20 }}>Swithch on your location to stay in tune with{'\n'}what’s happening in your area</Text>
        <Text style={s.lab}>Your Zone</Text>
        <View style={s.sel}><Text style={{ fontSize: 18 }}>Banasree</Text><I name="chevron-down" size={20} color={D} /></View>
        <Text style={[s.lab, { marginTop: 28 }]}>Your Area</Text>
        <View style={s.sel}><Text style={{ fontSize: 18, color: GR }}>Types of your area</Text><I name="chevron-down" size={20} color={D} /></View>
        <Btn t="Submit" style={{ marginTop: 40 }} onPress={() => navigation.navigate('Login')} />
      </View>
    </View>
  );
}
function Login({ navigation }) {
  const [sh, setSh] = useState(false);
  return (
    <View style={[s.fill, { padding: 25 }]}>
      <View style={{ alignItems: 'center', marginTop: 70 }}><Carrot /></View>
      <Text style={[s.big, { marginTop: 60 }]}>Loging</Text>
      <Text style={{ color: GR, fontSize: 16, marginTop: 10 }}>Enter your emails and password</Text>
      <Field label="Email" defaultValue="imshuvo97@gmail.com" />
      <Field label="Password" secureTextEntry={!sh} defaultValue="12345678" />
      <TO onPress={() => setSh(!sh)} style={{ position: 'absolute', right: 25, top: 355 }}><I name={sh ? 'eye-outline' : 'eye-off-outline'} size={22} color={GR} /></TO>
      <Text style={{ textAlign: 'right', marginTop: 16 }}>Forgot Password?</Text>
      <Btn t="Log In" style={{ marginTop: 26 }} onPress={() => navigation.replace('Main')} />
      <Text style={{ textAlign: 'center', marginTop: 24 }}>Don’t have an account? <Text style={{ color: G }} onPress={() => navigation.navigate('Signup')}>Signup</Text></Text>
    </View>
  );
}
function Signup({ navigation }) {
  return (
    <View style={[s.fill, { padding: 25 }]}>
      <View style={{ alignItems: 'center', marginTop: 70 }}><Carrot /></View>
      <Text style={[s.big, { marginTop: 40 }]}>Sign Up</Text>
      <Text style={{ color: GR, fontSize: 16, marginTop: 10 }}>Enter your credentials to continue</Text>
      <Field label="Username" defaultValue="Afsar Hossen" />
      <Field label="Email" defaultValue="imshuvo97@gmail.com" />
      <Field label="Password" secureTextEntry defaultValue="12345678" />
      <Text style={{ color: GR, marginTop: 18, lineHeight: 20 }}>By continuing you agree to our <Text style={{ color: G }}>Terms of Service</Text> and <Text style={{ color: G }}>Privacy Policy.</Text></Text>
      <Btn t="Sing Up" style={{ marginTop: 22 }} onPress={() => navigation.replace('Main')} />
      <Text style={{ textAlign: 'center', marginTop: 20 }}>Already have an account? <Text style={{ color: G }} onPress={() => navigation.navigate('Login')}>Signup</Text></Text>
    </View>
  );
}

/* ---------- main tabs ---------- */
function Home({ navigation }) {
  return (
    <ScrollView style={s.fill} nestedScrollEnabled directionalLockEnabled contentContainerStyle={{ paddingTop: 54, paddingBottom: 110 }}>
      <View style={{ alignItems: 'center' }}><Carrot size={30} />
        <View style={{ flexDirection: 'row', marginTop: 4 }}><I name="location-sharp" size={18} color={GR} /><Text style={{ fontSize: 17, fontWeight: '600', marginLeft: 4 }}>Dhaka, Banassre</Text></View>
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
function Beverages({ navigation, route }) {
  const { title = 'Beverages', keys = ['coke', 'sprite', 'grape', 'orange', 'cola', 'pepsi'] } = route.params || {};
  return (<View style={s.fill}><Head nav={navigation} title={title} right={<TO onPress={() => navigation.navigate('Filters')}><I name="options-outline" size={24} /></TO>} />
    <Grid data={L(...keys)} nav={navigation} /></View>);
}
function Search({ navigation }) {
  const [q, setQ] = useState('');
  const catOf = {};
  cats.forEach((c) => c.k.forEach((k) => { catOf[k] = (catOf[k] || '') + ' ' + c.n.replace('\n', ' '); }));
  const w = q.trim().toLowerCase();
  const res = Object.values(P).filter((i) => !w || `${i.n} ${i.id} ${catOf[i.id] || ''}`.toLowerCase().includes(w));
  return (
    <View style={[s.fill, { paddingTop: 50 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }}>
        <TO onPress={() => navigation.goBack()} style={{ paddingRight: 10, paddingVertical: 8 }}><I name="chevron-back" size={26} color={D} /></TO>
        <View style={[s.search, { flex: 1, marginHorizontal: 0, marginTop: 0 }]}><I name="search" size={20} />
          <TextInput autoFocus value={q} onChangeText={setQ} placeholder="Search Store" placeholderTextColor={GR} style={{ flex: 1, marginLeft: 10 }} />
          {!!q && <TO onPress={() => setQ('')}><I name="close-circle" size={18} color={GR} /></TO>}</View>
        <TO onPress={() => navigation.navigate('Filters')} style={{ marginLeft: 14 }}><I name="options-outline" size={24} /></TO>
      </View>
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
  const dOpt = DELIVERY.find((d) => d.id === c.delivery) || DELIVERY[0];
  const total = sub * (1 - c.promo) + dOpt.fee;
  const card = c.cards.find((x) => x.id === c.pay);
  const payLabel = card ? `${card.brand} •••• ${card.last4}` : 'Cash on delivery';
  const close = () => { setStep('main'); onClose(); };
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
              <Btn t="Place Order" onPress={() => { if (!sub) return; c.setItems([]); c.removePromo(); close(); navigation.navigate('OrderOk'); }} />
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
  const { add } = useCart();
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="Favorurite" left={null} />
      <FlatList data={L('sprite', 'coke', 'grape', 'cola', 'pepsi')} keyExtractor={(i) => i.id} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 170 }}
        renderItem={({ item }) => (
          <TO onPress={() => navigation.navigate('Detail', { it: item })} style={[s.cartRow, { alignItems: 'center', paddingVertical: 16 }]}>
            <Text style={{ fontSize: 40, width: 60 }}>{item.e}</Text>
            <View style={{ flex: 1 }}><Text style={s.cn}>{item.n}</Text><Text style={s.cu}>{item.u}</Text></View>
            <Text style={[s.price, { marginRight: 10 }]}>${item.p.toFixed(2)}</Text><I name="chevron-forward" size={18} />
          </TO>)} />
      <View style={{ position: 'absolute', left: 20, right: 20, bottom: 88 }}><Btn t="Add All To Cart" onPress={() => { L('sprite', 'coke', 'grape', 'cola', 'pepsi').forEach((i) => add(i, 1)); navigation.navigate('Cart'); }} /></View>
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
      <TO style={s.logout} onPress={() => navigation.getParent().replace('Login')}><I name="log-out-outline" size={22} color={G} /><Text style={{ color: G, fontSize: 18, fontWeight: '600', flex: 1, textAlign: 'center', marginRight: 22 }}>Log Out</Text></TO>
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
  const [av, setAv] = useState(profile.av), [bg, setBg] = useState(profile.bg), [err, setErr] = useState('');
  const [addrs, setAddrs] = useState(['Dhaka, Banassre, Road 5', 'Almaty, Abay Ave 10']), [selA, setSelA] = useState(0), [newA, setNewA] = useState('');
  const [code, setCode] = useState(''), [msg, setMsg] = useState(promoCode ? `Promo ${promoCode} is active` : '');
  const [nt, setNt] = useState({ 'Order updates': true, 'Offers & promotions': true, 'New products': false });
  const [open, setOpen] = useState(-1);
  const faq = [['How fast is delivery?', 'We deliver groceries in as fast as one hour.'], ['How can I pay?', 'By card or cash on delivery.'], ['Can I cancel an order?', 'Yes, before it is handed to the courier.']];
  const orders = [['#10234', '23 Nov 2026', 18.97, 'Delivered'], ['#10198', '15 Nov 2026', 42.5, 'Delivered'], ['#10177', '09 Nov 2026', 12.3, 'Failed']];
  const Radio = RadioDot;
  let body = null;
  if (kind === 'Orders') body = orders.map(([id, d, tt, st]) => (
    <TO key={id} style={s.acRow} onPress={() => st === 'Failed' && navigation.navigate('OrderFail')}>
      <View style={{ flex: 1 }}><Text style={s.cn}>Order {id}</Text><Text style={s.cu}>{d}</Text></View>
      <View style={{ alignItems: 'flex-end' }}><Text style={s.price}>${tt.toFixed(2)}</Text><Text style={{ color: st === 'Failed' ? '#F3603F' : G, fontWeight: '600' }}>{st}</Text></View>
    </TO>));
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
    <Btn t="Save" style={{ marginTop: 30 }} onPress={() => {
      if (!name.trim()) { setErr('Name cannot be empty'); return; }
      setProfile({ name: name.trim(), email: email.trim(), phone: phone.trim(), av, bg }); navigation.goBack();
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
  const it = route.params.it, [q, setQ] = useState(1), [fav, setFav] = useState(false);
  const { add } = useCart();
  return (
    <View style={s.fill}>
      <View style={{ backgroundColor: BG, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, height: 320, justifyContent: 'center', alignItems: 'center' }}>
        <View style={[s.head, { position: 'absolute', top: 40, left: 0, right: 0 }]}><TO onPress={() => navigation.goBack()}><I name="chevron-back" size={26} /></TO><I name="share-outline" size={24} /></View>
        <Text style={{ fontSize: 150 }}>{it.e}</Text>
      </View>
      <View style={{ padding: 22 }}>
        <View style={s.row}><View><Text style={{ fontSize: 24, fontWeight: '700' }}>{it.n}</Text><Text style={{ color: GR, marginTop: 4 }}>{it.u}</Text></View>
          <TO onPress={() => setFav(!fav)}><I name={fav ? 'heart' : 'heart-outline'} size={26} color={fav ? '#F3603F' : GR} /></TO></View>
        <View style={[s.row, { marginTop: 22 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TO onPress={() => setQ(Math.max(1, q - 1))}><I name="remove" size={26} color={GR} /></TO>
            <View style={s.qBox}><Text style={{ fontSize: 16 }}>{q}</Text></View>
            <TO onPress={() => setQ(q + 1)}><I name="add" size={26} color={G} /></TO>
          </View>
          <Text style={{ fontSize: 24, fontWeight: '700' }}>${(it.p * q).toFixed(2)}</Text>
        </View>
        <View style={s.dRow}><View style={s.row}><Text style={s.dT}>Product Detail</Text><I name="chevron-down" size={18} /></View>
          <Text style={{ color: GR, fontSize: 12, lineHeight: 18, marginTop: 8 }}>Apples Are Nutritious. Apples May Be Good For Weight Loss. Apples May Be Good For Your Heart. As Part Of A Healtful And Varied Diet.</Text></View>
        <View style={[s.dRow, s.row]}><Text style={s.dT}>Nutritions</Text><I name="chevron-forward" size={18} /></View>
        <View style={[s.dRow, s.row, { borderBottomWidth: 0 }]}><Text style={s.dT}>Review</Text><Text style={{ color: '#F3603F', letterSpacing: 2 }}>★★★★★ ›</Text></View>
        <Btn t="Add To Basket" style={{ marginTop: 8 }} onPress={() => { add(it, q); navigation.navigate('Main', { screen: 'Cart' }); }} />
      </View>
    </View>
  );
}
function Filters({ navigation }) {
  const [sel, setSel] = useState({ Eggs: 1, Cocola: 1 });
  const Group = ({ title, items }) => (<>
    <Text style={{ fontSize: 24, fontWeight: '600', marginTop: 20, marginBottom: 10 }}>{title}</Text>
    {items.map((x) => (
      <TO key={x} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10 }} onPress={() => setSel({ ...sel, [x]: !sel[x] })}>
        <View style={[s.chk, sel[x] && { backgroundColor: G, borderColor: G }]}>{sel[x] && <I name="checkmark" size={16} color="#fff" />}</View>
        <Text style={{ marginLeft: 14, fontSize: 16, color: sel[x] ? G : D }}>{x}</Text></TO>))}
  </>);
  return (
    <View style={s.fill}>
      <Head nav={navigation} title="Filters" left="close" />
      <View style={{ flex: 1, backgroundColor: BG, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24 }}>
        <Group title="Categories" items={['Eggs', 'Noodles & Pasta', 'Chips & Crisps', 'Fast Food']} />
        <Group title="Brand" items={['Individual Collection', 'Cocola', 'Ifad', 'Kazi Farmas']} />
        <Btn t="Apply Filter" style={{ position: 'absolute', left: 24, right: 24, bottom: 30 }} onPress={() => navigation.goBack()} />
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
      <Btn t="Track Order" onPress={() => navigation.navigate('Main')} />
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
    <NavigationContainer>
      <St.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#fff' } }}>
        <St.Screen name="Splash" component={Splash} />
        <St.Screen name="Onboarding" component={Onboarding} />
        <St.Screen name="SignIn" component={SignIn} />
        <St.Screen name="Number" component={Number_} />
        <St.Screen name="Verify" component={Verify} />
        <St.Screen name="Location" component={Location} />
        <St.Screen name="Login" component={Login} />
        <St.Screen name="Signup" component={Signup} />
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