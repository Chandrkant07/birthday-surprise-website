// Every flower, bow and doodle is drawn here as SVG, so nothing is a stock picture.
(() => {
  let uid = 0;
  const svg = (vb, body, cls = '') => `<svg viewBox="${vb}" class="${cls}" aria-hidden="true">${body}</svg>`;
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // Sticker outline: the same shapes once more behind, in thick white
  const sticker = (shape, w = 9) => `<g stroke="#fffaf4" stroke-width="${w}" stroke-linejoin="round" fill="#fffaf4">${shape}</g>`;

  function lily(edge, mid, core) {
    const id = 'l' + uid++;
    const petal = 'M0 0C-20-22-31-62-9-92-6-99-2-104 1-108 6-101 12-94 15-86 30-56 18-20 0 0Z';
    const at = i => `rotate(${i * 60 + (i % 2 ? 5 : -4)}) scale(${i % 2 ? .92 : 1.04})`;
    const order = [0, 2, 4, 1, 3, 5];
    return svg('-125 -125 250 250', `<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="108">
      <stop offset="0" stop-color="${core}"/><stop offset=".3" stop-color="${mid}"/><stop offset=".72" stop-color="${mid}"/><stop offset="1" stop-color="${edge}"/></radialGradient></defs>
      ${sticker(order.map(i => `<path d="${petal}" transform="${at(i)}"/>`).join(''))}
      ${order.map(i => `<g transform="${at(i)}"><path d="${petal}" fill="url(#${id})" stroke="${edge}" stroke-width="2"/>
        <path d="M0-12C-3-42 1-72 1-98" stroke="${edge}" stroke-width="3" fill="none" opacity=".75"/>
        <path d="M-5-16C-14-40-14-62-8-80M6-16C16-38 17-58 11-78" stroke="${core}" stroke-width="1" fill="none" opacity=".5"/>
        ${R(9, k => `<circle cx="${((k * 37) % 17) - 8}" cy="${-22 - k * 4.4}" r="${1.7 - k * .08}" fill="${core}"/>`)}</g>`).join('')}
      ${R(6, i => `<g transform="rotate(${i * 60 + 28})"><path d="M0 0Q5-24 1-46" stroke="#e9f0c2" stroke-width="2.6" fill="none"/><ellipse cx="1" cy="-48" rx="7" ry="3" fill="#8a3b12" transform="rotate(${i * 23 - 30} 1 -48)"/></g>`)}
      <circle r="6" fill="#dbe7a5"/>`);
  }
  function hib(edge, mid, core) {
    const id = 'h' + uid++;
    const petal = 'M0 0C-32-14-60-50-48-78-42-92-31-88-26-97-17-106-7-97 1-102 11-107 19-98 28-97 38-96 40-85 47-78 60-50 32-14 0 0Z';
    const all = c => R(5, i => c(`rotate(${i * 72 + 8})`, i));
    return svg('-125 -125 250 250', `<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="104">
      <stop offset="0" stop-color="${core}"/><stop offset=".2" stop-color="${core}"/><stop offset=".42" stop-color="${mid}"/><stop offset="1" stop-color="${edge}"/></radialGradient></defs>
      ${sticker(all(t => `<path d="${petal}" transform="${t}"/>`))}
      ${all(t => `<g transform="${t}"><path d="${petal}" fill="url(#${id})" stroke="#c9ae72" stroke-width="1.4"/>
      <path d="M0-14C-10-40-26-60-34-78M0-14C-5-44-10-70-13-90M0-14C3-44 8-70 13-91M0-14C10-40 26-58 35-78" stroke="#b79a5b" stroke-width="1.1" fill="none" opacity=".55"/></g>`)}
      <path d="M0 0Q16-24 40-46" stroke="#f3d27a" stroke-width="6" stroke-linecap="round" fill="none"/>
      ${R(11, k => `<circle cx="${14 + k * 2.7 + (k % 2 ? 5 : -4)}" cy="${-20 - k * 2.6 + (k % 2 ? 4 : -4)}" r="2.8" fill="#f0b429"/>`)}
      ${R(4, k => `<circle cx="${41 + (k % 2) * 7}" cy="${-52 + k * 4}" r="3" fill="#b3152a"/>`)}`);
  }
  const roseShape = (s = 1, c = ['#6d0716', '#8e1022', '#b3152a', '#cf2c40']) => `<g transform="scale(${s})">
    ${R(5, i => `<path d="M0 0C-44-8-52-52-22-64-4-72 12-70 26-60 52-42 40-6 0 0Z" transform="rotate(${i * 72})" fill="${c[1]}" stroke="${c[0]}" stroke-width="1.6"/>`)}
    ${R(5, i => `<path d="M0 0C-32-6-38-38-16-47-2-52 10-50 20-43 38-30 28-4 0 0Z" transform="rotate(${i * 72 + 34})" fill="${c[2]}" stroke="${c[0]}" stroke-width="1.4"/>`)}
    ${R(3, i => `<path d="M0 0C-24-4-26-26-11-32 0-36 9-34 15-28 26-18 20-2 0 0Z" transform="rotate(${i * 120 + 12})" fill="${c[3]}" stroke="${c[0]}" stroke-width="1.3"/>`)}
    <path d="M-9 2C-10-10 8-12 10-1 11 9-3 11-4 2-4-4 5-4 4 1" fill="none" stroke="${c[0]}" stroke-width="2.4" stroke-linecap="round"/></g>`;
  const rose = () => svg('-85 -85 170 170', `<g stroke="#fffaf4" stroke-width="9" fill="#fffaf4">${R(5, i => `<path d="M0 0C-44-8-52-52-22-64-4-72 12-70 26-60 52-42 40-6 0 0Z" transform="rotate(${i * 72})"/>`)}</g>
    <path d="M44 40Q78 36 78 66 48 74 44 40ZM-46 36Q-80 26-80 58-52 70-46 36Z" fill="#4d6b3c" stroke="#fffaf4" stroke-width="3"/>${roseShape()}`);

  const HEART = 'M50 90C36 77 8 58 7 33 6 14 21 6 33 9 42 11 48 18 51 27 55 16 63 9 73 9 87 9 95 21 93 36 90 59 64 77 50 90Z';
  function heart() {
    const id = 'e' + uid++;
    return svg('0 0 100 100', `<defs><radialGradient id="${id}" cx=".34" cy=".26" r=".85"><stop offset="0" stop-color="#e2485a"/><stop offset=".45" stop-color="#b3152a"/><stop offset="1" stop-color="#6d0716"/></radialGradient></defs>
      <path d="${HEART}" fill="url(#${id})"/><path d="M20 34C19 25 24 19 32 19" stroke="#ffd9dc" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/>
      <path d="M16 42C24 60 40 70 50 80M84 42C78 58 64 68 54 77" stroke="#5b0512" stroke-width="1.4" fill="none" opacity=".45" stroke-dasharray="4 3"/>`);
  }
  function bow() {
    const id = 'b' + uid++;
    return svg('0 0 200 130', `<defs><pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><rect width="18" height="18" fill="#fff6f0"/><rect width="9" height="18" fill="#c21f36" opacity=".62"/><rect width="18" height="9" fill="#c21f36" opacity=".62"/></pattern></defs>
      <g fill="url(#${id})" stroke="#8e1022" stroke-width="2.6" stroke-linejoin="round">
      <path d="M92 52C74 78 62 100 46 122L62 118 70 128C84 104 96 80 102 56Z"/><path d="M106 52C122 78 136 98 156 118L140 118 134 128C116 106 104 82 98 56Z"/>
      <path d="M96 46C70 14 28 2 14 14 2 26 8 66 24 76 44 84 78 66 97 54Z"/><path d="M104 46C128 12 172 2 186 14 198 28 192 66 176 76 156 84 122 66 103 54Z"/>
      <path d="M88 38C96 34 106 34 113 39 117 47 116 57 111 63 103 67 95 66 89 62 85 54 85 45 88 38Z"/></g>
      <path d="M90 48C70 36 48 34 32 40M90 54C70 56 52 60 40 66M111 48C130 36 152 34 168 40M111 54C130 56 148 60 160 66" stroke="#8e1022" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`);
  }
  // little pink flower, printed on the envelopes
  const daisy = (x = 0, y = 0, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
    ${R(5, i => `<path d="M0 0C-17-7-17-27 0-30 17-27 17-7 0 0Z" transform="rotate(${i * 72})" fill="#ef9aae" stroke="#c4304a" stroke-width="2"/>`)}<circle r="7.5" fill="#ffd36b" stroke="#c4304a" stroke-width="2"/></g>`;

  const cake = () => svg('0 0 300 300', `<ellipse cx="150" cy="276" rx="136" ry="14" fill="#d9c9bd"/><path d="M18 268H282L262 282H38Z" fill="#fff" stroke="#b3152a" stroke-width="3" stroke-linejoin="round"/>
    <rect x="42" y="184" width="216" height="86" rx="8" fill="#fff8f2" stroke="#8e1022" stroke-width="3"/>
    <path d="M42 194Q42 180 56 180H244Q258 180 258 194V208C250 226 238 224 234 208 228 200 220 202 216 214 210 238 194 236 190 212 184 202 174 204 170 214 164 230 150 228 146 212 140 202 130 204 126 218 120 240 104 236 100 212 96 202 86 204 82 212 76 226 62 224 58 210 52 204 48 212 42 208Z" fill="#b3152a" stroke="#8e1022" stroke-width="3"/>
    <rect x="80" y="112" width="140" height="70" rx="7" fill="#ffe3e3" stroke="#8e1022" stroke-width="3"/>
    <path d="M80 122Q80 108 94 108H206Q220 108 220 122C214 140 202 138 198 126 192 120 186 122 182 132 176 148 162 146 158 130 152 122 144 124 140 132 134 144 122 142 118 128 112 120 106 122 102 130 96 140 84 138 80 122Z" fill="#fff" stroke="#8e1022" stroke-width="3"/>
    <text x="150" y="170" text-anchor="middle" font-family="Pinyon Script" font-size="${Math.min(34, 250 / CONFIG.nickname.length)}" fill="#8e1022">${CONFIG.nickname}</text>
    ${R(7, i => `<g transform="translate(${57 + i * 31} 262) scale(.17)">${roseShape(1)}</g>`)}
    ${[112, 150, 188].map((x, i) => `<g><rect x="${x - 5}" y="66" width="10" height="44" rx="3" fill="#fff" stroke="#8e1022" stroke-width="2.4"/><path d="M${x - 5} 80L${x + 5} 74M${x - 5} 92L${x + 5} 86M${x - 5} 104L${x + 5} 98" stroke="#c21f36" stroke-width="3"/>
      <path d="M${x} 66V58" stroke="#3b1a12" stroke-width="2"/><g class="flame" style="animation-delay:${-i * .37}s"><path d="M${x} 60C${x - 13} 52 ${x - 7} 38 ${x + 1} 24 ${x + 5} 38 ${x + 13} 50 ${x} 60Z" fill="#ffb52e"/><path d="M${x} 59C${x - 6} 54 ${x - 3} 46 ${x + 1} 39 ${x + 3} 46 ${x + 6} 54 ${x} 59Z" fill="#fff2b8"/></g>
      <path class="smoke" d="M${x} 56C${x - 10} 44 ${x + 10} 36 ${x} 24 ${x - 7} 14 ${x + 4} 8 ${x + 2} 0" stroke="#a89a94" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`).join('')}`);

  const bouquet = () => {
    const pink = ['#a8445c', '#e58a9c', '#f3aab8', '#fbd0d7'], white = ['#c9b3a4', '#f4e9df', '#fff7f0', '#fffdf9'];
    const f = [[92, 78, .62], [208, 78, .62, white], [150, 56, .66, pink], [62, 122, .56, white], [238, 122, .56, pink], [118, 118, .7, pink], [184, 118, .72], [150, 158, .66, white], [92, 164, .54], [210, 162, .54, pink]];
    return svg('0 0 300 400', `<g stroke="#4d6b3c" stroke-width="4" fill="#5d7e49">${[[40, 90, -50], [262, 88, 50], [110, 26, -16], [196, 28, 18], [30, 150, -78], [272, 150, 78]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" stroke-width="1.6" d="M0 34C-18 14-14-14 0-34 14-14 18 14 0 34ZM0 34V-28"/>`).join('')}</g>
    <path d="M36 150C90 190 210 190 264 150L176 372Q150 384 124 372Z" fill="#efe2d3" stroke="#b79f88" stroke-width="2.4"/>
    ${f.map(([x, y, s, c]) => `<g transform="translate(${x} ${y}) rotate(${x})">${roseShape(s, c)}</g>`).join('')}
    ${[[70, 92], [150, 104], [228, 98], [122, 78], [182, 84], [134, 190], [172, 192]].map(([x, y]) => R(5, i => `<circle cx="${x + Math.cos(i * 1.25) * 7}" cy="${y + Math.sin(i * 1.25) * 7}" r="3.2" fill="#fff"/>`)).join('')}
    <path d="M24 146C76 182 122 214 156 292L176 372Q150 386 122 372Z" fill="#fbf3ea" stroke="#b79f88" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M276 146C226 178 184 214 150 292L128 372Q152 386 178 372Z" fill="#f6eadd" stroke="#b79f88" stroke-width="2.4" stroke-linejoin="round"/>
    <g transform="translate(88 262) scale(.62)">${bow().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`);
  };

  const line = (d, w = 4) => `<path d="${d}" stroke-width="${w}"/>`;
  const ART = {
    'lily-pink': () => lily('#fff0f3', '#ef7d9d', '#a80f3d'),
    'lily-peach': () => lily('#fff1e2', '#f6a582', '#b8331c'),
    'hib-cream': () => hib('#fdf3cf', '#f8e4a4', '#c04a34'),
    rose, heart, bow, cake, bouquet,
    'heart-flat': () => svg('0 0 100 100', `<path d="${HEART}" fill="#fff8f2"/>`),
    daisy: () => svg('-34 -34 68 68', daisy()),
    note: () => svg('0 0 24 24', '<path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="6.6" cy="18" r="2.6" fill="currentColor"/><circle cx="16.6" cy="16" r="2.6" fill="currentColor"/>'),
    'env-front': () => svg('0 0 400 270', `<path d="M4 8L200 158 396 8V262Q396 268 388 268H12Q4 268 4 262Z" fill="#fffaf5" stroke="#dba9b1" stroke-width="3" stroke-linejoin="round"/><path d="M6 264L168 134M394 264L232 134" stroke="#dba9b1" stroke-width="3"/>
      ${daisy(66, 128, -24, .5)}${daisy(334, 122, 18, .5)}${daisy(112, 222, 12, .48)}${daisy(290, 226, -14, .5)}${daisy(200, 208, 4, .46)}`),
    'env-flap': () => svg('0 0 400 170', `<path d="M4 6Q4 2 10 2H390Q396 2 396 6L212 158Q200 168 188 158Z" fill="#fff3ee" stroke="#dba9b1" stroke-width="3" stroke-linejoin="round"/>${daisy(100, 36, 14, .48)}${daisy(296, 38, -16, .48)}`),
    'mini-env': () => svg('0 0 220 170', `<g transform="rotate(-7 110 85)"><path d="M16 26H204V148H16Z" fill="#fff7f1" stroke="#dba9b1" stroke-width="3" stroke-linejoin="round"/><path d="M16 148L92 84M204 148L128 84M16 26L110 104 204 26" fill="none" stroke="#dba9b1" stroke-width="3" stroke-linejoin="round"/>${daisy(48, 98, -20, .32)}${daisy(174, 98, 16, .32)}${daisy(110, 134, 4, .32)}<g transform="translate(86 68) scale(.48)"><path d="${HEART}" fill="#b3152a"/></g></g>`),
    tick: () => svg('0 0 100 100', `<g fill="none" stroke="#c21f36" stroke-linecap="round" stroke-linejoin="round">${line('M74 48C75 62 74 74 73 84 52 87 32 86 15 85 13 66 14 46 16 28 34 26 48 27 62 27', 6)}${line('M30 50C36 57 40 64 44 71 56 48 70 28 92 10', 7)}</g>`),
    cross: () => svg('0 0 100 100', `<g fill="none" stroke="#c21f36" stroke-linecap="round">${line('M20 20C40 40 62 62 82 80', 7)}${line('M80 16C62 38 40 60 18 84', 7)}</g>`),
    cat: () => svg('0 0 160 110', `<g stroke="#3b1a1e" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="M30 110C22 84 24 56 30 44L28 10 54 28C70 22 90 22 106 28L132 10 130 44C136 56 138 84 130 110Z" fill="#fff8f2"/><path d="M32 18L36 34 48 28ZM128 18L124 34 112 28Z" fill="#f3aab8" stroke="none"/>
      <path d="M52 62C56 54 66 54 70 62M90 62C94 54 104 54 108 62M74 74H86L80 80ZM80 80C78 90 68 90 66 84M80 80C82 90 92 90 94 84M44 74L18 70M44 80L20 84M116 74L142 70M116 80L140 84" fill="none"/></g><path d="M74 74H86L80 80Z" fill="#c21f36"/><circle cx="50" cy="76" r="6" fill="#f3aab8" opacity=".7"/><circle cx="110" cy="76" r="6" fill="#f3aab8" opacity=".7"/>`),
    doodles: () => svg('0 0 400 700', `<g fill="none" stroke="#fff3ec" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".62">
      <path d="M46 250C38 240 24 230 25 218 26 208 39 207 44 217 49 207 63 208 62 219 61 230 50 241 46 250Z"/><path d="M352 300C346 292 334 285 335 275 336 266 347 266 351 274 355 265 367 266 366 276 365 285 356 292 352 300Z"/>
      <path d="M350 150L355 166 371 167 358 177 363 193 350 183 336 193 341 177 328 167 345 166Z"/><path d="M40 420L44 432 57 433 47 441 50 454 40 446 29 454 33 441 23 433 36 432Z"/>
      <path d="M24 540C34 526 44 554 54 540 64 526 74 554 84 540"/><path d="M318 566C328 552 338 580 348 566 358 552 368 580 378 566"/>
      <path d="M90 130V146M82 138H98M300 90V104M293 97H307M330 440V456M322 448H338"/><path d="M60 330C64 318 82 320 80 332 78 342 64 340 66 332 68 328 74 329 73 333"/>
      <path d="M352 510C344 498 332 506 338 516 326 518 330 532 342 528 344 540 358 538 356 526 368 526 368 512 357 514 360 504 354 502 352 510Z"/></g>`),
  };
  document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = ART[el.dataset.art](); el.setAttribute('aria-hidden', 'true'); });
})();
