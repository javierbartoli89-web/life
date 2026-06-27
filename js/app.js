import { isFirebaseConfigured, AI_API_URL } from './firebase-config.js';
import {
  watchAuth,
  registerUser,
  loginUser,
  logoutUser,
  getDisplayName,
} from './services/auth.js';
import {
  loadUserMeta,
  saveUserMeta,
  getProofs as fetchProofs,
  saveProofs,
  getArtwork,
  saveArtwork,
  getVisitPhoto,
  saveVisitPhoto,
  deleteVisitPhotoDoc,
} from './services/firestore.js';
import {
  uploadProofPhoto,
  uploadArtworkPhoto,
  uploadVisitPhoto,
  deleteStorageFile,
} from './services/storage.js';
import {
  CATS,
  TN,
  TITLES,
  PROVINCIAS,
  PAISES_COMUNES,
  BASE,
  TIERS,
  TOTAL,
  achOf,
  rebuildDynamic,
} from './data.js';
import { resize, matchProvincia, today, normalizeMeta } from './utils.js';

/* ============================ ESTADO ============================ */
let TAB = 'login';
let currentUser = null;
let META = normalizeMeta(null);
let CURCAT = null;
let CUR = null;
let CURBASE = null;
let CHAT = [];
let GEO = null;
let PTAB = 'prov';
let toastT;
let proofCache = { urls: [], paths: [] };

const WMO = {
  0: ['☀️', 'Despejado'],
  1: ['🌤️', 'Mayormente despejado'],
  2: ['⛅', 'Parcialmente nublado'],
  3: ['☁️', 'Nublado'],
  45: ['🌫️', 'Niebla', 'niebla'],
  48: ['🌫️', 'Niebla con escarcha', 'niebla'],
  51: ['🌦️', 'Llovizna', 'lluvia'],
  53: ['🌦️', 'Llovizna', 'lluvia'],
  55: ['🌧️', 'Llovizna intensa', 'lluvia'],
  61: ['🌧️', 'Lluvia', 'lluvia'],
  63: ['🌧️', 'Lluvia', 'lluvia'],
  65: ['🌧️', 'Lluvia fuerte', 'lluvia'],
  66: ['🌧️', 'Lluvia helada', 'lluvia'],
  67: ['🌧️', 'Lluvia helada', 'lluvia'],
  71: ['🌨️', 'Nieve', 'nieve'],
  73: ['🌨️', 'Nieve', 'nieve'],
  75: ['❄️', 'Nevada fuerte', 'nieve'],
  77: ['🌨️', 'Nieve', 'nieve'],
  80: ['🌦️', 'Chaparrones', 'lluvia'],
  81: ['🌧️', 'Chaparrones', 'lluvia'],
  82: ['⛈️', 'Chaparrones fuertes', 'lluvia'],
  85: ['🌨️', 'Chaparrones de nieve', 'nieve'],
  86: ['❄️', 'Nevada', 'nieve'],
  95: ['⛈️', 'Tormenta', 'tormenta'],
  96: ['⛈️', 'Tormenta con granizo', 'tormenta'],
  99: ['⛈️', 'Tormenta fuerte', 'tormenta'],
};

function uid() {
  return currentUser?.uid;
}

function hasAI() {
  return !!AI_API_URL;
}

async function callAI({ system, messages }) {
  if (!hasAI()) return null;
  const r = await fetch(AI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system, messages }),
  });
  if (!r.ok) throw new Error('AI request failed');
  const data = await r.json();
  return data.text || data.content || null;
}

function amsg(t, ok) {
  const e = document.getElementById('amsg');
  e.textContent = t;
  e.className = 'msg ' + (ok ? 'ok' : 'err');
}

function switchTab(t) {
  TAB = t;
  document.getElementById('tab-login').classList.toggle('on', t === 'login');
  document.getElementById('tab-reg').classList.toggle('on', t === 'reg');
  document.getElementById('submit').textContent = t === 'login' ? 'Entrar' : 'Crear cuenta';
  document.getElementById('label-name').classList.toggle('hidden', t === 'login');
  amsg('');
}

async function doAuth() {
  if (!isFirebaseConfigured()) {
    amsg('Configurá Firebase en js/firebase-config.js primero');
    return;
  }
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const displayName = document.getElementById('displayName').value.trim();
  if (!email || !password) {
    amsg('Completá email y contraseña');
    return;
  }
  if (TAB === 'reg' && !displayName) {
    amsg('Elegí un nombre de jugador');
    return;
  }
  try {
    if (TAB === 'reg') {
      await registerUser(email, password, displayName);
      amsg('¡Cuenta creada! Entrando...', true);
    } else {
      await loginUser(email, password);
    }
  } catch (err) {
    const code = err.code || '';
    const msgs = {
      'auth/email-already-in-use': 'Ese email ya está registrado',
      'auth/invalid-email': 'Email inválido',
      'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
      'auth/user-not-found': 'No existe esa cuenta',
      'auth/wrong-password': 'Contraseña incorrecta',
      'auth/invalid-credential': 'Email o contraseña incorrectos',
    };
    amsg(msgs[code] || err.message || 'Error al autenticar');
  }
}

async function enter(user) {
  currentUser = user;
  META = await loadUserMeta(user.uid);
  rebuildDynamic(META);
  document.getElementById('auth').classList.add('hidden');
  document.getElementById('main').classList.remove('hidden');
  document.getElementById('configBanner').classList.toggle('hidden', isFirebaseConfigured());
  document.getElementById('aiBanner').classList.toggle('hidden', hasAI());
  document.getElementById('whoName').textContent = '@' + getDisplayName(user);
  buildNav();
  selectCat(CATS[0].id);
  refreshHeader();
  resetChat();
}

async function logout() {
  await logoutUser();
  currentUser = null;
  META = normalizeMeta(null);
  document.getElementById('main').classList.add('hidden');
  document.getElementById('auth').classList.remove('hidden');
  document.getElementById('email').value = '';
  document.getElementById('password').value = '';
  document.getElementById('displayName').value = '';
  amsg('');
  closeDrawer();
}

async function saveMeta() {
  if (!uid()) return;
  await saveUserMeta(uid(), META);
}

/* ============================ PROGRESO ============================ */
function statValue(t) {
  const s = META.spotify;
  if (!s) return 0;
  if (t.stat === 'plays') return s.totalPlays || 0;
  if (t.stat === 'hours') return Math.round(s.hours || 0);
  if (t.stat === 'track') return (s.maxTrack && s.maxTrack[1]) || 0;
  if (t.stat === 'fan') return (s.fan && s.fan[1]) || 0;
  if (t.stat === 'artists') return s.distinctArtists || 0;
  return 0;
}

function effCount(baseId) {
  return (META.counts[baseId] || 0) + ((META.vcredits && META.vcredits[baseId]) || 0);
}

function placeCount(t) {
  const k = t.place === 'pais' ? 'pais' : 'prov';
  return META.visits ? Object.keys(META.visits[k] || {}).length : 0;
}

function curVal(t) {
  if (t.meta) return doneCount();
  if (t.data) return statValue(t);
  if (t.place) return placeCount(t);
  return effCount(t.baseId);
}

function tierDone(tid) {
  const t = TIERS[tid];
  if (t.meta) return doneCount() >= t.target;
  return curVal(t) >= t.target;
}

function doneCount() {
  let n = 0;
  for (const id in TIERS) {
    const t = TIERS[id];
    if (t.meta) continue;
    if (curVal(t) >= t.target) n++;
  }
  return n;
}

function titleFor(n) {
  let t = TITLES[0][1];
  for (const [k, v] of TITLES) if (n >= k) t = v;
  return t;
}

function levelFor(n) {
  return Math.floor(n / 8) + 1;
}

function refreshHeader() {
  const n = doneCount();
  document.getElementById('doneText').textContent = n + ' / ' + TOTAL + ' logros';
  document.getElementById('lvlText').textContent = 'Nivel ' + levelFor(n);
  document.getElementById('whoTitle').textContent = titleFor(n);
  document.getElementById('lvlBar').style.width = ((n % 8) / 8) * 100 + '%';
}

/* ============================ NAV + TABLERO ============================ */
function catDone(c) {
  let d = 0;
  let tot = 0;
  achOf(c, META).forEach((a) =>
    a.t.forEach((t, i) => {
      if (a.meta) return;
      tot++;
      if (tierDone(a.id + '#' + i)) d++;
    })
  );
  return [d, tot];
}

function buildNav() {
  const nav = document.getElementById('catnav');
  nav.innerHTML = '';
  CATS.forEach((c) => {
    const [d, tot] = catDone(c);
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<span class="e">${c.emoji}</span>${c.name}<span class="pill">${c.id === 'epicas' ? '★' : c.id === 'local' && !tot ? '＋' : d + '/' + tot}</span>`;
    b.dataset.cat = c.id;
    b.onclick = () => selectCat(c.id);
    nav.appendChild(b);
  });
}

function selectCat(id) {
  CURCAT = id;
  document.querySelectorAll('#catnav button').forEach((b) => b.classList.toggle('on', b.dataset.cat === id));
  const c = CATS.find((x) => x.id === id);
  const [d, tot] = catDone(c);
  document.getElementById('catTitle').innerHTML = c.emoji + ' ' + c.name;
  document.getElementById('catDesc').textContent =
    c.id === 'epicas'
      ? 'Se desbloquean solas a medida que completás logros'
      : c.id === 'local'
        ? 'Logros típicos de tu país, creados por la IA'
        : `${d} de ${tot} niveles desbloqueados en esta categoría`;
  renderBoard(c);
}

async function renderBoard(c) {
  const board = document.getElementById('board');
  board.innerHTML = '';
  if (c.dynamic && !achOf(c, META).length) {
    renderLocalCTA(board);
    return;
  }
  if (c.dynamic) {
    const bar = document.createElement('div');
    bar.style.cssText = 'text-align:right;margin:-2px 2px 10px';
    bar.innerHTML = `<span style="color:#c9c2dd;font-size:12.5px;margin-right:8px">Logros de ${META.localPack ? META.localPack.country : ''}</span><button class="icon-btn" type="button" data-action="regen-local" style="display:inline-flex;padding:6px 12px">🔄 Otro país / regenerar</button>`;
    board.appendChild(bar);
  }
  for (const a of achOf(c, META)) {
    const g = document.createElement('div');
    g.className = 'group';
    const gd = a.t.filter((t, i) => tierDone(a.id + '#' + i)).length;
    g.innerHTML = `<div class="grouphead"><span class="ge">${a.emoji}</span>${a.name}<span class="gline"></span><span style="font-size:12px;color:#b9b2cf">${gd}/${a.t.length}</span></div>`;
    const grid = document.createElement('div');
    grid.className = 'grid';
    for (let i = 0; i < a.t.length; i++) {
      const tid = a.id + '#' + i;
      const t = TIERS[tid];
      const cnt = t.meta ? doneCount() : curVal(t);
      const done = tierDone(tid);
      const art = META.hasArt[tid] ? await getArtwork(uid(), tid) : '';
      const el = document.createElement('div');
      el.className = 'slot' + (done ? ' done' : '') + (art ? ' has-art' : '');
      el.style.setProperty('--a', Math.random() * 360 + 'deg');
      if (art) el.style.setProperty('--art', `url(${art})`);
      el.innerHTML = `
        <div class="tier t${i}">${a.meta ? 'META' : a.data ? 'DATO' : TN[i]}</div>
        <div class="lock">${done ? '✨' : a.data ? '📊' : '🔒'}</div>
        <div class="face">${art ? '' : a.emoji}</div>
        <div class="nm">${a.name}</div>
        <div class="ds">${a.data ? 'Llegá a ' + t.target + ' ' + a.unit : 'Juntá ' + t.target + ' ' + a.unit}</div>
        <div class="prog"><div class="mini"><i style="width:${Math.min(100, (cnt / t.target) * 100)}%"></i></div><div class="cnt">${Math.min(cnt, t.target)}/${t.target}</div></div>`;
      el.onclick = () => {
        if (t.place) openPlaces(t.place === 'pais' ? 'pais' : 'prov');
        else openModal(tid);
      };
      grid.appendChild(el);
    }
    g.appendChild(grid);
    board.appendChild(g);
  }
}

/* ============================ FOTOS (Firebase Storage) ============================ */
async function loadProofs(baseId) {
  proofCache = await fetchProofs(uid(), baseId);
  return proofCache.urls;
}

async function openModal(tid) {
  if (TIERS[tid].place) {
    openPlaces(TIERS[tid].place === 'pais' ? 'pais' : 'prov');
    return;
  }
  CUR = tid;
  const t = TIERS[tid];
  CURBASE = t.baseId;
  const base = BASE[t.baseId];
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="mhead"><button class="x" type="button" data-action="close-modal">✕</button>
    <div class="e">${t.emoji}</div><h3>${t.name}</h3><p>${t.catName} · ${t.meta ? 'misión automática' : t.data ? 'verificado con tus datos reales' : 'subí fotos y desbloqueá niveles'}</p></div>
    <div class="mbody" id="mbody"></div>`;
  const b = document.getElementById('mbody');

  if (t.data) {
    const has = !!META.spotify;
    const val = statValue(t);
    const s = META.spotify;
    let ladder = '<div class="ladder">';
    BASE[t.baseId].t.forEach((tg, i) => {
      const got = val >= tg;
      ladder += `<div class="rung ${got ? 'got' : ''}"><div class="medal t${i}">${got ? '✓' : '★'}</div><div class="info"><b>${TN[i]} · ${tg}</b><span>${BASE[t.baseId].unit}</span></div><div class="st">${got ? '¡Logrado!' : val + '/' + tg}</div></div>`;
    });
    ladder += '</div>';
    b.innerHTML = `<div class="seg">Logro verificado por datos</div>
      <p style="font-size:13.5px;line-height:1.55;margin:0 0 4px">Esto <b>no se carga a mano</b>: se calcula desde el historial real que te da Spotify. Pedí tu <b>"Extended Streaming History"</b> en spotify.com → Privacidad, y subí acá los archivos <code>Streaming_History_Audio_*.json</code>.</p>
      ${has ? `<div class="banner" style="margin:12px 0 6px;text-align:left">📊 Datos cargados: <b>${s.totalPlays.toLocaleString()}</b> reproducciones · <b>${Math.round(s.hours).toLocaleString()}</b> h · <b>${s.distinctArtists.toLocaleString()}</b> artistas.<br>Banda #1: <b>${s.fan ? s.fan[0] : '—'}</b> (${s.fan ? s.fan[1] : 0}) · Canción top: <b>${s.maxTrack ? s.maxTrack[0] : '—'}</b> (${s.maxTrack ? s.maxTrack[1] : 0})</div>` : ''}
      <label class="btn-primary" style="display:block;text-align:center;margin:12px 0 4px;cursor:pointer">${has ? 'Volver a importar' : 'Importar mi historial de Spotify'}<input type="file" accept=".json,application/json" multiple data-input="spotify" style="display:none"></label>
      <div id="impStatus" style="font-size:12.5px;color:var(--muted);text-align:center;min-height:16px"></div>
      <div class="seg">Niveles de este logro</div>${ladder}`;
    document.getElementById('overlay').classList.remove('hidden');
    return;
  }

  if (t.meta) {
    const n = doneCount();
    b.innerHTML = `<div class="seg">Misión épica</div>
      <p style="font-size:14px;line-height:1.55;margin:0">Se desbloquea cuando completás <b>${t.target} niveles</b> en total (sumando todas las categorías).<br><br>Vas <b>${n} de ${t.target}</b>. ${n >= t.target ? '¡Ya sos leyenda! 🏆' : '¡Seguí coleccionando!'}</p>
      <div class="bar" style="margin-top:14px"><i style="width:${Math.min(100, (n / t.target) * 100)}%;background:linear-gradient(90deg,var(--cyan),var(--magenta))"></i></div>`;
    document.getElementById('overlay').classList.remove('hidden');
    return;
  }

  const proofs = await loadProofs(CURBASE);
  const max = base.t[base.t.length - 1];
  const vc = (META.vcredits && META.vcredits[t.baseId]) || 0;
  const cnt = proofs.length + vc;
  const art = META.hasArt[tid] ? await getArtwork(uid(), tid) : '';
  let ladder = '<div class="ladder">';
  base.t.forEach((tg, i) => {
    const got = cnt >= tg;
    const isNext = !got && (i === 0 || cnt >= base.t[i - 1]);
    const falta = Math.max(0, tg - cnt);
    ladder += `<div class="rung ${got ? 'got' : ''} ${isNext ? 'next' : ''}">
      <div class="medal t${i}">${got ? '✓' : tg}</div>
      <div class="info"><b>${TN[i]} · ${tg} ${base.unit.split(' ')[0]}</b><span>Juntá ${tg} ${base.unit}</span></div>
      <div class="st">${got ? '¡Logrado!' : isNext ? 'faltan ' + falta : 'bloqueado'}</div></div>`;
  });
  ladder += '</div>';

  let html = `<div class="seg">Niveles de este logro</div>${ladder}
    ${vc ? `<div class="banner" style="margin:10px 0 0;text-align:left">📍 +${vc} verificado(s) por contexto (GPS/clima), además de tus fotos.</div>` : ''}
    <div class="seg">Tu álbum de fotos (${proofs.length}/${max})</div><div class="proofs" id="proofs"></div>
    <div class="seg">Imagen del nivel ${TN[t.idx]} (la ponés vos 🎨)</div>
    <div class="artbox">
      <div class="pv" id="artPv" style="${art ? `background-image:url(${art})` : ''}">${art ? '' : t.emoji}</div>
      <div class="txt">Subí tu imagen única para la figurita <b>${TN[t.idx]}</b> de este logro.
        <br><label style="color:var(--coral);font-weight:700;cursor:pointer">Elegir imagen<input type="file" accept="image/*" data-input="art" style="display:none"></label></div>
    </div>`;
  if (proofs.length) {
    html += `<button class="ai-verify" type="button" data-action="verify-photo">🤖 Que el Entrenador revise tu última foto</button><div class="ai-verdict hidden" id="verdict"></div>`;
  }
  b.innerHTML = html;
  drawProofs(proofs, max);
  document.getElementById('overlay').classList.remove('hidden');
}

function drawProofs(proofs, max) {
  const wrap = document.getElementById('proofs');
  if (!wrap) return;
  wrap.innerHTML = '';
  proofs.forEach((src, i) => {
    const d = document.createElement('div');
    d.className = 'ph';
    d.style.backgroundImage = `url(${src})`;
    d.innerHTML = `<button class="rm" type="button" data-action="remove-proof" data-index="${i}">✕</button>`;
    wrap.appendChild(d);
  });
  if (proofs.length < max) {
    const add = document.createElement('label');
    add.className = 'add';
    add.innerHTML = `+<input type="file" accept="image/*" data-input="proof" style="display:none">`;
    wrap.appendChild(add);
  }
}

function closeModal() {
  document.getElementById('overlay').classList.add('hidden');
  CUR = null;
  CURBASE = null;
}

async function uploadProof(file) {
  const base = BASE[CURBASE];
  const max = base.t[base.t.length - 1];
  let { urls, paths } = await fetchProofs(uid(), CURBASE);
  if (urls.length >= max) return;
  const before = doneCount();
  const dataUrl = await resize(file, 360, 0.55);
  const uploaded = await uploadProofPhoto(uid(), CURBASE, urls.length, dataUrl);
  urls.push(uploaded.url);
  paths.push(uploaded.path);
  await saveProofs(uid(), CURBASE, urls, paths);
  META.counts[CURBASE] = urls.length;
  await saveMeta();
  const newly = base.t.filter((t) => t === urls.length);
  if (newly.length) {
    const i = base.t.indexOf(urls.length);
    toast(`🏆 ¡Nivel ${TN[i]} desbloqueado en ${base.name}!`);
  }
  const after = doneCount();
  if (Math.floor(before / 8) !== Math.floor(after / 8)) setTimeout(() => toast('⭐ ¡Subiste de nivel!'), 1200);
  openModal(CUR);
  refreshHeader();
  buildNav();
  selectCat(CURCAT);
}

async function removeProof(i) {
  const base = BASE[CURBASE];
  let { urls, paths } = await fetchProofs(uid(), CURBASE);
  if (paths[i]) await deleteStorageFile(paths[i]);
  urls.splice(i, 1);
  paths.splice(i, 1);
  await saveProofs(uid(), CURBASE, urls, paths);
  META.counts[CURBASE] = urls.length;
  await saveMeta();
  openModal(CUR);
  refreshHeader();
  buildNav();
  selectCat(CURCAT);
}

async function uploadArt(file) {
  const dataUrl = await resize(file, 500, 0.7);
  const uploaded = await uploadArtworkPhoto(uid(), CUR, dataUrl);
  await saveArtwork(uid(), CUR, uploaded.url, uploaded.path);
  META.hasArt[CUR] = 1;
  await saveMeta();
  const pv = document.getElementById('artPv');
  pv.style.backgroundImage = `url(${uploaded.url})`;
  pv.textContent = '';
  selectCat(CURCAT);
  toast('🎨 Imagen guardada');
}

async function importSpotify(files) {
  if (!files.length) return;
  const st = document.getElementById('impStatus');
  if (st) st.textContent = 'Leyendo ' + files.length + ' archivo(s)...';
  const artist = new Map();
  const track = new Map();
  let total = 0;
  let ms = 0;
  let skipped = 0;
  for (const f of files) {
    let arr;
    try {
      arr = JSON.parse(await f.text());
    } catch {
      skipped++;
      continue;
    }
    if (!Array.isArray(arr)) {
      skipped++;
      continue;
    }
    for (const r of arr) {
      const a = r.master_metadata_album_artist_name ?? r.artistName;
      const tr = r.master_metadata_track_name ?? r.trackName;
      const m = r.ms_played ?? r.msPlayed;
      if (a == null || tr == null || m == null) continue;
      ms += m;
      if (m >= 30000) {
        total++;
        artist.set(a, (artist.get(a) || 0) + 1);
        const k = tr + ' — ' + a;
        track.set(k, (track.get(k) || 0) + 1);
      }
    }
  }
  if (!total) {
    if (st) st.textContent = 'No encontré reproducciones válidas. ¿Subiste los Streaming_History_Audio_*.json?';
    return;
  }
  const topA = [...artist.entries()].sort((x, y) => y[1] - x[1]);
  const topT = [...track.entries()].sort((x, y) => y[1] - x[1]);
  META.spotify = {
    totalPlays: total,
    hours: ms / 3600000,
    distinctArtists: artist.size,
    fan: topA[0] || null,
    maxTrack: topT[0] || null,
    topArtists: topA.slice(0, 5),
    topTracks: topT.slice(0, 5),
    importedAt: Date.now(),
  };
  await saveMeta();
  toast('📊 ¡Historial importado! ' + total.toLocaleString() + ' reproducciones');
  openModal(CUR);
  refreshHeader();
  buildNav();
}

/* ============================ IA ENTRENADOR ============================ */
function resetChat() {
  CHAT = [];
  document.getElementById('chat').innerHTML = '';
  if (!currentUser) return;
  addBub('ai', '¡Buenas, @' + getDisplayName(currentUser) + '! 💪 Soy tu Entrenador de Logros. Mi misión es empujarte a completar la mayor cantidad de figuritas de tu vida. Tocá una sugerencia o preguntame lo que quieras.');
}

function addBub(who, txt) {
  const c = document.getElementById('chat');
  const d = document.createElement('div');
  d.className = 'bub ' + who;
  d.textContent = txt;
  c.appendChild(d);
  c.scrollTop = c.scrollHeight;
  return d;
}

function openDrawer() {
  document.getElementById('drawer').classList.add('open');
}

function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
}

function progressSummary() {
  const n = doneCount();
  const almost = [];
  for (const id in TIERS) {
    const t = TIERS[id];
    if (t.meta) continue;
    const c = META.counts[t.baseId] || 0;
    if (c < t.target && c >= Math.max(0, t.target - 2) && (t.idx === 0 || (META.counts[t.baseId] || 0) >= t.tiers[t.idx - 1]))
      almost.push(`${t.name} ${TN[t.idx]} (te faltan ${t.target - c} ${t.unit})`);
  }
  return `Nivel ${levelFor(n)} (${titleFor(n)}). ${n} de ${TOTAL} niveles completados.
Cerca de desbloquear: ${almost.slice(0, 12).join('; ') || 'arrancá con cualquier logro fácil'}.`;
}

async function sendChat(text) {
  const inp = document.getElementById('chatInput');
  const msg = (text || inp.value).trim();
  if (!msg) return;
  inp.value = '';
  addBub('me', msg);
  CHAT.push({ role: 'user', content: msg });
  const typing = addBub('ai', 'escribiendo…');
  if (!hasAI()) {
    typing.textContent = 'El Entrenador con IA requiere configurar AI_API_URL en firebase-config.js (con un backend seguro). Igual podés cargar logros y fotos. 😉';
    return;
  }
  const sys = `Sos "El Entrenador de Logros", un coach argentino canchero, motivador y con humor, de una app llamada Álbum de la Vida donde se coleccionan logros de la vida real subiendo fotos. Cada logro tiene niveles Bronce/Plata/Oro que se desbloquean en cascada. Hablá en español rioplatense, breve y con energía (máx 5-6 líneas). Dale ideas concretas y divertidas y empujalo a completar más niveles. Progreso real:
${progressSummary()}`;
  try {
    const out = await callAI({ system: sys, messages: CHAT });
    typing.textContent = out || 'Uy, no me salió. Probá de nuevo.';
    CHAT.push({ role: 'assistant', content: typing.textContent });
  } catch {
    typing.textContent = 'Se me cortó la señal 😅 probá de nuevo en un toque.';
  }
}

async function verifyPhoto() {
  const t = TIERS[CUR];
  const proofs = await loadProofs(CURBASE);
  if (!proofs.length) return;
  const v = document.getElementById('verdict');
  v.classList.remove('hidden');
  v.textContent = '🤖 Revisando tu foto...';
  if (!hasAI()) {
    v.textContent = 'La revisión con IA requiere configurar AI_API_URL con un backend seguro.';
    return;
  }
  try {
    const out = await callAI({
      messages: [
        {
          role: 'user',
          content: `Esta foto es para el logro "${t.name}": juntar ${t.unit}. URL de la imagen: ${proofs[proofs.length - 1]}. Decime corto, divertido y canchero (español rioplatense, 2-3 líneas) si parece cumplir. Es un juego: sé generoso pero honesto.`,
        },
      ],
    });
    v.textContent = out || 'No pude analizarla, ¡pero seguro está buenísima!';
  } catch {
    v.textContent = 'No pude revisarla ahora 😅';
  }
}

/* ============================ HOY / GPS / CLIMA ============================ */
function openToday() {
  const p = META.place;
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="mhead"><button class="x" type="button" data-action="close-modal">✕</button>
    <div class="e">📍</div><h3>Hoy</h3><p>tu lugar, el clima y un reto, todo en vivo</p></div>
    <div class="mbody" id="mbody">
      <div class="seg">Dónde estás</div>
      <div id="placeBox" style="font-size:13.5px;line-height:1.5">${p ? placeLine(p) : '<span style="color:var(--muted)">Tocá el botón para detectar tu provincia y país por GPS. Se suman a <b>Provinciano</b> y <b>Sin Fronteras</b>.</span>'}</div>
      <button class="btn-primary" type="button" data-action="detect-location" style="display:block;text-align:center;margin:10px 0 2px">📡 Detectar mi ubicación</button>
      <div id="placesCol" style="font-size:12.5px;color:var(--muted);text-align:center">${placesSummary()}</div>
      <div class="seg">Clima ahora</div>
      <div id="wxBox" style="font-size:13.5px;color:var(--muted)">Detectá tu ubicación primero ↑</div>
      <div class="seg">Sol de hoy</div>
      <div id="sunBox" style="font-size:13.5px;color:var(--muted)">Detectá tu ubicación primero ↑</div>
      <div class="seg">Reto del día 🎲</div>
      <div id="retoBox" style="font-size:13.5px;line-height:1.5">${META.reto && META.reto.date === today() ? META.reto.text : '<span style="color:var(--muted)">Pedile al Entrenador un reto exprés para hoy.</span>'}</div>
      <button class="btn-primary" type="button" data-action="gen-reto" style="display:block;text-align:center;margin:10px 0 2px">${META.reto && META.reto.date === today() ? 'Otro reto' : 'Generar reto del día'}</button>
    </div>`;
  document.getElementById('overlay').classList.remove('hidden');
  if (GEO) {
    loadWeather();
    loadSun();
  }
}

function placeLine(p) {
  return `📍 <b>${p.city || p.prov || '—'}</b>${p.prov ? ', ' + p.prov : ''} · ${p.pais || '—'}`;
}

function placesSummary() {
  const pr = Object.keys(META.visits.prov).length;
  const pa = Object.keys(META.visits.pais).length;
  return `Visitadas: <b>${pr}</b>/24 provincias · <b>${pa}</b> país(es). <a href="#" data-action="places" data-tab="prov" style="color:var(--coral);font-weight:700">Ver mapa →</a>`;
}

function detectLocation() {
  const box = document.getElementById('placeBox');
  if (!navigator.geolocation) {
    box.innerHTML = 'Tu dispositivo/navegador no permite geolocalización acá.';
    return;
  }
  box.innerHTML = 'Buscando señal de GPS... 📡';
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      GEO = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      try {
        const r = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${GEO.lat}&lon=${GEO.lon}&accept-language=es`
        );
        const d = await r.json();
        const a = d.address || {};
        const prov = a.state || a.region || a.state_district || '';
        const pais = a.country || '';
        const city = a.city || a.town || a.village || a.municipality || a.county || '';
        META.place = { lat: GEO.lat, lon: GEO.lon, prov, pais, city };
        const added = [];
        const canon = matchProvincia(prov, PROVINCIAS);
        if (canon && addVisit('prov', canon, 'gps')) added.push(canon);
        if (pais && addVisit('pais', pais, 'gps')) added.push(pais);
        await saveMeta();
        box.innerHTML = placeLine(META.place);
        document.getElementById('placesCol').innerHTML = placesSummary();
        if (added.length) {
          toast('🗺️ ¡Nuevo lugar visitado: ' + added.join(' · ') + '!');
          refreshHeader();
          buildNav();
          selectCat(CURCAT);
        }
        loadWeather();
        loadSun();
      } catch {
        box.innerHTML = 'Te ubiqué, pero no pude leer el nombre del lugar. Las coordenadas sirven para clima y sol.';
        loadWeather();
        loadSun();
      }
    },
    (err) => {
      box.innerHTML = 'No pude acceder al GPS (' + (err.message || 'permiso denegado') + ').';
    },
    { enableHighAccuracy: false, timeout: 10000 }
  );
}

function bumpV(baseId) {
  META.vcredits[baseId] = (META.vcredits[baseId] || 0) + 1;
}

async function loadWeather() {
  const box = document.getElementById('wxBox');
  if (!box || !GEO) return;
  box.textContent = 'Consultando el clima...';
  try {
    const r = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${GEO.lat}&longitude=${GEO.lon}&current=temperature_2m,weather_code&timezone=auto`
    );
    const d = await r.json();
    const c = d.current;
    const w = WMO[c.weather_code] || ['🌍', '—'];
    const temp = Math.round(c.temperature_2m);
    let base = w[2] || null;
    if (!base && temp >= 30) base = 'verano';
    let html = `${w[0]} <b>${w[1]}</b> · ${temp}°C`;
    if (base) {
      const a = BASE[base];
      html += `<br><div style="margin-top:8px">Contexto detectado para <b>${a.name}</b>. ${claimable(base) ? `<button class="icon-btn" type="button" data-action="claim" data-base="${base}" style="margin-top:4px">✅ Reclamar logro</button>` : '<span style="color:var(--leaf);font-weight:700">ya reclamado hoy</span>'}</div>`;
    }
    box.innerHTML = html;
  } catch {
    box.innerHTML = 'No pude leer el clima.';
  }
}

async function loadSun() {
  const box = document.getElementById('sunBox');
  if (!box || !GEO) return;
  box.textContent = 'Calculando salida y puesta del sol...';
  try {
    const r = await fetch(`https://api.sunrise-sunset.org/json?lat=${GEO.lat}&lng=${GEO.lon}&formatted=0`);
    const d = await r.json();
    if (d.status !== 'OK') throw 0;
    const sr = new Date(d.results.sunrise);
    const ss = new Date(d.results.sunset);
    const now = new Date();
    const fmt = (x) => x.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    const near = (a) => Math.abs(now - a) <= 40 * 60000;
    let html = `🌅 Amanecer <b>${fmt(sr)}</b> · 🌇 Atardecer <b>${fmt(ss)}</b>`;
    if (near(sr))
      html += `<br><div style="margin-top:8px">¡Estás en horario de amanecer! ${claimable('amanecer') ? `<button class="icon-btn" type="button" data-action="claim" data-base="amanecer">✅ Reclamar Madrugador</button>` : '<span style="color:var(--leaf);font-weight:700">ya reclamado hoy</span>'}</div>`;
    if (near(ss))
      html += `<br><div style="margin-top:8px">¡Estás en horario de atardecer! ${claimable('atardecer') ? `<button class="icon-btn" type="button" data-action="claim" data-base="atardecer">✅ Reclamar Atardecer</button>` : '<span style="color:var(--leaf);font-weight:700">ya reclamado hoy</span>'}</div>`;
    box.innerHTML = html;
  } catch {
    box.innerHTML = 'No pude leer el horario solar.';
  }
}

function claimable(base) {
  return META.vclaim[base] !== today();
}

async function claimContext(base) {
  if (!claimable(base)) {
    toast('Ese ya lo reclamaste hoy 😉');
    return;
  }
  bumpV(base);
  META.vclaim[base] = today();
  await saveMeta();
  toast('✅ ¡Sumaste a ' + BASE[base].name + ' (verificado)!');
  refreshHeader();
  buildNav();
  selectCat(CURCAT);
  loadWeather();
  loadSun();
}

async function genReto() {
  const box = document.getElementById('retoBox');
  box.textContent = 'El Entrenador está pensando un reto... 🎲';
  if (!hasAI()) {
    box.textContent = 'El reto con IA requiere configurar AI_API_URL.';
    return;
  }
  const ctx = META.place ? `Está en ${META.place.city || ''} ${META.place.prov || ''}, ${META.place.pais || ''}.` : '';
  try {
    const txt = await callAI({
      messages: [
        {
          role: 'user',
          content: `Sos el Entrenador de Logros (coach argentino canchero) de la app Álbum de la Vida. Inventá UN solo reto exprés y divertido para HOY, de la vida real, que la persona pueda hacer en el día y le sume logros (fotos con gente, comida, naturaleza, etc.). ${ctx} ${progressSummary()} Respondé en 2-3 líneas, español rioplatense, con onda y un emoji. Solo el reto, sin saludos.`,
        },
      ],
    });
    META.reto = { date: today(), text: txt || 'Salí y sacate una foto con alguien que no conozcas. ¡Dale!' };
    await saveMeta();
    box.textContent = META.reto.text;
  } catch {
    box.textContent = 'No pude generar el reto ahora 😅 probá de nuevo.';
  }
}

/* ============================ SABOR LOCAL ============================ */
function renderLocalCTA(board) {
  const opts = PAISES_COMUNES.map((p) => `<option value="${p}">`).join('');
  board.innerHTML = `<div class="group"><div style="background:var(--paper);border-radius:18px;padding:22px;max-width:480px;margin:0 auto;text-align:center">
    <div style="font-size:42px">🌶️</div>
    <h3 style="margin:6px 0 4px;font-family:'Fredoka'">Tus logros típicos</h3>
    <p style="font-size:13.5px;color:var(--muted);line-height:1.5;margin:0 0 14px">Decime tu país y el Entrenador te arma 7 logros bien locales para coleccionar con fotos.</p>
    <input id="ctryInput" list="ctryList" value="${META.country || ''}" placeholder="Tu país (ej: México)" style="width:100%;padding:12px 14px;border:1.5px solid var(--line);border-radius:11px;font-size:15px;margin-bottom:10px">
    <datalist id="ctryList">${opts}</datalist>
    <button class="btn-primary" type="button" data-action="gen-local">✨ Generar mis logros locales</button>
    <div id="localStatus" style="font-size:12.5px;color:var(--muted);margin-top:10px;min-height:16px"></div>
  </div></div>`;
}

async function genLocalPack() {
  const inp = document.getElementById('ctryInput');
  const country = (inp.value || '').trim();
  const st = document.getElementById('localStatus');
  if (!country) {
    st.textContent = 'Escribí tu país primero 🙂';
    return;
  }
  META.country = country;
  if (!hasAI()) {
    st.textContent = 'La generación con IA requiere AI_API_URL. Guardamos tu país igual.';
    await saveMeta();
    return;
  }
  st.textContent = 'El Entrenador está cocinando logros de ' + country + '... 🍳';
  try {
    let txt = await callAI({
      messages: [
        {
          role: 'user',
          content: `Generá 7 "logros" típicos y divertidos del país: ${country}, para una app donde se coleccionan experiencias de la vida real con fotos. Mezclá comidas icónicas, lugares emblemáticos y costumbres locales. Devolvé SOLO un array JSON válido, sin texto extra, con objetos: [{"name":"...","emoji":"...","unit":"..."}]. En español. Exactamente 7 objetos.`,
        },
      ],
    });
    txt = (txt || '').replace(/```json|```/g, '').trim();
    const start = txt.indexOf('[');
    const end = txt.lastIndexOf(']');
    if (start < 0 || end < 0) throw 0;
    const arr = JSON.parse(txt.slice(start, end + 1));
    const items = arr.slice(0, 7).map((o, i) => ({
      id: 'loc_' + i,
      name: String(o.name || 'Logro ' + (i + 1)).slice(0, 40),
      emoji: String(o.emoji || '⭐').slice(0, 4),
      unit: String(o.unit || 'cosas distintas').slice(0, 80),
      t: [3, 6, 12],
    }));
    if (!items.length) throw 0;
    META.localPack = { country, items, at: Date.now() };
    rebuildDynamic(META);
    await saveMeta();
    toast('🌶️ ¡Tus logros de ' + country + ' están listos!');
    buildNav();
    selectCat('local');
    refreshHeader();
  } catch {
    st.textContent = 'No pude generar los logros ahora 😅 probá de nuevo.';
  }
}

function regenLocal() {
  if (confirm('¿Generar de nuevo tus logros locales? Se reemplazan los actuales.')) {
    META.localPack = null;
    rebuildDynamic(META);
    selectCat('local');
  }
}

/* ============================ LUGARES ============================ */
function addVisit(kind, name, by) {
  const k = kind === 'pais' ? 'pais' : 'prov';
  if (!name) return false;
  if (META.visits[k][name]) {
    if (by === 'gps') META.visits[k][name].by = 'gps';
    return false;
  }
  META.visits[k][name] = { by, photo: false, ts: Date.now() };
  return true;
}

async function removeVisit(kind, name) {
  const k = kind === 'pais' ? 'pais' : 'prov';
  if (META.visits[k][name]) {
    if (META.visits[k][name].photo) await deleteVisitPhotoDoc(uid(), k, name);
    delete META.visits[k][name];
    await saveMeta();
    afterPlaces();
  }
}

function afterPlaces() {
  refreshHeader();
  buildNav();
  if (CURCAT) selectCat(CURCAT);
}

async function openPlaces(tab) {
  PTAB = tab || PTAB;
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="mhead"><button class="x" type="button" data-action="close-modal">✕</button>
    <div class="e">🗺️</div><h3>Lugares visitados</h3><p>desbloqueá cada lugar por foto o por GPS</p>
    <div class="tabs" style="margin:12px 0 0">
      <button type="button" id="ptab-prov" class="${PTAB === 'prov' ? 'on' : ''}" data-action="places" data-tab="prov">Provincias 🇦🇷</button>
      <button type="button" id="ptab-pais" class="${PTAB === 'pais' ? 'on' : ''}" data-action="places" data-tab="pais">Países 🌎</button>
    </div></div>
    <div class="mbody" id="mbody"></div>`;
  const b = document.getElementById('mbody');
  if (PTAB === 'prov') await renderProvincias(b);
  else await renderPaises(b);
  document.getElementById('overlay').classList.remove('hidden');
}

async function renderProvincias(b) {
  const got = Object.keys(META.visits.prov).length;
  b.innerHTML = `<div class="banner" style="margin:0 0 12px">Visitaste <b>${got}</b> de <b>24</b> provincias. Tocá una para marcarla.</div><div class="grid" id="pgrid"></div>`;
  const grid = document.getElementById('pgrid');
  for (const name of PROVINCIAS) {
    const v = META.visits.prov[name];
    const photo = v && v.photo ? await getVisitPhoto(uid(), 'prov', name) : '';
    grid.appendChild(placeSlot('prov', name, v, photo));
  }
}

async function renderPaises(b) {
  const got = Object.keys(META.visits.pais).length;
  const opts = PAISES_COMUNES.map((p) => `<option value="${p}">`).join('');
  b.innerHTML = `<div class="banner" style="margin:0 0 12px">Sumaste <b>${got}</b> país(es). Agregá los que ya conocés.</div>
    <div style="display:flex;gap:8px;margin-bottom:14px">
      <input id="paisInput" list="paisList" placeholder="Ej: Brasil" style="flex:1;padding:11px 13px;border:1.5px solid var(--line);border-radius:11px;font-size:15px">
      <datalist id="paisList">${opts}</datalist>
      <button class="btn-primary" type="button" data-action="add-pais" style="width:auto;margin:0;padding:0 16px">Agregar</button>
    </div>
    <div class="grid" id="pgrid"></div>`;
  const grid = document.getElementById('pgrid');
  const names = Object.keys(META.visits.pais).sort();
  if (!names.length)
    grid.innerHTML = '<div style="grid-column:1/-1;color:var(--muted);font-size:13.5px;text-align:center;padding:10px">Todavía no agregaste países.</div>';
  for (const name of names) {
    const v = META.visits.pais[name];
    const photo = v.photo ? await getVisitPhoto(uid(), 'pais', name) : '';
    grid.appendChild(placeSlot('pais', name, v, photo));
  }
}

function placeSlot(kind, name, v, photo) {
  const el = document.createElement('div');
  el.className = 'slot' + (v ? ' done' : '') + (photo ? ' has-art' : '');
  el.style.setProperty('--a', Math.random() * 360 + 'deg');
  if (photo) el.style.setProperty('--art', `url(${photo})`);
  const how = v ? (v.by === 'gps' ? '📍 por GPS' : v.by === 'foto' ? '📷 con foto' : '✓ visitada') : 'no visitada';
  const safe = name.replace(/'/g, "\\'");
  el.innerHTML = `
    <div class="lock">${v ? '✨' : '🔒'}</div>
    <div class="face">${photo ? '' : kind === 'prov' ? '📍' : '🌎'}</div>
    <div class="nm">${name}</div>
    <div class="ds" style="min-height:16px;color:${v ? 'var(--leaf)' : 'var(--muted)'};font-weight:600">${how}</div>
    <div style="display:flex;gap:6px;margin-top:8px">
      <label class="icon-btn" style="flex:1;justify-content:center;padding:7px;cursor:pointer">📷<input type="file" accept="image/*" data-input="visit-photo" data-kind="${kind}" data-name="${safe}" style="display:none"></label>
      ${v ? `<button class="icon-btn" type="button" data-action="remove-visit" data-kind="${kind}" data-name="${safe}" style="padding:7px 10px">🗑</button>` : `<button class="icon-btn" type="button" data-action="mark-visit" data-kind="${kind}" data-name="${safe}" style="padding:7px 10px">✓</button>`}
    </div>`;
  return el;
}

async function markVisit(kind, name) {
  if (addVisit(kind, name, 'manual')) {
    await saveMeta();
    toast('✓ ¡' + name + ' marcada!');
    afterPlaces();
    openPlaces(PTAB);
  }
}

async function addPais() {
  const inp = document.getElementById('paisInput');
  const name = (inp.value || '').trim();
  if (!name) return;
  if (addVisit('pais', name, 'manual')) {
    await saveMeta();
    toast('🌎 ¡' + name + ' agregado!');
    afterPlaces();
  }
  inp.value = '';
  openPlaces('pais');
}

async function visitPhoto(file, kind, name) {
  const dataUrl = await resize(file, 500, 0.65);
  const uploaded = await uploadVisitPhoto(uid(), kind, name, dataUrl);
  await saveVisitPhoto(uid(), kind, name, uploaded.url, uploaded.path);
  const k = kind === 'pais' ? 'pais' : 'prov';
  if (!META.visits[k][name]) addVisit(kind, name, 'foto');
  META.visits[k][name].photo = true;
  if (META.visits[k][name].by === 'manual') META.visits[k][name].by = 'foto';
  await saveMeta();
  toast('📷 ¡' + name + ' con foto!');
  afterPlaces();
  openPlaces(PTAB);
}

function toast(t) {
  const e = document.getElementById('toast');
  e.textContent = t;
  e.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => e.classList.remove('show'), 2800);
}

/* ============================ EVENTOS ============================ */
function bindEvents() {
  document.getElementById('tab-login').onclick = () => switchTab('login');
  document.getElementById('tab-reg').onclick = () => switchTab('reg');
  document.getElementById('submit').onclick = () => doAuth();
  document.getElementById('password').onkeydown = (e) => {
    if (e.key === 'Enter') doAuth();
  };

  document.getElementById('overlay').onclick = (e) => {
    if (e.target.id === 'overlay') closeModal();
  };

  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'logout') logout();
    if (action === 'drawer-open') openDrawer();
    if (action === 'drawer-close') closeDrawer();
    if (action === 'send-chat') sendChat();
    if (action === 'today') openToday();
    if (action === 'places') {
      e.preventDefault();
      openPlaces(btn.dataset.tab || 'prov');
    }
    if (action === 'close-modal') closeModal();
    if (action === 'detect-location') detectLocation();
    if (action === 'gen-reto') genReto();
    if (action === 'claim') claimContext(btn.dataset.base);
    if (action === 'gen-local') genLocalPack();
    if (action === 'regen-local') regenLocal();
    if (action === 'verify-photo') verifyPhoto();
    if (action === 'remove-proof') removeProof(Number(btn.dataset.index));
    if (action === 'mark-visit') markVisit(btn.dataset.kind, btn.dataset.name);
    if (action === 'remove-visit') removeVisit(btn.dataset.kind, btn.dataset.name);
    if (action === 'add-pais') addPais();
  });

  document.querySelectorAll('[data-quick]').forEach((b) => {
    b.onclick = () => sendChat(b.dataset.quick);
  });

  document.getElementById('chatInput').onkeydown = (e) => {
    if (e.key === 'Enter') sendChat();
  };

  document.body.addEventListener('change', async (e) => {
    const input = e.target;
    if (input.dataset.input === 'proof' && input.files[0]) await uploadProof(input.files[0]);
    if (input.dataset.input === 'art' && input.files[0]) await uploadArt(input.files[0]);
    if (input.dataset.input === 'spotify') await importSpotify([...input.files]);
    if (input.dataset.input === 'visit-photo' && input.files[0])
      await visitPhoto(input.files[0], input.dataset.kind, input.dataset.name);
    input.value = '';
  });
}

/* ============================ INIT ============================ */
bindEvents();
switchTab('login');

if (!isFirebaseConfigured()) {
  const note = document.getElementById('authNote');
  if (note) note.innerHTML = '⚠️ <b>Firebase no configurado.</b> Completá <code>js/firebase-config.js</code> con tus credenciales para poder registrarte e iniciar sesión.';
}

watchAuth(async (user) => {
  if (user) await enter(user);
  else if (currentUser) {
    currentUser = null;
    document.getElementById('main').classList.add('hidden');
    document.getElementById('auth').classList.remove('hidden');
  }
});
