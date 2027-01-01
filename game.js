'use strict';
/* =====================================================================
   LOMBARD „POD ZASTAW” – prototyp
   Czysty JavaScript + Canvas, bez instalacji. Otwórz index.html.
   ===================================================================== */

/* ---------- Narzędzia ---------- */
const W = 320, H = 180;
const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const zl = n => (LANG === 'en' ? '$' + Math.round(n).toLocaleString('en-US') : Math.round(n).toLocaleString('pl-PL') + ' zł');
const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (o[k] !== undefined ? o[k] : m));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
let LANG = 'pl';
const EN_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const EN_SEASONS = { lato: 'Summer', jesien: 'Autumn', zima: 'Winter', wiosna: 'Spring' };
const EN_WEATHER = { 'słońce': 'sun', 'upał': 'heatwave', 'deszcz': 'rain', 'pochmurno': 'cloudy', 'wiatr': 'wind', 'śnieg': 'snow', 'mróz': 'frost' };
const EN_ITEMS = {
  telefon: 'Smartphone', laptop: 'Laptop', pad: 'Controller', sluchawki: 'Headphones', aparat: 'Digital camera',
  zegarek: 'Watch', zegarekSportowy: 'Sports watch', zegarekElegancki: 'Dress watch', zegarekZwykly: 'Simple watch',
  wiertarka: 'Drill', szlifierka: 'Angle grinder', spawarka: 'Welder', mlotek: 'Hammer', klucze: 'Wrench set', wiertla: 'Drill bit set',
  grzejnik: 'Oil heater', wentylator: 'Fan', krasnal: 'Garden gnome', konsola: 'Console', wedka: 'Fishing rod', sanki: 'Sled', gitara: 'Guitar',
  lancuszek: 'Gold chain', pierscionek: 'Gold ring', bransoletka: 'Gold bracelet', moneta: 'Old coin',
  tablet: 'Tablet', glosnik: 'Bluetooth speaker', telewizor: 'TV', mikrofala: 'Microwave', ekspres: 'Coffee maker', odkurzacz: 'Vacuum cleaner',
  hulajnoga: 'Electric scooter', narty: 'Skis',
  srebrneKolczyki: 'Silver earrings', srebrnyWisiorek: 'Silver pendant', srebrnyLancuszek: 'Silver chain',
  karty: 'Playing cards', zapalniczka: 'Lighter', otwieracz: 'Old bottle opener'
};
const EN_PHRASES = [
  ['Otwieramy!', 'Open shop!'], ['Podnieś okienko', 'Open window'], ['Zamknij dzień', 'Close day'],
  ['Obejrzyj przedmiot', 'Inspect item'], ['Obejrzyj:', 'Inspect:'], ['Wytknij ustalenia', 'Point out defects'],
  ['Pożyczę tyle', 'Offer loan'], ['Dam tyle', 'Offer cash'], ['Przyjmij', 'Accept'], ['Cichy alarm', 'Silent alarm'], ['Odmów', 'Refuse'],
  ['Sprzedam za tyle', 'Sell for this'], ['Pokaż coś innego', 'Show something else'], ['Nie sprzedam', 'No deal'],
  ['Nie mam nic takiego', 'Nothing like that'], ['Nie mam drobnych', 'No spare change'], ['Daj ', 'Give '],
  ['Dobra, szefie', 'Got it, boss'], ['Znajdź i wydaj przedmiot', 'Find & hand over item'],
  ['Dzień dobry.', 'Hello.'], ['Dzień dobry,', 'Hello,'], ['Witam,', 'Hello,'], ['No dzień dobry,', 'Good day,'],
  ['Szefie,', 'Boss,'], ['Kierowniku,', 'Chief,'], ['Prezesie,', 'Boss,'], ['Panie,', 'Mister,'],
  ['Nówka sztuka, nie śmigana!', 'Brand new, never used!'], ['Stan idealny, panie, jak z fabryki.', 'Mint condition, straight from the factory.'],
  ['Ani jednej rysy, mówię panu.', 'Not a single scratch, I swear.'], ['Leżało w szufladzie, nic nie ruszane.', 'Been sitting in a drawer untouched.'],
  ['Chcę to zastawić na tydzień. Myślałem o', 'I want to pawn this for a week. Thinking'],
  ['Chcę to sprzedać. Myślałem o', 'I want to sell this. Thinking'],
  ['Dorzucam do kompletu:', 'Throwing in as a set:'],
  ['Dobra, bierz pan. Ubijamy.', 'Deal, take it.'], ['Zgoda, niech stracę.', 'Fine, deal.'],
  ['Dobra, biorę!', 'Great, I\'ll take it!'], ['Super, żona się ucieszy.', 'Awesome, my wife will love it.'],
  ['Interes życia, dziękuję!', 'Deal of a lifetime, thanks!'],
  ['Nie, dziękuję. Nie biorę.', 'No, thanks. I\'ll pass.'], ['No to nie. Łaska bez łaski.', 'Fine then, your loss.'],
  ['Idę do konkurencji!', 'I\'m going to the competition!'], ['Złodziejstwo w biały dzień! Do widzenia!', 'Daylight robbery! Goodbye!'],
  ['Ktoś stoi przy okienku.', 'Someone is at the window.'], ['Otwierasz lombard.', 'You open the pawn shop.'],
  ['Wybiła 17:00. Zamykasz lombard.', 'It\'s 5:00 PM. Closing the shop.'],
  ['Dzień dobry. Szukam:', 'Hello. I\'m looking for:'], ['Macie coś takiego? Albo coś podobnego?', 'Got anything like that? Or similar?'],
  ['ZASTAW do niedzieli', 'PAWN until Sunday'], ['SKUP', 'BUY'], ['SPRZEDAŻ', 'SALE'],
  ['klient chce:', 'wants:'], ['nastrój:', 'mood:'], ['metka', 'tag'], ['klient daje:', 'offers:'],
  ['TWÓJ KOSZT:', 'YOUR COST:'], ['MIN. SZEFA:', 'BOSS MIN:'], ['PROŚBA O DROBNE', 'BEGGING FOR CHANGE'],
  ['WYKUP', 'REDEEM'], ['pożyczono', 'loaned'], ['do oddania', 'to repay'],
  ['Oględziny:', 'Inspection:'], ['Ustalenia:', 'Findings:'], ['— nic jeszcze —', '— nothing yet —'],
  ['Obróć', 'Rotate'], ['Test kwasem', 'Acid test'], ['Połóż na wadze', 'Weigh it'],
  ['Bóg zapłać, szefie!', 'Bless you, boss!'], ['Dzięki kierowniku, kiedyś się odwdzięczę!', 'Thanks chief, I\'ll repay you someday!'],
  ['Ech, trudno... pójdę pod Żabkę.', 'Oh well... back to the corner store.'],
  ['Panie kierowniku,', 'Chief,'], ['klient nie kupił', 'no deal'], ['pobudzony', 'caffeinated'], ['zmęczony', 'tired'],
  ['rysa', 'scratch'], ['pęknięcie', 'crack'], ['odprysk', 'chip'], ['plama / rdza', 'stain / rust'],
  ['*Trzask drzwi* Przyjechał szef.', '*Door slams* The boss is here.'],
  ['*Puk, puk*', '*Knock, knock*'],
  ['przód', 'front'], ['tył', 'back'], ['karton', 'box'], ['Waga:', 'Weight:']
];
const tr = (pl, en) => (LANG === 'en' ? en : pl);
function trStr(s) {
  if (LANG !== 'en' || !s) return s;
  let out = String(s);
  for (const [k, v] of Object.entries(EN_ITEMS)) {
    const plName = ITEMS[k] && ITEMS[k].name;
    if (plName) out = out.replaceAll(plName, v).replaceAll(plName.toLowerCase(), v.toLowerCase());
  }
  for (const [pl, en] of EN_PHRASES) out = out.replaceAll(pl, en);
  return out;
}
const dayLabel = d => (LANG === 'en' ? EN_DAYS[d % 7] + ' (wk. ' + (Math.floor(d / 7) + 1) + ')' : DAYS[d % 7] + ' (tydz. ' + (Math.floor(d / 7) + 1) + ')');
let UID = 1;

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp((n >> 16) + amt, 0, 255), g = clamp(((n >> 8) & 255) + amt, 0, 255), b = clamp((n & 255) + amt, 0, 255);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}
function mix(a, b, t) {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const f = s => [(s >> 16) & 255, (s >> 8) & 255, s & 255];
  const x = f(A), y = f(B);
  return 'rgb(' + x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',') + ')';
}

/* ---------- Piksele ---------- */
const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const P = (g, x, y, c) => R(g, x, y, 1, 1, c);
function C(g, cx, cy, r, c) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r) P(g, cx + x, cy + y, c); }
function RING(g, cx, cy, r1, r2, c) { for (let y = -r2; y <= r2; y++) for (let x = -r2; x <= r2; x++) { const d = x * x + y * y; if (d <= r2 * r2 + r2 && d >= r1 * r1) P(g, cx + x, cy + y, c); } }

/* ---------- Dźwięk (proste „bipy” przy mówieniu) ---------- */
let AC = null;
function blip(n, pitch) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    for (let i = 0; i < n; i++) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'square'; o.frequency.value = pitch + Math.random() * 60;
      g.gain.value = 0.025;
      o.connect(g); g.connect(AC.destination);
      const t = AC.currentTime + i * 0.07;
      o.start(t); o.stop(t + 0.04);
    }
  } catch (e) { /* brak audio – trudno */ }
}

/* =====================================================================
   PRZEDMIOTY
   ===================================================================== */
const ITEMS = {
  telefon: {
    name: 'Smartfon', cat: 'elektronika',
    models: [['Ajfon 11', 1700], ['Samsong Galaksi A52', 1000], ['Ksiaomi Redmi 9', 550], ['Szajomi A2 Lite', 280], ['Alkatel 1B', 190], ['Nokja 3310', 120]],
    surf: { front: [[10, 5, 12, 20]], back: [[10, 10, 12, 17]] },
    draw(g, s) {
      if (s === 'front') { R(g, 9, 3, 14, 26, '#1a1a1a'); R(g, 10, 5, 12, 20, '#1f3a55'); R(g, 11, 6, 4, 7, '#2e5070'); R(g, 14, 4, 4, 1, '#3a3a3a'); R(g, 15, 26, 2, 2, '#333333'); }
      else { R(g, 9, 3, 14, 26, '#2a2a33'); R(g, 10, 4, 12, 24, '#3c3c4a'); R(g, 11, 5, 4, 4, '#151515'); P(g, 12, 6, '#556677'); R(g, 15, 16, 2, 3, '#8a8a9a'); }
    }
  },
  laptop: {
    name: 'Laptop', cat: 'elektronika',
    models: [['MakBuk Air', 3800], ['Lenowo IdeaPad 3', 1900], ['Azus VivoBuk', 1500], ['Dell Latitjud (poleasingowy)', 900]],
    surf: { front: [[5, 4, 22, 14], [4, 21, 24, 5]], back: [[5, 7, 22, 16]] },
    draw(g, s) {
      if (s === 'front') {
        R(g, 4, 3, 24, 17, '#2b2b2b'); R(g, 5, 4, 22, 14, '#14324a'); R(g, 6, 5, 6, 4, '#1e4664');
        R(g, 3, 20, 26, 7, '#a6a6a6'); for (let y = 21; y < 25; y += 2) for (let x = 5; x < 27; x += 2) P(g, x, y, '#7a7a7a'); R(g, 12, 25, 8, 1, '#8a8a8a');
      } else { R(g, 4, 6, 24, 18, '#9a9a9a'); R(g, 5, 7, 22, 16, '#b0b0b0'); C(g, 16, 15, 2, '#d8d8d8'); R(g, 4, 24, 24, 2, '#7d7d7d'); }
    }
  },
  pad: {
    name: 'Pad do konsoli', cat: 'elektronika',
    models: [['PadStation 5', 300], ['Iksboks Pad', 230], ['Pad noname z bazaru', 40]],
    surf: { front: [[6, 12, 20, 6]], back: [[6, 12, 20, 6]] },
    draw(g, s) {
      const b = s === 'front' ? '#d6d6d6' : '#bcbcbc';
      R(g, 5, 11, 22, 9, b); R(g, 5, 17, 7, 8, b); R(g, 20, 17, 7, 8, b);
      if (s === 'front') {
        R(g, 6, 12, 20, 1, '#eeeeee'); R(g, 8, 13, 1, 5, '#333333'); R(g, 6, 15, 5, 1, '#333333');
        P(g, 22, 13, '#22aa66'); P(g, 24, 15, '#cc3333'); P(g, 20, 15, '#3366cc'); P(g, 22, 17, '#ddcc33');
        R(g, 13, 18, 2, 2, '#555555'); R(g, 17, 18, 2, 2, '#555555'); R(g, 14, 14, 4, 1, '#999999');
      } else { R(g, 14, 13, 4, 3, '#999999'); R(g, 6, 10, 5, 1, '#888888'); R(g, 21, 10, 5, 1, '#888888'); }
    }
  },
  sluchawki: {
    name: 'Słuchawki', cat: 'elektronika', mirror: true,
    models: [['Sony WH-1000', 900], ['HuperX Klaud II', 420], ['JBL Tjun', 200], ['Słuchawki z kiosku', 25]],
    surf: { front: [[4, 16, 7, 10], [21, 16, 7, 10]] },
    draw(g) {
      for (let x = 7; x <= 24; x++) { const y = Math.round(4 + ((x - 16) * (x - 16)) / 13); P(g, x, y, '#2a2a2a'); P(g, x, y + 1, '#444444'); }
      R(g, 7, 11, 2, 5, '#555555'); R(g, 23, 11, 2, 5, '#555555');
      R(g, 4, 16, 7, 10, '#2b2b2b'); R(g, 21, 16, 7, 10, '#2b2b2b'); R(g, 5, 17, 5, 8, '#3d3d3d'); R(g, 22, 17, 5, 8, '#3d3d3d'); R(g, 4, 16, 1, 10, '#cc3333');
    }
  },
  aparat: {
    name: 'Aparat cyfrowy', cat: 'elektronika',
    models: [['Kanon EOS 2000D', 1500], ['Nikkon Coolpix', 500], ['Kodak z hipermarketu', 190], ['Olimpus z komunii', 150]],
    surf: { front: [[5, 11, 22, 12]], back: [[6, 12, 13, 10], [20, 12, 7, 10]] },
    draw(g, s) {
      R(g, 4, 10, 24, 14, '#232323'); R(g, 8, 7, 8, 3, '#2f2f2f');
      if (s === 'front') { R(g, 5, 11, 22, 1, '#3a3a3a'); C(g, 16, 17, 5, '#555555'); C(g, 16, 17, 4, '#2a2a2a'); C(g, 16, 17, 2, '#0d0d1a'); P(g, 15, 16, '#8888aa'); R(g, 22, 11, 4, 2, '#dddddd'); R(g, 5, 13, 3, 9, '#3a2f2a'); }
      else { R(g, 6, 12, 13, 10, '#10202c'); R(g, 7, 13, 4, 3, '#1b3346'); C(g, 23, 15, 1, '#555555'); R(g, 21, 19, 4, 1, '#555555'); R(g, 21, 21, 4, 1, '#555555'); }
    }
  },
  zegarek: {
    name: 'Zegarek', cat: 'inne', base: 450,
    surf: { front: [[12, 12, 9, 9]], back: [[11, 11, 11, 11]] },
    draw(g, s) {
      R(g, 13, 0, 6, 32, '#5b3a1e'); for (let y = 2; y < 30; y += 4) if (y < 9 || y > 23) P(g, 15, y, '#3a240f');
      if (s === 'front') {
        C(g, 16, 16, 7, '#a8a8a8'); C(g, 16, 16, 6, '#f2eedf'); P(g, 16, 11, '#333333'); P(g, 16, 21, '#333333'); P(g, 11, 16, '#333333'); P(g, 21, 16, '#333333');
        R(g, 16, 12, 1, 5, '#1b1b1b'); R(g, 16, 16, 4, 1, '#1b1b1b'); P(g, 16, 16, '#bb2222'); R(g, 23, 15, 2, 3, '#999999');
      } else { C(g, 16, 16, 7, '#8f8f8f'); C(g, 16, 16, 5, '#b5b5b5'); R(g, 14, 15, 5, 1, '#9a9a9a'); R(g, 15, 17, 3, 1, '#9a9a9a'); }
    }
  },
  wiertarka: {
    name: 'Wiertarka', cat: 'narzędzia', base: 400, mirror: true,
    surf: { front: [[6, 10, 15, 6], [9, 27, 11, 4]] },
    draw(g) {
      R(g, 5, 9, 17, 8, '#2e8b57'); R(g, 6, 10, 15, 2, '#45b07a'); R(g, 22, 11, 4, 4, '#3a3a3a'); R(g, 26, 12, 2, 2, '#777777'); R(g, 28, 12, 4, 1, '#cfcfcf');
      R(g, 11, 17, 7, 10, '#2e8b57'); R(g, 12, 18, 5, 8, '#1e1e1e'); P(g, 16, 18, '#cc3333'); R(g, 9, 27, 11, 4, '#222222'); R(g, 10, 28, 9, 1, '#444444'); R(g, 7, 12, 3, 2, '#1e1e1e');
    }
  },
  grzejnik: {
    name: 'Grzejnik olejowy', cat: 'dom', base: 260, mirror: true,
    surf: { front: [[6, 9, 20, 16]] },
    draw(g) {
      R(g, 5, 8, 22, 18, '#e6e6e6'); for (let x = 6; x < 27; x += 3) R(g, x, 9, 2, 16, '#cfcfcf');
      R(g, 5, 7, 22, 2, '#f4f4f4'); R(g, 24, 10, 2, 2, '#cc3333'); R(g, 6, 26, 3, 2, '#333333'); R(g, 23, 26, 3, 2, '#333333');
    }
  },
  wentylator: {
    name: 'Wentylator', cat: 'dom', base: 160, mirror: true,
    surf: { front: [[11, 7, 10, 10], [10, 28, 12, 2]] },
    draw(g) {
      C(g, 16, 12, 9, '#3a6ea5'); C(g, 16, 12, 8, '#cfd8e0'); R(g, 15, 5, 2, 14, '#9fb0c0'); R(g, 9, 11, 14, 2, '#9fb0c0'); C(g, 16, 12, 2, '#3a6ea5');
      R(g, 15, 21, 2, 7, '#3a6ea5'); R(g, 10, 28, 12, 2, '#2a4e7a');
    }
  },
  krasnal: {
    name: 'Krasnal ogrodowy', cat: 'inne', base: 40,
    surf: { front: [[10, 24, 13, 3], [13, 5, 6, 6]], back: [[10, 17, 13, 6], [13, 5, 6, 6]] },
    draw(g, s) {
      for (let y = 2; y <= 12; y++) { const w = Math.floor((y - 2) / 1.4) + 1; R(g, 16 - Math.floor(w / 2), y, w, 1, '#c8282c'); }
      R(g, 10, 17, 13, 10, '#2a5bd7'); R(g, 10, 23, 13, 1, '#3b2412'); R(g, 10, 27, 5, 3, '#4b2e14'); R(g, 18, 27, 5, 3, '#4b2e14');
      if (s === 'front') {
        R(g, 12, 13, 9, 4, '#f1c27d'); P(g, 14, 14, '#222222'); P(g, 18, 14, '#222222'); P(g, 16, 15, '#e07a7a');
        R(g, 12, 17, 9, 3, '#f4f4f4'); R(g, 13, 20, 7, 2, '#f4f4f4'); R(g, 14, 22, 5, 1, '#f4f4f4'); P(g, 9, 20, '#f1c27d'); P(g, 23, 20, '#f1c27d');
      } else { R(g, 12, 13, 9, 4, '#dddddd'); }
    }
  },
  konsola: {
    name: 'Konsola', cat: 'elektronika',
    models: [['PadStation 5', 2300], ['Iksboks Series', 2000], ['Nintedo Swicz', 1300], ['PadStation 2 (retro)', 250]],
    surf: { front: [[5, 11, 22, 10]], back: [[5, 11, 22, 12]] },
    draw(g, s) {
      if (s === 'front') { R(g, 4, 10, 24, 12, '#f0f0f0'); R(g, 4, 10, 24, 2, '#d8d8d8'); R(g, 5, 13, 22, 1, '#222222'); R(g, 8, 16, 10, 1, '#555555'); P(g, 24, 16, '#3399ff'); R(g, 4, 22, 24, 2, '#222222'); }
      else { R(g, 4, 10, 24, 14, '#2a2a2a'); R(g, 7, 14, 3, 2, '#888888'); R(g, 12, 14, 3, 2, '#888888'); R(g, 18, 14, 6, 4, '#111111'); for (let x = 6; x < 26; x += 2) R(g, x, 20, 1, 3, '#444444'); }
    }
  },
  wedka: {
    name: 'Wędka z kołowrotkiem', cat: 'sport', base: 350, mirror: true,
    surf: { front: [[4, 18, 9, 9], [12, 10, 9, 9]] },
    draw(g) {
      for (let i = 0; i <= 26; i++) { P(g, 3 + i, 29 - i, i < 7 ? '#c8a070' : '#5a3a1e'); if (i < 7) P(g, 4 + i, 29 - i, '#a88050'); }
      R(g, 29, 3, 1, 10, '#dddddd'); C(g, 9, 21, 3, '#888888'); C(g, 9, 21, 1, '#444444'); R(g, 11, 19, 2, 1, '#666666');
    }
  },
  sanki: {
    name: 'Sanki', cat: 'sport', base: 180, mirror: true,
    surf: { front: [[5, 16, 22, 3], [5, 20, 22, 3]] },
    draw(g) {
      R(g, 3, 25, 26, 2, '#555555'); P(g, 2, 24, '#555555'); P(g, 1, 23, '#555555');
      R(g, 7, 22, 2, 3, '#6b3a1e'); R(g, 23, 22, 2, 3, '#6b3a1e');
      R(g, 5, 16, 22, 3, '#a0522d'); R(g, 5, 20, 22, 3, '#a0522d'); R(g, 5, 16, 22, 1, '#b8653a'); R(g, 2, 14, 4, 1, '#cc3333'); R(g, 5, 15, 1, 2, '#cc3333');
    }
  },
  gitara: {
    name: 'Gitara', cat: 'muzyka', base: 500, mirror: true,
    surf: { front: [[10, 20, 12, 6], [12, 12, 8, 5]] },
    draw(g) {
      C(g, 16, 22, 7, '#c07a30'); C(g, 16, 14, 5, '#c07a30'); C(g, 16, 19, 2, '#2a1a0a');
      R(g, 15, 2, 2, 11, '#5a3a1e'); R(g, 14, 0, 4, 3, '#3a2210'); R(g, 13, 25, 6, 1, '#2a1a0a'); R(g, 16, 2, 1, 23, '#dddddd');
    }
  },
  lancuszek: {
    name: 'Złoty łańcuszek', cat: 'złoto', gold: true, w: [6, 20], acid: [16, 23],
    surf: { front: [[15, 19, 3, 10], [13, 21, 7, 3]], back: [[15, 19, 3, 10], [13, 21, 7, 3]] },
    draw(g, s) {
      for (let i = 0; i <= 20; i++) { const x = 6 + i, y = Math.round(4 + 14 - ((i - 10) * (i - 10)) * 0.14); P(g, x, y, i % 2 ? '#d4af37' : '#a8841f'); P(g, x, y + 1, i % 2 ? '#a8841f' : '#e8c85a'); }
      R(g, 15, 19, 3, 10, '#d4af37'); R(g, 13, 21, 7, 3, '#d4af37'); R(g, 15, 20, 1, 8, '#f0d070');
      if (s === 'back') { R(g, 15, 25, 3, 1, '#a8841f'); P(g, 16, 26, '#a8841f'); }
    }
  },
  pierscionek: {
    name: 'Złoty pierścionek', cat: 'złoto', gold: true, w: [2, 6], acid: [9, 19],
    surf: { front: [[8, 17, 3, 5], [21, 17, 3, 5], [13, 25, 6, 2]], back: [[8, 17, 3, 5], [21, 17, 3, 5], [13, 25, 6, 2]] },
    draw(g, s) {
      RING(g, 16, 19, 6, 8, '#d4af37'); RING(g, 16, 19, 6, 6, '#a8841f');
      if (s === 'front') { C(g, 16, 10, 3, '#5ec8f2'); P(g, 15, 9, '#e6f8ff'); P(g, 16, 9, '#bde9fa'); R(g, 14, 12, 5, 1, '#d4af37'); }
      else { R(g, 14, 10, 5, 2, '#a8841f'); R(g, 14, 26, 4, 1, '#8a6a10'); }
    }
  },
  tablet: {
    name: 'Tablet', cat: 'elektronika',
    models: [['AjPad 9', 1600], ['Samsong Tab S6', 1100], ['Lenowo Tab M10', 600], ['Tablet z marketu', 180]],
    surf: { front: [[7, 5, 18, 22]], back: [[7, 5, 18, 22]] },
    draw(g, s) {
      if (s === 'front') { R(g, 6, 3, 20, 26, '#1c1c1c'); R(g, 7, 5, 18, 22, '#224466'); R(g, 8, 6, 6, 10, '#305a80'); P(g, 15, 27, '#444444'); R(g, 14, 4, 4, 1, '#333333'); }
      else { R(g, 6, 3, 20, 26, '#9098a0'); R(g, 7, 4, 18, 24, '#a6aeb8'); R(g, 8, 5, 3, 3, '#222222'); P(g, 9, 6, '#556677'); C(g, 16, 16, 2, '#c8d0d8'); }
    }
  },
  glosnik: {
    name: 'Głośnik Bluetooth', cat: 'elektronika',
    models: [['JBL Czardż 5', 650], ['Sony SRS', 450], ['Głośnik bazarowy LED', 80]],
    surf: { front: [[6, 11, 20, 10]], back: [[6, 11, 20, 10]] },
    draw(g, s) {
      R(g, 4, 10, 24, 12, '#2a2d34'); R(g, 6, 9, 20, 1, '#3c4048'); R(g, 6, 22, 20, 1, '#1d1f24');
      R(g, 4, 11, 2, 10, '#d04020'); R(g, 26, 11, 2, 10, '#d04020');
      if (s === 'front') { for (let x = 8; x < 24; x += 2) for (let y = 12; y < 20; y += 2) P(g, x, y, '#4a4e58'); R(g, 13, 15, 6, 2, '#e04a2a'); }
      else { R(g, 10, 14, 12, 4, '#1b1d22'); R(g, 12, 15, 3, 2, '#444444'); R(g, 17, 15, 3, 2, '#444444'); R(g, 11, 11, 10, 1, '#555555'); }
    }
  },
  telewizor: {
    name: 'Telewizor', cat: 'elektronika',
    models: [['Samsong QLED 55"', 2900], ['LG OLED 48"', 3400], ['TCL 43"', 1200], ['Manta 32"', 450]],
    surf: { front: [[3, 6, 26, 15]], back: [[3, 6, 26, 15]] },
    draw(g, s) {
      R(g, 1, 4, 30, 19, '#161616');
      if (s === 'front') { R(g, 2, 5, 28, 17, '#1d3246'); R(g, 3, 6, 10, 7, '#2c4c6a'); R(g, 2, 21, 28, 1, '#2a2a2a'); }
      else { R(g, 2, 5, 28, 17, '#2c2c30'); R(g, 9, 9, 14, 9, '#222225'); R(g, 10, 10, 2, 2, '#555555'); R(g, 20, 10, 2, 2, '#555555'); R(g, 10, 15, 2, 2, '#555555'); R(g, 20, 15, 2, 2, '#555555'); }
      R(g, 13, 23, 6, 3, '#2b2b2b'); R(g, 8, 26, 16, 2, '#3a3a3a');
    }
  },
  szlifierka: {
    name: 'Szlifierka kątowa', cat: 'narzędzia', base: 340, mirror: true,
    surf: { front: [[9, 13, 14, 6], [19, 10, 6, 5]] },
    draw(g) {
      R(g, 8, 13, 15, 7, '#2050a0'); R(g, 9, 14, 13, 2, '#3870c8'); R(g, 23, 14, 6, 5, '#222222');
      R(g, 4, 12, 5, 9, '#a0a4a8'); R(g, 5, 13, 3, 7, '#c0c4c8');
      C(g, 7, 22, 5, '#555555'); C(g, 7, 22, 2, '#222222'); R(g, 2, 16, 10, 2, '#333333');
      R(g, 14, 10, 3, 4, '#222222'); R(g, 11, 8, 8, 3, '#1a1a1a');
    }
  },
  spawarka: {
    name: 'Spawarka', cat: 'narzędzia', base: 720, mirror: true,
    surf: { front: [[5, 10, 22, 14]] },
    draw(g) {
      R(g, 10, 6, 12, 2, '#222222'); R(g, 10, 6, 2, 4, '#222222'); R(g, 20, 6, 2, 4, '#222222');
      R(g, 4, 10, 24, 16, '#d9781a'); R(g, 5, 11, 22, 2, '#f09430'); R(g, 4, 24, 24, 2, '#8a4a0c');
      R(g, 6, 14, 9, 5, '#1b1b1b'); R(g, 7, 15, 7, 3, '#33dd55');
      C(g, 22, 17, 2, '#222222'); P(g, 22, 16, '#dddddd');
      R(g, 8, 22, 3, 2, '#cc2222'); R(g, 13, 22, 3, 2, '#222222');
      R(g, 5, 26, 4, 2, '#222222'); R(g, 23, 26, 4, 2, '#222222');
    }
  },
  mikrofala: {
    name: 'Kuchenka mikrofalowa', cat: 'dom', base: 320, mirror: true,
    surf: { front: [[5, 9, 17, 14], [23, 9, 5, 14]] },
    draw(g) {
      R(g, 3, 8, 26, 17, '#e2e2e2'); R(g, 3, 8, 26, 2, '#f5f5f5');
      R(g, 5, 10, 17, 13, '#1e2428'); R(g, 6, 11, 5, 6, '#2f3840');
      R(g, 23, 10, 5, 5, '#223322'); R(g, 24, 11, 3, 2, '#55ee66');
      R(g, 24, 17, 3, 3, '#999999'); R(g, 24, 21, 3, 2, '#cc3333');
      R(g, 5, 25, 3, 2, '#444444'); R(g, 24, 25, 3, 2, '#444444');
    }
  },
  ekspres: {
    name: 'Ekspres do kawy', cat: 'dom', base: 650, mirror: true,
    surf: { front: [[7, 6, 18, 12], [7, 22, 18, 4]] },
    draw(g) {
      R(g, 6, 5, 20, 22, '#2c2c2c'); R(g, 7, 6, 18, 4, '#b8b8b8');
      R(g, 11, 7, 5, 2, '#112211'); P(g, 12, 8, '#44ff66'); C(g, 21, 8, 1, '#555555');
      R(g, 9, 12, 14, 10, '#181818'); R(g, 13, 12, 6, 3, '#666666');
      R(g, 13, 17, 6, 5, '#f4f0e8'); R(g, 19, 18, 2, 3, '#f4f0e8');
      R(g, 7, 22, 18, 2, '#888888'); R(g, 7, 24, 18, 3, '#444444');
    }
  },
  odkurzacz: {
    name: 'Odkurzacz', cat: 'dom', base: 420, mirror: true,
    surf: { front: [[6, 14, 16, 10]] },
    draw(g) {
      R(g, 5, 14, 18, 11, '#b82828'); R(g, 7, 12, 14, 3, '#d83838');
      R(g, 9, 16, 6, 3, '#333333'); C(g, 19, 22, 4, '#222222'); C(g, 19, 22, 2, '#888888');
      C(g, 7, 23, 2, '#222222');
      for (let i = 0; i < 10; i++) P(g, 10 + i, 12 - Math.floor(i / 2), '#444444');
      R(g, 20, 7, 2, 14, '#c0c0c0'); R(g, 18, 21, 8, 3, '#2b2b2b');
    }
  },
  hulajnoga: {
    name: 'Hulajnoga elektryczna', cat: 'sport', base: 1450, mirror: true,
    surf: { front: [[6, 22, 18, 3], [22, 8, 3, 14]] },
    draw(g) {
      R(g, 19, 6, 7, 2, '#222222'); R(g, 22, 7, 2, 17, '#3a3d42'); P(g, 22, 10, '#e04030');
      R(g, 5, 22, 19, 3, '#2a2d32'); R(g, 6, 21, 16, 1, '#555555');
      C(g, 6, 25, 3, '#1a1a1a'); C(g, 6, 25, 1, '#888888');
      C(g, 24, 25, 3, '#1a1a1a'); C(g, 24, 25, 1, '#888888');
    }
  },
  narty: {
    name: 'Narty z wiązaniami', cat: 'sport', base: 680, mirror: true,
    surf: { front: [[11, 6, 3, 22], [17, 6, 3, 22]] },
    draw(g) {
      R(g, 11, 4, 3, 25, '#2a6bd0'); R(g, 17, 4, 3, 25, '#d03a2a');
      R(g, 12, 2, 2, 3, '#2a6bd0'); R(g, 18, 2, 2, 3, '#d03a2a');
      R(g, 10, 14, 5, 5, '#1e1e1e'); R(g, 16, 14, 5, 5, '#1e1e1e');
      R(g, 11, 15, 3, 1, '#dddddd'); R(g, 17, 15, 3, 1, '#dddddd');
    }
  },
  bransoletka: {
    name: 'Złota bransoletka', cat: 'złoto', gold: true, w: [5, 18], acid: [16, 19],
    surf: { front: [[8, 13, 16, 4], [8, 18, 16, 4]], back: [[8, 13, 16, 4], [8, 18, 16, 4]] },
    draw(g, s) {
      RING(g, 16, 16, 6, 9, '#d4af37'); RING(g, 16, 16, 6, 7, '#a8841f');
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; P(g, Math.round(16 + Math.cos(a) * 8), Math.round(16 + Math.sin(a) * 8), '#f5da75'); }
      if (s === 'back') R(g, 14, 23, 4, 2, '#8a6a10');
    }
  },
  moneta: {
    name: 'Stara moneta', cat: 'inne', base: 320,
    surf: { front: [[10, 10, 12, 12]], back: [[10, 10, 12, 12]] },
    draw(g, s) {
      C(g, 16, 16, 9, '#a88430'); C(g, 16, 16, 8, '#d4b254'); RING(g, 16, 16, 6, 7, '#8f6c20');
      if (s === 'front') { R(g, 14, 12, 4, 8, '#9a7828'); P(g, 15, 11, '#9a7828'); R(g, 12, 15, 8, 2, '#9a7828'); }
      else { R(g, 13, 12, 2, 8, '#9a7828'); R(g, 17, 13, 3, 2, '#9a7828'); R(g, 17, 16, 3, 2, '#9a7828'); R(g, 17, 19, 3, 1, '#9a7828'); }
    }
  },
  srebrneKolczyki: {
    name: 'Srebrne kolczyki', cat: 'srebro', silver: true, w: [2, 8], acid: [10, 20],
    surf: { front: [[8, 15, 5, 8], [19, 15, 5, 8]], back: [[8, 15, 5, 8], [19, 15, 5, 8]] },
    draw(g) {
      for (const ox of [10, 22]) {
        R(g, ox, 9, 1, 5, '#8a929c'); P(g, ox - 1, 10, '#c0c8d0'); P(g, ox + 1, 10, '#c0c8d0');
        RING(g, ox, 19, 3, 5, '#c8d0da'); RING(g, ox, 19, 3, 4, '#9aa4b0');
        C(g, ox, 19, 1, '#eaf2ff');
      }
    }
  },
  srebrnyWisiorek: {
    name: 'Srebrny wisiorek', cat: 'srebro', silver: true, w: [4, 15], acid: [16, 22],
    surf: { front: [[13, 17, 6, 9]], back: [[13, 17, 6, 9]] },
    draw(g, s) {
      for (let i = 0; i <= 16; i++) { const x = 8 + i, y = Math.round(4 + 12 - ((i - 8) * (i - 8)) * 0.16); P(g, x, y, i % 2 ? '#c8d0da' : '#9aa4b0'); }
      R(g, 15, 16, 2, 2, '#d8e0e8');
      C(g, 16, 22, 5, '#b0b8c2'); C(g, 16, 22, 4, '#d8e0ea');
      if (s === 'front') { C(g, 16, 22, 2, '#4a7ac8'); P(g, 15, 21, '#b8d8ff'); }
      else { R(g, 14, 21, 4, 1, '#8a929c'); R(g, 15, 23, 2, 1, '#8a929c'); }
    }
  },
  zegarekSportowy: {
    name: 'Zegarek sportowy', cat: 'inne', base: 260,
    surf: { front: [[10, 10, 12, 12]], back: [[11, 11, 10, 10]] },
    draw(g, s) {
      R(g, 12, 0, 8, 32, '#222831'); R(g, 13, 2, 6, 4, '#393e46'); R(g, 13, 26, 6, 4, '#393e46');
      R(g, 9, 9, 14, 14, '#1b1b1b');
      if (s === 'front') { R(g, 10, 10, 12, 12, '#0d2b1f'); R(g, 12, 13, 8, 3, '#33ff99'); R(g, 12, 18, 5, 1, '#ff6633'); P(g, 23, 12, '#ff6633'); P(g, 23, 19, '#ff6633'); }
      else { R(g, 11, 11, 10, 10, '#444444'); R(g, 14, 14, 4, 4, '#666666'); }
    }
  },
  zegarekElegancki: {
    name: 'Zegarek elegancki', cat: 'inne', base: 780,
    surf: { front: [[11, 11, 10, 10]], back: [[11, 11, 10, 10]] },
    draw(g, s) {
      R(g, 13, 0, 6, 32, '#3b2414');
      C(g, 16, 16, 7, '#c9a227'); C(g, 16, 16, 6, s === 'front' ? '#1a1f2e' : '#b59220');
      if (s === 'front') { P(g, 16, 11, '#f0d070'); P(g, 16, 21, '#f0d070'); P(g, 11, 16, '#f0d070'); P(g, 21, 16, '#f0d070'); R(g, 16, 12, 1, 5, '#f0d070'); R(g, 16, 16, 4, 1, '#f0d070'); }
      else { R(g, 13, 14, 6, 1, '#8f7216'); R(g, 14, 17, 4, 1, '#8f7216'); }
    }
  },
  zegarekZwykly: {
    name: 'Zwykły zegarek', cat: 'inne', base: 95,
    surf: { front: [[12, 12, 8, 8]], back: [[12, 12, 8, 8]] },
    draw(g, s) {
      R(g, 14, 3, 4, 26, '#4a4e54');
      C(g, 16, 16, 5, '#888888'); C(g, 16, 16, 4, s === 'front' ? '#eeeeee' : '#aaaaaa');
      if (s === 'front') { R(g, 16, 13, 1, 4, '#222222'); R(g, 16, 16, 3, 1, '#222222'); }
      else { R(g, 14, 15, 4, 2, '#777777'); }
    }
  },
  mlotek: {
    name: 'Młotek ciesielski', cat: 'narzędzia', base: 65, mirror: true,
    surf: { front: [[8, 6, 16, 6], [14, 12, 4, 16]] },
    draw(g) {
      R(g, 14, 11, 4, 18, '#a06a38'); R(g, 15, 11, 1, 18, '#b87e46');
      R(g, 8, 5, 15, 6, '#6e737a'); R(g, 8, 5, 15, 2, '#8e949c'); R(g, 21, 5, 3, 3, '#4e5258'); R(g, 6, 6, 2, 4, '#5a5e64');
    }
  },
  klucze: {
    name: 'Zestaw kluczy', cat: 'narzędzia', base: 140, mirror: true,
    surf: { front: [[5, 8, 22, 16]] },
    draw(g) {
      R(g, 4, 9, 24, 14, '#2a4a7a');
      for (let i = 0; i < 4; i++) { const y = 11 + i * 3; R(g, 6, y, 18 - i * 2, 2, '#c8cfd6'); P(g, 5, y, '#8a929c'); }
    }
  },
  wiertla: {
    name: 'Zestaw wierteł', cat: 'narzędzia', base: 85, mirror: true,
    surf: { front: [[5, 7, 22, 18]] },
    draw(g) {
      R(g, 5, 6, 22, 20, '#333333'); R(g, 6, 7, 20, 18, '#4a4a4a');
      for (let i = 0; i < 5; i++) { const x = 8 + i * 3.5; R(g, Math.round(x), 8, 2, 15 - (i % 3) * 2, '#cfd6dc'); P(g, Math.round(x), 11, '#888888'); P(g, Math.round(x) + 1, 14, '#888888'); }
    }
  },
  karty: {
    name: 'Karty do gry', cat: 'drobiazgi', base: 5,
    surf: { front: [[9, 6, 14, 20]], back: [[9, 6, 14, 20]] },
    draw(g, s) {
      R(g, 9, 6, 14, 20, '#f4f4f0'); R(g, 10, 7, 12, 18, s === 'front' ? '#ffffff' : '#b82828');
      if (s === 'front') { R(g, 14, 12, 4, 4, '#cc2222'); R(g, 15, 16, 2, 2, '#cc2222'); P(g, 11, 8, '#cc2222'); P(g, 20, 23, '#cc2222'); }
      else { for (let y = 9; y < 23; y += 3) for (let x = 12; x < 21; x += 3) P(g, x, y, '#f4f4f0'); }
    }
  },
  zapalniczka: {
    name: 'Zapalniczka', cat: 'drobiazgi', base: 4,
    surf: { front: [[11, 8, 10, 18]], back: [[11, 8, 10, 18]] },
    draw(g) {
      R(g, 11, 10, 10, 16, '#2a78c8'); R(g, 12, 11, 3, 14, '#509be6');
      R(g, 12, 7, 8, 3, '#b8b8b8'); R(g, 13, 6, 3, 1, '#e67822'); R(g, 18, 7, 2, 2, '#444444');
    }
  },
  otwieracz: {
    name: 'Stary otwieracz', cat: 'drobiazgi', base: 3, mirror: true,
    surf: { front: [[8, 12, 16, 8]] },
    draw(g) {
      R(g, 6, 14, 14, 4, '#9a6a3a'); R(g, 20, 13, 6, 6, '#9098a0'); R(g, 22, 15, 3, 2, '#3a2a1c');
    }
  },
  srebrnyLancuszek: {
    name: 'Srebrny łańcuszek', cat: 'srebro', silver: true, w: [8, 30], acid: [16, 22],
    surf: { front: [[14, 19, 4, 9]], back: [[14, 19, 4, 9]] },
    draw(g, s) {
      for (let i = 0; i <= 20; i++) { const x = 6 + i, y = Math.round(4 + 14 - ((i - 10) * (i - 10)) * 0.14); P(g, x, y, i % 2 ? '#d0d8e0' : '#909aa4'); P(g, x, y + 1, i % 2 ? '#909aa4' : '#e4ecf2'); }
      R(g, 14, 19, 4, 8, '#c8d0da'); R(g, 15, 20, 2, 6, '#e8f0f6');
      if (s === 'back') R(g, 15, 24, 2, 1, '#7a8490');
    }
  }
};
const DEF = {
  rysa: { n: 'rysa', m: 0.85, w: 4 },
  pekniecie: { n: 'pęknięcie', m: 0.55, w: 2 },
  odprysk: { n: 'odprysk', m: 0.8, w: 3 },
  plama: { n: 'plama / rdza', m: 0.9, w: 2 }
};

const SIZES = {
  telefon: 1, laptop: 1, pad: 1, sluchawki: 1, aparat: 1, zegarek: 1, zegarekSportowy: 1, zegarekElegancki: 1, zegarekZwykly: 1,
  mlotek: 1, klucze: 1, wiertla: 1, karty: 1, zapalniczka: 1, otwieracz: 1, lancuszek: 1, pierscionek: 1,
  tablet: 1, glosnik: 1, bransoletka: 1, moneta: 1, srebrneKolczyki: 1, srebrnyWisiorek: 1, srebrnyLancuszek: 1,
  krasnal: 2, wiertarka: 2, wentylator: 2, konsola: 2, wedka: 2, szlifierka: 2, ekspres: 2,
  grzejnik: 3, sanki: 3, gitara: 3, telewizor: 3, spawarka: 3, mikrofala: 3, odkurzacz: 3, hulajnoga: 3, narty: 3
};
for (const k in SIZES) ITEMS[k].size = SIZES[k];

function getSurf(t, side) {
  if (side === 'back' && t.mirror) return t.surf.front.map(([x, y, w, h]) => [32 - x - w, y, w, h]);
  return t.surf[side] || t.surf.front;
}
function drawRaw(g, t, side) {
  if (side === 'back' && t.mirror) { g.save(); g.translate(32, 0); g.scale(-1, 1); t.draw(g, 'front'); g.restore(); }
  else t.draw(g, side);
}
const RAW = {};
function rawData(type, side) {
  const k = type + side;
  if (!RAW[k]) { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); drawRaw(g, ITEMS[type], side); RAW[k] = g.getImageData(0, 0, 32, 32).data; }
  return RAW[k];
}
const opaque = (type, side, x, y) => x >= 0 && y >= 0 && x < 32 && y < 32 && rawData(type, side)[(y * 32 + x) * 4 + 3] > 0;

function genDefect(type) {
  const t = ITEMS[type];
  const kinds = Object.keys(DEF), weights = kinds.map(k => DEF[k].w), tot = weights.reduce((a, b) => a + b, 0);
  for (let a = 0; a < 30; a++) {
    const side = Math.random() < 0.5 ? 'front' : 'back';
    const [rx, ry, rw, rh] = pick(getSurf(t, side));
    let r = Math.random() * tot, kind = kinds[0];
    for (let i = 0; i < kinds.length; i++) { r -= weights[i]; if (r <= 0) { kind = kinds[i]; break; } }
    const x = rx + ri(0, rw - 1), y = ry + ri(0, rh - 1), px = [];
    const add = (X, Y, k) => { if (X >= rx && X < rx + rw && Y >= ry && Y < ry + rh && opaque(type, side, X, Y)) px.push([X, Y, k]); };
    if (kind === 'rysa') { const dy = pick([-1, 0, 1]), L = ri(3, 5); for (let i = 0; i < L; i++) add(x + i, y + Math.round(i * dy * 0.7), 'light'); }
    else if (kind === 'pekniecie') { let cy = y; const L = ri(4, 7); for (let i = 0; i < L; i++) { add(x + i, cy, 'dark'); cy += pick([-1, 0, 1]); } }
    else if (kind === 'odprysk') { add(x, y, 'chip'); add(x + 1, y, 'chip'); add(x, y + 1, 'chip'); add(x + 1, y + 1, 'light'); }
    else { add(x, y, 'rust'); add(x + 1, y, 'rust'); add(x, y + 1, 'rust2'); }
    if (px.length) return { kind, side, px, found: false, pointed: false };
  }
  return null;
}

function makeItem(type, o = {}) {
  const t = ITEMS[type];
  const it = { id: UID++, type, name: t.name, defects: [] };
  if (t.gold || t.silver) {
    if (t.gold) it.gold = true;
    if (t.silver) it.silver = true;
    it.weight = Math.round(rnd(t.w[0], t.w[1]) * 10) / 10;
    it.fake = Math.random() < (o.fakeChance !== undefined ? o.fakeChance : (t.silver ? 0.2 : 0.3));
    it.claimW = Math.round(it.weight * (Math.random() < 0.5 ? 1 : rnd(1.1, 1.4)) * 10) / 10;
  } else {
    if (t.models) {
      const m = pick(t.models); it.model = m[0]; it.base = m[1];
      it.boxed = Math.random() < 0.45;
      it.barcode = '590' + Array.from({ length: 10 }, () => ri(0, 9)).join('');
    } else it.base = t.base;
    const n = o.defects !== undefined ? o.defects : pick([0, 1, 1, 1, 2, 2, 3]);
    for (let i = 0; i < n; i++) { const d = genDefect(type); if (d) it.defects.push(d); }
  }
  if ((type === 'zegarek' || type === 'moneta' || t.gold || t.silver) && !it.fake && Math.random() < 0.25) it.cert = true;
  return it;
}
function isMetal(it) { return !!(it.gold || it.silver); }
function metalRate(it) { return it.silver ? S.silverPrice : S.goldPrice; }
// prawdziwa wartość (gracz jej nie widzi)
function val(it) {
  if (isMetal(it)) return (it.fake ? it.weight * (it.silver ? 0.5 : 3) : it.weight * metalRate(it)) * (it.cert ? 1.15 : 1);
  let v = it.base * 0.6 * (it.cert ? 1.3 : 1);
  for (const d of it.defects) v *= DEF[d.kind].m;
  return v;
}
function itemLabel(it) { const n = LANG === 'en' ? (EN_ITEMS[it.type] || it.name) : it.name; return it.model ? n + ' ' + it.model : n; }

function itemCanvas(it, side) {
  it._c = it._c || {};
  if (it._c[side]) return it._c[side];
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d');
  drawRaw(g, ITEMS[it.type], side);
  const im = g.getImageData(0, 0, 32, 32), d = im.data;
  for (const df of it.defects) if (df.side === side) for (const [x, y, k] of df.px) {
    const i = (y * 32 + x) * 4; if (d[i + 3] === 0) continue;
    let r = d[i], gg = d[i + 1], b = d[i + 2];
    const bright = (r + gg + b) / 3;
    if (k === 'light') { const a = bright > 170 ? -45 : 50; r += a; gg += a; b += a; }
    else if (k === 'dark') { r *= 0.3; gg *= 0.3; b *= 0.3; }
    else if (k === 'chip') { r *= 0.6; gg *= 0.6; b *= 0.6; }
    else if (k === 'rust') { r = r * 0.4 + 84; gg = gg * 0.4 + 48; b = b * 0.4 + 18; }
    else if (k === 'rust2') { r = r * 0.6 + 48; gg = gg * 0.6 + 28; b = b * 0.6 + 12; }
    d[i] = clamp(r, 0, 255); d[i + 1] = clamp(gg, 0, 255); d[i + 2] = clamp(b, 0, 255);
  }
  g.putImageData(im, 0, 0);
  return (it._c[side] = c);
}
function boxCanvas(it) {
  it._c = it._c || {};
  if (it._c.box) return it._c.box;
  const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d');
  R(g, 3, 5, 26, 22, '#b98a52'); R(g, 3, 5, 26, 2, '#cfa16a'); R(g, 15, 5, 2, 22, '#a67a45'); R(g, 3, 25, 26, 2, '#9a6e3c');
  R(g, 6, 11, 20, 12, '#f4f1e6');
  for (let i = 0; i < 18; i++) { const dgt = +it.barcode[i % 13]; if ((dgt + i) % 3 !== 0) R(g, 7 + i, 12, 1, 8, '#111111'); }
  R(g, 7, 21, 18, 1, '#555555');
  return (it._c.box = c);
}

/* =====================================================================
   POSTACIE I DIALOGI
   ===================================================================== */
const M_NAMES = ['Pan Janusz', 'Pan Darek', 'Pan Rysiek', 'Pan Waldek', 'Pan Marian', 'Młody Kacper', 'Pan Henio', 'Pan Tadek', 'Pan Krzysiek', 'Pan Edek'];
const F_NAMES = ['Pani Krystyna', 'Pani Bożena', 'Pani Jola', 'Pani Danuta', 'Pani Iwona', 'Pani Mariola', 'Pani Ewelina', 'Pani Renata'];

const LINES = {
  zwykly: {
    hello: ['Dzień dobry.', 'Dzień dobry, mam sprawę.', 'Witam, czy to tu się skupuje?', 'No dzień dobry, panie kierowniku.'],
    claim: ['Nówka sztuka, nie śmigana!', 'Używane raz, w niedzielę, przez babcię.', 'Stan idealny, panie, jak z fabryki.', 'Ani jednej rysy, mówię panu.', 'Leżało w szufladzie, nic nie ruszane.'],
    counter: ['Panie, {p} i ani złotówki mniej.', 'Niech będzie {p}, ale robi mi pan krzywdę.', 'No... {p}. Ostatnie słowo.'],
    insult: ['Pan sobie żarty robi?!', 'Za tyle to se mogę w domu na to popatrzeć.'],
    angry: ['Idę do konkurencji!', 'Złodziejstwo w biały dzień! Do widzenia!'],
    accept: ['Dobra, bierz pan. Ubijamy.', 'Zgoda, niech stracę.'],
    refuse: ['No to nie. Łaska bez łaski.', 'Pan jeszcze pożałuje!'],
    defect: ['Eee... tego wcześniej nie było!', 'A to... to od pudełka się porysowało.', 'No dobra, dobra, może troszkę używane.']
  },
  litosc: {
    hello: ['Dzień dobry... przepraszam, że przeszkadzam...', 'Panie, ja w strasznej sytuacji jestem...'],
    claim: ['Dziecko mi choruje, na leki brakuje. To ostatnia cenna rzecz w domu.', 'Pamiątka po mamie, świeć Panie nad jej duszą... serce mi pęka, ale muszę.', 'Komornik mi wszystko zabrał, zostało tylko to.'],
    counter: ['Panie, dzieci głodne w domu... {p}, błagam.', 'Ja nie mam na chleb, a pan mi tu... {p}, proszę.'],
    insult: ['Bóg panu wybaczy... ja nie.'],
    angry: ['Nie ma w panu krzty serca!'],
    accept: ['Niech panu Bóg w dzieciach wynagrodzi!'],
    refuse: ['Ludzie, ludzie... gdzie wasze serca.'],
    defect: ['Ojej... nie zauważyłem, przysięgam na wszystko.']
  },
  flirt: {
    hello: ['Cześć, przystojniaku... Od razu widać, że tu rządzi prawdziwy mężczyzna.', 'Hej, kotku. Słyszałam, że jesteś najhojniejszy w mieście... to prawda?'],
    claim: ['Dla ciebie specjalna cena, bo masz takie ładne oczy.', 'Prawdziwy skarb, kochanie, tak jak ja.'],
    counter: ['Oj, nie bądź taki... {p} i może kiedyś wpadnę na kawę.', 'Taki duży chłopiec, a tak mało daje? {p}, słonko.', '{p}, misiu, dla ciebie to drobiazg.'],
    insult: ['Ała, złamałeś mi serce, misiu.'],
    angry: ['Pff! Znajdę sobie hojniejszego lombardzistę.'],
    accept: ['Wiedziałam, że się dogadamy, kotku. Buziaczki!'],
    refuse: ['Jeszcze za mną zatęsknisz, przystojniaku.'],
    defect: ['Oj tam, oj tam, kto by patrzył na takie szczególiki...']
  },
  menel: {
    counter: ['Szefie, {p} i jestem pana dłużnikiem do końca życia.', 'Szefuńciu... {p}. Na bułeczki.'],
    accept: ['Dziękuję, szefuńciu! Idę po... chleb.'],
    angry: ['Ech, nikt nie docenia antyków...'],
    defect: ['To... to jest patyna, szefie! Antyki tak mają!']
  },
  kombinator: {
    counter: ['{p}, mordo, ostatnia cena, bo jadę do Niemca.', 'Dobra, {p} i nikt nic nie wie.'],
    accept: ['Szacun, mordo.'],
    angry: ['Wiocha, idę gdzie indziej.'],
    defect: ['Ej, to nie ja, tak było, jak... kupowałem.']
  }
};
const FAKE_REPLY = ['Jak to nie złoto?! Ciotka mnie oszukała!', 'Ojej... no to może... chociaż coś pan da?', 'Przysięgam, ja nie wiedziałem!'];
const REDEEM_LINES = ['Przyszedłem po swoje: {item}. Mam {p}, tak jak się umawialiśmy.', 'Dzień dobry, odbieram zastaw: {item}. Proszę, {p}, co do grosza.'];
const REDEEM_THANKS = ['Dziękuję, do zobaczenia!', 'No, jest moje maleństwo. Dzięki, szefie!'];
const ZBYSZEK = ['Synek mi choruje, na syrop potrzebuję.', 'Teraz córka chora. I synek dalej.', 'Pies chory. I teściowa. Wszyscy chorzy, panie!', 'Ja już sam nie wiem, kto jest chory. Ale ktoś na pewno.'];

const REGULARS = {
  zdzisiek: {
    name: 'Zdzisiek', pers: 'menel', items: ['krasnal', 'karty', 'zapalniczka', 'otwieracz', 'wiertarka', 'wentylator', 'srebrnyWisiorek'], pawn: 0.35, rel: 0.3, pat: 3, desp: [0.3, 0.5],
    look: { skin: '#e0a98a', hair: '#5a4a3a', hairStyle: 1, shirt: '#6b5b3e', stubble: true, nose: '#d0485a', cap: '#3d4a2a' },
    hello: ['Szefie, szefuńciu, dzień dobry! Mam tu skarb prawdziwy.', 'Kierowniku, ja tylko na chwileczkę, bo mi się spieszy... do sklepu.', 'Dzień dobry panu! Ja dzisiaj trzeźwy jak niemowlę, słowo honoru.'],
    claim: ['To jest antyk, przedwojenny, mówię panu!', 'Po cioci mam. Znaczy... ciocia by chciała, żebym sprzedał.', 'Znalazłem... znaczy, kupiłem. Dawno. Nówka.'],
    beg: ['Szefie, ratuj... żona mnie z domu wyrzuciła jeszcze w 2012, od tamtej pory zbieram na bilet. Brakuje mi akurat {p}.', 'Panie kierowniku, pamięta pan ten mój krasnal? Oddam w piątek, daj pan {p} na chleb... i małą oranżadę.']
  },
  stasiu: {
    name: 'Stasiu spod Żabki', pers: 'menel', items: ['karty', 'zapalniczka', 'otwieracz', 'mlotek', 'zegarekZwykly'], pawn: 0.15, rel: 0.25, pat: 4, desp: [0.25, 0.45],
    look: { skin: '#d89b7e', hair: '#7a7a7a', hairStyle: 1, shirt: '#4a5a40', stubble: true, nose: '#c84a4a', cap: '#2b2b2b' },
    hello: ['Szanowanie, szefie. Dawniej to ja dźwigiem na budowie machałem...', 'Bry, kierowniku! Stasiu melduje się spod sklepu.'],
    claim: ['Na piwko... znaczy na drożdżówkę zbieram. Daj pan grosze jakieś.', 'Z mojego warsztatu jeszcze, jak budowałem osiedle. Solidna robota!'],
    beg: ['Szefie, wypiłem już trzy piwka z chłopakami, a do kompletu brakuje mi równo {p}. Nie bądź pan żyła!', 'Panie, ręce mi się trzęsą jak po nocnej zmianie na dźwigu. Poratuj pan {p}, w poniedziałek oddam.']
  },
  zenek: {
    name: 'Zenek „Bąbel”', pers: 'menel', items: ['zapalniczka', 'karty', 'otwieracz', 'krasnal', 'klucze'], pawn: 0.2, rel: 0.2, pat: 3, desp: [0.25, 0.45],
    look: { skin: '#e5b092', hair: '#4a3520', hairStyle: 0, shirt: '#7a4a3a', stubble: true, nose: '#d9534f', glasses: true },
    hello: ['Czołem, prezesie! Zenek „Bąbel” z tej strony, hydraulik na emeryturze.', 'Dzień dobry! Tylko na sekundkę, bo mi kumpel miejsce na ławce trzyma.'],
    claim: ['Ostatnia pamiątka z kiosku przy dworcu. Bierze pan za parę złotych?', 'Znalezione przy naprawie rury. Czyste jak łza!'],
    beg: ['Prezesie, mój kot Mruczek nie jadł od wczoraj... znaczy ja nie piłem. Poratuj pan {p}, złoty człowieku.', 'Zostało mi w kieszeni 70 groszy i guzik. Brakuje dokładnie {p} na mały „kompocik”. Da pan?']
  },
  mietek: {
    name: 'Pan Mietek', pers: 'zwykly', items: ['wiertarka', 'zegarek', 'aparat', 'grzejnik', 'klucze'], pawn: 0.85, rel: 0.92, pat: 4, desp: [0.6, 0.8],
    look: { skin: '#efc3a0', hair: '#cfcfcf', hairStyle: 1, shirt: '#6f8a4f', plaid: true, glasses: true },
    hello: ['Dzień dobry, sąsiedzie. Znowu do pana, jak co miesiąc.', 'Szanowanie. Emerytura się spóźnia, to przyszedłem.'],
    claim: ['Sprzęt zadbany, sam pan wie, że ja o swoje dbam.', 'Mało używane, tylko na działce.']
  },
  seba: {
    name: 'Seba', pers: 'kombinator', items: ['telefon', 'laptop', 'pad', 'lancuszek', 'telefon', 'zegarekSportowy'], pawn: 0.3, rel: 0.5, pat: 3, desp: [0.45, 0.7], fake: 0.5, liar: 0.5,
    look: { skin: '#e8b892', hair: '#2b1d12', hairStyle: 0, shirt: '#1d3fa8', stripes: true, cap: '#f0f0f0' },
    hello: ['Siema szefie, mam towar, nie pytaj skąd.', 'Elo. Szybki deal, bo mam ziomka w aucie.'],
    claim: ['Nówka sztuka, nie śmigany, gwarancja ruska, do bramy.', 'Oryginał, mordo, prosto z salonu.', 'Ani jednej rysy, na matkę.']
  },
  grazyna: {
    name: 'Pani Grażyna', pers: 'zwykly', items: ['pierscionek', 'lancuszek', 'aparat', 'zegarek', 'zegarekElegancki'], pawn: 0.7, rel: 0.75, pat: 6, desp: [0.65, 0.85],
    look: { skin: '#f1c6a6', hair: '#a3322a', hairStyle: 3, shirt: '#c25a9a', lips: '#c0304a' },
    hello: ['Dzień dobry. Tylko proszę mnie nie oszukiwać, ja się znam!', 'Witam. Mąż nie wie, że tu jestem, więc szybciutko.'],
    claim: ['Pamiątka rodzinna, wartość nie do opisania. Ale opiszę: dużo.', 'Stan idealny, nosiłam tylko na komunię siostrzeńca.']
  },
  zbyszek: {
    name: 'Pan Zbyszek', pers: 'litosc', items: ['zegarek', 'aparat', 'sluchawki', 'pierscionek', 'grzejnik', 'srebrneKolczyki', 'srebrnyWisiorek'], pawn: 0.6, rel: 0.6, pat: 4, desp: [0.4, 0.6],
    look: { skin: '#e3b393', hair: '#6b5a48', hairStyle: 0, shirt: '#8a8a7a', stubble: true },
    hello: ['Dzień dobry, panie kochany... znowu ja.', 'Szefie, pan wie, że ja bym nie przyszedł, gdyby nie musiał...']
  },
  kleo: {
    name: 'Pani Kleo', pers: 'flirt', items: ['pierscionek', 'lancuszek', 'telefon', 'zegarek', 'zegarekElegancki', 'lancuszek'], pawn: 0.4, rel: 0.5, pat: 6, desp: [0.55, 0.8], fake: 0.5, liar: 0.5,
    look: { skin: '#f3cdb0', hair: '#f0d27a', hairStyle: 2, shirt: '#d0204a', lips: '#d0103a' },
    hello: ['No hej, przystojniaku zza lady... tęskniłeś?', 'Cześć, misiu. Wyglądasz dziś wyjątkowo... hojnie.']
  },
  marek: {
    name: 'Pan Marek (taksówkarz)', pers: 'zwykly', items: ['zegarekSportowy', 'zegarekZwykly', 'telefon', 'glosnik', 'klucze', 'wiertarka'], pawn: 0.45, rel: 0.7, pat: 4, desp: [0.5, 0.75],
    look: { skin: '#e6b895', hair: '#3a3028', hairStyle: 0, shirt: '#2f3a4a', stubble: true, cap: '#1e242c' },
    hello: ['Dzień dobry! Z nocnej zmiany wracam, ale korki takie, że głowa mała.', 'Cześć! Paliwo znowu podrożało, wpadłem zrobić mały interes.'],
    claim: ['Klient zostawił na tylnym siedzeniu tydzień temu. Nikt nie szukał.', 'Woziłem w bagażniku na wszelki wypadek, ale tylko miejsce zajmuje.']
  },
  halina: {
    name: 'Pani Halina (kolekcjonerka)', pers: 'zwykly', items: ['moneta', 'zegarekElegancki', 'aparat', 'krasnal', 'srebrneKolczyki'], pawn: 0.3, rel: 0.8, pat: 5, desp: [0.55, 0.8],
    look: { skin: '#f2ccb0', hair: '#b8b0a8', hairStyle: 3, shirt: '#5a3a6a', glasses: true, lips: '#9a3a5a' },
    hello: ['Dzień dobry! Właśnie wracam z pchlego targu i mam coś ciekawego.', 'Witam serdecznie! Wie pan, w mojej kolekcji zrobiło się trochę ciasno...'],
    claim: ['Kupiłam to kiedyś od starego zegarmistrza z Rynku. Prawdziwa perełka!', 'Leżało u mnie w gablocie pięć lat. Pora przekazać w dobre ręce.']
  }
};
function ln(c, key) {
  if (c.def && c.def[key]) return pick(c.def[key]);
  const L = LINES[c.pers];
  return pick((L && L[key]) || LINES.zwykly[key]);
}
function randomLook(female, pers) {
  const L = {
    skin: pick(['#f1c6a6', '#e8b892', '#d9a07a', '#c68a5e', '#8d5a3b']),
    hair: pick(['#2b1d12', '#5a3a22', '#a07040', '#d8c07a', '#777777', '#111111']),
    shirt: pick(['#7a2e2e', '#2e5a7a', '#4a7a2e', '#7a6a2e', '#5a2e7a', '#333333', '#8a5a3a']),
    hairStyle: female ? pick([2, 3]) : pick([0, 0, 1]),
    stubble: !female && Math.random() < 0.4,
    glasses: Math.random() < 0.2,
    cap: !female && Math.random() < 0.2 ? pick(['#222222', '#aa2222', '#2a4a8a']) : null,
    lips: female ? pick(['#b03050', '#c04060', '#9a4040']) : null
  };
  if (pers === 'flirt') { L.lips = '#d0103a'; L.shirt = pick(['#d0204a', '#c0208a', '#222222']); L.hairStyle = 2; }
  if (pers === 'litosc') { L.shirt = pick(['#6a6a5a', '#5a5a6a', '#6a5a4a']); }
  return L;
}

/* =====================================================================
   POGODA I SEZONY
   ===================================================================== */
const SEASONS = {
  lato: { name: 'Lato', weather: ['słońce', 'słońce', 'upał', 'upał', 'deszcz'], demand: { wentylator: 2.2, wedka: 2.0, hulajnoga: 2.2, grzejnik: 0.2, sanki: 0.1, narty: 0.1 } },
  jesien: { name: 'Jesień', weather: ['deszcz', 'deszcz', 'pochmurno', 'wiatr', 'słońce'], demand: { laptop: 1.4, grzejnik: 1.3, gitara: 1.3, ekspres: 1.4, wentylator: 0.4, wedka: 0.6, hulajnoga: 0.5 } },
  zima: { name: 'Zima', weather: ['śnieg', 'śnieg', 'mróz', 'mróz', 'pochmurno'], demand: { grzejnik: 2.5, sanki: 2.5, narty: 2.4, konsola: 1.5, pierscionek: 1.3, lancuszek: 1.3, bransoletka: 1.3, wentylator: 0.2, wedka: 0.3, hulajnoga: 0.1 } },
  wiosna: { name: 'Wiosna', weather: ['słońce', 'deszcz', 'pochmurno', 'słońce'], demand: { wiertarka: 1.6, szlifierka: 1.6, krasnal: 2.0, wedka: 1.6, hulajnoga: 1.7, grzejnik: 0.5, sanki: 0.2, narty: 0.2 } }
};
const SEASON_ORDER = ['lato', 'jesien', 'zima', 'wiosna'];
const WEATHER_ICON = { 'słońce': '☀️', 'upał': '🥵', 'deszcz': '🌧️', 'pochmurno': '☁️', 'wiatr': '💨', 'śnieg': '❄️', 'mróz': '🥶' };
function weatherLine() {
  const w = S.weather;
  if (w === 'upał') return S.upg.klima ? pick(['O, jak przyjemnie chłodno u was!', 'Dobrze, że macie klimę, bo na dworze piekarnik.']) : pick(['Uff, ale gorąco! Klimy nie macie?', 'Jezu, jak tu duszno, jak w saunie.']);
  if (w === 'deszcz') return pick(['Boże, ale mokro, przemokłem do suchej nitki.', 'Leje jak z cebra, parasol mi wywiało.']);
  if (w === 'śnieg') return pick(['Ale sypie! Ledwo doszedłem.', 'Śnieg po kolana, a pan siedzi w cieple.']);
  if (w === 'mróz') return S.upg.ogrzewanie ? pick(['O, ciepło u was, aż się chce zostać.']) : pick(['Brr, zimno tu u was jak na dworze!', 'Pan tu nie grzeje? Zęby mi szczękają.']);
  if (w === 'wiatr') return pick(['Ale wieje, prawie mnie zdmuchnęło.']);
  return null;
}
function weatherPenalty() {
  const w = S.weather;
  if (w === 'śnieg') return 2;
  if (w === 'deszcz') return 1;
  if (w === 'upał') return S.upg.klima ? 0 : 1;
  if (w === 'mróz') return S.upg.ogrzewanie ? 0 : 1;
  return 0;
}

/* =====================================================================
   STAN GRY
   ===================================================================== */
const RENT = 800;
const RATE = 0.03;            // odsetki za każdy dzień zastawu (do niedzieli)
const OPEN = 540, CLOSE = 1020; // 9:00 – 17:00
const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const BOSS = { name: 'Szef (Pan Ryszard)', look: { skin: '#e8b892', hair: '#888888', hairStyle: 1, shirt: '#222222', glasses: true } };
const UPGRADES = [
  { key: 'farba', name: 'Malowanie ścian', cost: 1500, desc: 'Koniec z odpadającą farbą. Lepsze wrażenie, więcej klientów.' },
  { key: 'blat', name: 'Nowy blat', cost: 1200, desc: 'Zamiast porysowanego blatu z taśmą: elegancka lada.' },
  { key: 'neon', name: 'Naprawa neonu', cost: 700, desc: 'Neon przestaje mrugać. Lombard widać z daleka.' },
  { key: 'klima', name: 'Klimatyzacja', cost: 2000, desc: 'W upały klienci nie narzekają i nie omijają lombardu.' },
  { key: 'ogrzewanie', name: 'Ogrzewanie', cost: 1500, desc: 'Zimą jest ciepło, a mróz nie odstrasza klientów.' },
  { key: 'kamery', name: 'Monitoring (kamery)', cost: 1800, desc: 'Nagrania chronią cię przy konfiskacie kradzionego towaru (bez mandatu) i podnoszą nagrodę za złapanie złodzieja.' },
  { key: 'mag1', name: 'Rozbudowa magazynu I', cost: 4000, desc: 'Zaplecze (kupione): +8 miejsca.' },
  { key: 'mag2', name: 'Rozbudowa magazynu II', cost: 9000, req: 'mag1', desc: 'Zaplecze (kupione): +12 miejsca.' },
  { key: 'zast1', name: 'Regał na zastawy I', cost: 3000, desc: 'Przechowalnia zastawów: +8 miejsca.' },
  { key: 'zast2', name: 'Regał na zastawy II', cost: 6500, req: 'zast1', desc: 'Przechowalnia zastawów: +12 miejsca.' }
];
const S = {
  day: 0, cash: 2500, goldPrice: 240, silverPrice: 6,
  queue: [], cur: null, todayRegs: [],
  shut: 1, shutT: 1, lean: 0, talkUntil: 0,
  inventory: [], pawns: [], offers: [], blackMarket: [], scans: [],
  regulars: {}, upg: {}, lastWeight: null,
  season: 'lato', seasonLeft: 2, weather: 'słońce',
  weekStartCash: 2500, sel: null, lastBossWeek: -1,
  time: OPEN, energy: 100, coffees: 0, buffUntil: 0, nextCoffeeAt: 0, redeemsToday: [], boss: null, alerts: [], weatherCd: 0, rumor: null, police: 0
};
const buffed = () => S.time < S.buffUntil;
const tired = () => S.energy < 35;
const shaky = () => S.coffees > 3;
const capacity = () => 12 + (S.upg.mag1 ? 8 : 0) + (S.upg.mag2 ? 12 : 0);
const pawnCap = () => 12 + (S.upg.zast1 ? 8 : 0) + (S.upg.zast2 ? 12 : 0);
const RUMORS = [
  { text: '„Podobno w stawie biorą karpie!”', type: 'wedka', mult: 2.2 },
  { text: '„W gminie remontują świetlicę — każdy szuka sprzętu.”', type: 'wiertarka', mult: 2.1 },
  { text: '„Zepsuł się transformator, na osiedlu zimno w nocy.”', type: 'grzejnik', mult: 2.2 },
  { text: '„W mieście zakładają nowy zespół weselny.”', type: 'gitara', mult: 2.2 },
  { text: '„Sąsiad robi wesele córki, wszyscy chcą wyglądać bogato.”', type: 'lancuszek', mult: 1.9 },
  { text: '„Młodzi z osiedla robią turniej w grę!”', type: 'konsola', mult: 2.2 },
  { text: '„W remizie dyskoteka w sobotę — brakuje sprzętu.”', type: 'glosnik', mult: 2.2 },
  { text: '„Pani z poczty mówi, że kawa w sklepie podrożała.”', type: 'ekspres', mult: 2.0 },
  { text: '„Wójt obiecał ścieżkę rowerową, ludzie kupują hulajnogi.”', type: 'hulajnoga', mult: 2.1 },
  { text: '„Górki zasypało śniegiem — dzieciaki marudzą rodzicom.”', type: 'sanki', mult: 2.3 },
  { text: '„Ostatnio kradną na działkach, ludzie boją się o ozdoby.”', type: 'krasnal', mult: 0.4 },
  { text: '„Skwar ma trzymać cały tydzień — w sklepach pusto.”', type: 'wentylator', mult: 2.2 }
];
const rumorMult = type => (S.rumor && S.rumor.type === type ? S.rumor.mult : 1);
function rollRumor() { S.rumor = S.day >= 2 ? pick(RUMORS) : null; }
const sizeOf = it => ITEMS[it.type].size || 1;
const usedSpace = () => S.inventory.filter(i => !i.slot).reduce((a, i) => a + sizeOf(i.item), 0);
const fits = it => usedSpace() + sizeOf(it) <= capacity();
const usedPawnSpace = () => S.pawns.filter(p => p.status === 'aktywny').reduce((a, p) => a + sizeOf(p.item), 0);
const fitsPawn = () => true;
const PLACES = ['salon RTV na Rynku', 'mieszkanie przy ul. Lipowej', 'jubiler „Złota Rybka”', 'auto pod Biedronką', 'działka na ROD „Słonecznik”', 'szkoła muzyczna', 'sklep wędkarski „Szczupak”'];
const HINTS = { cap: 'w czapce z daszkiem', stripes: 'w dresie z paskami', stubble: 'nieogolony', glasses: 'w okularach' };
const NERVOUS = ['Tylko szybko, bo mi się spieszy.', 'Paragonu nie mam, ale to moje, serio.', 'Pan nie pyta skąd, dobra?', 'Kolega mi dał... znaczy, sprzedał.'];
function genAlerts() {
  S.alerts = S.alerts.filter(a => S.day - a.day < 3 && !a.done);
  while (S.alerts.length < 3) {
    const type = pick(Object.keys(ITEMS).filter(k => k !== 'krasnal')), t = ITEMS[type], m = t.models ? pick(t.models) : null;
    S.alerts.push({ id: UID++, day: S.day, type, model: m ? m[0] : null, base: m ? m[1] : null, hint: pick(Object.keys(HINTS)), place: pick(PLACES), done: false });
  }
}
function spend(min) { S.time += min; S.energy = Math.max(0, S.energy - min * 0.1); updateHUD(); }
function makeCoffee() {
  if (S.cur && (S.cur.state === 'talk' || S.cur.state === 'opening')) { toast('Najpierw obsłuż klienta!'); return; }
  if (S.time >= CLOSE) { toast('Już po godzinach.'); return; }
  if (S.coffees >= 2) { toast('☕ Wypiłeś już dziś 2 kawy — limit na zmianę!'); return; }
  if (S.time < S.nextCoffeeAt) { toast(`☕ Dopiero piłeś kawę — kolejna po ${hhmm(S.nextCoffeeAt)}.`); return; }
  spend(15); S.cash -= 10; S.coffees++;
  S.nextCoffeeAt = S.time + 120;
  S.energy = Math.min(100, S.energy + 35); S.buffUntil = S.time + 90;
  toast(`☕ Kawa (${S.coffees}/2)! Energia +35%, bonus skupienia przez 1,5 h.`);
  updateHUD();
}
for (const k in REGULARS) S.regulars[k] = { trust: 0, visits: 0, redeemed: 0, lost: 0 };
const upgCount = () => UPGRADES.filter(u => S.upg[u.key] && ['farba', 'blat', 'neon'].includes(u.key)).length;

/* =====================================================================
   SCENA
   ===================================================================== */
const SCALE = 3;
const cv = $('scene'), ctx = cv.getContext('2d');
cv.width = W * SCALE; cv.height = H * SCALE; ctx.imageSmoothingEnabled = false;
function crispText(text, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.save();
  ctx.scale(1 / SCALE, 1 / SCALE);
  ctx.font = `${weight} ${size}px monospace`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.92;
  ctx.filter = 'blur(0.65px)';
  ctx.fillText(text, Math.round(x * SCALE), Math.round(y * SCALE));
  ctx.restore();
}
const WX = 96, WY = 22, WW = 128, WH = 96;
const REG = { komputer: [8, 92, 76, 80], polki: [244, 50, 72, 108], okno: [WX, WY, WW, WH], blat: [140, 126, 60, 34] };
let hover = null;
let T = 0;
const rainDrops = Array.from({ length: 30 }, () => [Math.random(), Math.random()]);

function drawWeatherOutside(x, y, w, h) {
  const wt = S.weather;
  const sky = { 'słońce': '#7ec8f0', 'upał': '#f0c070', 'deszcz': '#4a5868', 'pochmurno': '#8a96a0', 'wiatr': '#9ab0c0', 'śnieg': '#c8d0d8', 'mróz': '#a8c8e8' }[wt] || '#7ec8f0';
  R(ctx, x, y, w, h, sky);
  R(ctx, x, y + h - 10, w, 10, wt === 'śnieg' || wt === 'mróz' ? '#eef2f6' : '#5a5a5a'); // chodnik
  R(ctx, x + 2, y + h - 30, 6, 20, '#6a4a3a'); // kamienica naprzeciwko
  if (wt === 'słońce' || wt === 'upał') C(ctx, x + w - 6, y + 6, 3, '#fff2a0');
  if (wt === 'deszcz') for (const d of rainDrops) { const yy = (d[1] * h + T * 90) % h; R(ctx, x + Math.floor(d[0] * w), y + Math.floor(yy), 1, 3, '#b8d0e8'); }
  if (wt === 'śnieg') for (const d of rainDrops) { const yy = (d[1] * h + T * 15) % h; P(ctx, x + Math.floor((d[0] * w + Math.sin(T + d[1] * 9) * 2 + w) % w), y + Math.floor(yy), '#ffffff'); }
  if (wt === 'wiatr') for (let i = 0; i < 3; i++) { const xx = (T * 60 + i * 9) % w; P(ctx, x + Math.floor(xx), y + 8 + i * 9, '#c8a050'); }
}

function drawCustomer(g, L, x, by, t, talk) {
  by += Math.round(Math.sin(t * 2) * 0.6);
  // ręce, tułów
  R(g, x - 21, by - 26, 4, 26, shade(L.shirt, -20)); R(g, x + 17, by - 26, 4, 26, shade(L.shirt, -20));
  R(g, x - 17, by - 28, 34, 28, L.shirt); R(g, x - 15, by - 30, 30, 2, L.shirt);
  if (L.stripes) { R(g, x - 17, by - 28, 2, 28, '#ffffff'); R(g, x + 15, by - 28, 2, 28, '#ffffff'); R(g, x - 2, by - 28, 1, 28, '#cccccc'); }
  if (L.plaid) { for (let yy = by - 28; yy < by; yy += 4) R(g, x - 17, yy, 34, 1, shade(L.shirt, -30)); for (let xx = x - 15; xx < x + 17; xx += 5) R(g, xx, by - 28, 1, 28, shade(L.shirt, -30)); }
  if (L.hairStyle === 2 || L.hairStyle === 3) R(g, x - 10, by - 50, 20, 20, L.hair); // włosy z tyłu
  R(g, x - 3, by - 34, 6, 5, shade(L.skin, -15));
  // głowa
  R(g, x - 8, by - 52, 16, 18, L.skin); R(g, x - 9, by - 47, 1, 6, L.skin); R(g, x + 8, by - 47, 1, 6, L.skin);
  const hs = L.hairStyle;
  if (hs === 0) { R(g, x - 8, by - 54, 16, 5, L.hair); R(g, x - 8, by - 49, 2, 4, L.hair); R(g, x + 6, by - 49, 2, 4, L.hair); }
  else if (hs === 1) { R(g, x - 9, by - 49, 2, 6, L.hair); R(g, x + 7, by - 49, 2, 6, L.hair); R(g, x - 6, by - 53, 12, 1, shade(L.skin, 15)); }
  else if (hs === 2) { R(g, x - 9, by - 55, 18, 6, L.hair); R(g, x - 10, by - 50, 3, 18, L.hair); R(g, x + 7, by - 50, 3, 18, L.hair); }
  else { R(g, x - 11, by - 58, 22, 8, L.hair); R(g, x - 12, by - 51, 4, 14, L.hair); R(g, x + 8, by - 51, 4, 14, L.hair); P(g, x - 11, by - 59, L.hair); P(g, x + 3, by - 59, L.hair); }
  // oczy
  const blink = (t * 1000) % 4000 < 120;
  if (!blink) { R(g, x - 5, by - 45, 2, 2, '#1a1a1a'); R(g, x + 3, by - 45, 2, 2, '#1a1a1a'); }
  else { R(g, x - 5, by - 44, 2, 1, '#1a1a1a'); R(g, x + 3, by - 44, 2, 1, '#1a1a1a'); }
  R(g, x - 6, by - 47, 3, 1, shade(L.hair, -20)); R(g, x + 3, by - 47, 3, 1, shade(L.hair, -20));
  if (L.glasses) { const k = '#222222'; for (const ox of [-7, 2]) { R(g, x + ox, by - 46, 5, 1, k); R(g, x + ox, by - 42, 5, 1, k); R(g, x + ox, by - 46, 1, 5, k); R(g, x + ox + 4, by - 46, 1, 5, k); } R(g, x - 2, by - 45, 4, 1, k); }
  R(g, x - 1, by - 43, 2, 3, L.nose || shade(L.skin, -25));
  if (L.nose) { P(g, x - 6, by - 41, '#e07070'); P(g, x + 5, by - 41, '#e07070'); }
  if (L.stubble) for (let yy = by - 40; yy < by - 34; yy++) for (let xx = x - 7; xx < x + 7; xx++) if ((xx + yy) % 2 === 0) P(g, xx, yy, shade(L.skin, -45));
  const mo = talk && Math.floor(t * 8) % 2;
  R(g, x - 3, by - 38, 6, mo ? 2 : 1, L.lips || '#7a3b2e');
  if (L.cap) { R(g, x - 9, by - 57, 18, 6, L.cap); R(g, x - 9, by - 52, 22, 2, shade(L.cap, -30)); }
}

function drawShop() {
  const old = !S.upg.farba;
  // ściana po naszej stronie
  R(ctx, 0, 0, W, H, old ? '#6a5a48' : '#2f4f5f');
  if (old) {
    for (let x = 0; x < W; x += 13) R(ctx, x, 0, 1, H, '#5e4f3e');
    const patches = [[20, 66, 14, 8], [70, 10, 10, 14], [232, 20, 18, 9], [300, 70, 12, 16], [40, 30, 8, 5], [262, 8, 9, 6]];
    for (const [x, y, w, h] of patches) { R(ctx, x, y, w, h, '#9a8a6e'); R(ctx, x + 2, y + 1, w - 4, h - 2, '#b4a684'); P(ctx, x + w, y + 2, '#9a8a6e'); }
    R(ctx, 58, 60, 1, 12, '#3d3226'); R(ctx, 59, 71, 1, 8, '#3d3226'); R(ctx, 236, 40, 1, 10, '#3d3226'); R(ctx, 237, 49, 3, 1, '#3d3226');
  } else {
    R(ctx, 0, 90, W, 34, '#3b2a22'); R(ctx, 0, 90, W, 2, '#c9a227');
    for (let x = 6; x < W; x += 26) R(ctx, x, 94, 1, 28, '#2e2019');
  }
  // neon
  R(ctx, 112, 3, 96, 15, '#151515');
  const flick = !S.upg.neon && (Math.sin(T * 17) > 0.6 || Math.sin(T * 3.1) > 0.9);
  if (S.upg.neon) { ctx.fillStyle = 'rgba(255,79,163,0.35)'; ctx.fillRect(114, 5, 92, 11); }
  crispText(flick ? 'L MBARD' : 'LOMBARD', 160, 10.5, 32, S.upg.neon ? '#ff6ab8' : '#b0306a', 'center', 'bold');
  // kalendarz
  R(ctx, 10, 12, 50, 48, '#e9e4d4'); R(ctx, 10, 12, 50, 12, '#bb3333');
  crispText(DAYS[S.day % 7].slice(0, 3).toUpperCase(), 35, 18.5, 22, '#ffffff', 'center', 'bold');
  crispText('TYDZ. ' + (Math.floor(S.day / 7) + 1), 35, 31, 18, '#222222', 'center', 'bold');
  crispText(SEASONS[S.season].name.toUpperCase(), 35, 42, 17, '#333333', 'center', 'bold');
  crispText(WEATHER_ICON[S.weather] || '', 35, 53, 22, '#222222', 'center', 'normal');
  // zegar ścienny
  C(ctx, 78, 30, 11, '#222222'); C(ctx, 78, 30, 10, '#f2eedf');
  const hA = ((S.time / 60) % 12) / 12 * Math.PI * 2, mA = (S.time % 60) / 60 * Math.PI * 2;
  ctx.strokeStyle = '#111111'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(78.5, 30.5); ctx.lineTo(78.5 + Math.sin(hA) * 5, 30.5 - Math.cos(hA) * 5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(78.5, 30.5); ctx.lineTo(78.5 + Math.sin(mA) * 7.5, 30.5 - Math.cos(mA) * 7.5); ctx.stroke();
  R(ctx, 64, 44, 28, 10, '#1a1410');
  crispText(hhmm(S.time), 78, 49.5, 18, '#ffe066', 'center', 'bold');
}

function drawWindow() {
  // przestrzeń klienta
  R(ctx, WX, WY, WW, WH, '#5d6b4e');
  for (let y = WY + 60; y < WY + WH; y += 6) R(ctx, WX, y, WW, 1, '#53614a');
  R(ctx, WX, WY + 58, WW, 2, '#46523e');
  R(ctx, WX + 10, WY + 12, 18, 24, '#d9cfa3'); R(ctx, WX + 12, WY + 15, 14, 2, '#aa3333'); R(ctx, WX + 12, WY + 20, 12, 1, '#555555'); R(ctx, WX + 12, WY + 23, 10, 1, '#555555');
  // przeszklone drzwi wejściowe z widokiem na pogodę
  const dx = WX + 86, dy = WY + 8;
  R(ctx, dx - 3, dy - 3, 34, 84, '#3a2a1c');
  drawWeatherOutside(dx, dy, 28, 78);
  R(ctx, dx + 13, dy, 2, 78, '#3a2a1c'); R(ctx, dx + 22, dy + 40, 3, 2, '#c9a227');
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(dx + 2, dy + 2, 3, 30);
  // koguty policji za drzwiami wejściowymi
  if (S.police) {
    const fl = Math.floor(T * 7) % 2;
    ctx.fillStyle = fl ? 'rgba(255,30,30,0.55)' : 'rgba(30,120,255,0.55)';
    ctx.fillRect(dx, dy, 28, 78);
    ctx.fillStyle = fl ? 'rgba(255,40,40,0.16)' : 'rgba(40,130,255,0.16)';
    ctx.fillRect(WX, WY, WW, WH);
  }
  // klient
  if (S.cur && S.cur.look) {
    ctx.save(); ctx.beginPath(); ctx.rect(WX, WY, WW, WH); ctx.clip();
    drawCustomer(ctx, S.cur.look, S.police >= 2 ? 140 : 160, WY + WH + 2, T, performance.now() < S.talkUntil);
    // policjant wchodzący do okienka
    if (S.police >= 2) {
      const cop = { skin: '#efc3a0', hair: '#2a221a', hairStyle: 0, shirt: '#1a2f5c', cap: '#13244a', stubble: false, glasses: false };
      drawCustomer(ctx, cop, 188, WY + WH + 2, T + 0.7, true);
      // odznaka na czapce i żółty pasek kamizelki POLICJA
      R(ctx, 187, WY + WH - 53, 3, 2, '#e6e8ec');
      R(ctx, 173, WY + WH - 16, 30, 3, '#f2d030');
    }
    ctx.restore();
  }
  // szyba, kraty
  ctx.fillStyle = 'rgba(170,210,255,0.10)'; ctx.fillRect(WX, WY, WW, WH);
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  for (let k = 0; k < 26; k++) { ctx.fillRect(WX + 8 + k, WY + 50 - k, 3, 1); ctx.fillRect(WX + 20 + k, WY + 60 - k, 1, 1); }
  for (let x = WX + 16; x < WX + WW; x += 16) R(ctx, x, WY, 1, WH, 'rgba(25,25,25,0.6)');
  // roleta okienka
  const sh = Math.round(WH * S.shut);
  if (sh > 0) {
    R(ctx, WX, WY, WW, sh, '#8e9196');
    for (let y = WY + 3; y < WY + sh - 2; y += 4) { R(ctx, WX, y, WW, 1, '#6c6f74'); R(ctx, WX, y + 1, WW, 1, '#a3a6ab'); }
    R(ctx, WX, WY + sh - 3, WW, 3, '#5a5c60'); R(ctx, WX + WW / 2 - 8, WY + sh - 6, 16, 3, '#3d3f42');
  }
  // rama
  R(ctx, WX - 4, WY - 4, WW + 8, 4, '#2b1d13'); R(ctx, WX - 4, WY, 4, WH, '#2b1d13'); R(ctx, WX + WW, WY, 4, WH, '#2b1d13');
  R(ctx, WX + 30, WY + WH, 68, 5, '#1a120c');
}

function drawCounter() {
  if (!S.upg.blat) {
    R(ctx, 0, 122, W, 58, '#6e4a2b'); R(ctx, 0, 122, W, 3, '#8a6038');
    const sc = [[100, 140, 14], [190, 150, 9], [230, 132, 18], [120, 165, 11], [205, 168, 7], [92, 128, 6]];
    for (const [x, y, l] of sc) for (let i = 0; i < l; i++) P(ctx, x + i, y + Math.floor(i / 4), '#8f6a45');
    R(ctx, 210, 155, 16, 5, '#9c9c94'); R(ctx, 210, 155, 16, 1, '#b8b8b0'); // taśma klejąca
    C(ctx, 128, 172, 3, '#5a3a20'); // plama po kawie
  } else {
    R(ctx, 0, 122, W, 58, '#3b2a22'); R(ctx, 0, 122, W, 3, '#c9a227');
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(0, 126, W, 10);
    for (let x = 0; x < W; x += 40) R(ctx, x, 140, 30, 1, '#4a362c');
  }
}

function drawComputer() {
  R(ctx, 8, 92, 76, 58, '#cfc6a8'); R(ctx, 12, 96, 68, 46, '#222222'); R(ctx, 14, 98, 64, 42, '#0c2a14');
  const act = S.pawns.filter(p => p.status === 'aktywny').length;
  const due = S.pawns.filter(p => p.status === 'aktywny' && p.due === S.day).length;
  crispText(tr('REJESTR', 'LEDGER'), 17, 104, 17, '#5dff7a', 'left', 'bold');
  crispText(tr('ZASTAWY: ', 'PAWNS: ') + act, 17, 114, 16, '#5dff7a', 'left', 'normal');
  crispText(tr('TERMIN: ', 'DUE: ') + due, 17, 123.5, 16, due > 0 ? '#ffe066' : '#5dff7a', 'left', 'normal');
  crispText(tr('ZŁOTO ', 'GOLD ') + S.goldPrice + ' zł/g', 17, 133, 15, '#5dff7a', 'left', 'normal');
  if (Math.floor(T * 2) % 2) R(ctx, 71, 130.5, 3.5, 6, '#5dff7a');
  R(ctx, 36, 150, 20, 5, '#b9b093'); R(ctx, 10, 158, 80, 14, '#c4bb9d');
  for (let y = 160; y < 170; y += 3) for (let x = 13; x < 87; x += 4) R(ctx, x, y, 3, 2, '#a89f82');
}

function drawShelvesIcon() {
  R(ctx, 244, 58, 70, 100, '#3a2a1e'); R(ctx, 244, 58, 70, 2, '#5a412c');
  for (const y of [82, 107, 132, 156]) R(ctx, 244, y, 70, 3, '#5a412c');
  R(ctx, 256, 46, 46, 11, '#1a1410');
  crispText(tr('PÓŁKI', 'SHELVES'), 279, 52, 21, '#ffcc66', 'center', 'bold');
  const shelved = S.inventory.filter(i => i.slot);
  shelved.slice(0, 12).forEach((inv, i) => {
    const row = Math.floor(i / 4), col = i % 4;
    ctx.drawImage(itemCanvas(inv.item, 'front'), 246 + col * 17, 66 + row * 25, 16, 16);
  });
}

function drawScene() {
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.imageSmoothingEnabled = false;
  R(ctx, 0, 0, W, H, '#000000');
  // wychylenie postaci: lekki zoom w stronę okienka
  const k = 1 + 0.07 * S.lean;
  ctx.translate(160, 70); ctx.scale(k, k); ctx.translate(-160, -70 + 4 * S.lean);
  drawShop(); drawWindow(); drawCounter(); drawComputer(); drawShelvesIcon();
  const c = S.cur;
  if (c && c.item && c.kind !== 'redeem' && c.state === 'talk') {
    ctx.drawImage(itemCanvas(c.item, 'front'), c.extraItem ? 132 : 150, 128, 32, 32);
    if (c.extraItem) ctx.drawImage(itemCanvas(c.extraItem, 'front'), 168, 128, 32, 32);
    if (c.item.boxed) { const b = boxCanvas(c.item); ctx.drawImage(b, c.extraItem ? 202 : 184, 136, 22, 22); }
  }
  if (hover) { const r = REG[hover]; ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 1; ctx.strokeRect(r[0] + 0.5, r[1] + 0.5, r[2] - 1, r[3] - 1); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

function loop(ts) {
  T = ts / 1000;
  S.shut += (S.shutT - S.shut) * 0.12;
  const leanT = S.cur && S.cur.state === 'talk' ? 1 : 0;
  S.lean += (leanT - S.lean) * 0.08;
  drawScene();
  if (!$('inspect').classList.contains('hidden')) drawInspect();
  requestAnimationFrame(loop);
}

function sceneXY(e) {
  const r = cv.getBoundingClientRect();
  let x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  const k = 1 + 0.07 * S.lean;
  x = (x - 160) / k + 160; y = (y - 70) / k + 70 - 4 * S.lean;
  return [x, y];
}
function regionAt(x, y) { for (const k in REG) { const r = REG[k]; if (x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3]) return k; } return null; }
cv.addEventListener('mousemove', e => { const [x, y] = sceneXY(e); hover = regionAt(x, y); });
cv.addEventListener('mouseleave', () => { hover = null; });
cv.addEventListener('click', e => {
  const [x, y] = sceneXY(e); const r = regionAt(x, y);
  if (r === 'komputer') openComputer('rejestr');
  else if (r === 'polki') openShelves();
  else if (r === 'okno' && S.cur && S.cur.state === 'waiting') openWindow();
  else if (r === 'blat' && S.cur && S.cur.state === 'talk' && S.cur.kind !== 'redeem') {
    const pickExtra = S.cur.extraItem && x >= 166;
    openInspect(pickExtra ? S.cur.extraItem : S.cur.item, dealActions);
  }
});

/* =====================================================================
   DIALOGI I PRZEBIEG ROZMOWY
   ===================================================================== */
function say(name, text, talk = true) {
  $('speaker').textContent = name;
  $('text').dataset.pl = text;
  $('text').textContent = trStr(text);
  if (talk) { S.talkUntil = performance.now() + Math.min(2600, text.length * 40); blip(Math.min(8, Math.ceil(text.length / 15)), S.cur && S.cur.look && S.cur.look.lips ? 520 : 300); }
}
function clearActions() { $('actions').innerHTML = ''; }
function addBtn(parent, label, fn, cls) { const b = document.createElement('button'); b.dataset.pl = label; b.textContent = trStr(label); if (cls) b.className = cls; b.onclick = fn; parent.appendChild(b); return b; }
function toast(t) { const el = $('toast'); el.textContent = trStr(t); el.style.display = 'block'; clearTimeout(toast._t); toast._t = setTimeout(() => { el.style.display = 'none'; }, 2600); }

function newCustomer() {
  const buyChance = S.inventory.length >= 6 ? 0.42 : S.inventory.length >= 3 ? 0.28 : S.inventory.length >= 1 ? 0.15 : 0.05;
  if (Math.random() < buyChance) return newBuyer();
  let regKey = null;
  if (Math.random() < 0.5) { const keys = Object.keys(REGULARS).filter(k => !S.todayRegs.includes(k)); if (keys.length) regKey = pick(keys); }
  let c;
  if (regKey) {
    S.todayRegs.push(regKey);
    const D = REGULARS[regKey]; S.regulars[regKey].visits++;
    if (D.beg && Math.random() < 0.45) {
      return { name: D.name, look: D.look, pers: D.pers, reg: regKey, kind: 'beg', begAmount: pick([5, 10]), state: 'waiting', def: D };
    }
    c = { name: D.name, look: D.look, pers: D.pers, reg: regKey, rel: D.rel, patience: D.pat, desp: rnd(D.desp[0], D.desp[1]), type: pick(D.items), kind: Math.random() < D.pawn ? 'pawn' : 'sell', fakeChance: D.fake !== undefined ? D.fake : 0.3, liar: D.liar !== undefined ? D.liar : 0.2, def: D };
  } else {
    const female = Math.random() < 0.45;
    let pers = pick(['zwykly', 'zwykly', 'zwykly', 'litosc', 'litosc']);
    if (female && Math.random() < 0.3) pers = 'flirt';
    const itemPool = pers === 'litosc' && Math.random() < 0.35 ? ['karty', 'zapalniczka', 'otwieracz', 'zegarekZwykly'] : Object.keys(ITEMS);
    c = { name: female ? pick(F_NAMES) : pick(M_NAMES), look: randomLook(female, pers), pers, reg: null, rel: 0.55, patience: ri(3, 5), desp: rnd(0.45, 0.8), type: pick(itemPool), kind: Math.random() < 0.35 ? 'pawn' : 'sell', fakeChance: pers === 'flirt' ? 0.5 : 0.3, liar: pers === 'flirt' ? 0.4 : 0.2, def: null };
  }
  // W niedzielę nie przyjmujemy nowych zastawów (to dzień wykupu i ostateczny termin)
  if (S.day % 7 === 6 && c.kind === 'pawn') c.kind = 'sell';
  // Balans: jeśli masz dużo zastawów i puste półki, częściej przychodzą ludzie sprzedać towar
  const activePawnsCount = S.pawns.filter(p => p.status === 'aktywny').length;
  if (c.kind === 'pawn' && activePawnsCount >= S.inventory.length + 3 && Math.random() < 0.7) {
    c.kind = 'sell';
  }
  if (c.pers === 'litosc') c.desp *= 0.8;
  if (c.pers === 'flirt') c.patience += 2;
  const al = S.alerts.filter(a => !a.done);
  const stChance = c.reg === 'seba' ? 0.4 : c.reg ? 0.03 : 0.15;
  if (al.length && Math.random() < stChance) {
    const a = pick(al); c.type = a.type; c.stolen = a; c.kind = 'sell';
    if (!c.reg) {
      const L = Object.assign({}, c.look);
      if (a.hint === 'cap') L.cap = '#222222';
      if (a.hint === 'stripes') { L.stripes = true; L.shirt = '#1d3fa8'; }
      if (a.hint === 'stubble') L.stubble = true;
      if (a.hint === 'glasses') L.glasses = true;
      c.look = L;
    }
  }
  const it = makeItem(c.type, { fakeChance: c.stolen ? 0 : c.fakeChance });
  if (c.stolen) { it.stolen = true; it.boxed = false; it.cert = false; if (c.stolen.model) { it.model = c.stolen.model; it.base = c.stolen.base; } }
  c.item = it; c.extraItem = null; c.state = 'waiting'; c.lastOffer = 0;
  const ITEM_PAIRS = {
    wiertarka: ['wiertla', 'klucze', 'mlotek'],
    szlifierka: ['klucze', 'mlotek'],
    konsola: ['pad'],
    telefon: ['sluchawki'],
    laptop: ['sluchawki'],
    lancuszek: ['pierscionek', 'bransoletka'],
    pierscionek: ['lancuszek', 'bransoletka'],
    srebrnyLancuszek: ['srebrnyWisiorek', 'srebrneKolczyki'],
    srebrnyWisiorek: ['srebrneKolczyki', 'srebrnyLancuszek'],
    karty: ['zapalniczka', 'otwieracz'],
    zapalniczka: ['karty', 'otwieracz'],
    otwieracz: ['zapalniczka', 'karty']
  };
  if (!c.stolen && ITEM_PAIRS[c.type] && Math.random() < (c.pers === 'menel' ? 0.35 : 0.25)) {
    c.extraItem = makeItem(pick(ITEM_PAIRS[c.type]), { fakeChance: c.fakeChance });
  }
  const pf = c.kind === 'pawn' ? 0.75 : 1;
  if (isMetal(it)) {
    const claimV = it.claimW * metalRate(it);
    c.ask = claimV * rnd(0.85, 1.0) * pf; c.min = claimV * c.desp * pf;
  } else {
    let claimBase = it.base;
    if (it.model) {
      c.claimModel = it.model;
      if (Math.random() < c.liar) { const better = ITEMS[c.type].models.filter(m => m[1] > it.base); if (better.length) { const m = pick(better); c.claimModel = m[0]; claimBase = m[1]; } }
    }
    c.claimBase = claimBase;
    c.ask = claimBase * rnd(0.6, 0.9) * pf; c.min = it.base * 0.6 * c.desp * pf;
  }
  if (c.extraItem) {
    const ex = c.extraItem;
    const exBase = isMetal(ex) ? ex.claimW * metalRate(ex) : ex.base;
    c.ask += exBase * rnd(0.6, 0.85) * pf;
    c.min += (isMetal(ex) ? ex.claimW * metalRate(ex) : ex.base * 0.6) * c.desp * pf;
  }
  if (c.pers === 'flirt') c.ask *= 1.3;
  if (c.stolen) { c.ask *= 0.7; c.min *= 0.5; }
  if (c.reg && c.kind === 'pawn') {
    const tr = S.regulars[c.reg].trust;
    if (tr >= 2) { const v = val(it); c.trustAsk = true; c.ask = v * (1 + 0.2 * tr); c.min = v * (0.85 + 0.1 * tr); }
  }
  c.ask = Math.max(2, Math.round(c.ask));
  c.min = Math.max(1, Math.round(Math.min(c.min, c.ask * 0.9)));
  return c;
}
function makeRedeem(pw) { return { kind: 'redeem', name: pw.client, look: pw.look, pawn: pw, state: 'waiting', reg: pw.reg, pers: 'zwykly', def: null }; }

function introText(c) {
  const it = c.item;
  let s = pick(c.def && c.def.hello ? c.def.hello : (LINES[c.pers] && LINES[c.pers].hello) || LINES.zwykly.hello) + ' ';
  if (S.weatherCd > 0) S.weatherCd--;
  else { const wl = weatherLine(); if (wl && Math.random() < 0.2) { s += wl + ' '; S.weatherCd = 3; } }
  let claim = ln(c, 'claim');
  if (c.reg === 'zbyszek') claim = ZBYSZEK[Math.min(S.regulars.zbyszek.visits - 1, ZBYSZEK.length - 1)];
  s += claim + ' ';
  if (c.stolen && Math.random() < 0.7) s += pick(NERVOUS) + ' ';
  if (it.cert) s += 'Mam nawet certyfikat autentyczności! ';
  if (it.gold) s += `To prawdziwe złoto, próba 585, waży ${it.claimW} g. `;
  else if (it.silver) s += `To srebro, próba 925, waży ${it.claimW} g. `;
  else if (c.claimModel) s += `To ${c.claimModel}${it.boxed ? ', nawet karton jest' : ''}. `;
  if (c.extraItem) s += `Dorzucam do kompletu: ${c.extraItem.name.toLowerCase()}. `;
  if (c.trustAsk) s += fmt('Szefie, przecież mnie pan zna, zawsze odbieram. Pożycz pan {p}. Wiem, że to więcej, niż jest warte, ale oddam co do grosza!', { p: zl(c.ask) });
  else s += fmt(c.kind === 'pawn' ? 'Chcę to zastawić na tydzień. Myślałem o {p}.' : 'Chcę to sprzedać. Myślałem o {p}.', { p: zl(c.ask) });
  return s;
}

function startDay() {
  S.todayRegs = []; S.cur = null; S.shutT = 1;
  S.time = OPEN; S.energy = 100; S.coffees = 0; S.buffUntil = 0; S.nextCoffeeAt = 0; S.weatherCd = 0; genAlerts(); rollRumor();
  S.redeemsToday = S.pawns.filter(p => p.status === 'aktywny' && p.redeemDay === S.day)
    .map(p => ({ pawn: p, at: ri(OPEN + 20, CLOSE - 40) })).sort((a, b) => a.at - b.at);
  say('', `${dayLabel(S.day)}, godz. 9:00. Pogoda: ${S.weather} ${WEATHER_ICON[S.weather] || ''}. Sezon: ${SEASONS[S.season].name}.${S.rumor ? ' 🗣 Plotka: ' + S.rumor.text : ''} Otwierasz lombard.`, false);
  updateHUD();
  const week = Math.floor(S.day / 7);
  const visitBoss = S.lastBossWeek < week;
  if (visitBoss) S.lastBossWeek = week;
  setTimeout(visitBoss ? bossVisit : nextCustomer, 900);
}
function trafficGap() { return Math.max(4, Math.round(rnd(6, 16) - 2 * upgCount() + 6 * weatherPenalty())); }
function nextCustomer() {
  $('info').textContent = '';
  if (S.time >= CLOSE) {
    say('', 'Wybiła 17:00. Zamykasz lombard. Możesz jeszcze ogarnąć półki i zajrzeć do komputera.', false);
    clearActions(); addBtn($('actions'), '🔒 Zamknij dzień', endDay, 'main');
    updateHUD(); return;
  }
  const r = S.redeemsToday.length && S.redeemsToday[0].at <= S.time + 30 ? S.redeemsToday.shift() : null;
  S.cur = r ? makeRedeem(r.pawn) : newCustomer();
  updateHUD();
  say('', `*Puk, puk* (${hhmm(S.time)}) Ktoś stoi przy okienku.`, false);
  clearActions(); addBtn($('actions'), '⬆ Podnieś okienko', openWindow, 'main');
}
function openWindow() {
  const c = S.cur; if (!c || c.state !== 'waiting') return;
  c.state = 'opening'; S.shutT = 0; clearActions(); spend(2);
  setTimeout(() => {
    c.state = 'talk';
    if (c.kind === 'redeem') {
      const pw = c.pawn;
      say(c.name, fmt(pick(REDEEM_LINES), { item: itemLabel(pw.item), p: zl(pw.repay) }));
      $('info').textContent = `WYKUP · ${itemLabel(pw.item)} · pożyczono ${zl(pw.loan)} · do oddania ${zl(pw.repay)}`;
      clearActions(); addBtn($('actions'), `📦 Znajdź i wydaj przedmiot (+${zl(pw.repay)})`, () => openShelves(), 'main');
    } else if (c.kind === 'boss') bossTalk();
    else if (c.kind === 'beg') {
      say(c.name, fmt(pick(c.def.beg), { p: zl(c.begAmount) }));
      $('info').textContent = `PROŚBA O DROBNE · ${c.name} prosi o ${zl(c.begAmount)}`;
      clearActions();
      addBtn($('actions'), `💸 Daj ${zl(c.begAmount)}`, () => {
        if (S.cash < c.begAmount) { toast('Nie masz tyle w kasie!'); return; }
        S.cash -= c.begAmount; spend(2);
        if (c.reg) S.regulars[c.reg].trust++;
        clearActions(); $('info').textContent = '';
        say(c.name, pick(['Bóg zapłać, szefie! Najlepszy lombard na dzielni!', 'Dzięki kierowniku, kiedyś się odwdzięczę!']));
        updateHUD(); leave();
      }, 'main');
      addBtn($('actions'), tr('✊✋✌ Marynarzyk (do 3)', '✊✋✌ RPS (first to 3)'), () => startRPS('beg'));
      addBtn($('actions'), '✋ Nie mam drobnych', () => {
        clearActions(); $('info').textContent = ''; spend(2);
        say(c.name, pick(['Ech, trudno... pójdę pod Żabkę.', 'No dobra, szefie. Może innym razem.']));
        leave();
      }, 'bad');
    }
    else if (c.kind === 'buy') { let wl = null; if (S.weatherCd > 0) S.weatherCd--; else if (Math.random() < 0.15) { wl = weatherLine(); if (wl) S.weatherCd = 3; } say(c.name, (wl ? wl + ' ' : '') + `Dzień dobry. Szukam: ${ITEMS[c.want].name.toLowerCase()}. Macie coś takiego? Albo coś podobnego?`); buyActions(); }
    else { say(c.name, introText(c)); dealActions(); }
  }, 650);
}
function mood(p) { return p >= 5 ? '😊' : p >= 3 ? '😐' : p >= 2 ? '😒' : '😠'; }
function newFindings(c) {
  const it = c.item, f = [];
  for (const d of it.defects) if (d.found && !d.pointed) f.push({ t: 'def', d });
  if (isMetal(it) && it.fakeFound && !it.fakePointed) f.push({ t: 'fake' });
  if (isMetal(it) && it.weighed && !it.weightPointed && it.claimW > it.weight + 0.05) f.push({ t: 'weight' });
  if (it.model && it.scanned && !it.modelPointed && c.claimModel !== it.model) f.push({ t: 'model' });
  return f;
}
function dealActions() {
  const c = S.cur; if (!c || c.state !== 'talk') return;
  const a = $('actions'); a.innerHTML = '';
  $('info').textContent = `${c.kind === 'pawn' ? `ZASTAW do niedzieli (${pawnDays()} dni × 3% = ${pawnDays() * 3}%)` : 'SKUP'} · ${c.item.name}${c.extraItem ? ' + ' + c.extraItem.name : ''} · klient chce: ${zl(c.ask)} · nastrój: ${mood(c.patience)}${buffed() ? ' · ☕ pobudzony' : ''}${tired() ? ' · 😴 zmęczony' : ''}`;
  addBtn(a, c.extraItem ? `🔍 Obejrzyj: ${c.item.name}` : '🔍 Obejrzyj przedmiot', () => openInspect(c.item, dealActions));
  if (c.extraItem) addBtn(a, `🔍 Obejrzyj: ${c.extraItem.name}`, () => openInspect(c.extraItem, dealActions));
  const nf = newFindings(c).length;
  if (nf) addBtn(a, `☝ Wytknij ustalenia (${nf})`, pointDefects);
  const wrap = document.createElement('span'); wrap.className = 'offer';
  wrap.appendChild(document.createTextNode('Oferta (zł):'));
  const inp = document.createElement('input'); inp.type = 'number'; inp.min = 1;
  inp.value = c.lastOffer || Math.max(1, Math.round(c.ask * 0.5));
  wrap.appendChild(inp); a.appendChild(wrap);
  const go = () => makeOffer(+inp.value);
  inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  addBtn(a, c.kind === 'pawn' ? '💰 Pożyczę tyle' : '💰 Dam tyle', go, 'main');
  addBtn(a, `✔ Przyjmij ${zl(c.ask)}`, () => makeOffer(c.ask));
  addBtn(a, '🚨 Cichy alarm', silentAlarm);
  if (c.pers === 'menel') addBtn(a, tr('✊✋✌ Marynarzyk (do 3)', '✊✋✌ RPS (first to 3)'), () => startRPS('deal'));
  addBtn(a, '✋ Odmów', refuse, 'bad');
}
function makeOffer(v) {
  const c = S.cur; v = Math.round(v); if (!(v > 0)) return;
  if (v > S.cash) { toast('W kasie masz tylko ' + zl(S.cash)); return; }
  const need = sizeOf(c.item) + (c.extraItem ? sizeOf(c.extraItem) : 0);
  if (c.kind !== 'pawn' && usedSpace() + need > capacity()) {
    toast('Brak miejsca na zapleczu! Wystaw coś na półkę albo rozbuduj magazyn.');
    return;
  }
  clearActions(); spend(3);
  say('Ty', c.kind === 'pawn' ? `Mogę pożyczyć ${zl(v)}.` : `Dam ${zl(v)}.`, false);
  setTimeout(() => respond(v), 850);
}
function respond(v) {
  const c = S.cur;
  if (v >= c.ask) return accept(v);
  if (c.lastOffer && v < c.lastOffer) {
    c.patience--; c.lastOffer = v;
    if (c.patience <= 0) return angry();
    say(c.name, 'Przed chwilą dawał pan więcej! Niech pan nie kombinuje. ' + zl(c.ask) + '.');
    return dealActions();
  }
  c.lastOffer = v;
  const m = Math.round(c.min * (buffed() ? 0.93 : 1) * (tired() ? 1.07 : 1));
  if (v >= m) {
    const chance = 0.15 + 0.6 * (v - m) / Math.max(1, c.ask - m);
    if (Math.random() < chance) return accept(v);
    c.ask = Math.max(m, Math.round(v + (c.ask - v) * rnd(0.4, 0.6)));
    if (c.ask <= v) return accept(v);
    c.patience--; if (c.patience <= 0) return angry();
    say(c.name, fmt(ln(c, 'counter'), { p: zl(c.ask) }));
  } else {
    const low = v < m * 0.5;
    c.patience -= low ? 2 : 1; if (c.patience <= 0) return angry();
    if (!low) c.ask = Math.max(Math.round(m * 1.1), Math.round(c.ask * 0.95));
    say(c.name, (low ? ln(c, 'insult') + ' ' : 'Za mało, panie. ') + fmt(ln(c, 'counter'), { p: zl(c.ask) }));
  }
  dealActions();
}
function pointDefects() {
  const c = S.cur, f = newFindings(c); if (!f.length) return;
  clearActions(); spend(2);
  const parts = []; let mult = 1, fake = false;
  for (const x of f) {
    if (x.t === 'def') { x.d.pointed = true; mult *= DEF[x.d.kind].m; parts.push(DEF[x.d.kind].n); }
    else if (x.t === 'fake') { c.item.fakePointed = true; fake = true; parts.push(c.item.silver ? 'to nie jest srebro, kwas zzieleniał' : 'to nie jest złoto, kwas zzieleniał'); }
    else if (x.t === 'weight') { c.item.weightPointed = true; mult *= c.item.weight / c.item.claimW; parts.push(`waży ${c.item.weight} g, a nie ${c.item.claimW} g`); }
    else if (x.t === 'model') { c.item.modelPointed = true; mult *= c.item.base / c.claimBase; parts.push(`według kodu kreskowego to ${c.item.model}, a nie ${c.claimModel}`); }
  }
  say('Ty', 'Chwileczkę. A to co? ' + parts.join('; ') + '!', false);
  setTimeout(() => {
    if (fake) { c.min = ri(5, 30); c.ask = Math.round(c.min * rnd(1.5, 2.5)); say(c.name, (c.item.silver ? 'Jak to nie srebro?! ' : pick(FAKE_REPLY) + ' ') + fmt('No to... {p}?', { p: zl(c.ask) })); }
    else {
      c.ask = Math.max(2, Math.round(c.ask * mult));
      c.min = Math.max(1, Math.round(Math.min(c.min * mult, c.ask * 0.9)));
      say(c.name, ln(c, 'defect') + ' ' + fmt('No dobra, niech będzie {p}.', { p: zl(c.ask) }));
    }
    if (c.lastOffer > c.ask) c.lastOffer = 0;
    dealActions();
  }, 1100);
}
function startRPS(mode) {
  const c = S.cur; if (!c) return;
  const st = { you: 0, them: 0, mode };
  const moves = [
    { k: 'k', l: tr('✊ Kamień', '✊ Rock'), beats: 'n' },
    { k: 'p', l: tr('✋ Papier', '✋ Paper'), beats: 'k' },
    { k: 'n', l: tr('✌ Nożyczki', '✌ Scissors'), beats: 'p' }
  ];
  const render = msg => {
    $('info').textContent = tr(`MARYNARZYK (do 3) · Ty ${st.you} : ${st.them} ${c.name}`, `RPS (first to 3) · You ${st.you} : ${st.them} ${c.name}`);
    if (msg) say(c.name, msg, false);
    const a = $('actions'); a.innerHTML = '';
    if (st.you >= 3 || st.them >= 3) {
      if (st.you >= 3) {
        if (mode === 'beg') {
          say(c.name, tr('No dobra, wygrałeś! Idę dalej...', 'Alright, you win! Moving on...'));
          addBtn(a, tr('✔ Koniec', '✔ Done'), () => leave(), 'main');
        } else {
          c.ask = Math.max(1, Math.round(c.ask * 0.5));
          c.min = Math.max(1, Math.round(c.min * 0.5));
          say(c.name, tr(`Ech, ograłeś mnie! No to biorę ${zl(c.ask)}!`, `Dang, you beat me! Fine, ${zl(c.ask)}!`));
          addBtn(a, tr('✔ Wróć do targowania', '✔ Back to deal'), () => dealActions(), 'main');
        }
      } else {
        if (mode === 'beg') {
          const amt = Math.min(S.cash, c.begAmount);
          S.cash -= amt; if (c.reg) S.regulars[c.reg].trust++; updateHUD();
          say(c.name, tr(`Haha! Wygrałem! Dawaj ${zl(amt)}!`, `Haha! I win! Hand over ${zl(amt)}!`));
          addBtn(a, tr('✔ Koniec', '✔ Done'), () => leave(), 'main');
        } else {
          say(c.name, tr(`Haha! Wygrałem! Płacisz pełną cenę: ${zl(c.ask)}!`, `Haha! I win! Full price: ${zl(c.ask)}!`));
          addBtn(a, tr(`✔ Przyjmij ${zl(c.ask)}`, `✔ Accept ${zl(c.ask)}`), () => accept(c.ask), 'main');
          addBtn(a, tr('✋ Odmów', '✋ Refuse'), refuse, 'bad');
        }
      }
      return;
    }
    for (const m of moves) {
      addBtn(a, m.l, () => {
        const cpu = pick(moves);
        let res;
        if (m.k === cpu.k) res = tr(`Remis! Też pokazałem ${cpu.l}.`, `Draw! I also picked ${cpu.l}.`);
        else if (m.beats === cpu.k) { st.you++; res = tr(`Wygrywasz rundę! Ja miałem ${cpu.l}.`, `You win the round! I picked ${cpu.l}.`); }
        else { st.them++; res = tr(`Moja runda! Pokazałem ${cpu.l}.`, `My round! I picked ${cpu.l}.`); }
        blip(1, m.k === cpu.k ? 440 : m.beats === cpu.k ? 700 : 260);
        render(res);
      }, 'main');
    }
    addBtn(a, tr('↩ Przerwij', '↩ Cancel'), () => mode === 'beg' ? leave() : dealActions());
  };
  render(tr('No to gramy w marynarzyka do trzech! Wybieraj!', 'Let\'s play rock-paper-scissors, first to 3! Choose!'));
}
function playSiren() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    [760, 540, 760, 540].forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sawtooth'; o.frequency.value = f;
      g.gain.value = 0.035;
      o.connect(g); g.connect(AC.destination);
      const t = AC.currentTime + i * 0.24;
      o.start(t); o.stop(t + 0.22);
    });
  } catch (e) {}
}
function silentAlarm() {
  const c = S.cur; clearActions(); spend(10); $('info').textContent = '';
  say('', 'Naciskasz po cichu przycisk pod ladą i grasz na zwłokę: „Chwileczkę, muszę sprawdzić w systemie...”', false);
  setTimeout(() => {
    S.police = 1; // migają koguty za drzwiami
    playSiren();
    setTimeout(() => {
      S.police = 2; // wchodzi policjant obok klienta
      if (c.stolen) {
        c.stolen.done = true;
        const reward = S.upg.kamery ? 250 : 150; S.cash += reward;
        say('Policja', `Policja! Proszę się nie ruszać! Ten przedmiot pochodzi z kradzieży (${c.stolen.place}). Dziękujemy za czujność, nagroda: ${zl(reward)}.`, true);
        toast(`🚔 Złodziej zatrzymany! +${zl(reward)}`);
      } else {
        S.cash -= 100;
        say('Policja', 'Sprawdziliśmy: towar czysty, klient niewinny. Fałszywe wezwanie: −100 zł. Proszę nam nie zawracać głowy.', true);
      }
      updateHUD(); c.state = 'leaving';
      setTimeout(() => { S.shutT = 1; setTimeout(() => { S.police = 0; S.cur = null; spend(trafficGap()); nextCustomer(); }, 800); }, 3200);
    }, 900);
  }, 1100);
}
function accept(v) {
  const c = S.cur; S.cash -= v; clearActions(); $('info').textContent = '';
  say(c.name, ln(c, 'accept'));
  if (c.kind === 'pawn') {
    const due = pawnDue(), days = pawnDays(), repay = Math.round(v * (1 + RATE * days));
    const trust = c.reg ? S.regulars[c.reg].trust : 0;
    const will = Math.random() < c.rel + 0.03 * trust;
    const pickRedeemDay = () => (due <= S.day + 1 ? due : Math.random() < 0.55 ? ri(S.day + 1, due - 1) : due);
    const rDay = will ? pickRedeemDay() : null;
    if (c.extraItem) {
      const v1 = Math.round(v / 2), v2 = v - v1;
      const r1 = Math.round(v1 * (1 + RATE * days)), r2 = repay - r1;
      S.pawns.push({ id: UID++, item: c.item, client: c.name, reg: c.reg, look: c.look, loan: v1, repay: r1, day: S.day, due, status: 'aktywny', redeemDay: rDay });
      S.pawns.push({ id: UID++, item: c.extraItem, client: c.name, reg: c.reg, look: c.look, loan: v2, repay: r2, day: S.day, due, status: 'aktywny', redeemDay: rDay });
    } else {
      S.pawns.push({ id: UID++, item: c.item, client: c.name, reg: c.reg, look: c.look, loan: v, repay, day: S.day, due, status: 'aktywny', redeemDay: rDay });
    }
    setTimeout(() => toast(`Zapisano w rejestrze. Wykup do: ${DAYS[due % 7]}, kwota: ${zl(repay)}`), 600);
  } else {
    if (c.extraItem) {
      const v1 = Math.round(v / 2), v2 = v - v1;
      S.inventory.push({ item: c.item, cost: v1, price: Math.round(v1 * 1.5), slot: null });
      S.inventory.push({ item: c.extraItem, cost: v2, price: Math.round(v2 * 1.5), slot: null });
      setTimeout(() => toast(`${c.item.name} i ${c.extraItem.name} trafiają do magazynu!`), 600);
    } else {
      S.inventory.push({ item: c.item, cost: v, price: Math.round(v * 1.5), slot: null });
      setTimeout(() => toast(`${c.item.name} trafia do magazynu. Wystaw na półkę!`), 600);
    }
  }
  updateHUD(); leave();
}
function angry() { say(S.cur.name, ln(S.cur, 'angry')); clearActions(); $('info').textContent = ''; leave(); }
function refuse() { say('Ty', 'Nie, dziękuję. Nie biorę.', false); clearActions(); setTimeout(() => { say(S.cur.name, ln(S.cur, 'refuse')); leave(); }, 800); }
function pawnDays() { return S.day % 7 === 6 ? 7 : 7 - S.day % 7; }
function pawnDue() { return S.day % 7 === 6 ? S.day + 7 : S.day + (6 - S.day % 7); }
function doRedeem() {
  const c = S.cur, pw = c.pawn; clearActions(); spend(3);
  S.cash += pw.repay; pw.status = 'wykupiony';
  say(c.name, pick(REDEEM_THANKS));
  if (pw.reg) { const r = S.regulars[pw.reg]; r.trust++; r.redeemed++; setTimeout(() => toast(`Zaufanie do: ${pw.client} rośnie (${r.trust})`), 500); }
  updateHUD(); leave();
}
function leave() {
  const c = S.cur; if (c) c.state = 'leaving';
  setTimeout(() => { S.shutT = 1; setTimeout(() => { S.cur = null; spend(trafficGap()); nextCustomer(); }, 800); }, 1700);
}

/* ---------- Klienci, którzy chcą KUPIĆ ---------- */
function newBuyer() {
  const female = Math.random() < 0.45;
  const want = S.inventory.length && Math.random() < 0.6 ? pick(S.inventory).item.type : pick(Object.keys(ITEMS));
  return { kind: 'buy', name: female ? pick(F_NAMES) : pick(M_NAMES), look: randomLook(female, 'zwykly'), pers: 'zwykly', reg: null, def: null, want, patience: ri(3, 5), state: 'waiting', lastOffer: 0, sel: null };
}
function relevance(type, want) { return type === want ? 1 : ITEMS[type].cat === ITEMS[want].cat ? 0.75 : 0; }
function buyActions() {
  const c = S.cur, a = $('actions'); a.innerHTML = '';
  $('info').textContent = `KLIENT CHCE KUPIĆ: ${ITEMS[c.want].name} · nastrój: ${mood(c.patience)} · wybierz, co mu pokazać:`;
  const list = S.inventory.slice().sort((x, y) => relevance(y.item.type, c.want) - relevance(x.item.type, c.want)).slice(0, 8);
  for (const inv of list) addBtn(a, `${relevance(inv.item.type, c.want) === 1 ? '★ ' : ''}${itemLabel(inv.item)} (metka ${zl(inv.price)})`, () => proposeItem(inv));
  addBtn(a, '✋ Nie mam nic takiego', () => { clearActions(); say('Ty', 'Niestety, nie mam nic takiego.', false); setTimeout(() => { say(c.name, 'Szkoda. To zajrzę innym razem.'); leave(); }, 800); }, 'bad');
}
function proposeItem(inv) {
  const c = S.cur; spend(3);
  const rel = relevance(inv.item.type, c.want);
  if (rel === 0) {
    c.patience--;
    if (c.patience <= 0) { say(c.name, 'Pan mnie w ogóle nie słucha. Do widzenia!'); clearActions(); return leave(); }
    say(c.name, `Nie, nie, mnie chodzi o: ${ITEMS[c.want].name.toLowerCase()}.`); return buyActions();
  }
  c.sel = inv; c.lastOffer = 0;
  const dm = (SEASONS[S.season].demand[inv.item.type] || 1) * rumorMult(inv.item.type);
  c.maxPay = Math.min(inv.price, Math.max(3, Math.round(val(inv.item) * rnd(1.05, 1.5) * rel * dm)));
  const rawBid = Math.max(2, Math.round(c.maxPay * rnd(0.6, 0.8)));
  if (rawBid >= inv.price) {
    c.bid = inv.price;
    say(c.name, `${rel === 1 ? 'O, to jest to!' : 'Hmm, to nie dokładnie to, ale może być.'} Na metce tylko ${zl(inv.price)}? Biorę od ręki!`);
  } else {
    c.bid = rawBid;
    say(c.name, `${rel === 1 ? 'O, to jest to!' : 'Hmm, to nie dokładnie to, ale może być.'} Na metce ${zl(inv.price)}... A da pan za ${zl(c.bid)}?`);
  }
  sellActions();
}
function sellActions() {
  const c = S.cur, inv = c.sel, a = $('actions'); a.innerHTML = '';
  const floor = inv.boss ? `MIN. SZEFA: ${zl(inv.boss.min)}` : `TWÓJ KOSZT: ${zl(inv.cost)} (taniej = strata)`;
  $('info').textContent = `SPRZEDAŻ · ${itemLabel(inv.item)} · metka ${zl(inv.price)} · ${floor} · klient daje: ${zl(c.bid)} · nastrój: ${mood(c.patience)}`;
  const wrap = document.createElement('span'); wrap.className = 'offer';
  wrap.appendChild(document.createTextNode('Twoja cena (zł):'));
  const inp = document.createElement('input'); inp.type = 'number'; inp.min = 1; inp.max = inv.price; inp.value = c.lastOffer || inv.price;
  wrap.appendChild(inp); a.appendChild(wrap);
  const go = () => sellOffer(+inp.value);
  inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  addBtn(a, '💰 Sprzedam za tyle', go, 'main');
  addBtn(a, `✔ Przyjmij ${zl(c.bid)}`, () => sellOffer(c.bid));
  addBtn(a, '↩ Pokaż coś innego', () => { c.sel = null; buyActions(); });
  addBtn(a, '✋ Nie sprzedam', () => { clearActions(); say(c.name, 'To nie. Do widzenia.'); leave(); }, 'bad');
}
function sellOffer(p) {
  const c = S.cur; p = Math.round(p); if (!(p > 0)) return;
  if (p > c.sel.price) { toast(`Nie możesz żądać więcej niż cena na metce (${zl(c.sel.price)})!`); return; }
  clearActions(); spend(3);
  say('Ty', `Za ${zl(p)} jest pana.`, false);
  setTimeout(() => {
    if (p <= c.bid) return sold(p);
    if (c.lastOffer && p > c.lastOffer) { c.patience--; if (c.patience <= 0) { say(c.name, 'Cenę pan podnosi?! Do widzenia!'); return leave(); } say(c.name, 'Przed chwilą było taniej! ' + zl(c.bid) + ' i ani grosza więcej.'); c.lastOffer = p; return sellActions(); }
    c.lastOffer = p;
    if (p <= c.maxPay) {
      const chance = 0.2 + 0.6 * (c.maxPay - p) / Math.max(1, c.maxPay - c.bid);
      if (Math.random() < chance) return sold(p);
      c.bid = Math.min(p, Math.round(c.bid + (p - c.bid) * rnd(0.4, 0.6)));
      if (c.bid >= p) return sold(p);
      c.patience--; if (c.patience <= 0) { say(c.name, 'Nie, jednak się rozmyśliłem.'); return leave(); }
      say(c.name, `Panie, ${zl(c.bid)} i biorę od ręki.`);
    } else {
      c.patience -= p > c.maxPay * 1.5 ? 2 : 1;
      if (c.patience <= 0) { say(c.name, 'Za drogo! W markecie kupię taniej.'); return leave(); }
      say(c.name, `Za drogo! Mogę dać ${zl(c.bid)}.`);
    }
    sellActions();
  }, 850);
}
function sold(p) {
  const c = S.cur, inv = c.sel;
  S.cash += p; S.inventory.splice(S.inventory.indexOf(inv), 1);
  if (inv.boss && S.boss && p >= inv.boss.min) S.boss.sold++;
  clearActions(); $('info').textContent = '';
  say(c.name, pick(['Dobra, biorę!', 'Super, żona się ucieszy.', 'Interes życia, dziękuję!']));
  toast(inv.boss
    ? `Sprzedano towar szefa za ${zl(p)} (min. ${zl(inv.boss.min)})`
    : `Sprzedano za ${zl(p)} (koszt ${zl(inv.cost)}, ${p - inv.cost >= 0 ? 'zysk' : 'strata'} ${zl(Math.abs(p - inv.cost))})`);
  updateHUD(); leave();
}

/* ---------- Szef: w poniedziałki przywozi towar i zadanie ---------- */
function bossVisit() {
  const week = Math.floor(S.day / 7) + 1;
  const items = Array.from({ length: week === 1 ? 2 : 3 }, () => makeItem(pick(Object.keys(ITEMS).filter(k => !ITEMS[k].gold && !ITEMS[k].silver)), { defects: pick([0, 0, 1]) }));
  S.boss = { total: items.length, sold: 0, reward: 200 + 100 * week, penalty: 300, items };
  for (const it of items) { const min = Math.max(5, Math.round(val(it) * 1.15)); S.inventory.push({ item: it, cost: 0, price: Math.round(min * 1.2), slot: null, boss: { min } }); }
  S.cur = { kind: 'boss', name: BOSS.name, look: BOSS.look, pers: 'zwykly', def: null, state: 'waiting' };
  say('', '*Trzask drzwi* Przyjechał szef.', false);
  clearActions(); addBtn($('actions'), '⬆ Podnieś okienko', openWindow, 'main');
}
function bossTalk() {
  const week = Math.floor(S.day / 7) + 1, b = S.boss;
  let s;
  if (LANG === 'en') {
    s = week === 1
      ? `Well, we're open! New pawn shop, old building, gotta start somewhere. Here's ${zl(2500)} to get going. Rent every Sunday: ${zl(RENT)}. Don't go bankrupt on me. `
      : `New week! Cash on hand: ${zl(S.cash)}. ${S.cash > 3000 ? 'Not bad at all.' : 'Could be better, kid.'} `;
    s += `I brought some stock: ${b.items.map(it => itemLabel(it)).join(', ')}. Sell it all by Sunday, each item for at least the listed price. Succeed: ${zl(b.reward)} bonus. Fail: ${zl(b.penalty)} penalty.`;
    say('Boss (Mr. Richard)', s);
    $('info').textContent = 'BOSS TASK: ' + S.inventory.filter(i => i.boss).map(i => `${EN_ITEMS[i.item.type] || i.item.name} min. ${zl(i.boss.min)}`).join(' · ');
    clearActions(); addBtn($('actions'), '👍 Got it, boss', () => { clearActions(); spend(15); say('Boss (Mr. Richard)', 'Alright, get to work. The stock is in the back.'); leave(); }, 'main');
    return;
  }
  s = week === 1
    ? `No, to otwieramy! Lombard nowy, budynek stary, ale od czegoś trzeba zacząć. Masz ode mnie ${zl(2500)} na start. Co niedzielę czynsz: ${zl(RENT)}. Nie zbankrutuj mi tu. `
    : `Nowy tydzień! W kasie masz ${zl(S.cash)}. ${S.cash > 3000 ? 'Nieźle, nieźle.' : 'Mogło być lepiej, młody.'} `;
  s += `Przywiozłem towar: ${b.items.map(it => itemLabel(it)).join(', ')}. Do niedzieli masz to sprzedać, każdą rzecz co najmniej za cenę z kartki. Uda się: premia ${zl(b.reward)}. Nie uda się: potrącę ${zl(b.penalty)}.`;
  say(BOSS.name, s);
  $('info').textContent = 'ZADANIE OD SZEFA: ' + S.inventory.filter(i => i.boss).map(i => `${i.item.name} min. ${zl(i.boss.min)}`).join(' · ');
  clearActions(); addBtn($('actions'), '👍 Dobra, szefie', () => { clearActions(); spend(15); say(BOSS.name, 'No to do roboty. Towar masz na zapleczu.'); leave(); }, 'main');
}

/* =====================================================================
   OGLĘDZINY (inspekcja, kwas, waga, skaner)
   ===================================================================== */
const icv = $('icv'), icx = icv.getContext('2d'); icx.imageSmoothingEnabled = false;
let INS = null;
function openInspect(item, onClose, readonly) {
  INS = { item, sides: ['front', 'back'].concat(item.boxed ? ['box'] : []), si: 0, onClose, acid: 0, acidDone: !!(item.fakeFound || item.goldOk), readonly };
  $('inspTitle').textContent = 'Oględziny: ' + item.name;
  if (!readonly) spend(2);
  $('inspMsg').textContent = S.cur && S.cur.item === item ? '„' + ln(S.cur, 'claim') + '”' : '';
  renderInspTools(); refreshFound();
  $('inspect').classList.remove('hidden');
}
function renderInspTools() {
  const it = INS.item, t = $('inspTools'); t.innerHTML = '';
  const side = INS.sides[INS.si];
  $('inspSideLbl').textContent = 'Widok: ' + (side === 'front' ? 'przód' : side === 'back' ? 'tył' : 'karton (kliknij kod kreskowy)');
  addBtn(t, '🔄 Obróć', () => { INS.si = (INS.si + 1) % INS.sides.length; renderInspTools(); });
  if (isMetal(it)) {
    addBtn(t, '🧪 Test kwasem', () => {
      if (INS.acid || it.fakeFound || it.goldOk) return;
      INS.si = 0; INS.acid = performance.now(); renderInspTools(); spend(4);
      $('inspMsg').textContent = 'Pocierasz o kamień probierczy i nakładasz kroplę kwasu...';
    });
    addBtn(t, '⚖ Połóż na wadze', () => {
      if (!it.weighed) spend(2);
      it.weighed = true; S.lastWeight = it.weight;
      $('inspMsg').textContent = `Waga pokazuje: ${it.weight} g` + (S.cur && S.cur.item === it ? ` (klient mówił: ${it.claimW} g)` : '') + '. Kurs sprawdzisz na komputerze.';
      refreshFound();
    });
  }
}
function refreshFound() {
  const it = INS.item, ul = $('inspFound'); ul.innerHTML = '';
  const add = t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); };
  for (const d of it.defects) if (d.found) add(DEF[d.kind].n + ' (' + (d.side === 'front' ? 'przód' : 'tył') + ')');
  if (it.fakeFound) add('PODRÓBKA: kwas zzieleniał');
  if (it.goldOk) { const li = document.createElement('li'); li.style.color = '#7dff9a'; li.textContent = it.silver ? 'Srebro prawdziwe (925)' : 'Złoto prawdziwe (585)'; ul.appendChild(li); }
  if (it.weighed) add(`Waga: ${it.weight} g`);
  if (it.cert) { const li = document.createElement('li'); li.style.color = '#7dff9a'; li.textContent = 'Certyfikat autentyczności (wartość +30%)'; ul.appendChild(li); }
  if (it.scanned) { const li = document.createElement('li'); li.style.color = '#9fd3ff'; li.textContent = `Zeskanowano: ${it.model}`; ul.appendChild(li); }
  if (!ul.children.length) add('— nic jeszcze —');
}
function acidSpot(it) { return ITEMS[it.type].acid || [16, 16]; }
function drawInspect() {
  const g = icx, it = INS.item, side = INS.sides[INS.si];
  for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) R(g, x * 8, y * 8, 8, 8, (x + y) % 2 ? '#3a2a1c' : '#35261a');
  g.drawImage(side === 'box' ? boxCanvas(it) : itemCanvas(it, side), 0, 0, 256, 256);
  g.strokeStyle = '#ff3030'; g.lineWidth = 2;
  for (const d of it.defects) if (d.found && d.side === side) {
    const cx = d.px.reduce((a, p) => a + p[0], 0) / d.px.length, cy = d.px.reduce((a, p) => a + p[1], 0) / d.px.length;
    g.beginPath(); g.arc(cx * 8 + 4, cy * 8 + 4, 18, 0, Math.PI * 2); g.stroke();
  }
  // kwas
  const showAcid = side === 'front' && (INS.acid || it.fakeFound || it.goldOk);
  if (isMetal(it) && showAcid) {
    const t = INS.acid ? clamp((performance.now() - INS.acid) / 1800, 0, 1) : 1;
    const [ax, ay] = acidSpot(it);
    g.globalAlpha = 0.85; g.fillStyle = it.fake ? mix('#e8e0a0', '#3fbf4f', t) : (it.silver ? mix('#e8e0a0', '#c83a3a', t) : '#e8e0a0');
    g.beginPath(); g.arc(ax * 8 + 4, ay * 8 + 4, 9, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    if (it.fake && t > 0.6) { g.fillStyle = '#c8c8c8'; g.fillRect(ax * 8 + 1, ay * 8 + 1, 5, 5); }
    if (t >= 1 && !INS.acidDone) {
      INS.acidDone = true;
      if (it.fake) { it.fakeFound = true; $('inspMsg').textContent = it.silver ? 'Kwas zzieleniał — to zwykła blacha / nikiel, NIE srebro!' : 'Kwas zzieleniał, a pod spodem widać srebrny metal. To PODRÓBKA (pozłacane)!'; }
      else { it.goldOk = true; $('inspMsg').textContent = it.silver ? 'Kwas zabarwił się na czerwono — prawdziwe srebro 925! Zważ i sprawdź kurs.' : 'Brak reakcji. To prawdziwe złoto 585. Teraz zważ i sprawdź kurs.'; }
      refreshFound();
    }
  }
}
icv.addEventListener('click', e => {
  if (!INS) return;
  const r = icv.getBoundingClientRect();
  const gx = (e.clientX - r.left) * 32 / r.width, gy = (e.clientY - r.top) * 32 / r.height;
  const it = INS.item, side = INS.sides[INS.si];
  if (side === 'box') {
    if (gx >= 6 && gx <= 26 && gy >= 11 && gy <= 23) {
      if (!it.scanned) { it.scanned = true; spend(2); S.scans.unshift({ barcode: it.barcode, model: it.model, type: it.type, base: it.base }); }
      $('inspMsg').textContent = `*BIP* Kod ${it.barcode}: ${it.name} ${it.model}. Cenę sprawdzisz w komputerze (Wyszukiwarka / skaner).`;
      blip(1, 1200); refreshFound();
    } else $('inspMsg').textContent = 'Kliknij w kod kreskowy, żeby zeskanować.';
    return;
  }
  const tol = shaky() ? 0.9 : buffed() ? 2.2 : tired() ? 1.0 : 1.6;
  for (const d of it.defects) {
    if (d.found || d.side !== side) continue;
    if (d.px.some(([x, y]) => Math.abs(x + 0.5 - gx) <= tol && Math.abs(y + 0.5 - gy) <= tol)) {
      d.found = true; $('inspMsg').textContent = 'Mam cię! ' + DEF[d.kind].n[0].toUpperCase() + DEF[d.kind].n.slice(1) + '.'; blip(1, 900); refreshFound(); return;
    }
  }
  $('inspMsg').textContent = pick(['Tu nic nie widać.', 'Czysto.', 'Hmm... nie, wszystko w porządku.']);
});
$('inspClose').onclick = () => { $('inspect').classList.add('hidden'); const cb = INS && INS.onClose; INS = null; if (cb) cb(); };

/* =====================================================================
   KOMPUTER
   ===================================================================== */
let compTab = 'rejestr';
function openComputer(tab) { compTab = tab || compTab; renderComputer(); $('computer').classList.remove('hidden'); }
$('compClose').onclick = () => $('computer').classList.add('hidden');
document.querySelectorAll('#computer [data-tab]').forEach(b => b.onclick = () => { compTab = b.dataset.tab; renderComputer(); });
function thumb(it, side) { const c = document.createElement('canvas'); c.width = c.height = 32; c.className = 'thumb'; c.getContext('2d').drawImage(side === 'box' ? boxCanvas(it) : itemCanvas(it, side || 'front'), 0, 0); return c; }
function el(tag, html) { const e = document.createElement(tag); if (html !== undefined) e.innerHTML = html; return e; }

function renderComputer() {
  document.querySelectorAll('#computer [data-tab]').forEach(b => b.classList.toggle('act', b.dataset.tab === compTab));
  const B = $('compBody'); B.innerHTML = '';
  if (compTab === 'rejestr') {
    B.appendChild(el('h3', `REJESTR ZASTAWÓW · dziś: ${dayLabel(S.day)}`));
    if (!S.pawns.length) { B.appendChild(el('p', 'Brak wpisów.')); return; }
    const t = el('table', '<tr><th>Przedmiot</th><th>Klient</th><th>Pożyczka</th><th>Do oddania</th><th>Zastawiono</th><th>Termin</th><th>Status</th></tr>');
    const list = S.pawns.slice().sort((a, b) => (a.status === 'aktywny' ? 0 : 1) - (b.status === 'aktywny' ? 0 : 1) || a.due - b.due);
    for (const p of list) {
      const tr = el('tr', `<td>${itemLabel(p.item)}</td><td>${p.client}</td><td>${zl(p.loan)}</td><td>${zl(p.repay)}</td><td>${dayLabel(p.day)}</td><td>${dayLabel(p.due)}${p.status === 'aktywny' && p.due === S.day ? ' ⚠ DZIŚ' : ''}</td><td class="st-${p.status === 'przepadł' ? 'przepadl' : p.status}">${p.status.toUpperCase()}</td>`);
      if (p.status === 'aktywny' && p.due === S.day) tr.className = 'due';
      t.appendChild(tr);
    }
    B.appendChild(t);
  } else if (compTab === 'szukaj') {
    B.appendChild(el('h3', 'SKANER KODÓW KRESKOWYCH: ostatnie skany'));
    if (!S.scans.length) B.appendChild(el('p', 'Brak skanów. Przedmioty w kartonie skanujesz w oględzinach: obróć do kartonu i kliknij kod.'));
    else {
      const t = el('table', '<tr><th>Kod</th><th>Model</th><th>Cena nowego</th><th>Średnia używanego</th><th>Sugerowany skup</th></tr>');
      for (const s of S.scans.slice(0, 8)) t.appendChild(el('tr', `<td>${s.barcode}</td><td>${ITEMS[s.type].name} ${s.model}</td><td>${zl(s.base)}</td><td>${zl(s.base * 0.6)}</td><td>${zl(s.base * 0.4)}</td>`));
      B.appendChild(t);
    }
    B.appendChild(el('h3', 'WYSZUKIWARKA CEN'));
    const inp = el('input'); inp.placeholder = 'np. ajfon, wiertarka...'; inp.style.width = '300px'; B.appendChild(inp);
    const box = el('div'); B.appendChild(box);
    const draw = () => {
      const q = inp.value.toLowerCase().trim();
      const t = el('table', '<tr><th>Przedmiot</th><th>Kategoria</th><th>Nowy</th><th>Używany, sprawny</th><th>Sugerowany skup</th></tr>');
      for (const k in ITEMS) {
        const it = ITEMS[k];
        const rows = (it.gold || it.silver) ? [[it.name + ' (wg wagi)', null]] : it.models ? it.models.map(m => [it.name + ' ' + m[0], m[1]]) : [[it.name, it.base]];
        for (const [n, p] of rows) {
          if (q && !n.toLowerCase().includes(q) && !it.cat.includes(q)) continue;
          t.appendChild(el('tr', p === null ? `<td>${n}</td><td>${it.cat}</td><td colspan="3">patrz zakładka „Kurs złota”</td>` : `<td>${n}</td><td>${it.cat}</td><td>${zl(p)}</td><td>${zl(p * 0.6)}</td><td>${zl(p * 0.4)}</td>`));
        }
      }
      box.innerHTML = ''; box.appendChild(t);
      box.appendChild(el('p', 'Każda wada obniża wartość: rysa −15%, odprysk −20%, plama/rdza −10%, pęknięcie −45%. Bez kartonu nie sprawdzisz, czy klient nie kłamie co do modelu.'));
    };
    inp.oninput = draw; draw();
  } else if (compTab === 'zloto') {
    B.appendChild(el('h3', 'KURS KRUSZCÓW (skup)'));
    B.appendChild(el('p', `Dzisiaj: <b>Złoto (585): ${S.goldPrice} zł/g</b> · <b>Srebro (925): ${S.silverPrice} zł/g</b>. Kursy zmieniają się codziennie.`));
    B.appendChild(el('p', 'Procedura: 1) test kwasem (złoto: brak reakcji, srebro: czerwona plama, podróbka: zielona), 2) waga, 3) gramy × kurs = wartość.'));
    const inp = el('input'); inp.type = 'number'; inp.step = '0.1'; inp.value = S.lastWeight || ''; inp.placeholder = 'gramy';
    const out = el('p');
    const calc = () => { const gr = +inp.value; out.innerHTML = gr > 0 ? `<b>Złoto 585:</b> ${gr} g × ${S.goldPrice} zł = <b>${zl(gr * S.goldPrice)}</b> (skup: ${zl(gr * S.goldPrice * 0.7)}–${zl(gr * S.goldPrice * 0.85)})<br><b>Srebro 925:</b> ${gr} g × ${S.silverPrice} zł = <b>${zl(gr * S.silverPrice)}</b> (skup: ${zl(gr * S.silverPrice * 0.7)}–${zl(gr * S.silverPrice * 0.85)})` : 'Wpisz wagę z wagi (ostatnio zważone wpisuje się samo).'; };
    inp.oninput = calc; B.appendChild(document.createTextNode('Kalkulator: ')); B.appendChild(inp); B.appendChild(out); calc();
  } else if (compTab === 'magazyn') {
    B.appendChild(el('h3', 'STAN MAGAZYNU'));
    if (!S.inventory.length) { B.appendChild(el('p', 'Pusto.')); return; }
    const t = el('table', '<tr><th></th><th>Przedmiot</th><th>Koszt</th><th>Cena na półce</th><th>Gdzie</th></tr>');
    for (const inv of S.inventory) {
      const tr = el('tr'); const td = el('td'); td.appendChild(thumb(inv.item)); tr.appendChild(td);
      tr.appendChild(el('td', (inv.boss ? '👔 ' : '') + itemLabel(inv.item))); tr.appendChild(el('td', inv.boss ? `szef (min. ${zl(inv.boss.min)})` : zl(inv.cost))); tr.appendChild(el('td', zl(inv.price)));
      tr.appendChild(el('td', inv.slot ? (inv.slot[0] === 'w' ? 'witryna' : 'półka') : 'zaplecze')); t.appendChild(tr);
    }
    B.appendChild(t);
  } else if (compTab === 'klienci') {
    B.appendChild(el('h3', 'STALI KLIENCI'));
    B.appendChild(el('p', 'Wykup zastawu w terminie: zaufanie +1. Przepadek: zaufanie −2. Przy zaufaniu 2+ klient prosi o pożyczkę wyższą niż wartość przedmiotu. Ryzyko jest po twojej stronie!'));
    const t = el('table', '<tr><th>Klient</th><th>Wizyty</th><th>Wykupione</th><th>Przepadłe</th><th>Zaufanie</th></tr>');
    for (const k in REGULARS) { const r = S.regulars[k]; if (!r.visits) continue; t.appendChild(el('tr', `<td>${REGULARS[k].name}</td><td>${r.visits}</td><td>${r.redeemed}</td><td>${r.lost}</td><td><span class="bar" style="width:${r.trust * 14}px"></span> ${r.trust}</td>`)); }
    B.appendChild(t);
  } else if (compTab === 'ogloszenia') {
    B.appendChild(el('h3', 'OGŁOSZENIA: towar do kupienia'));
    B.appendChild(el('p', 'Kupujesz na podstawie zdjęcia (tylko przód). Uważaj na ukryte wady. Towar trafia od razu do magazynu.'));
    if (!S.offers.length) B.appendChild(el('p', 'Na dziś wszystko wykupione. Jutro będą nowe.'));
    for (const o of S.offers) {
      const card = el('div'); card.className = 'card';
      card.appendChild(thumb(o.item));
      card.appendChild(el('div', `<b>${itemLabel(o.item)}</b>${isMetal(o.item) ? ` (${o.item.claimW} g wg sprzedającego)` : ''}<br>${o.text}<br>Sprzedający: ${o.seller}<br>Cena: <b>${zl(o.price)}</b>`));
      const b = addBtn(card, 'Kup', () => {
        if (S.cash < o.price) { toast('Za mało gotówki!'); return; }
        if (!fits(o.item)) { toast('Brak miejsca na zapleczu!'); return; }
        S.cash -= o.price; S.inventory.push({ item: o.item, cost: o.price, price: Math.round(o.price * 1.5), slot: null });
        S.offers.splice(S.offers.indexOf(o), 1); toast('Kupiono: ' + o.item.name); updateHUD(); renderComputer();
      });
      b.disabled = S.cash < o.price;
      B.appendChild(card);
    }
  } else if (compTab === 'czarny') {
    B.appendChild(el('h3', 'CZARNY RYNEK — „znajomi z garażu”'));
    B.appendChild(el('p', 'Ceny jak z nieba, ale nie pytaj skąd. Część towaru jest <b>kradziona</b> (ryzyko konfiskaty i mandatu przez policję na koniec dnia), a część to podróby. Sprzedaj szybko, zanim zrobi się gorąco!'));
    if (!S.blackMarket.length) B.appendChild(el('p', 'Dziś cisza w eterze. Zajrzyj jutro.'));
    for (const o of S.blackMarket) {
      const card = el('div'); card.className = 'card'; card.style.borderColor = '#ff6a6a';
      card.appendChild(thumb(o.item));
      const riskTxt = o.risk === 'wysokie' ? '<span style="color:#ff6a6a">RYZYKO: WYSOKIE</span>' : o.risk === 'średnie' ? '<span style="color:#ffe066">RYZYKO: ŚREDNIE</span>' : '<span style="color:#7dff9a">RYZYKO: NISKIE</span>';
      card.appendChild(el('div', `<b>${itemLabel(o.item)}</b>${isMetal(o.item) ? ` (${o.item.claimW} g wg typa)` : ''}${o.item.cert ? ' 📜' : ''}<br>${o.text}<br>Kontakt: ${o.seller}<br>${riskTxt}<br>Cena: <b>${zl(o.price)}</b>`));
      const b = addBtn(card, 'Kup po cichu', () => {
        if (S.cash < o.price) { toast('Za mało gotówki!'); return; }
        if (!fits(o.item)) { toast('Brak miejsca na zapleczu!'); return; }
        S.cash -= o.price; S.inventory.push({ item: o.item, cost: o.price, price: Math.round(o.price * 1.8), slot: null });
        S.blackMarket.splice(S.blackMarket.indexOf(o), 1); toast('🕵 Kupiono po cichu: ' + o.item.name); updateHUD(); renderComputer();
      });
      b.disabled = S.cash < o.price;
      B.appendChild(card);
    }
  } else if (compTab === 'policja') {
    if (S.rumor) B.appendChild(el('p', `<b>🗣 Plotka na mieście:</b> ${S.rumor.text} (wpływa na popyt: <b>${ITEMS[S.rumor.type].name}</b>)`));
    B.appendChild(el('h3', 'KOMUNIKATY POLICJI: poszukiwane przedmioty'));
    B.appendChild(el('p', 'Jeśli ktoś przyniesie coś pasującego do opisu, możesz po cichu wezwać policję (🚨 Cichy alarm). Fałszywe wezwanie kosztuje 100 zł. Kupiony kradziony towar policja może skonfiskować.'));
    const t = el('table', '<tr><th>Zgłoszono</th><th>Skradziono</th><th>Skąd</th><th>Rysopis sprawcy</th><th>Status</th></tr>');
    for (const a of S.alerts) t.appendChild(el('tr', `<td>${dayLabel(a.day)}</td><td>${ITEMS[a.type].name}${a.model ? ' ' + a.model : ''}</td><td>${a.place}</td><td>${HINTS[a.hint]}</td><td>${a.done ? 'ZATRZYMANY' : 'poszukiwany'}</td>`));
    B.appendChild(t);
  } else if (compTab === 'remont') {
    B.appendChild(el('h3', 'REMONT I ULEPSZENIA'));
    B.appendChild(el('p', 'Na start lombard jest stary i obdrapany. Ulepszenia wyglądu (farba, blat, neon) przyciągają więcej klientów i lepiej sprzedają towar.'));
    for (const u of UPGRADES) {
      const card = el('div'); card.className = 'card';
      card.appendChild(el('div', `<b>${u.name}</b><br>${u.desc}<br>Koszt: ${zl(u.cost)}`));
      if (u.req && !S.upg[u.req]) { card.appendChild(el('div', '🔒 Najpierw: ' + UPGRADES.find(x => x.key === u.req).name)); B.appendChild(card); continue; }
      if (S.upg[u.key]) card.appendChild(el('div', '✔ ZROBIONE'));
      else { const b = addBtn(card, 'Zamów', () => { if (S.cash < u.cost) return; S.cash -= u.cost; S.upg[u.key] = 1; toast('Zrobione: ' + u.name); updateHUD(); renderComputer(); }); b.disabled = S.cash < u.cost; }
      B.appendChild(card);
    }
  }
}

/* =====================================================================
   PÓŁKI
   ===================================================================== */
function openShelves() { S.sel = null; renderShelves(); $('shelves').classList.remove('hidden'); }
$('shelfClose').onclick = () => $('shelves').classList.add('hidden');
function slotEl(id) {
  const d = el('div'); d.className = 'slot';
  const inv = S.inventory.find(i => i.slot === id);
  if (inv) { d.appendChild(thumb(inv.item)); d.appendChild(el('div', `${inv.boss ? '👔 ' : ''}${zl(inv.price)}`)); if (inv.boss) d.style.borderColor = '#e6a83a'; if (S.sel === inv) d.classList.add('sel'); d.onclick = () => { S.sel = inv; renderShelves(); }; }
  else { d.appendChild(el('div', S.sel ? 'postaw tutaj' : 'wolne')); d.onclick = () => { if (S.sel) { S.sel.slot = id; renderShelves(); } }; }
  return d;
}
function renderShelves() {
  const B = $('shelfBody'); B.innerHTML = '';
  const w = el('div'); w.className = 'witryna'; w.appendChild(el('h3', tr('Witryna (sprzedaje 1,5× lepiej)', 'Display window (sells 1.5× better)')));
  for (let i = 0; i < 3; i++) w.appendChild(slotEl('w' + i)); B.appendChild(w);
  const s = el('div'); s.appendChild(el('h3', tr('Półki', 'Shelves')));
  for (let i = 0; i < 10; i++) s.appendChild(slotEl('s' + i)); B.appendChild(s);
  const m = el('div'); m.appendChild(el('h3', `${tr('Zaplecze (niewystawione, kupione)', 'Backroom (unlisted, owned)')} · ${tr('miejsce', 'space')}: ${usedSpace()}/${capacity()}`));
  const un = S.inventory.filter(i => !i.slot);
  if (!un.length) m.appendChild(el('p', tr('Pusto.', 'Empty.')));
  for (const inv of un) { const d = el('div'); d.className = 'slot' + (S.sel === inv ? ' sel' : ''); if (inv.boss) d.style.borderColor = '#e6a83a'; d.appendChild(thumb(inv.item)); d.appendChild(el('div', (inv.boss ? '👔 ' : '') + (LANG === 'en' ? (EN_ITEMS[inv.item.type] || inv.item.name) : inv.item.name))); d.onclick = () => { S.sel = inv; renderShelves(); }; m.appendChild(d); }
  B.appendChild(m);
  const pBox = el('div');
  const activePawns = S.pawns.filter(p => p.status === 'aktywny');
  const redeeming = S.cur && S.cur.kind === 'redeem' && S.cur.state === 'talk' ? S.cur.pawn : null;
  pBox.appendChild(el('h3', `${tr('Rzeczy zastawione (zajęte miejsce: ', 'Pawned items (space used: ')}${usedPawnSpace()}${tr(', bez limitu)', ', unlimited)')}${redeeming ? tr(' — kliknij przedmiot, który odbiera ', ' — click item redeemed by ') + redeeming.client : ''}`));
  if (!activePawns.length) pBox.appendChild(el('p', tr('Brak aktywnych zastawów.', 'No active pawns.')));
  for (const pw of activePawns) {
    const d = el('div'); d.className = 'slot';
    if (redeeming) d.style.borderColor = '#5dff7a';
    d.appendChild(thumb(pw.item));
    d.appendChild(el('div', `${pw.client.split(' ').pop()}<br>${DAYS[pw.due % 7].slice(0, 3)}`));
    d.title = `${itemLabel(pw.item)} — ${pw.client}, do oddania ${zl(pw.repay)}`;
    d.onclick = () => {
      if (redeeming) {
        if (pw.id === redeeming.id) { $('shelves').classList.add('hidden'); doRedeem(); }
        else { toast(`To nie ten! ${redeeming.client} odbiera: ${itemLabel(redeeming.item)}.`); blip(1, 220); }
      } else {
        toast(`${itemLabel(pw.item)} · zastawił(a): ${pw.client} · do oddania: ${zl(pw.repay)} (do ${DAYS[pw.due % 7]})`);
      }
    };
    pBox.appendChild(d);
  }
  B.appendChild(pBox);
  const D = $('shelfDetail'); D.innerHTML = '';
  if (S.sel) {
    const inv = S.sel, dm = (SEASONS[S.season].demand[inv.item.type] || 1) * rumorMult(inv.item.type);
    D.appendChild(el('span', `<b>${itemLabel(inv.item)}</b> · koszt: ${zl(inv.cost)}${dm !== 1 ? ` · popyt: ${dm > 1 ? 'WYSOKI' : 'niski'}` : ''}${S.rumor && S.rumor.type === inv.item.type ? ` (plotka!)` : ''} · cena: `));
    const inp = el('input'); inp.type = 'number'; inp.value = inv.price; inp.oninput = () => { inv.price = Math.max(1, Math.round(+inp.value || 1)); };
    D.appendChild(inp);
    addBtn(D, '🔍 Obejrzyj', () => openInspect(inv.item, renderShelves, true));
    const foundDf = inv.item.defects && inv.item.defects.find(d => d.found);
    if (foundDf) {
      const repairCfg = { rysa: [20, 15], plama: [20, 10], odprysk: [30, 25], pekniecie: [45, 60] };
      const [mins, cost] = repairCfg[foundDf.kind] || [25, 20];
      const b = addBtn(D, `🔧 Napraw: ${DEF[foundDf.kind].n} (${mins} min, ${zl(cost)})`, () => {
        if (S.cur && (S.cur.state === 'talk' || S.cur.state === 'opening')) { toast('Najpierw obsłuż klienta!'); return; }
        if (S.time >= CLOSE) { toast('Za późno na naprawy — najpierw zamknij dzień.'); return; }
        if (S.cash < cost) { toast('Za mało gotówki na części!'); return; }
        S.cash -= cost; spend(mins);
        const oldVal = val(inv.item);
        const idx = inv.item.defects.indexOf(foundDf);
        if (idx >= 0) inv.item.defects.splice(idx, 1);
        inv.item._c = null;
        const newVal = val(inv.item);
        const gain = Math.max(0, Math.round(newVal - oldVal));
        inv.cost += cost;
        inv.price = Math.max(inv.price, Math.round(newVal * 1.15));
        toast(`🔧 Naprawiono (${DEF[foundDf.kind].n})! Wartość wzrosła o ~${zl(gain)}.`);
        blip(2, 700);
        renderShelves();
      });
      b.disabled = S.cash < cost || S.time >= CLOSE;
    }
    if (inv.slot) addBtn(D, 'Zdejmij na zaplecze', () => { inv.slot = null; renderShelves(); });
  }
}

/* =====================================================================
   KONIEC DNIA / TYGODNIA
   ===================================================================== */
function genOffers() {
  const texts = ['Sprzedam, stan bdb.', 'Pilne! Przeprowadzka.', 'Mało używane, cena do negocjacji.', 'Po dziadku, nie znam się.', 'Okazja, tylko dziś!'];
  S.offers = Array.from({ length: 3 }, () => {
    const it = makeItem(pick(Object.keys(ITEMS)));
    const price = isMetal(it) ? it.claimW * metalRate(it) * rnd(0.5, 0.8) : val(it) * rnd(0.6, 1.05);
    return { item: it, price: Math.max(5, Math.round(price)), text: pick(texts), seller: pick(M_NAMES.concat(F_NAMES)) };
  });
  genBlackMarket();
}
function genBlackMarket() {
  const bmSellers = ['„Cichy”', '„Księgowy”', '„Łysy z garażu”', '„Anonim_07”', '„Młody z tirów”', '„Szczur”'];
  const bmTexts = ['Spadło z tira, nówka.', 'Nie ma papierów, nie pytaj.', 'Okazja z likwidacji, szybka gotówka.', 'Tylko odbiór po ciemku.', 'Dziwna pieczątka, ale tanio.'];
  const highPool = ['telefon', 'laptop', 'konsola', 'telewizor', 'lancuszek', 'pierscionek', 'bransoletka', 'zegarek', 'moneta', 'spawarka', 'hulajnoga', 'tablet'];
  S.blackMarket = Array.from({ length: ri(2, 3) }, () => {
    const type = pick(highPool);
    const stolen = Math.random() < 0.55;
    const it = makeItem(type, { defects: pick([0, 0, 1]), fakeChance: stolen ? 0.05 : 0.45 });
    if (stolen) { it.stolen = true; it.boxed = false; }
    if (!stolen && (type === 'zegarek' || type === 'moneta' || isMetal(it)) && !it.fake && Math.random() < 0.5) it.cert = true;
    const baseV = isMetal(it) ? it.claimW * metalRate(it) : val(it);
    const price = Math.max(20, Math.round(baseV * rnd(0.32, 0.55)));
    const risk = stolen ? 'wysokie' : (isMetal(it) && it.fake ? 'średnie' : 'niskie');
    return { item: it, price, text: pick(bmTexts), seller: pick(bmSellers), risk };
  });
}
function rollWeather() { S.weather = pick(SEASONS[S.season].weather); }

function runCoworkerShift(tDay) {
  const log = [];
  // 1) Sprzedaje z półek 1–3 rzeczy (nigdy wszystko!)
  const onShelf = S.inventory.filter(i => i.slot);
  const maxSell = onShelf.length >= 6 ? 3 : onShelf.length >= 3 ? 2 : onShelf.length >= 1 ? 1 : 0;
  let soldCount = 0;
  for (const inv of shuffle(onShelf.slice())) {
    if (soldCount >= maxSell) break;
    const V = val(inv.item), Pp = Math.max(1, inv.price);
    const p = 0.48 * Math.min(1.5, (V * 1.25) / Pp) * (inv.slot[0] === 'w' ? 1.3 : 1) * (SEASONS[S.season].demand[inv.item.type] || 1) * rumorMult(inv.item.type);
    if (Math.random() < Math.min(0.75, p)) {
      S.cash += Pp; S.inventory.splice(S.inventory.indexOf(inv), 1);
      if (inv.boss && S.boss && Pp >= inv.boss.min) S.boss.sold++;
      log.push(inv.boss
        ? `💵 Sprzedał towar szefa: ${itemLabel(inv.item)} za ${zl(Pp)} (min. ${zl(inv.boss.min)})`
        : `💵 Sprzedał z półki: ${itemLabel(inv.item)} za ${zl(Pp)} (koszt ${zl(inv.cost)}, ${Pp - inv.cost >= 0 ? 'zysk' : 'strata'} ${zl(Math.abs(Pp - inv.cost))})`);
      soldCount++;
    }
  }
  // 2) Wydaje wykupione zastawy przypadające na zmianę Tomka
  for (const pw of S.pawns) if (pw.status === 'aktywny' && pw.redeemDay === tDay) {
    pw.status = 'wykupiony'; S.cash += pw.repay;
    log.push(`📦 Wydał zastaw: ${itemLabel(pw.item)} (${pw.client}, +${zl(pw.repay)})`);
    if (pw.reg) { const rr = S.regulars[pw.reg]; rr.trust++; rr.redeemed++; }
  }
  // 3) Przepadłe zastawy z dnia Tomka
  for (const pw of S.pawns) if (pw.status === 'aktywny' && pw.due <= tDay) {
    pw.status = 'przepadł';
    S.inventory.push({ item: pw.item, cost: pw.loan, price: Math.round(pw.loan * 1.4), slot: null });
    log.push(`📕 Przepadł zastaw: ${itemLabel(pw.item)} (${pw.client}) — trafił na zaplecze.`);
    if (pw.reg) { const r = S.regulars[pw.reg]; r.trust = Math.max(0, r.trust - 2); r.lost++; }
  }
  // 4) Przyjmuje do 2 rzeczy pod zastaw (jeśli jest miejsce i gotówka)
  for (let n = 0; n < 2; n++) {
    if (S.cash < 200 || tDay % 7 >= 6) break;
    if (n === 1 && Math.random() > 0.65) break;
    const pType = pick(Object.keys(ITEMS).filter(k => !ITEMS[k].gold || Math.random() < 0.3));
    const it = makeItem(pType, { fakeChance: 0.15 });
    const loan = Math.max(20, Math.round(val(it) * rnd(0.42, 0.62)));
    if (fitsPawn(it) && loan <= S.cash * 0.35) {
      const due = tDay + (6 - tDay % 7), days = 7 - tDay % 7, repay = Math.round(loan * (1 + RATE * days));
      const cname = pick(M_NAMES.concat(F_NAMES));
      S.cash -= loan;
      S.pawns.push({ id: UID++, item: it, client: cname, reg: null, look: randomLook(cname.startsWith('Pani'), 'zwykly'), loan, repay, day: tDay, due, status: 'aktywny', redeemDay: Math.random() < 0.6 ? ri(tDay + 1, due) : null });
      log.push(`📝 Przyjął pod zastaw: ${itemLabel(it)} od ${cname} (pożyczka ${zl(loan)}, do oddania ${zl(repay)})`);
    }
  }
  // 5) Kupuje do 2 rzeczy na własność (czasem okazja, czasem przepłaci!)
  for (let n = 0; n < 2; n++) {
    if (S.cash < 220) break;
    if (n === 1 && Math.random() > 0.65) break;
    const bType = pick(Object.keys(ITEMS));
    const it = makeItem(bType, { fakeChance: 0.2 });
    const overpay = Math.random() < 0.3;
    const cost = Math.max(15, Math.round(val(it) * (overpay ? rnd(0.85, 1.15) : rnd(0.42, 0.7))));
    if (fits(it) && cost <= S.cash * 0.35) {
      S.cash -= cost;
      S.inventory.push({ item: it, cost, price: Math.round(cost * 1.35), slot: null });
      log.push(`🛒 Kupił na zaplecze: ${itemLabel(it)} za ${zl(cost)}${overpay ? ' (chyba trochę przepłacił…)' : ' (sprawdź wady!)'}`);
    }
  }
  if (!log.length) log.push('Spokojna zmiana — nikt nic nie kupił ani nie zastawił.');
  return log;
}

function settleWeek(rep) {
  S.cash -= RENT; rep.push(`🏠 Czynsz za lokal: −${zl(RENT)}`);
  if (S.boss) {
    if (S.boss.sold >= S.boss.total) { S.cash += S.boss.reward; rep.push(`👔 Szef zadowolony: sprzedałeś cały jego towar. Premia +${zl(S.boss.reward)}`); }
    else { S.cash -= S.boss.penalty; rep.push(`👔 Szef wściekły: sprzedane ${S.boss.sold}/${S.boss.total}. Potrącenie −${zl(S.boss.penalty)}`); }
    for (const inv of S.inventory) delete inv.boss;
    S.boss = null;
  }
  const diff = S.cash - S.weekStartCash;
  let extra = `<h3>Koniec tygodnia ${Math.floor(S.day / 7) + 1}</h3><p>Wynik tygodnia: <b>${diff >= 0 ? '+' : ''}${zl(diff)}</b></p>`;
  S.weekStartCash = S.cash;
  S.seasonLeft--;
  if (S.seasonLeft <= 0) {
    S.season = SEASON_ORDER[(SEASON_ORDER.indexOf(S.season) + 1) % 4]; S.seasonLeft = 2;
    extra += `<p>🍂 Zmienia się pora roku: <b>${SEASONS[S.season].name}</b>. Zmienia się też popyt na towar!</p>`;
  }
  return extra;
}

function endDay() {
  clearActions();
  const rep = [];
  // Na TWOJEJ zmianie rzeczy z półek nie sprzedają się już same w nocy — sprzedajesz żywym klientom!
  // Klienci, którzy mieli dziś przyjść po zastaw, wpadają tuż przed zamknięciem
  for (const r of S.redeemsToday) {
    const pw = r.pawn; if (pw.status !== 'aktywny') continue;
    pw.status = 'wykupiony'; S.cash += pw.repay;
    rep.push(`📦 ${pw.client} wpadł(a) przed zamknięciem i wykupił(a): ${itemLabel(pw.item)} (+${zl(pw.repay)})`);
    if (pw.reg) { const rr = S.regulars[pw.reg]; rr.trust++; rr.redeemed++; }
  }
  S.redeemsToday = [];
  for (const pw of S.pawns) if (pw.status === 'aktywny' && pw.due <= S.day) {
    pw.status = 'przepadł';
    S.inventory.push({ item: pw.item, cost: pw.loan, price: Math.round(pw.loan * 1.4), slot: null });
    rep.push(`📕 Przepadł zastaw: ${itemLabel(pw.item)} (${pw.client}). Przedmiot jest teraz twój.`);
    if (pw.reg) { const r = S.regulars[pw.reg]; r.trust = Math.max(0, r.trust - 2); r.lost++; }
  }
  for (const inv of S.inventory.slice()) if (inv.item.stolen && Math.random() < 0.35) {
    S.inventory.splice(S.inventory.indexOf(inv), 1);
    const fine = S.upg.kamery ? 0 : 200; S.cash -= fine;
    rep.push(`🚔 Policja skonfiskowała kradziony towar: ${itemLabel(inv.item)} (strata ${zl(inv.cost)}${fine ? `, mandat −${zl(fine)}` : ', nagranie z kamer dowiodło twojej dobrej wiary'})`);
  }
  for (const pw of S.pawns) if (pw.status === 'aktywny' && pw.item.stolen && Math.random() < 0.35) {
    pw.status = 'skonfiskowany';
    const fine = S.upg.kamery ? 0 : 200; S.cash -= fine;
    rep.push(`🚔 Policja skonfiskowała zastaw: ${itemLabel(pw.item)} (strata ${zl(pw.loan)}${fine ? `, mandat −${zl(fine)}` : ''})`);
  }
  if (!rep.length) rep.push('Spokojne zamknięcie zmiany (półki nie sprzedają się już automatycznie — wszystko na zmianie Tomka albo u kupujących w dzień).');
  let extra = '';
  if (S.day % 7 === 6) extra += settleWeek(rep);

  // Zmiana zmiennika (Tomek) następnego dnia — pracujecie co drugi dzień!
  const coworkerDay = S.day + 1;
  const cwLog = runCoworkerShift(coworkerDay);
  S.day = coworkerDay;
  if (S.day % 7 === 6) extra += settleWeek(cwLog);
  S.day++;

  S.goldPrice = Math.round(S.goldPrice * rnd(0.95, 1.06));
  S.silverPrice = clamp(Math.round(S.silverPrice * rnd(0.9, 1.12)), 4, 12);
  rollWeather(); genOffers();
  if (S.cash < 0) {
    showMsg(`<h2>Bankructwo!</h2><p>Komornik zabrał lombard. Kasa: ${zl(S.cash)}</p>`, [['Zagraj od nowa', () => location.reload(), 'main']]);
    return;
  }
  showMsg(`<h2>Podsumowanie twojej zmiany</h2><ul>${rep.map(r => '<li>' + r + '</li>').join('')}</ul>
    <h3>Zmiana Tomka (${dayLabel(coworkerDay)})</h3><ul>${cwLog.map(r => '<li>' + r + '</li>').join('')}</ul>
    ${extra}<p>Kasa: <b>${zl(S.cash)}</b></p><p>Twoja następna zmiana: <b>${dayLabel(S.day)}</b> · pogoda: ${S.weather} ${WEATHER_ICON[S.weather] || ''} · kurs złota: ${S.goldPrice} zł/g · srebra: ${S.silverPrice} zł/g</p>`,
    [['Otwórz swoją zmianę', () => { hideMsg(); startDay(); }, 'main']]);
}
function showMsg(html, btns) {
  $('msgBody').innerHTML = html; const b = $('msgBtns'); b.innerHTML = '';
  for (const [l, f, c] of btns) addBtn(b, l, f, c);
  $('msg').classList.remove('hidden');
}
function hideMsg() { $('msg').classList.add('hidden'); }

function updateHUD() {
  const en = Math.round(S.energy);
  const seasonName = LANG === 'en' ? EN_SEASONS[S.season] : SEASONS[S.season].name;
  const weatherName = LANG === 'en' ? (EN_WEATHER[S.weather] || S.weather) : S.weather;
  $('hudText').innerHTML = `<b>${dayLabel(S.day)}</b> · 🕒 <b>${hhmm(Math.min(S.time, 1439))}</b>${S.time >= CLOSE ? tr(' (zamknięte)', ' (closed)') : ''} · ${WEATHER_ICON[S.weather] || ''} ${weatherName} · ${seasonName} · ${tr('Kasa', 'Cash')}: <b>${zl(S.cash)}</b> · 📦 ${usedSpace()}/${capacity()} · ⚡ ${en}%${buffed() ? ' ☕' : ''}${tired() ? ' 😴' : ''}${S.boss ? ` · ${tr('Szef', 'Boss')}: ${S.boss.sold}/${S.boss.total}` : ''}`;
  const cb = $('btnCoffee'); if (cb) { cb.textContent = `☕ ${tr('Kawa', 'Coffee')} (${S.coffees}/2)`; cb.disabled = S.coffees >= 2 || S.time < S.nextCoffeeAt || S.time >= CLOSE; }
}
let musicOn = false, musicTimer = null, musicStep = 0;
const CHORDS = [
  [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
  [164.81, 196.00, 246.94, 293.66, 392.00], // Em7
  [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
  [130.81, 164.81, 196.00, 246.94, 293.66]  // Cmaj9
];
function playMusicStep() {
  if (!musicOn) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const t = AC.currentTime;
    const ch = CHORDS[Math.floor(musicStep / 8) % CHORDS.length];
    const sub = musicStep % 8;
    // Ciepły akord (elektryczne pianino lo-fi)
    if (sub === 0) {
      ch.slice(0, 4).forEach((freq, i) => {
        const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter();
        o.type = 'triangle'; o.frequency.value = freq; o.detune.value = (i % 2 ? 3 : -3);
        f.type = 'lowpass'; f.frequency.value = 950;
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.022, t + 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, t + 2.4);
        o.connect(f); f.connect(g); g.connect(AC.destination);
        o.start(t); o.stop(t + 2.5);
      });
    }
    // Miękki bas
    if (sub === 0 || sub === 4) {
      const bo = AC.createOscillator(), bg = AC.createGain();
      bo.type = 'sine'; bo.frequency.value = ch[0] / (sub === 4 ? 1 : 2);
      bg.gain.setValueAtTime(0.001, t);
      bg.gain.linearRampToValueAtTime(0.07, t + 0.02);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      bo.connect(bg); bg.connect(AC.destination);
      bo.start(t); bo.stop(t + 0.95);
    }
    // Delikatny hi-hat / szum co drugą ósemkę
    if (sub % 2 === 1) {
      const buf = AC.createBuffer(1, AC.sampleRate * 0.04, AC.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const ns = AC.createBufferSource(), ng = AC.createGain(), nf = AC.createBiquadFilter();
      ns.buffer = buf; nf.type = 'highpass'; nf.frequency.value = 4200;
      ng.gain.setValueAtTime(0.015, t);
      ns.connect(nf); nf.connect(ng); ng.connect(AC.destination);
      ns.start(t);
    }
    // Subtelna melodia
    if (sub === 2 || sub === 5 || sub === 7) {
      const note = ch[1 + (musicStep % (ch.length - 1))] * (Math.random() < 0.35 ? 2 : 1);
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sine'; o.frequency.value = note;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.035, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
      o.connect(g); g.connect(AC.destination);
      o.start(t); o.stop(t + 0.75);
    }
    musicStep++;
  } catch (e) { /* brak audio */ }
}
function startMusic() {
  if (musicOn) return;
  musicOn = true;
  const b = $('btnMusic');
  if (b) { b.textContent = '🔊 Radio'; b.classList.add('main'); }
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {}
  playMusicStep(); clearInterval(musicTimer); musicTimer = setInterval(playMusicStep, 310);
}
function toggleMusic() {
  if (!musicOn) { startMusic(); toast('📻 Radio włączone (spokojna muzyczka w tle)'); }
  else {
    musicOn = false;
    const b = $('btnMusic');
    if (b) { b.textContent = '🔇 Radio'; b.classList.remove('main'); }
    clearInterval(musicTimer); musicTimer = null;
    toast('🔇 Radio wyłączone');
  }
}

function toggleLang() {
  LANG = LANG === 'pl' ? 'en' : 'pl';
  $('btnLang').textContent = LANG === 'en' ? '🌐 EN' : '🌐 PL';
  $('btnComp').textContent = '🖥 ' + tr('Komputer', 'Computer');
  $('btnShelf').textContent = '🗄 ' + tr('Półki', 'Shelves');
  $('inspClose').textContent = tr('Odłóż na blat', 'Put back on counter');
  $('shelfClose').textContent = tr('Zamknij', 'Close');
  const tabs = { rejestr: ['Rejestr zastawów', 'Pawn ledger'], szukaj: ['Wyszukiwarka / skaner', 'Search / scanner'], zloto: ['Złoto / Srebro', 'Gold / Silver'], magazyn: ['Magazyn', 'Inventory'], klienci: ['Stali klienci', 'Regulars'], ogloszenia: ['Ogłoszenia', 'Listings'], czarny: ['🕵 Czarny rynek', '🕵 Black market'], policja: ['🚔 Policja', '🚔 Police'], remont: ['Remont', 'Upgrades'] };
  document.querySelectorAll('#computer [data-tab]').forEach(b => { const t = tabs[b.dataset.tab]; if (t) b.textContent = tr(t[0], t[1]); });
  updateHUD();
  if ($('text').dataset.pl) $('text').textContent = trStr($('text').dataset.pl);
  document.querySelectorAll('#actions button').forEach(b => { if (b.dataset.pl) b.textContent = trStr(b.dataset.pl); });
  if (!$('computer').classList.contains('hidden')) renderComputer();
  if (!$('shelves').classList.contains('hidden')) renderShelves();
  toast(LANG === 'en' ? 'Language switched to English' : 'Język zmieniony na polski');
}
$('btnLang').onclick = toggleLang;
$('btnMusic').onclick = toggleMusic;
$('btnCoffee').onclick = makeCoffee;
$('btnComp').onclick = () => openComputer();
$('btnShelf').onclick = () => openShelves();

/* =====================================================================
   START
   ===================================================================== */
rollWeather(); genOffers(); updateHUD();
requestAnimationFrame(loop);
showMsg(`<h2>Lombard „Pod Zastaw”</h2>
<p>To nowo otwarty lombard. Szef dał ci kasę na start i klucze do starego, obdrapanego lokalu. Siedzisz za ladą, przed tobą okienko, a za nim klienci z „nówkami, nie śmiganymi”. Otwarte 9:00–17:00, a każda czynność zabiera czas.</p>
<ul>
<li><b>Podnieś okienko</b>, wysłuchaj klienta i <b>obejrzyj przedmiot</b>. Opisu nie ma, wady musisz wypatrzeć sam (obracaj, klikaj w rysy i pęknięcia).</li>
<li>Złoto: <b>test kwasem</b>, <b>waga</b>, a potem kurs na komputerze. Elektronika w kartonie: <b>zeskanuj kod kreskowy</b>.</li>
<li><b>Wytknij ustalenia</b> i targuj się. Zastaw trwa zawsze <b>do niedzieli</b>, odsetki 3% za dzień (zastaw z poniedziałku daje najwięcej).</li>
<li>Niektórzy klienci chcą <b>kupić</b>. Pokaż towar i nie schodź poniżej kosztu. W poniedziałki przyjeżdża <b>szef</b> z towarem i zadaniem.</li>
<li>Komputer: rejestr, wyszukiwarka, kurs złota, <b>komunikaty policji</b> (kradziony towar: 🚨 cichy alarm), ogłoszenia, remont.</li>
<li>Zaplecze ma <b>ograniczone miejsce</b> (zastawy też je zajmują). Towar sezonowy sprzedaje się tylko w swoim sezonie. ☕ Kawa dodaje energii.</li>
<li>Półki: wystaw towar i ustal ceny. Sprzedaż liczy się na koniec dnia. W niedzielę płacisz czynsz ${zl(RENT)}.</li>
</ul>`, [['Otwieramy!', () => { hideMsg(); startMusic(); startDay(); }, 'main']]);
