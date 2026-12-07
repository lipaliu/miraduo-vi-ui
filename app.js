/* ==========================================================================
   miraduo · Final Production Website Interactive Controller
   ========================================================================== */

const WORKS = [
  {
    id: 'silver-tide',
    title: '街头态度 · 原站时尚大片封面',
    category: '品牌广告投放',
    ratio: '9:16',
    goal: '品牌广告投放与种草转化',
    image: './assets/site-original/still-city-original.png',
    desc: '直接调用原生产网站真实街头时尚大片，保留 100% 原始影调与人物质感，适用于品牌主投大片。',
    shots: [
      '镜头 01：城市街角自然天光，主角群像缓步定格建立时尚张力。',
      '镜头 02：中景切入服装与表情细节，停留 1.5 秒锁定视线。',
      '镜头 03：衔接高对比电光赛博玫转化行动条，引导点击了解。',
      '镜头 04：片尾定帧，粉银赛博 3D miraduo 字标停留 1.4 秒。'
    ]
  },
  {
    id: 'rose-flacon',
    title: '美妆口红 · 原站短视频带货成片',
    category: '短视频带货',
    ratio: '3:4',
    goal: '高点击率商品种草带货',
    image: './assets/site-original/lipstick-reference-poster.jpg',
    desc: '直接调用原生产网站真实美妆带货爆款素材，前 3 秒锁定质地高光与加购意愿。',
    shots: [
      '镜头 01：特写产品外观与色号质感，直接抛出痛点钩子。',
      '镜头 02：真人上妆与近景对比，100% 保留真实肤色与口红原色。',
      '镜头 03：展示核心卖点与购物车转化引导。'
    ]
  },
  {
    id: 'dusk-window',
    title: '白蛇 / 夏日 / 赴约 · 原站 AI 精品剧',
    category: 'AI 精品剧',
    ratio: '9:16',
    goal: '短剧付费解锁与招商定制',
    image: './assets/site-original/work-01.png',
    desc: '直接调用原生产网站真实 AI 精品剧封面，电影级构图与角色跨镜头一致性。',
    shots: [
      '镜头 01：云雾山水全景开场，奠定电影级史诗基调。',
      '镜头 02：中景切入主角情绪对峙，强化剧情悬念。',
      '镜头 03：节奏收束，留出下一集付费解锁钩子。'
    ]
  },
  {
    id: 'chrome-muse',
    title: '暮色氛围 · 原站虚拟人 / IP 封面',
    category: '虚拟人 IP',
    ratio: '3:4',
    goal: '数字时尚虚拟人商业代言',
    image: './assets/site-original/still-dusk-original.png',
    desc: '直接调用原生产网站真实暮色封面素材，自然电影颗粒与氛围光影，全天候承接品牌口播与大片矩阵。',
    shots: [
      '镜头 01：暮色蓝调天光下，主角自然互动营造强氛围感。',
      '镜头 02：近景表情与穿搭细节展示，零粉色滤镜干扰原色。',
      '镜头 03：平滑切入品牌口播与商品转化入口。'
    ]
  }
];

const HERO_SCENES = [
  { key: 'day', label: '粉沙日潮', video: '', img: './assets/shore-day.jpg', fallback: './assets/f30-tide.jpg', thumb: './assets/shore-day.jpg' },
  { key: 'night', label: '夜潮水银', video: '', img: './assets/shore-night.jpg', fallback: './assets/shore-night.jpg', thumb: './assets/shore-night.jpg' },
  { key: 'cinema', label: '原站街头视频', video: './assets/site-original/film-city-original.mp4', img: './assets/site-original/still-city-original.png', fallback: './assets/shore-day.jpg', thumb: './assets/site-original/still-city-original.png' },
  { key: 'hybrid', label: '原站暮色视频', video: './assets/site-original/film-dusk-original.mp4', img: './assets/site-original/still-dusk-original.png', fallback: './assets/shore-night.jpg', thumb: './assets/site-original/still-dusk-original.png' }
];

const HEADLINES = [
  '为视觉内容而焦虑？',
  '你的 AI 赚不了钱吗？',
  '想把灵感直接变成钱？'
];

const VIRTUAL_SCENES = [
  { id: 'muse', label: '街头实拍', img: './assets/site-original/still-city-original.png', desc: '原网站真实街头封面 · 突出自然日光与时尚表现力，适合服饰/美妆口播。' },
  { id: 'coast', label: '暮色蓝调', img: './assets/site-original/still-dusk-original.png', desc: '原网站真实暮色封面 · 电影感蓝调晚霞，适合品牌形象片与氛围感大片。' },
  { id: 'dusk', label: '精品剧场', img: './assets/site-original/work-02.png', desc: '原网站真实精品剧剧照 · 情绪张力十足，适合剧情类 IP 账号持续连载。' }
];

const STORAGE_KEY = 'miraduo_final_web_drafts_v1';
let drafts = {};
try { drafts = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { drafts = {}; }

let activeWork = WORKS[0];
let activeRatio = activeWork.ratio;
let activeCat = '全部';
let modalWork = WORKS[0];

// ---------- Toast ----------
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2500);
}

// ---------- Ripple ----------
document.addEventListener('pointerdown', (e) => {
  const target = e.target.closest('.btn, .hero-cta-pill, .sculpt-card');
  if (!target) return;
  const r = target.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'ripple';
  const d = Math.max(r.width, r.height);
  s.style.width = s.style.height = d + 'px';
  s.style.left = (e.clientX - r.left) + 'px';
  s.style.top = (e.clientY - r.top) + 'px';
  target.appendChild(s);
  setTimeout(() => s.remove(), 500);
});

// ---------- Theme Mode (Day Shore Light / Night Tide Dark) ----------
const topBar = document.getElementById('top-chrome-bar');
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  topBar.dataset.barLight = String(mode === 'light');
  document.querySelectorAll('[data-set-theme]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.setTheme === mode);
  });
}

document.querySelectorAll('[data-set-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setTheme(btn.dataset.setTheme);
    showToast(btn.dataset.setTheme === 'light' ? '已切换：日潮粉沙浅色外观' : '已切换：夜潮镜银深色外观');
  });
});

window.addEventListener('scroll', () => {
  topBar.classList.toggle('is-scrolled', window.scrollY > window.innerHeight * 0.72);
}, { passive: true });

// ---------- Band 1: Hero Cycling Headlines & Scene Switcher ----------
let hIdx = 0;
const heroH1 = document.getElementById('hero-h1');
setInterval(() => {
  hIdx = (hIdx + 1) % HEADLINES.length;
  heroH1.style.opacity = '0';
  heroH1.style.transform = 'translateY(8px)';
  setTimeout(() => {
    heroH1.textContent = HEADLINES[hIdx];
    heroH1.style.opacity = '1';
    heroH1.style.transform = 'translateY(0)';
  }, 260);
}, 3800);

const heroBg = document.getElementById('hero-bg-layer');
const heroVideo = document.getElementById('hero-video');
const topPillThumb = document.getElementById('top-pill-thumb');
const topPillLabel = document.getElementById('top-pill-label');

function setHeroScene(key) {
  const sc = HERO_SCENES.find((s) => s.key === key) || HERO_SCENES[0];
  heroBg.style.backgroundImage = `url('${sc.img}'), url('${sc.fallback}')`;
  if (heroVideo) {
    if (sc.video) {
      heroVideo.style.opacity = '1';
      heroVideo.poster = sc.img;
      if (heroVideo.getAttribute('src') !== sc.video) {
        heroVideo.setAttribute('src', sc.video);
        heroVideo.load();
      }
      heroVideo.play().catch(() => {});
    } else {
      heroVideo.pause();
      heroVideo.style.opacity = '0';
    }
  }
  topPillThumb.src = sc.thumb;
  topPillLabel.textContent = sc.label;
  document.querySelectorAll('[data-hero-scene]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.heroScene === key);
  });
}

document.querySelectorAll('[data-hero-scene]').forEach((b) => {
  b.addEventListener('click', () => setHeroScene(b.dataset.heroScene));
});
setHeroScene('day');

// Subtle Ambient Hero Silver Shimmer Canvas
(function initHeroAmbient() {
  const c = document.getElementById('hero-ambient-canvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  const specks = Array.from({ length: 32 }, () => ({
    x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 1.8, p: Math.random() * 6.28, s: 0.01 + Math.random() * 0.018
  }));
  function resize() {
    const r = c.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = r.width * dpr; c.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);
  function loop() {
    const r = c.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);
    for (const sp of specks) {
      sp.p += sp.s;
      const a = (Math.sin(sp.p) * 0.5 + 0.5) * 0.55;
      ctx.fillStyle = `rgba(255,250,255,${a})`;
      ctx.beginPath();
      ctx.arc(sp.x * r.width, sp.y * r.height, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

// ---------- Band 3: F29 Authentic Wordmark 3D Tilt + Silver-Pink Particles ----------
(function initF29Signature() {
  const zone = document.getElementById('sig-wordmark-zone');
  const img = document.getElementById('sig-wordmark-img');
  const canvas = document.getElementById('sig-particles');
  const bg = document.getElementById('sig-stage-bg');
  const ctx = canvas.getContext('2d');
  let pts = [], running = false;

  document.querySelectorAll('[data-sand-tex]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-sand-tex]').forEach((x) => x.classList.toggle('is-active', x === b));
      bg.className = `sig-stage-bg s-${b.dataset.sandTex}`;
    });
  });

  zone.addEventListener('pointermove', (e) => {
    const r = zone.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    img.style.transform = `rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg) scale(1.02)`;
    document.documentElement.style.setProperty('--chrome-angle', `${Math.round(131 + nx * 110)}deg`);
  });
  zone.addEventListener('pointerleave', () => { img.style.transform = 'none'; });

  function burst() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = r.width / 2, cy = r.height / 2;
    pts = Array.from({ length: 42 }, () => {
      const ox = cx + (Math.random() - 0.5) * r.width * 0.65;
      const oy = cy + (Math.random() - 0.5) * r.height * 0.28;
      const ang = Math.random() * Math.PI * 2;
      const dist = 36 + Math.random() * 82;
      return {
        ox, oy, tx: ox + Math.cos(ang) * dist, ty: oy + Math.sin(ang) * dist,
        rad: 2 + Math.random() * 3.8, silver: Math.random() > 0.42, start: performance.now(), dur: 760 + Math.random() * 200
      };
    });
    if (!running) { running = true; requestAnimationFrame(step); }
  }

  function step(now) {
    const r = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);
    let alive = 0;
    for (const p of pts) {
      const t = Math.min((now - p.start) / p.dur, 1);
      if (t < 1) alive++;
      const out = 1 - Math.pow(1 - Math.min(t / 0.44, 1), 3);
      const back = t > 0.44 ? Math.pow((t - 0.44) / 0.56, 2) : 0;
      const f = t <= 0.44 ? out : 1 - back;
      const x = p.ox + (p.tx - p.ox) * f;
      const y = p.oy + (p.ty - p.oy) * f;
      const a = t < 0.86 ? 0.96 : (1 - t) / 0.14;
      const g = ctx.createRadialGradient(x - 1, y - 1, 0.2, x, y, p.rad * 1.7);
      if (p.silver) {
        g.addColorStop(0, `rgba(255,255,255,${a})`);
        g.addColorStop(0.55, `rgba(212,220,229,${a * 0.85})`);
        g.addColorStop(1, 'rgba(88,99,111,0)');
      } else {
        g.addColorStop(0, `rgba(255,238,247,${a})`);
        g.addColorStop(0.55, `rgba(234,129,179,${a * 0.9})`);
        g.addColorStop(1, 'rgba(148,61,103,0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, p.rad * 1.7, 0, Math.PI * 2); ctx.fill();
    }
    if (alive > 0) requestAnimationFrame(step);
    else { running = false; ctx.clearRect(0, 0, r.width, r.height); }
  }

  zone.addEventListener('click', burst);
  document.getElementById('replay-particles-btn').addEventListener('click', burst);
})();

// ---------- Band 3 Right: Draggable ColorOS Liquid Glass Artistic m Lens ----------
(function initArtMLens() {
  const stage = document.getElementById('lens-stage');
  const droplet = document.getElementById('lens-droplet');
  const coord = document.getElementById('lens-coord');
  let drag = false;

  function place(clientX, clientY) {
    const r = stage.getBoundingClientRect();
    const px = Math.max(12, Math.min(88, ((clientX - r.left) / r.width) * 100));
    const py = Math.max(16, Math.min(84, ((clientY - r.top) / r.height) * 100));
    droplet.style.left = px + '%';
    droplet.style.top = py + '%';
    coord.textContent = `艺术 m 透镜 · X ${Math.round(px)}% · Y ${Math.round(py)}%`;
  }

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    drag = true; stage.setPointerCapture(e.pointerId); place(e.clientX, e.clientY);
  });
  stage.addEventListener('pointermove', (e) => { if (drag) place(e.clientX, e.clientY); });
  stage.addEventListener('pointerup', () => { drag = false; });

  document.querySelectorAll('[data-lens-photo]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-lens-photo]').forEach((x) => x.classList.toggle('is-active', x === b));
      stage.style.backgroundImage = `url('${b.dataset.lensPhoto}')`;
    });
  });
})();

// ---------- Band 4: Real Interactive Storyboard Studio ----------
function getShots(w) { return drafts[w.id]?.shots || [...w.shots]; }

function renderStudio() {
  const shots = getShots(activeWork);
  document.getElementById('st-work-name').textContent = activeWork.title;
  document.getElementById('st-img').src = activeWork.image;
  document.getElementById('st-sub').textContent = shots[0] || '';

  const scr = document.getElementById('studio-screen');
  const map = { '9:16': ['9 / 16', '300px'], '3:4': ['3 / 4', '370px'], '16:9': ['16 / 9', '100%'] };
  const [ar, mw] = map[activeRatio] || ['3 / 4', '370px'];
  scr.style.aspectRatio = ar;
  scr.style.maxWidth = mw;

  document.querySelectorAll('[data-st-ratio]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.stRatio === activeRatio);
  });

  const list = document.getElementById('shot-editor-list');
  list.innerHTML = shots.map((t, i) => `
    <div class="shot-row">
      <div class="shot-idx">0${i + 1}</div>
      <textarea class="shot-input" data-si="${i}" rows="2">${t}</textarea>
    </div>
  `).join('');

  list.querySelectorAll('.shot-input').forEach((ta) => {
    ta.addEventListener('input', () => {
      const idx = Number(ta.dataset.si);
      const arr = getShots(activeWork);
      arr[idx] = ta.value;
      drafts[activeWork.id] = { ratio: activeRatio, shots: arr };
      if (idx === 0) document.getElementById('st-sub').textContent = ta.value;
      document.getElementById('st-save-state').textContent = '编辑中（未保存）';
    });
  });
}

function loadWorkToStudio(w) {
  activeWork = w;
  activeRatio = drafts[w.id]?.ratio || w.ratio;
  renderStudio();
}

function downloadStoryboard(w) {
  const data = {
    brand: 'miraduo',
    concept: 'Pink Sand Beach × Silver Futurism',
    title: w.title,
    category: w.category,
    aspectRatio: drafts[w.id]?.ratio || w.ratio,
    exportedAt: new Date().toISOString(),
    shots: getShots(w).map((d, i) => ({ shot: i + 1, description: d }))
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${w.title}-分镜.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(`已导出「${w.title}-分镜.json」`);
}

document.querySelectorAll('[data-st-ratio]').forEach((b) => {
  b.addEventListener('click', () => {
    activeRatio = b.dataset.stRatio;
    drafts[activeWork.id] = { ratio: activeRatio, shots: getShots(activeWork) };
    renderStudio();
  });
});

document.querySelectorAll('[data-step-tab]').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('[data-step-tab]').forEach((x) => x.classList.toggle('is-active', x === b));
    const idx = Number(b.dataset.stepTab);
    loadWorkToStudio(WORKS[idx % WORKS.length]);
  });
});

document.getElementById('st-add-shot').addEventListener('click', () => {
  const arr = getShots(activeWork);
  arr.push(`镜头 0${arr.length + 1}：补充品牌特写，突出粉沙肌理与冷冽镜银反光。`);
  drafts[activeWork.id] = { ratio: activeRatio, shots: arr };
  renderStudio();
});

document.getElementById('st-save-btn').addEventListener('click', () => {
  drafts[activeWork.id] = { ratio: activeRatio, shots: getShots(activeWork) };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); } catch {}
  document.getElementById('st-save-state').textContent = '草稿已保存在本地 ✓';
  showToast('分镜草稿已保存至浏览器本地');
});

document.getElementById('st-export-btn').addEventListener('click', () => downloadStoryboard(activeWork));
document.getElementById('trio-export-card').addEventListener('click', () => downloadStoryboard(activeWork));

// Play simulation in studio
let playing = false, sec = 0, pTimer;
document.getElementById('st-play-btn').addEventListener('click', (e) => {
  playing = !playing;
  e.target.textContent = playing ? '暂停' : '播放样片';
  if (playing) {
    pTimer = setInterval(() => {
      sec = (sec + 1) % 33;
      document.getElementById('st-tc').textContent = `00:${String(sec).padStart(2, '0')} / 00:32`;
    }, 1000);
  } else clearInterval(pTimer);
});

// ---------- Band 5: Interactive Hybrid Drama Drag Compare Slider ----------
(function initCompareSlider() {
  const box = document.getElementById('compare-box');
  const afterWrap = document.getElementById('compare-after-wrap');
  const divider = document.getElementById('compare-divider');
  let active = false;

  function setPct(clientX) {
    const r = box.getBoundingClientRect();
    const p = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
    afterWrap.style.clipPath = `inset(0 0 0 ${p}%)`;
    divider.style.left = p + '%';
  }
  box.addEventListener('pointerdown', (e) => { active = true; box.setPointerCapture(e.pointerId); setPct(e.clientX); });
  box.addEventListener('pointermove', (e) => { if (active) setPct(e.clientX); });
  box.addEventListener('pointerup', () => { active = false; });
})();

// Virtual IP Scene Switcher
(function initVirtualIP() {
  const img = document.getElementById('vip-img');
  const desc = document.getElementById('vip-desc');
  document.querySelectorAll('[data-vip-scene]').forEach((b) => {
    b.addEventListener('click', () => {
      const found = VIRTUAL_SCENES.find((s) => s.id === b.dataset.vipScene);
      if (!found) return;
      document.querySelectorAll('[data-vip-scene]').forEach((x) => x.classList.toggle('is-active', x === b));
      img.src = found.img;
      desc.textContent = found.desc;
    });
  });
})();

// Steps Drawer Toggle
document.querySelectorAll('[data-toggle-drawer]').forEach((b) => {
  b.addEventListener('click', () => {
    const el = document.getElementById(b.dataset.toggleDrawer);
    const open = el.classList.toggle('is-open');
    b.textContent = open ? '收起创作步骤 −' : '查看创作步骤 +';
  });
});

// Works Gallery + Miu Miu Split Detail Modal
function renderWorks() {
  const grid = document.getElementById('works-grid');
  const items = activeCat === '全部' ? WORKS : WORKS.filter((w) => w.category === activeCat);
  grid.innerHTML = items.map((w) => `
    <article class="work-card" data-open-detail="${w.id}">
      <div class="work-thumb">
        <img src="${w.image}" alt="${w.title}" loading="lazy" />
        <span class="work-badge">${w.category}</span>
      </div>
      <div style="font-size:15px;font-weight:600;">${w.title}</div>
      <div style="font-size:12.5px;color:var(--ink-sub);display:flex;justify-content:space-between;">
        <span>${w.goal}</span><span>${w.ratio}</span>
      </div>
    </article>
  `).join('');
}

document.querySelectorAll('[data-cat-filter]').forEach((b) => {
  b.addEventListener('click', () => {
    activeCat = b.dataset.catFilter;
    document.querySelectorAll('[data-cat-filter]').forEach((x) => x.classList.toggle('is-active', x === b));
    renderWorks();
  });
});

const detailModal = document.getElementById('detail-modal');
function openWorkDetail(w) {
  modalWork = w;
  document.getElementById('dm-img').src = w.image;
  document.getElementById('dm-cat').textContent = w.category;
  document.getElementById('dm-title').textContent = w.title;
  document.getElementById('dm-desc').textContent = w.desc;
  document.getElementById('dm-ratio').textContent = w.ratio;
  document.getElementById('dm-goal').textContent = w.goal;
  detailModal.classList.add('is-open');
}

document.getElementById('works-grid').addEventListener('click', (e) => {
  const c = e.target.closest('[data-open-detail]');
  if (!c) return;
  const found = WORKS.find((w) => w.id === c.dataset.openDetail);
  if (found) openWorkDetail(found);
});
document.getElementById('trio-watch-card').addEventListener('click', () => openWorkDetail(WORKS[0]));

document.getElementById('dm-to-studio').addEventListener('click', () => {
  detailModal.classList.remove('is-open');
  loadWorkToStudio(modalWork);
  document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
  showToast(`已载入「${modalWork.title}」至分镜工作台`);
});

// Login Modal
const loginModal = document.getElementById('login-modal');
document.querySelectorAll('[data-open-login]').forEach((b) => {
  b.addEventListener('click', () => loginModal.classList.add('is-open'));
});
document.querySelectorAll('[data-close-modal]').forEach((b) => {
  b.addEventListener('click', () => {
    loginModal.classList.remove('is-open');
    detailModal.classList.remove('is-open');
  });
});
[loginModal, detailModal].forEach((m) => {
  m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('is-open'); });
});

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  loginModal.classList.remove('is-open');
  document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
  showToast('登录成功 · 欢迎回到 miraduo 分镜工作台');
});

// ---------- Band 6: Interactive Social Network Kit (Avatars + Chat Dialog + Profile Cover) ----------
const AVATARS = [
  { name: '日潮粉沙 · 抛光镜银 m', bg: "url('./assets/shore-day.jpg')", img: './assets/official/m-chrome-light.webp', w: '64%' },
  { name: '夜潮湿沙 · 抛光镜银 m', bg: "url('./assets/shore-night.jpg')", img: './assets/official/m-chrome-dark.webp', w: '64%' },
  { name: 'F30 浪花 · 粉银赛博字标', bg: "url('./assets/f30-tide.jpg')", img: './assets/official/wordmark-cyber-dark.svg', w: '82%' },
  { name: '亮玫瑰渐变 · 纯白艺术 m', bg: 'linear-gradient(145deg,#F7B8D6,#EA81B3 58%,#B8447C)', img: './assets/official/m-white.svg', w: '56%' },
  { name: '极净冷白 · 银粉官方原字标', bg: 'linear-gradient(145deg,#FFFFFF,#EBECF1)', img: './assets/official/wordmark-pink-silver.svg', w: '78%' }
];
let currentAvatar = AVATARS[0];

function applyAvatarAcrossSocial(idx) {
  currentAvatar = AVATARS[idx] || AVATARS[0];
  document.getElementById('av-active-name').textContent = currentAvatar.name;
  ['av-sz-lg', 'av-sz-md', 'av-sz-sm', 'chat-header-av', 'profile-av-overlap'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.background = currentAvatar.bg;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    const im = el.querySelector('img');
    if (im) { im.src = currentAvatar.img; im.style.width = currentAvatar.w; }
  });
  document.querySelectorAll('.sync-chat-av').forEach((el) => {
    el.style.background = currentAvatar.bg;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    const im = el.querySelector('img');
    if (im) { im.src = currentAvatar.img; im.style.width = currentAvatar.w; }
  });
}

document.querySelectorAll('[data-av-id]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-av-id]').forEach((x) => x.classList.toggle('is-active', x === btn));
    applyAvatarAcrossSocial(Number(btn.dataset.avId));
    showToast(`已同步社交头像：${currentAvatar.name}`);
  });
});

document.querySelectorAll('[data-av-shape]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-av-shape]').forEach((x) => x.classList.toggle('is-active', x === btn));
    document.getElementById('social-kit').classList.toggle('is-squircle', btn.dataset.avShape === 'squircle');
  });
});

// Chat Background Switcher
document.querySelectorAll('[data-chat-bg]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-chat-bg]').forEach((x) => x.classList.toggle('is-active', x === btn));
    document.getElementById('chat-stage').className = `chat-stage bg-${btn.dataset.chatBg} chrome bw-2`;
  });
});

// Profile Cover Switcher
document.querySelectorAll('[data-cov-bg]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cov-bg]').forEach((x) => x.classList.toggle('is-active', x === btn));
    document.getElementById('profile-cover').className = `profile-cover cov-${btn.dataset.covBg}`;
  });
});

// Interactive Chat Demo Messages
const chatBox = document.getElementById('chat-messages');
function sendSocialDemoMessage(text) {
  if (!text.trim()) return;
  const userRow = document.createElement('div');
  userRow.className = 'msg-row is-user';
  userRow.innerHTML = `<div class="bubble-user"></div>`;
  userRow.querySelector('.bubble-user').textContent = text;
  chatBox.appendChild(userRow);
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {
    const aiRow = document.createElement('div');
    aiRow.className = 'msg-row';
    aiRow.innerHTML = `
      <div class="msg-av sync-chat-av" style="background:${currentAvatar.bg};background-size:cover;background-position:center;">
        <img src="${currentAvatar.img}" alt="" style="width:${currentAvatar.w};height:auto;" />
      </div>
      <div class="bubble-ai chrome bw-1">
        收到！已按「粉沙滩 × 银色未来感」与你的官方原版字标生成对应视觉方案，可直接应用到社交主页与视频成片。
      </div>
    `;
    chatBox.appendChild(aiRow);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 320);
}

document.querySelectorAll('[data-quick-msg]').forEach((b) => {
  b.addEventListener('click', () => sendSocialDemoMessage(b.dataset.quickMsg));
});

document.getElementById('chat-demo-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const inp = document.getElementById('chat-demo-input');
  sendSocialDemoMessage(inp.value);
  inp.value = '';
});

// Boot
setTheme('light');
renderWorks();
renderStudio();
applyAvatarAcrossSocial(0);
