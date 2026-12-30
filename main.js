// Names, date, letter, photos and song are all in config.js

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const [Y, M, D] = CONFIG.birthday.split('-').map(Number);
const OPENS_AT = Date.parse(`${CONFIG.birthday}T${CONFIG.time}:00${CONFIG.timezone}`);
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][M - 1];
const [HH, MM] = CONFIG.time.split(':').map(Number);
const TEXT = {
  name: CONFIG.name, nickname: CONFIG.nickname, songTitle: CONFIG.song.title, songBy: CONFIG.song.by,
  month: MONTH, date: `${D} ${MONTH} ${Y}`, time: `${HH % 12 || 12}:${String(MM).padStart(2, '0')} ${HH < 12 ? 'am' : 'pm'}`,
};
document.querySelectorAll('[data-t]').forEach(el => { el.textContent = TEXT[el.dataset.t]; });

const photo = i => CONFIG.photos[i % CONFIG.photos.length];
const img = i => `<img src="${photo(i).file}" alt="${photo(i).caption}" loading="lazy">`;
$('film').innerHTML = [0, 1, 2, 3].map(img).join('');
$('miniStrip').innerHTML = [0, 1, 2].map(img).join('');
$('polaroid').src = photo(4).file;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const preview = new URLSearchParams(location.search).get('preview');
const target = preview === 'timer' ? Date.now() + 15000 : preview !== null ? 0 : OPENS_AT;

// ---------- Song ----------
const song = new Audio(CONFIG.song.file);
song.loop = true; song.preload = 'auto';
function playSong() {
  song.volume = .85;
  return song.play().catch(() => {});
}
let quiet = false; // sound turned off by hand, so crackers stay silent too
const toggleSong = () => { quiet = !song.paused; return song.paused ? playSong() : song.pause(); };
const waitBtn = $('waitMusic'); // kept here because the timer is removed after it opens
function songState() {
  const on = !song.paused;
  document.body.classList.toggle('playing', on);
  $('play').textContent = on ? 'Pause' : 'Play';
  $('mute').classList.toggle('off', !on);
  $('mute').setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  waitBtn.textContent = on ? 'Pause music' : 'Wait with music';
}
song.addEventListener('play', songState); song.addEventListener('pause', songState);
song.addEventListener('timeupdate', () => { if (song.duration) $('bar').style.transform = `scaleX(${song.currentTime / song.duration})`; });
['play', 'mute', 'vinyl', 'waitMusic'].forEach(id => $(id).addEventListener('click', toggleSong));
songState();

// ---------- Hearts and petals ----------
const fx = $('fx'), g = fx.getContext('2d');
let bits = [], raf = 0, last = 0;
const size = () => { const d = Math.min(devicePixelRatio || 1, 2); fx.width = innerWidth * d; fx.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0); };
size(); addEventListener('resize', size);
const COLORS = ['#e2485a', '#b3152a', '#f3aab8', '#fff3ec', '#ffd5da'];
const pick = a => a[Math.random() * a.length | 0];
function add(x, y, vx, vy, kind, s) { bits.push({ x, y, vx, vy, kind, s, r: Math.random() * 6, vr: Math.random() * 4 - 2, c: pick(COLORS), life: 0, p: Math.random() * 6 }); }
function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } }
function burst(x = innerWidth / 2, y = innerHeight / 2, n = 70) {
  if (calm) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = 160 + Math.random() * 520; add(x, y, Math.cos(a) * v, Math.sin(a) * v - 200, i % 3 ? 'heart' : 'petal', 7 + Math.random() * 13); }
  run();
}
async function petals(n = 40) {
  if (calm) return;
  for (let i = 0; i < n; i++) { add(Math.random() * innerWidth, -20, Math.random() * 40 - 20, 60 + Math.random() * 60, i % 4 ? 'petal' : 'heart', 7 + Math.random() * 9); run(); await wait(110); }
}
function draw(t) {
  const dt = Math.min((t - last) / 1000, .04); last = t;
  g.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter(b => !b.dead && b.y < innerHeight + 40 && b.life < 14);
  for (const b of [...bits]) {
    if (b.kind !== 'heart' && b.kind !== 'petal') { drawCracker(b, dt); continue; }
    b.life += dt; b.vx *= 1 - 1.3 * dt; b.vy += (110 - b.vy) * 1.5 * dt;
    b.x += (b.vx + Math.sin(b.life * 2 + b.p) * 26) * dt; b.y += b.vy * dt; b.r += b.vr * dt;
    g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.scale(b.s / 10, b.s / 10 * (b.kind === 'petal' ? .55 + .45 * Math.abs(Math.cos(b.life * 2 + b.p)) : 1));
    g.fillStyle = b.c; g.beginPath();
    if (b.kind === 'heart') { g.moveTo(0, 9); g.bezierCurveTo(-14, -1, -9, -11, 0, -4); g.bezierCurveTo(9, -11, 14, -1, 0, 9); }
    else { g.moveTo(0, 10); g.bezierCurveTo(-10, 4, -8, -9, 0, -10); g.bezierCurveTo(8, -9, 10, 4, 0, 10); }
    g.fill(); g.restore();
  }
  if (bits.length) raf = requestAnimationFrame(draw); else { raf = 0; g.clearRect(0, 0, innerWidth, innerHeight); }
}

// ---------- Crackers ----------
const AC = window.AudioContext || window.webkitAudioContext, ac = AC && new AC(), sounds = {};
if (ac) {
  for (const n of ['boom1', 'boom2', 'boom3', 'ladi']) fetch(`audio/${n}.mp3`).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b, d => { sounds[n] = d; })).catch(() => {});
  // phones allow sound only after a touch
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(e => addEventListener(e, () => { if (ac.state !== 'running') ac.resume(); }, { passive: true }));
}
function bang(name, vol = .6, pan = 0) {
  if (!ac || quiet || !sounds[name] || ac.state !== 'running') return;
  const src = ac.createBufferSource(), v = ac.createGain(); let out = v;
  src.buffer = sounds[name]; src.playbackRate.value = .9 + Math.random() * .25; v.gain.value = vol; src.connect(v);
  if (ac.createStereoPanner) { out = ac.createStereoPanner(); out.pan.value = pan; v.connect(out); }
  out.connect(ac.destination); src.start();
}
const SPARKS = [['#ffd36b', '#fff4cf'], ['#ff8fa3', '#fff'], ['#fff', '#ffd5da'], ['#ffb52e', '#ff5d73']];
const DARK_SPARKS = [['#b3152a', '#e08a00'], ['#d81e5b', '#8e1022'], ['#e0480f', '#b3152a']]; // for the white cake page
let onPaper = false;
function rocket(x = innerWidth * (.15 + Math.random() * .7), top = innerHeight * (.12 + Math.random() * .3)) {
  const y = innerHeight + 10, T = .75;
  bits.push({ kind: 'rocket', x, y, x0: x + Math.random() * 60 - 30, y0: y, x1: x, y1: top, T, life: 0 }); run();
}
function explode(x, y) {
  const c = pick(onPaper ? DARK_SPARKS : SPARKS), n = 72, R = Math.min(innerWidth, innerHeight) * (.55 + Math.random() * .35);
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.283 + Math.random() * .1, v = R * (i % 3 ? 1 : .55) * (.85 + Math.random() * .3);
    bits.push({ kind: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, end: 1.1 + Math.random() * .8, c: c[i % 2], s: 2.6 + Math.random() * 2 });
  }
  bits.push({ kind: 'flash', x, y, life: 0, end: .25, s: R * .3 });
  bang(pick(['boom1', 'boom2', 'boom3']), .55, (x / innerWidth * 2 - 1) * .7);
}
async function crackers(n = 7, paper = false) {
  if (calm) return;
  onPaper = paper;
  bang('ladi', .4);
  for (let i = 0; i < n; i++) {
    if (document.hidden) return;
    rocket(); if (i % 3 === 2) rocket();
    await wait(330 + Math.random() * 420);
  }
}
function drawCracker(b, dt) {
  b.life += dt;
  if (b.kind === 'rocket') {
    const p = Math.min(b.life / b.T, 1), e = 1 - (1 - p) ** 2, px = b.x, py = b.y;
    b.x = b.x0 + (b.x1 - b.x0) * e; b.y = b.y0 + (b.y1 - b.y0) * e;
    g.strokeStyle = onPaper ? '#e08a00' : '#ffe2a0'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py + 26); g.lineTo(b.x, b.y); g.stroke();
    if (p === 1) { b.dead = true; explode(b.x, b.y); }
    return;
  }
  const k = 1 - b.life / b.end;
  if (k <= 0) { b.dead = true; return; }
  if (b.kind === 'flash') { g.globalAlpha = k * .8; const f = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.s * 1.3); f.addColorStop(0, '#fff6da'); f.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = f; g.beginPath(); g.arc(b.x, b.y, b.s * (1.3 - k * .5), 0, 7); g.fill(); g.globalAlpha = 1; return; }
  const f = Math.exp(-2.1 * dt); b.vx *= f; b.vy = b.vy * f + 95 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
  g.globalAlpha = Math.min(1, k * 1.8) * (k < .45 && Math.random() < .4 ? .25 : 1);
  g.strokeStyle = b.c; g.lineWidth = b.s; g.lineCap = 'round'; g.beginPath(); g.moveTo(b.x - b.vx * .13, b.y - b.vy * .13); g.lineTo(b.x, b.y); g.stroke(); g.globalAlpha = 1;
}

// ---------- Timer, then the big opening ----------
const pad = n => String(n).padStart(2, '0');
let opened = false, shown = null;
const showBig = n => { if (n === shown) return; shown = n; $('gate').classList.add('counting'); $('big').innerHTML = `<span>${n}</span>`; };

function tick() {
  if (opened) return;
  const left = target - Date.now(), s = Math.ceil(left / 1000);
  if (s <= 0) return openSite();
  $('cd').textContent = pad(Math.floor(s / 86400)); $('ch').textContent = pad(Math.floor(s / 3600) % 24);
  $('cm').textContent = pad(Math.floor(s / 60) % 60); $('cs').textContent = pad(s % 60);
  if (s <= 10) showBig(s);
  setTimeout(tick, left % 1000 || 1000);
}
if (target > Date.now()) { $('waiting').hidden = false; tick(); } else $('ready').hidden = false;
document.addEventListener('visibilitychange', () => { if (!document.hidden && !opened && !$('waiting').hidden && Date.now() >= target) openSite(); });

// Small timer on the tap screen, only while the birthday is still ahead (so only in ?preview)
(function mini() {
  const s = Math.ceil((OPENS_AT - Date.now()) / 1000), el = $('mini');
  if (!el || opened) return;
  el.hidden = s <= 0; if (s <= 0) return;
  el.textContent = `${Math.floor(s / 86400)}d ${pad(Math.floor(s / 3600) % 24)}h ${pad(Math.floor(s / 60) % 60)}m ${pad(s % 60)}s to ${D} ${MONTH}`;
  setTimeout(mini, 1000);
})();

$('start').addEventListener('click', async () => {
  $('start').disabled = true; playSong();
  for (const n of [5, 4, 3, 2, 1]) { if (opened) return; showBig(n); await wait(1000); }
  openSite();
});

async function openSite() {
  if (opened) return; opened = true;
  scrollTo(0, 0);
  const w = $('wipe');
  w.style.setProperty('--s', Math.ceil(Math.max(innerWidth, innerHeight) / 40 * 3.2));
  burst(innerWidth / 2, innerHeight / 2, 90);
  w.classList.add('go');
  await wait(calm ? 50 : 1150);
  $('gate').remove(); $('site').inert = false; document.body.classList.remove('locked'); $('mute').hidden = false;
  w.classList.add('out'); burst(innerWidth / 2, innerHeight * .4, 24); crackers(10); setTimeout(petals, 5500, 40);
  watch();
  await wait(1000); w.remove();
}

$('envelope').addEventListener('click', e => {
  const first = !$('envelope').classList.contains('open');
  $('envelope').classList.toggle('open');
  $('heroHint').textContent = first ? 'scroll down, there is more' : 'tap the envelope';
  if (first) { const r = e.currentTarget.getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, 45); if (song.paused && !song.currentTime) playSong(); }
});

function watch() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// ---------- Calendar ----------
const RING = '<svg viewBox="0 0 50 44" preserveAspectRatio="none"><path d="M30 5C14 1 4 12 5 24 6 38 22 42 34 38 47 33 48 16 38 8 32 3 22 3 15 8" fill="none" stroke="#c21f36" stroke-width="2.6" stroke-linecap="round"/></svg>';
$('days').innerHTML = [...'SMTWTFS'].map(d => `<b>${d}</b>`).join('') + '<span></span>'.repeat(new Date(Date.UTC(Y, M - 1, 1)).getUTCDay()) +
  Array.from({ length: new Date(Date.UTC(Y, M, 0)).getUTCDate() }, (_, i) => i + 1 === D ? `<span class="hot">${D}${RING}</span>` : `<span>${i + 1}</span>`).join('');

// ---------- Rooms (the phone's back button closes them too) ----------
let room = null;
function openRoom(id) {
  room = $(id); room.showModal(); room.scrollTop = 0; document.body.style.overflow = 'hidden';
  history.pushState({ room: id }, '');
  if (id === 'letter') writeNote();
  if (id === 'gift') resetGift();
}
async function closeRoom() {
  const r = room; if (!r) return; room = null;
  r.classList.add('closing'); await wait(calm ? 0 : 430);
  r.classList.remove('closing'); r.close(); document.body.style.overflow = '';
}
addEventListener('popstate', closeRoom);
document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openRoom(b.dataset.open)));
document.querySelectorAll('.back').forEach(b => b.addEventListener('click', () => history.back()));
document.querySelectorAll('dialog').forEach(d => d.addEventListener('cancel', e => { e.preventDefault(); history.back(); }));

// ---------- The letter: each character sits a little differently, like real handwriting ----------
let run_ = 0;
const j = a => (Math.random() * 2 - 1) * a;
function writeNote() {
  const id = ++run_, box = $('note'), steps = [];
  box.innerHTML = ''; box.parentElement.classList.remove('written');
  for (const text of CONFIG.letter) {
    const p = document.createElement('p'); p.setAttribute('role', 'text'); p.setAttribute('aria-label', text.replace(/~~.+?~~ /g, ''));
    let drift = 0;
    text.split(' ').forEach((raw, n) => {
      if (n) p.append(' ');
      const wrong = raw.startsWith('~~'), w = document.createElement('span');
      w.className = 'w'; w.setAttribute('aria-hidden', 'true'); p.append(w); drift = drift * .7 + j(.9);
      for (const ch of raw.replaceAll('~~', '')) {
        const c = document.createElement('span'); c.className = 'c'; c.textContent = ch;
        c.style.cssText = `transform:translateY(${(drift + j(.8)).toFixed(1)}px) rotate(${j(4).toFixed(1)}deg) scale(${(1 + j(.05)).toFixed(2)});margin-right:${j(.5).toFixed(1)}px`;
        w.append(c); steps.push([c, 30 + Math.random() * 34 + (/[.,]/.test(ch) ? 210 : 0)]);
      }
      if (wrong) { w.classList.add('x'); w.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M2 11C20 3 34 17 50 9S82 4 98 12C80 18 60 5 40 13 26 17 14 8 5 14" fill="none" stroke="#27304f" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'); steps.push([w, 480]); }
      steps.push([null, 38]);
    });
    box.append(p); steps.push([null, 380]);
  }
  const finish = () => { steps.forEach(([el]) => el && el.classList.add('on')); box.parentElement.classList.add('written'); };
  $('skip').onclick = () => { run_++; finish(); };
  if (calm) return finish();
  (async () => {
    await wait(700);
    for (const [el, ms] of steps) {
      if (id !== run_ || !$('letter').open) return;
      if (el) { el.classList.add('on');
        const d = $('letter'), y = el.getBoundingClientRect().bottom - (innerHeight - 120); if (y > 0 && y < 90) d.scrollTop += y; }
      await wait(ms);
    }
    finish();
  })();
}

// ---------- Photo booth ----------
$('strip').innerHTML = CONFIG.photos.map((p, i) => `<figure>${img(i)}<figcaption class="hand">${p.caption}</figcaption></figure>`).join('');

// ---------- Gift ----------
const NOPES = ['Hmm, I think your finger slipped.<br>Try again?', 'Wrong button!<br>The other one.', 'The cat is judging you now.<br>Say yes!', 'Okay, only one button<br>works anyway.'];
let nopes = 0;
function resetGift() {
  nopes = 0; $('tag').hidden = false; $('bouquetShow').hidden = true; $('no').hidden = false; $('no').style.transform = $('yes').style.transform = '';
  $('ask').innerHTML = 'I got you something small.<br>Do you want it?'; $('tag').querySelector('.cat').classList.remove('up');
}
$('no').addEventListener('click', () => {
  $('ask').innerHTML = NOPES[Math.min(nopes, 3)]; nopes++;
  $('tag').querySelector('.cat').classList.add('up');
  $('yes').style.transform = `scale(${1 + nopes * .16})`;
  $('no').style.transform = `translate(${j(22)}px,${j(12)}px) rotate(${j(20)}deg) scale(${1 - nopes * .17})`;
  if (nopes > 3) $('no').hidden = true;
});
$('yes').addEventListener('click', () => {
  $('tag').hidden = true; $('bouquetShow').hidden = false;
  // petals must sit above the dialog, which is in the browser's top layer
  $('gift').append(fx); burst(innerWidth / 2, innerHeight * .45, 70); petals(30);
});
$('gift').addEventListener('close', () => document.body.append(fx));

// ---------- Cake ----------
$('cake').addEventListener('click', () => {
  const blown = $('cake').classList.toggle('blown');
  $('cake').setAttribute('aria-label', blown ? 'Light the candles again' : 'Blow out the candles');
  $('wish').innerHTML = blown ? "wish sent! don't tell anyone, not even me.<br>happy birthday, " + CONFIG.nickname : 'one more wish? go on, tap again';
  if (blown) { const r = $('cake').getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height * .25, 30); crackers(8, true); setTimeout(petals, 4500, 25); }
});
