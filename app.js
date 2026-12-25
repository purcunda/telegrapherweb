// Speaker data. Figures come from the Telegrapher brochure.
// w, h: cabinet size in cm. d: drivers as [centre x, centre y, radius, 1 for a tweeter] in cm. lo, hi: response in Hz.
// v: details for the 3D view, read from product photos. Lengths in cm; side: [1 right or 0 left, centre y, radius, extra half height]; plate: rear panel as fractions.
const FOUR = ['Black', 'Orange', 'Yellow', 'White'], TWO = ['Orange', 'White'];
const TINT = { Black: '#34373A', Orange: '#CB553A', Yellow: '#F2AC10', White: '#EAEAE6', Matte: '#34373A', Gloss: '#34373A' }; // paint in the 3D view
const HEX = { Black: '#2B2F36', Orange: '#E2582F', Yellow: '#F8CB0B', White: '#F4F4F1', Matte: '#4A4B4D', Gloss: '#0E0F11' };
const XR = 'Balanced XLR or unbalanced RCA', ACTIVE = 'Active, analog', HYBRID = 'Hybrid, analog';
const SPECS = ['Max SPL, continuous', 'Amplification', 'Crossover', 'THD+N', 'Input', 'Weight', 'H × W × D'];
const MODELS = [
  { id: 'fox', name: 'Fox', type: 'Two-way nearfield monitor', w: 20, h: 33, lo: 45, d: [[10, 9, 5.5, 1], [10, 23.2, 7.9]], v: { depth: 25.7, round: 2.7, feet: 'ball', logo: [13.2, 3, 4.6], plate: [0.124, 0.096, 0.757, 0.731], line: 'REFERENCE MONITOR', cross: 1 }, img: 'fox', colors: FOUR, text: 'A compact reference for detailed work in smaller studios. The sealed enclosure gives tight bass and clear transients.', specs: ['103 dB at 1 m', '2 × 125 W, Class D', ACTIVE, '0.001%', XR, '9 kg', '33 × 20 × 25.7 cm'] },
  { id: 'carbon', name: 'Carbon Fox', type: 'Two-way nearfield and live reference', w: 20, h: 33, lo: 45, d: [[10, 9, 5.5, 1], [10, 23.2, 7.9]], v: { depth: 25.7, round: 2.7, feet: 'ball', logo: null, plate: [0.124, 0.096, 0.757, 0.731], line: 'REFERENCE MONITOR', cross: 1 }, img: 'carbon-matte', colors: ['Matte', 'Gloss'], text: 'The Fox reference in a lighter, more rigid carbon-fiber enclosure, for critical listening in the studio and on the road.', specs: ['103 dB at 1 m', '2 × 125 W, Class D', ACTIVE, '0.001%', XR, '6.5 kg', '33 × 20 × 25.7 cm'] },
  { id: 'raccoon', name: 'Raccoon', sub: 'New', type: 'Two-way nearfield monitor, new', w: 23.7, h: 34.7, lo: 45, d: [[11, 8.6, 5.3, 1], [11, 23, 8.8]], v: { depth: 25.4, round: 2.7, feet: 'ball', logo: [14.2, 3.4, 5], plate: [0.149, 0.1, 0.713, 0.811], side: [[1, 17.2, 8.4, 4.4]], line: 'REFERENCE MONITOR', cross: 2 }, img: 'raccoon', colors: TWO, text: 'The Telegrapher sound for home and project studios. A side-firing passive radiator extends the bass without port noise.', specs: ['102 dB at 1 m, HPF on', '2 × 50 W, Class D', ACTIVE, '0.002%', 'Balanced XLR', '9.5 kg', '34.7 × 23.7 × 25.4 cm'] },
  { id: 'gorilla', name: 'Gorilla', type: 'Three-way midfield monitor', w: 45, h: 32, lo: 35, d: [[9, 9.6, 5.3, 1], [9, 21.2, 5.9], [27.5, 16.4, 11.2]], v: { depth: 30, round: 3, feet: 'ball', logo: [34, 5.2, 6.5], plate: [0.105, 0.157, 0.793, 0.701], shiny: 1, line: 'STUDIO REFERENCE MONITOR', cross: 2 }, img: 'gorilla', colors: FOUR, text: 'Scale, detail and control for mixing and mastering. Each driver has its own amplification inside a sealed enclosure.', specs: ['105 dB at 1 m', '2 × 500 W + 100 W, Class D', ACTIVE, '0.0018% + 0.0016%', XR, '21 kg', '32 × 45 × 30 cm'] },
  { id: 'gorilla-s', name: 'Gorilla-S', type: 'Three-way midfield monitor, dual woofer', w: 68, h: 32, lo: 35, d: [[12.6, 16.3, 11], [31, 9.6, 5.3, 1], [31, 21.6, 5.9], [49.4, 16.3, 11]], v: { depth: 30, round: 3, feet: 'ball', logo: [55, 5, 7], plate: [0.242, 0.164, 0.521, 0.694], shiny: 1, line: 'STUDIO REFERENCE MONITOR', cross: 2 }, img: 'gorilla-s', colors: FOUR, text: 'Dual woofers add output and headroom. Use it as a stereo pair, or as the center channel alongside Gorilla.', specs: ['111 dB at 1 m', '2 × 500 W + 100 W, Class D', ACTIVE, '0.0018% + 0.0016%', XR, '31 kg each', '32 × 68 × 30 cm'] },
  { id: 'panda', name: 'Panda', sub: 'New', type: 'Three-way midfield monitor, new', w: 45, h: 32, lo: 35, d: [[16.5, 16.6, 11.2], [36, 9.8, 5.3, 1], [36, 21.6, 5.9]], v: { depth: 31, round: 3, feet: 'ball', logo: [3.4, 4.8, 6.5], plate: [0.094, 0.14, 0.815, 0.735], side: [[0, 16.4, 11]], line: 'REFERENCE MONITOR', cross: 3 }, img: 'panda', colors: TWO, text: 'Midfield scale in a more accessible system. A passive radiator adds deep, controlled bass with no port noise.', specs: ['105 dB at 1 m, HPF on', '250 W total, Class D', HYBRID, '0.0015%', 'Balanced XLR', '17.1 kg', '32 × 45 × 31 cm'] },
  { id: 'elephant', name: 'Elephant', type: 'Active analog subwoofer', w: 44, h: 43, lo: 20, hi: 300, d: [[20.5, 21.5, 15.6]], v: { depth: 52.5, round: 3.4, feet: 'ball', logo: [3, 5.4, 6], plate: [0.098, 0.18, 0.812, 0.563], line: 'LOW FREQUENCY REFERENCE MONITOR', cross: 1 }, img: 'elephant', colors: FOUR, text: 'Deep, articulate bass from a sealed enclosure. Adjustable crossover and level suit anything from 2.1 to immersive systems.', specs: ['108 dB at 1 m', '2 × 500 W bridged, Class D', ACTIVE, '0.0018%', '2-channel XLR or RCA', '38 kg', '43 × 44 × 52.5 cm'] },
  { id: 'hippo', name: 'Hippo', sub: 'New', type: 'Active analog subwoofer, new', w: 36, h: 36, lo: 20, hi: 300, d: [[18.6, 18.2, 14]], v: { depth: 38, round: 3.2, feet: 'ball', logo: [3.2, 4.4, 6.6], plate: [0.092, 0.095, 0.82, 0.818], side: [[1, 18, 11.8], [0, 18, 11.8]], line: 'LOW FREQUENCY REFERENCE MONITOR', cross: 1 }, img: 'hippo', colors: TWO, text: 'Passive radiators extend the low end with no port turbulence. Crossover and phase controls help it settle into your room.', specs: ['107 dB at 1 m', '250 W, Class D', ACTIVE, '0.003%', '2-channel balanced XLR', '21.5 kg', '36 × 36 × 38 cm'] },
  { id: 'rhino-wall', name: 'Rhino In-Wall', short: 'Rhino', sub: 'In-Wall', type: 'Four-way main monitor', w: 45, h: 90.3, lo: 20, d: [[32.2, 11.3, 5.3, 1], [32.2, 23.8, 6.1], [29.2, 40.7, 9.3], [22.4, 67.8, 16.2]], v: { depth: 46, round: 0.4, feet: 'base', logo: null, plate: null }, img: 'rhino-wall', colors: FOUR, text: 'The flagship four-way system, built into the studio wall for critical mixing and mastering at main-monitor distances.', specs: ['110 dB at 1 m', '2 × 500 W, Class D', HYBRID, '0.0018%', XR, '79.5 kg each', '90.3 × 45 × 46 cm'] },
  { id: 'rhino', name: 'Rhino Freestanding', short: 'Rhino', sub: 'Freestanding', type: 'Four-way main monitor', w: 45, h: 124, lo: 20, d: [[28.8, 11.5, 5, 1], [28.8, 22.7, 6], [25.5, 38, 9], [19.8, 63.5, 15]], v: { depth: 53, round: 3.4, feet: 'wheels', logo: null, plate: [0.17, 0.09, 0.62, 0.3], side: [[0, 36, 10]], line: 'MAIN MONITOR', cross: 3 }, img: 'rhino', colors: FOUR, text: 'The flagship in a freestanding format, for dedicated mastering, mixing and listening spaces.', specs: ['110 dB at 1 m', '2 × 500 W, Class D', HYBRID, '0.0018%', XR, '120 kg each', '124 × 45 × 53 cm'] }
];
// Which models suit which room, and the one shown first.
const ROOMS = [
  { name: 'All', ids: MODELS.map((m) => m.id) },
  { name: 'Home or project studio', ids: ['fox', 'raccoon', 'hippo'], first: 'raccoon' },
  { name: 'Mixing and mastering room', ids: ['gorilla', 'gorilla-s', 'panda', 'elephant', 'hippo'], first: 'gorilla' },
  { name: 'Large control room', ids: ['rhino-wall', 'rhino'], first: 'rhino' },
  { name: 'On tour', ids: ['carbon'], first: 'carbon' },
  { name: 'More low end', ids: ['elephant', 'hippo'], first: 'elephant' }
];

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const state = { model: 'gorilla', room: 0, color: null };
let viewer = null;
const SCALE = 2.45; // px per cm in the line-up
const px = (cm) => (cm * SCALE).toFixed(1) + 'px';
const pos = (hz) => Math.log10(hz / 20) / 3 * 100;

const roomButtons = ROOMS.map((r, i) => el('button', { type: 'button', textContent: r.name, onclick: () => { state.room = i; if (r.first) state.model = r.first; render(); reveal(); } }));
$('#rooms').append(...roomButtons);

const cabinets = MODELS.map((m) => {
  const box = el('div', { className: 'box' }, ...m.d.map(([x, y, r]) => { const c = el('i'); Object.assign(c.style, { left: `calc(${px(x - r)} - 2px)`, top: `calc(${px(y - r)} - 2px)`, width: px(r * 2), height: px(r * 2) }); return c; }));
  Object.assign(box.style, { width: px(m.w), height: px(m.h) });
  const label = el('span', { className: 'name' }, el('span', {}, m.short || m.name, ...(m.sub ? [el('br'), m.sub] : [])));
  return el('button', { type: 'button', className: 'cab', ariaLabel: m.name, onclick: () => { state.model = m.id; if (!ROOMS[state.room].ids.includes(m.id)) state.room = 0; render(); } }, box, label);
});
$('#cabinets').append(...cabinets);

function render() {
  const room = ROOMS[state.room], m = MODELS.find((x) => x.id === state.model);
  roomButtons.forEach((b, i) => b.setAttribute('aria-pressed', i === state.room));
  cabinets.forEach((b, i) => { b.setAttribute('aria-pressed', MODELS[i].id === m.id); b.classList.toggle('dim', !room.ids.includes(MODELS[i].id)); });
  const hi = m.hi || 20000;
  if (!m.colors.includes(state.color)) state.color = m.colors.includes(pageColor()) ? pageColor() : m.colors[0];
  Object.assign($('#photo'), { src: `assets/img/${m.img}.webp`, alt: `Telegrapher ${m.name}` });
  $('#type').textContent = m.type; $('#name').textContent = m.name; $('#about').textContent = m.text;
  $('#lo').textContent = m.lo + ' Hz'; $('#hi').textContent = hi < 1000 ? hi + ' Hz' : hi / 1000 + ' kHz';
  Object.assign($('#band').style, { left: pos(m.lo) + '%', width: pos(hi) - pos(m.lo) + '%' });
  $('#specs').replaceChildren(...[...SPECS.map((k, i) => [k, m.specs[i]]), ['Drivers', m.d.length]].map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));
  $('#hear').textContent = 'Hear ' + m.name;
  $('#colors').replaceChildren(...m.colors.map((c) => {
    const i = el('i'); i.style.background = HEX[c];
    if (!viewer) return i;
    const b = el('button', { type: 'button', ariaLabel: c, onclick: () => { state.color = c; render(); $(`#colors [aria-label=${c}]`).focus(); } }, i);
    b.setAttribute('aria-pressed', c === state.color); return b;
  }), el('span', { textContent: viewer ? state.color : m.colors.join(', ') }));
  if (viewer) { viewer.show(m, TINT[state.color], m.id === 'carbon' ? state.color : ''); $('#stage canvas').setAttribute('aria-label', `3D view of ${m.name} in ${state.color}. Turn it with the left and right arrow keys.`); }
}
function pageColor() { const c = document.documentElement.dataset.color; return c[0].toUpperCase() + c.slice(1); }
render();

// Narrow screens: bring the suggested cabinets into view inside the line-up.
function reveal() {
  const first = cabinets.find((b) => !b.classList.contains('dim'));
  $('.lineup').scrollTo({ left: first.offsetLeft, behavior: calm() ? 'auto' : 'smooth' });
}
// Start the 3D view shortly before it scrolls into sight. Without WebGL the photo stays.
new IntersectionObserver((entries, io) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  io.disconnect();
  viewer = createViewer($('#stage canvas'), '#E8DECB', () => $('#stage').classList.add('live'));
  render();
}, { rootMargin: '500px' }).observe($('#stage'));

function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

// The cabinet color you pick colors the page.
const foxes = document.querySelectorAll('.foxes button');
foxes.forEach((b) => b.addEventListener('click', () => {
  document.documentElement.dataset.color = b.dataset.color;
  state.color = pageColor(); render();
  foxes.forEach((x) => x.setAttribute('aria-pressed', x === b));
}));

const rail = $('#rail');
document.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
  rail.scrollBy({ left: b.dataset.step * (rail.firstElementChild.offsetWidth + 24), behavior: calm() ? 'auto' : 'smooth' });
}));

// Listening-session form. Until email is set up on the server, sending only shows a short notice.
const form = $('#session-form'), note = $('#session-status');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button'); button.disabled = true; note.textContent = 'Sending…';
  try {
    const r = await fetch('/api/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (!r.ok) throw new Error(r.status);
    form.reset(); form.hidden = true; note.textContent = 'Thank you. Your request is on its way, and we will reply by email.';
  } catch (err) {
    note.textContent = err.message === '503' ? 'Online booking opens soon, so this request was not sent. Until then, you can reach any of the dealers listed on this page.' : 'Your request was not sent. Please try again in a moment.';
  }
  button.disabled = false;
});
