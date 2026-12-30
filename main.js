// Behind the page runs a film of one town, from night to morning.
// Every project has one button that does the real thing.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const upright = matchMedia('(orientation: portrait)');
const touch = matchMedia('(pointer: coarse)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData;
let tall = upright.matches;
history.scrollRestoration = 'auto';

/* The film */
const film = $('.film'), sections = $$('[data-shot]'), order = [...new Set(sections.map(s => s.dataset.shot))], shots = {};
let now = '', wait = 0, paused = false;

function load(name) {
  if (shots[name]) return shots[name];
  const el = document.createElement('div'), file = `media/${name}${tall ? '-p' : ''}`;
  el.className = 'shot';
  el.dataset.name = name;
  el.innerHTML = `<img src="${file}.webp" alt="">`;
  if (!calm) {
    const v = document.createElement('video');
    Object.assign(v, { muted: true, playsInline: true, preload: 'auto', loop: name === 'town' });
    el.append(v);
    // The still first, then the film. The first one streams. The others are fetched whole, because iPhones load no video before play()
    v.ready = $('img', el).decode().catch(() => {})
      .then(() => name === 'town' ? '' : fetch(file + '.mp4').then(r => r.blob()).then(b => URL.createObjectURL(b)).catch(() => ''))
      .then(src => { if (shots[name] === el) v.src = src || file + '.mp4'; });
  }
  film.append(el);
  return shots[name] = el;
}

function unload(name) {
  const v = $('video', shots[name]);
  if (v) { URL.revokeObjectURL(v.src); v.removeAttribute('src'); v.load(); }
  shots[name].remove();
  delete shots[name];
}

async function roll(el, ms) {             // start its film. If that takes too long, or the phone saves power, the still stays
  const v = $('video', el);
  if (!v || paused) return;
  try {
    await Promise.race([v.ready.then(() => v.play()), new Promise((_, no) => setTimeout(no, ms))]);
    el.classList.add('live');
  } catch {
    v.pause();
    el.classList.remove('live');
  }
}

async function show(i) {
  const name = sections[i].dataset.shot;
  if (name === now) return;
  now = name;
  const day = root.classList.toggle('is-day', sections[i].classList.contains('day'));
  $('meta[name="theme-color"]').content = day ? '#efe2cb' : '#0d1019';   // the phone's own bar follows the light
  const el = load(name), v = $('video', el);
  const swap = () => {
    if (now !== name) return;
    $$('.shot.on').forEach(s => s.classList.toggle('on', s === el));
    el.classList.add('on');
  };
  if (name === 'town') swap();            // its still is the film's first frame, so it can show at once
  if (v?.src) v.currentTime = 0;
  await roll(el, name === 'town' ? 20000 : 800);
  swap();
  setTimeout(() => {                      // keep only this shot and its neighbours in memory
    if (now !== name) return;
    const near = [-1, 0, 1].map(n => order[order.indexOf(name) + n]);
    Object.keys(shots).forEach(n => near.includes(n) ? n !== now && $('video', shots[n])?.pause() : unload(n));
    near.forEach(n => n && load(n));
  }, 700);
  if (name === 'morning') stay();
}

const eye = new IntersectionObserver(seen => seen.forEach(s => {
  if (!s.isIntersecting) return;
  clearTimeout(wait);
  wait = setTimeout(show, now ? 90 : 0, sections.indexOf(s.target));
}), { rootMargin: '-50% 0px' });
sections.forEach(s => eye.observe(s));

/* The phone was turned: the other set of films fits now */
const wide = () => !matchMedia('(max-width: 60rem), (max-aspect-ratio: 3/2)').matches;
upright.onchange = () => {
  tall = upright.matches;
  const i = sections.findIndex(s => s.dataset.shot === now);
  if (wide() !== signs.classList.contains('pinned') && !walk.open) {
    history.replaceState(null, '', '#' + sections[i].id);
    history.scrollRestoration = 'manual';
    return location.reload();
  }
  Object.keys(shots).forEach(unload);
  now = '';
  show(i);
};

/* The top bar steps aside while you read on, and returns when you scroll back */
const top_ = $('.top');
let last = 0;
addEventListener('scroll', () => {
  if (Math.abs(scrollY - last) < 6) return;
  top_.classList.toggle('away', scrollY > last && scrollY > 160);
  last = scrollY;
}, { passive: true });

/* A house lights up when its sign or a skill points at it */
let kept = [], shown = [], inSkills = false;
function light(ids = inSkills ? kept : shown) {
  names.forEach((a, i) => {
    const on = ids.includes(a.hash.slice(1));
    a.classList.toggle('lit', on);
    glows[i]?.classList.toggle('on', on);
  });
  signs.classList.toggle('some', ids.length > 0 && inSkills);
}

/* The headline goes through the projects, and the house it talks about lights up */
const TURNS = [['jarvis', 'works while\nyou’re away.'], ['labforge', 'turns questions\ninto papers.'], ['metaagentos', 'runs a lab with\na robot arm.'], ['hollow', 'remembers you\nwhen you return.']];
const ending = $('.turn');
let at = 0, hush = false;
function turn(n) {
  if (n < 0) return;
  shown = [TURNS[n][0]];
  if (n === at) return;
  at = n;
  ending.classList.add('swap');
  setTimeout(() => { ending.textContent = TURNS[at][1]; ending.classList.remove('swap'); }, 260);
}
if (!calm) setTimeout(() => {
  turn(0);
  light();
  setInterval(() => {
    if (hush || paused || document.hidden || scrollY > innerHeight * 0.4) return;
    turn((at + 1) % TURNS.length);
    light();
  }, 3800);
}, 2800);

/* The signs stay on their houses while the camera moves: 25 positions over 12 seconds, in % of the frame */
const SIGNS = [[72.0,35.0,80.9,34.1,59.3,45.3,50.4,53.5,72.4,64.7,43.6,59.6,91.3,36.3],[72.1,35.2,81.2,34.3,59.1,45.4,50.2,53.5,71.9,64.9,43.2,59.6,91.5,36.6],[72.2,35.3,81.5,34.5,59.0,45.5,50.0,53.6,71.4,65.2,42.7,59.6,91.7,36.9],[72.2,35.4,81.7,34.7,58.8,45.5,49.8,53.5,71.0,65.3,42.4,59.5,91.9,37.1],[72.3,35.5,81.9,34.8,58.7,45.5,49.7,53.5,70.7,65.4,42.1,59.4,92.1,37.3],[72.4,35.5,82.1,34.9,58.7,45.5,49.6,53.5,70.5,65.3,41.9,59.3,92.2,37.4],[72.4,35.5,82.1,35.0,58.7,45.4,49.6,53.4,70.4,65.2,41.9,59.1,92.3,37.4],[72.4,35.5,82.1,35.0,58.7,45.4,49.6,53.3,70.6,65.0,41.9,59.0,92.3,37.3],[72.4,35.4,82.0,34.9,58.8,45.2,49.7,53.3,70.8,64.7,42.1,58.9,92.3,37.2],[72.4,35.3,81.9,34.8,58.9,45.1,49.8,53.2,71.2,64.4,42.3,58.8,92.2,37.0],[72.3,35.2,81.7,34.7,59.0,45.0,50.0,53.1,71.6,64.1,42.7,58.7,92.0,36.8],[72.2,35.0,81.4,34.6,59.2,44.8,50.2,53.1,72.2,63.7,43.1,58.6,91.8,36.5],[72.2,34.8,81.1,34.4,59.4,44.7,50.4,53.0,72.7,63.4,43.5,58.6,91.6,36.2],[72.1,34.7,80.8,34.2,59.6,44.6,50.6,53.0,73.2,63.1,44.0,58.6,91.3,35.9],[72.0,34.6,80.5,34.0,59.7,44.6,50.8,53.0,73.7,62.9,44.4,58.6,91.1,35.7],[71.9,34.5,80.2,33.9,59.8,44.5,50.9,53.0,74.1,62.8,44.8,58.7,90.9,35.5],[71.8,34.4,80.0,33.7,59.9,44.5,51.1,53.0,74.3,62.7,45.0,58.8,90.7,35.3],[71.8,34.3,79.9,33.6,60.0,44.5,51.2,53.1,74.5,62.7,45.2,58.9,90.5,35.2],[71.7,34.3,79.8,33.6,60.0,44.6,51.2,53.1,74.5,62.8,45.3,59.1,90.5,35.2],[71.7,34.4,79.8,33.5,60.0,44.7,51.1,53.2,74.4,63.0,45.2,59.2,90.5,35.2],[71.8,34.4,79.9,33.6,59.9,44.8,51.1,53.3,74.2,63.3,45.1,59.3,90.5,35.3],[71.8,34.5,80.1,33.6,59.8,44.9,50.9,53.3,73.8,63.6,44.8,59.5,90.7,35.5],[71.9,34.7,80.3,33.7,59.6,45.0,50.8,53.4,73.4,64.0,44.4,59.6,90.8,35.7],[71.9,34.8,80.6,33.9,59.5,45.2,50.6,53.5,72.9,64.3,44.0,59.6,91.1,36.0],[72.0,35.0,80.9,34.1,59.3,45.3,50.4,53.5,72.4,64.7,43.6,59.6,91.3,36.3]];
const signs = $('.signs'), names = $$('.signs a'), skills = $('.skills'), glows = [];
const HOUSE = [[9, 10, 26], [6, 11, 18], [9, 12, 26], [4, 10, 14], [8, 15, 24], [5, 12, 18], [8, 10, 24]];   // below the sign, width, height: also in %
if (wide()) {
  signs.classList.add('pinned');
  names.forEach((a, i) => {
    a.style.setProperty('--drop', [86, 24, 40, 46, 30, 26, 34][i] + 'px');
    a.style.setProperty('--i', i);
    glows.push(film.appendChild(Object.assign(document.createElement('i'), { className: 'glow' })));
    a.onpointerenter = a.onfocus = () => { hush = true; light([a.hash.slice(1)]); turn(TURNS.findIndex(t => t[0] === a.hash.slice(1))); };
    a.onpointerleave = a.onblur = () => { hush = false; light(); };
  });
  (function pin() {
    const end = skills.offsetTop + skills.offsetHeight - scrollY - innerHeight * 0.5;
    const seen = now === 'town' || !now ? Math.min(1, Math.max(0, end / (innerHeight * 0.25))) : 0;
    const there = seen > 0 && scrollY > innerHeight * 0.5;
    if (there !== inSkills) { inSkills = there; light(); }
    signs.style.opacity = seen;
    signs.style.visibility = seen ? '' : 'hidden';
    film.classList.toggle('away', !seen);
    if (seen) {
      const t = ($('video', shots.town ?? root)?.currentTime ?? 0) * 2 % 24, k = Math.floor(t), f = t - k;
      const W = film.clientWidth, H = film.clientHeight, s = Math.max(W / 1600, H / 1000);
      names.forEach((a, i) => {
        const at = n => SIGNS[k][i * 2 + n] * (1 - f) + SIGNS[k + 1][i * 2 + n] * f;
        const x = (W - 1600 * s) / 2 + at(0) * 16 * s, y = (H - 1000 * s) / 2 + at(1) * 10 * s;
        a.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, calc(-100% - var(--drop)))`;
        const [dy, w, h] = HOUSE[i], g = glows[i].style;
        g.width = w * 16 * s + 'px';
        g.height = h * 10 * s + 'px';
        g.transform = `translate(${x.toFixed(1)}px, ${(y + dy * 10 * s).toFixed(1)}px) translate(-50%, -50%)`;
      });
    }
    requestAnimationFrame(pin);
  })();
}

const lines = $$('.known li');
lines.forEach(li => {
  const ids = li.dataset.in.split(' '), b = $('button', li), where = document.createElement('p');
  where.innerHTML = ids.map(id => `<a href="#${id}">${$(`.signs a[href="#${id}"] b`).textContent}</a>`).join('');
  li.append(where);
  b.onpointerenter = b.onfocus = () => light(ids);
  b.onpointerleave = b.onblur = () => light();
  b.onclick = () => {
    lines.forEach(o => { o.classList.toggle('open', o === li); $('button', o).setAttribute('aria-expanded', o === li); });
    kept = ids;
    light();
  };
});
lines[0].firstElementChild.click();

/* The photo appears once media/me.jpg is a real picture */
$$('.face').forEach(f => {
  const look = () => { f.hidden = f.naturalWidth < 50; };
  f.complete ? look() : f.onload = look;
});

const hold = $('.hold');
if (calm) hold.remove();
hold.onclick = () => {
  paused = !paused;
  hold.textContent = paused ? 'Wake the town' : 'Pause the town';
  paused ? $('video', shots[now])?.pause() : roll(shots[now], 5000);
};

/* A sign takes you straight to its house: a short cut, then the camera arrives */
function go(id) {
  root.classList.add('cut');
  setTimeout(() => {
    const to = document.getElementById(id);
    history.pushState(null, '', '#' + id);
    to.tabIndex = -1;
    to.focus({ preventScroll: true });
    to.scrollIntoView();
    root.classList.remove('cut');
    top_.classList.remove('away');
  }, calm ? 0 : 180);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.hash.length < 2) return;
  e.preventDefault();
  if (walk.open) walk.close();
  go(a.hash.slice(1));
});

/* LabForge: real drafts, public on Meta Sensing's site. [pages, field, what it is about, title] */
const DRAFTS = {
  raman: [21, 'Raman imaging', 'faster Raman imaging. A real run from July 2026'],
  drug: [25, 'Drug discovery', 'known drugs that could work against scarred tissue', 'Senolytic drug repurposing guided by single-cell fibrotic niche maps'],
  battery: [30, 'Batteries', 'spotting battery damage early', 'Multimodal early lithium-plating detection: operando Raman, EIS and thermal'],
  catalysis: [20, 'CO₂ catalysts', 'converting CO₂ with common materials', 'Earth-abundant catalyst platform for efficient CO₂ conversion'],
  mrna: [9, 'mRNA medicine', 'bringing mRNA medicine to the right organ', 'Modular lipid nanoparticles for organ-selective mRNA delivery'],
  semiconductor: [26, 'Semiconductors', 'semiconductors without lead', 'Scalable, stable lead-free semiconductors for high carrier transport'],
  electrolyte: [24, 'Battery materials', 'a material for solid-state batteries', 'Li-vacancy-stabilized argyrodite for all-solid-state batteries'],
  polymer: [24, 'Self-healing plastic', 'a plastic that heals itself with water', 'Water-activated self-healing network with closed-loop recyclability'],
};
const pages = $('.pages'), fields = $('.fields'), after = $('.ask .after'), told_ = $$('.ask .steps li');
const question = $('.ask .question'), asked = question.textContent, said = told_.map(li => $('b', li).textContent);
const pause = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));

function pile(id) {
  const [n] = DRAFTS[id], cols = getComputedStyle(pages).gridTemplateColumns.split(' ').length;
  pages.classList.remove('dealt');
  pages.innerHTML = Array.from({ length: 30 }, (_, i) => i < n
    ? `<i style="--n:${i};--c:${i % cols};--r:${Math.floor(i / cols)}"><b style="background:url(media/draft-${id}.webp) ${i / (n - 1) * 100}% 0 / ${n * 100}% 100%"></b></i>` : '<i></i>').join('');
}
async function deal(id) {
  const [n, , about, title] = DRAFTS[id], strip = new Image();
  question.textContent = title ?? asked;
  if (title) told_.forEach((li, i) => { li.classList.add('done'); $('b', li).textContent = i < 3 ? '' : `${n} pages with references`; });
  strip.src = `media/draft-${id}.webp`;
  await strip.decode().catch(() => {});
  pile(id);
  pages.offsetWidth;                      // draw the pile once, then let it fly
  pages.classList.add('dealt');
  after.textContent = `${n} pages on ${about}.`;
  $$('button', fields).forEach(b => b.classList.toggle('on', b.value === id));
}
pile('raman');
$('.ask .do').onclick = async e => {
  e.target.disabled = true;
  after.textContent = '';
  question.textContent = asked;
  told_.forEach((li, i) => { li.classList.remove('done'); $('b', li).textContent = said[i]; });
  pile('raman');
  for (const li of told_) {
    await pause(650);
    li.classList.add('done');
    const b = $('b', li), text = b.textContent, big = text.match(/^[\d,]+/)?.[0];
    if (big && !calm) for (let k = 1; k <= 24; k++) {
      b.textContent = text.replace(big, Math.round(+big.replace(',', '') * k / 24).toLocaleString('en'));
      await pause(28);
    }
  }
  await deal('raman');
  e.target.disabled = false;
  e.target.textContent = 'Replay it again';
};
for (const [id, [, name]] of Object.entries(DRAFTS)) if (id !== 'raman') {
  fields.append(Object.assign(document.createElement('button'), { type: 'button', value: id, textContent: name, onclick: () => deal(id) }));
}

/* MetaAgentOS: nothing moves before the yes. The last step comes when the recorded run gets there */
$('.run .do').onclick = async () => {
  const arm = $('.run video'), way = $$('.way li');
  const now_ = n => way.forEach((li, i) => { li.classList.toggle('done', i < n); li.classList.toggle('now', i === n); });
  $('.run').classList.add('on');
  arm.controls = true;
  arm.play();
  now_(3);
  await pause(900);
  now_(4);
  arm.ontimeupdate = () => { if (arm.currentTime > 14.6) { now_(5); arm.ontimeupdate = null; } };
};

/* Hollow: the live town opens over the page */
const walk = $('.walk'), near = $('.near'), bar = $('.bar p');
$('.enter .do').onclick = () => {
  const f = document.createElement('iframe');
  f.src = 'town/index.html';
  f.title = 'Hollow’s town in 3D';
  walk.prepend(f);
  walk.showModal();
  $('video', shots[now])?.pause();
};
$('.bar button').onclick = () => walk.close();
walk.onclose = () => {
  $('iframe', walk)?.remove();
  walk.classList.remove('ready');
  near.hidden = true;
  bar.textContent = 'Loading the town';
};
addEventListener('message', e => {
  const f = $('iframe', walk);
  if (!f || e.source !== f.contentWindow) return;
  if (e.data.leave) walk.close();
  if (e.data.failed && !walk.classList.contains('ready')) bar.textContent = 'This device can’t open the 3D town. A computer can.';
  if (e.data.ready) {
    walk.classList.add('ready');
    f.focus();
    bar.textContent = matchMedia('(pointer: coarse)').matches ? 'Tap the ground to walk. Drag to look around.' : 'Walk with W A S D or the arrow keys. Hold Shift to run. Drag to look around.';
  }
  const sign = e.data.place && $(`.signs a[href="#${e.data.place}"]`);
  if (sign) {
    $('p', near).innerHTML = sign.innerHTML;
    $('a', near).href = sign.hash;
    near.hidden = false;
  }
});

/* Jarvis: real screens of the app */
const screens = [
  ['jarvis-1', 'Jarvis on a phone: 2 things need your yes', 'Two jobs are waiting for an answer.', 'Open the first'],
  ['jarvis-2', 'Jarvis asks: send this Slack message? It shows the exact text', 'It shows the exact message first. Nothing goes out without you.', 'Say yes'],
  ['jarvis-3', 'Jarvis: done, sir', 'You said yes, so it did the job and wrote it down.', 'Start over'],
  ['jarvis-stop', 'Jarvis: everything is stopped', 'Everything stops at once, and only you can start it again.', 'Start again'],
];
const [yes, stop] = $$('.answer button');
let step = 0;
function screen(n) {
  const [file, alt, line, label] = screens[step = n];
  Object.assign($('.phone img'), { src: `media/${file}.webp`, alt });
  $('.answer p').textContent = line;
  yes.textContent = label;
  stop.disabled = n > 1;
}
yes.onclick = () => screen(step < 2 ? step + 1 : 0);
stop.onclick = () => screen(3);

/* Pixcrate: a small version of it, run on this page */
const find = $('.find'), found = $('.found'), pick = $('.find .do'), told = $('.find .after');
const chosen = () => $$(':checked', found);
pick.onclick = async () => {
  if (!found.hidden) {
    if (touch && navigator.canShare) {    // phones save several pictures at once through their own share sheet
      const files = await Promise.all(chosen().map(c => fetch(c.value).then(r => r.blob()).then(b => new File([b], c.value.split('/').pop(), { type: b.type }))));
      if (navigator.canShare({ files })) try { return await navigator.share({ files }); } catch (e) { if (e.name === 'AbortError') return; }
    }
    chosen().forEach(c => Object.assign(document.createElement('a'), { href: c.value, download: c.value.split('/').pop() }).click());
    return;
  }
  const urls = new Set();
  for (const el of $$('body *')) {
    if (el.tagName === 'IMG') urls.add(el.currentSrc || el.src);
    if (el.poster) urls.add(el.poster);
    const bg = getComputedStyle(el).backgroundImage.match(/url\("(.+?)"\)/);
    if (bg) urls.add(bg[1]);
  }
  const all = await Promise.all([...urls].map(src => new Promise(done => {
    const i = new Image();
    i.onload = () => done(i);
    i.onerror = () => done();
    i.src = src;
  })));
  for (const i of all.filter(Boolean)) {
    const name = i.src.split('/').pop(), box = document.createElement('label');
    box.innerHTML = `<input type="checkbox"><span>${name}<br>${i.naturalWidth} × ${i.naturalHeight}</span>`;
    $('input', box).value = i.src;
    i.alt = '';
    box.prepend(i);
    found.append(box);
  }
  $('.app', find).hidden = true;
  found.hidden = false;
  told.textContent = `Found ${found.children.length} pictures here, some hidden in styles. Pick the ones you want. The real Pixcrate does this on any page.`;
  found.onchange = () => {
    const n = chosen().length;
    pick.textContent = n ? `Save ${n} picture${n > 1 ? 's' : ''}` : 'Pick some pictures';
    pick.disabled = !n;
  };
  found.onchange();
};

/* Did It Pass? [day, views, title] of all 49 videos, 31 October to 24 December 2026 */
const SHORTS = [[0,28640,"Which Dog Is The Most Polite? (Wait For No. 3)"],[1,3083,"Which Iconic Meme Recreation Deserved ?"],[2,3703,"Did The Dog Catch It? (Wait for last one)"],[3,70082,"Would You Choose The Cash Over Love?"],[5,32612,"Ranking the Most Chaotic Musical Chairs Moments (Wait for )"],[6,9039,"Ronaldo Retired… The Moments That Made Him Cry for Portugal (Wait for )"],[7,1714404,"Ranking Natalie Reynolds & Arthur Lima's Cutest Moments (Are They Dating?)"],[8,33360,"Ranking Natalie Reynolds vs Dan Thy: Same Trend, Who Did It Better?"],[9,32890,"Natalie Reynolds & Arthur Lima: Cutest Moments Ranked Part 2!"],[10,3817,"Ranking Beyblades That Got Out of Hand"],[13,25737,"Who Is The Real Patrick Jane? Ranking The Best Moments ‍"],[14,2622,"Who Is The Real Patrick Jane? Ranking The Best Moments Part 2"],[14,7122,"Did The Phone Survive? Ranking Phone Damage Tests"],[16,12189,"Ranking Toddlers Arguing With Parents (Who Won?)"],[17,40332,"Ranking Robert Pattinson Moments (The New James Bond?)"],[19,3066,"Ranking Bosses Asked For A GTA 6 Day Off (Would Yours Say Yes?)"],[20,32858,"Ranking Funniest \"Me Or GTA 6?\" Moments"],[20,41881,"Ranking The Best Drummer Moments"],[21,2911,"Ranking The Most Satisfying Screen Peels: Which One Wins?"],[23,28659,"Ranking Cadel and Mia's Funniest Couple Moments (Which Stage Are You In?)"],[25,31111,"Ranking The Boyfriends Behind The Boom Clap Trend (Would Yours Do This?)"],[26,10692,"His Prosthetic Fell Off Mid-Dance… Ezra Frech's Best DWTS Moments"],[27,70112,"Ranking Joseph Zada & McKenna Grace's Cutest Moments (They Lived Together?!)"],[27,1642098,"Ranking The Funniest HUSS HUSS HUSS Moments (Who Did It Best?)"],[28,27105,"Ranking The Craziest AI Roller Coaster Rides (Would You Ride?)"],[28,50397,"Ranking Haaland, Yamal & Mbappé's Funniest AI Football Parodies (Wait for )"],[29,88472,"Ranking The Funniest HUSS HUSS HUSS Moments (Part 2)"],[30,44774,"Ranking The Funniest Couple Moments (Jasmin & James vs Cadel & Mia)"],[31,28430,"Ranking Colby Martel's Craziest Name Guesses"],[33,137388,"Ranking The Sweetest Baby Love Moments"],[34,3227,"Ranking The Sweetest Baby Love Moments (Part 2)"],[35,11172787,"Ranking Funniest Christmas Gift Reactions"],[36,51338,"Ranking the Funniest Christmas Gift Reactions (Part 2)"],[39,80303,"Ranking First Reactions to Meeting a Newborn"],[41,114320,"Ranking Dads Doing Their Daughters' Trends"],[42,27630,"We Ranked The Funniest Christmas Games Ever"],[43,15739,"Ranking The Funniest VR Fails You Have To See"],[44,13232,"Ranking Wedding Fails Nobody Saw Coming"],[45,39474,"Ranking Baby Reactions To Mom Running Away: Which Is Best?"],[46,40613,"Ranking Hair Fails Nobody Saw Coming"],[47,156631,"Ranking Babies Who Instantly Regretted It"],[48,37210,"Ranking The Cutest Baby Trends: Which one wins?"],[49,33534,"Ranking Kids Who Lost The Fight With Sleep"],[50,987,"Ranking The Most Chaotic Elf On The Shelf Moments"],[50,26827,"Ranking Christmas Games That Went Wrong"],[50,33436,"Ranking The Worst Tattoo Reactions Ever"],[52,6532,"Ranking \"Losing Our Baby Faces Together\" Glow Ups"],[53,35701,"Ranking Winter Fails That Went Too Far"],[54,23000,"Ranking The Best Christmas Gift Reactions"]];
(function chart() {
  const plot = $('.plot'), W = Math.max(300, plot.clientWidth), H = Math.max(270, plot.clientHeight), L = 96, R = 14, T = 22, B = 30, SMALL = 175e3, BIG = 11.9e6;
  const say = $('.chart .after'), more = $('.chart .do'), ground = say.textContent = say.textContent.replace('46 stars.', `46 stars. ${touch ? 'Tap' : 'Point at'} one to see its video.`);
  const x = d => L + 8 + d / 54 * (W - L - R - 16);
  let max = SMALL, big = false;
  const y = v => H - B - v / max * (H - T - B);
  const steps = [[5e4, '50 thousand'], [1e5, '100 thousand'], [15e4, '150 thousand'], [5e6, '5 million'], [1e7, '10 million']];
  plot.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><line x1="${L}" x2="${W}" y1="${H - B}" y2="${H - B}"/>`
    + steps.map(([, t]) => `<g><line x1="${L}" x2="${W}"/><text x="${L - 10}" dy="4" text-anchor="end">${t}</text></g>`).join('')
    + `<text x="${x(0)}" y="${H - 6}" text-anchor="middle">31 October</text><text x="${x(54)}" y="${H - 6}" text-anchor="end">24 December</text>`
    + SHORTS.map(([d, v]) => `<circle cx="${x(d).toFixed(1)}" r="${v > 1e6 ? 6 : 3.6 + Math.sqrt(v) / 170}" class="${v > 1e6 ? 'hit' : ''}" style="--d:${d}"/>`).join('')
    + SHORTS.filter(s => s[1] > 1e6).map(([d, v]) => `<text class="top" x="${x(d) + 12}">${(v / 1e6).toFixed(1)} million</text>`).join('') + '</svg><p class="tip" hidden></p>';
  const dots = $$('circle', plot), tops = $$('.top', plot), rows = $$('g', plot), hits = SHORTS.filter(s => s[1] > 1e6), tip = $('.tip', plot);
  function draw() {
    dots.forEach((c, i) => { c.setAttribute('cy', y(SHORTS[i][1])); c.style.visibility = y(SHORTS[i][1]) < T - 14 ? 'hidden' : ''; });
    tops.forEach((t, i) => { t.setAttribute('y', y(hits[i][1]) + 5); t.style.opacity = max > 9e6 ? 1 : 0; });
    rows.forEach((g, i) => { const at = y(steps[i][0]); g.setAttribute('transform', `translate(0 ${at})`); g.style.opacity = at > T - 8 && (i > 2 || max < 6e5) ? 1 : 0; });
  }
  draw();
  new IntersectionObserver((seen, eye) => { if (seen[0].isIntersecting) { plot.classList.add('out'); eye.disconnect(); } }, { threshold: 0.4 }).observe(plot);
  more.onclick = () => {
    big = !big;
    tip.hidden = true;
    const from = Math.log(max), to = Math.log(big ? BIG : SMALL), t0 = performance.now();
    (function zoom(t) {
      const k = calm ? 1 : Math.min(1, Math.max(0, t - t0) / 1500), e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
      max = Math.exp(from + (to - from) * e);
      draw();
      if (k < 1) requestAnimationFrame(zoom);
    })(t0);
    more.textContent = big ? 'Back to the 46' : 'Look higher';
    say.textContent = big ? 'From up here, the other 46 lie on the ground.' : ground;
  };
  plot.onpointerdown = plot.onpointermove = e => {
    const box = plot.getBoundingClientRect(), k = W / box.width, px = (e.clientX - box.left) * k, py = (e.clientY - box.top) * k;
    let best = -1, far = e.pointerType === 'mouse' ? 26 : 44;
    SHORTS.forEach(([d, v], i) => { const g = Math.hypot(x(d) - px, y(v) - py); if (g < far && y(v) > T - 14) { far = g; best = i; } });
    dots.forEach((c, i) => c.classList.toggle('this', i === best));
    tip.hidden = best < 0;
    if (best < 0) return;
    const [d, v, title] = SHORTS[best], left = x(d) / k;
    tip.textContent = title;
    tip.prepend(Object.assign(document.createElement('b'), { textContent: v.toLocaleString('en') + ' views' }));
    const from = left > box.width / 2 ? left - tip.offsetWidth : left;   // beside the star, but never off the screen
    tip.style.transform = `translate(${Math.max(0, Math.min(from, box.width - tip.offsetWidth))}px, ${y(v) / k - 14}px) translateY(-100%)`;
  };
  plot.onpointerleave = e => { if (e.pointerType !== 'mouse') return; tip.hidden = true; dots.forEach(c => c.classList.remove('this')); };
})();

/* A short introduction, ready to pass on */
$('.copy button').onclick = async () => {
  const text = $('.bio');
  try {
    await navigator.clipboard.writeText(`${text.textContent}\n${$('link[rel=canonical]').href}`);
    $('.copy .after').textContent = 'Copied, with the link to this page.';
  } catch {
    getSelection().selectAllChildren(text);
    $('.copy .after').textContent = 'It’s selected now, so you can copy it.';
  }
};

/* The end of the night: how long were you here, or away? */
const minutes = n => `${n} minute${n > 1 ? 's' : ''}`;
function stay() {
  const m = Math.round(performance.now() / 6e4);
  if (m) $('.stay').textContent = `You’ve been here for ${minutes(m)}. ${m > 4 ? 'LabForge needs less than five for its first output. ' : ''}If you have work that should get done while you’re away, write to me.`;
}
let left = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return left = Date.now();
  if (now === 'town') roll(shots.town, 5000);   // phones stop videos in the background
  const m = Math.round((Date.now() - left) / 6e4), back = $('.back');
  if (!m) return;
  back.textContent = `You were away for ${minutes(m)}. The town managed fine.`;
  back.classList.add('on');
  setTimeout(() => back.classList.remove('on'), 7000);
});
