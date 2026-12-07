/* miraduo · Flagship Homepage v19 — Dynamic Island × ColorOS Fluid Cloud Interactions */
(function () {
  const hd = document.getElementById('hd');
  const islandThumb = document.getElementById('island-thumb');
  const islandStatus = document.getElementById('island-status');
  const fluidCloud = document.getElementById('fluid-cloud');
  const nav = document.getElementById('hd-nav');
  const glider = document.getElementById('nav-glider');
  const navLinks = nav ? Array.from(nav.querySelectorAll('a')) : [];

  // Hero scenes & synced Fluid Cloud preview thumbnails/labels
  const SCENES = ['FILM 03', 'FILM 04', 'FILM CITY', 'FILM DUSK', 'FILM 05'];
  const CLOUD_SCENES = [
    { label: '实拍片场 · 01', thumb: './assets/site-original/lipstick-reference-poster.jpg' },
    { label: '高定大片 · 02', thumb: './assets/site-original/floating-outfit-showcase-20261106-poster.jpg' },
    { label: '街头日光 · 03', thumb: './assets/site-original/still-city-original.png' },
    { label: '暮色光影 · 04', thumb: './assets/site-original/still-dusk-original.png' },
    { label: '片场纪实 · 05', thumb: './assets/site-original/work-01.png' }
  ];
  const HEADLINES = [
    { a: '为视觉内容', b: '而焦虑？' },
    { a: '你的 AI ', b: '赚不了钱吗？' },
    { a: '想把灵感', b: '直接变成钱？' }
  ];

  const layers = Array.from(document.querySelectorAll('#hero-media [data-scene]'));
  const bars = Array.from(document.querySelectorAll('#hero-bars [data-go]'));
  const noEl = document.getElementById('hero-bg-no');
  const nameEl = document.getElementById('hero-bg-name');
  const h1 = document.getElementById('hero-h1');
  const prog = document.getElementById('hero-progress');
  let cur = 0;
  let timer = null;
  let activeSecLabel = '';

  function setCloudStatus(text, thumbUrl) {
    if (!islandStatus) return;
    if (islandStatus.textContent !== text) {
      islandStatus.style.opacity = '0';
      islandStatus.style.transform = 'translateY(4px)';
      setTimeout(() => {
        islandStatus.textContent = text;
        islandStatus.style.opacity = '1';
        islandStatus.style.transform = 'none';
      }, 150);
    }
    if (thumbUrl && islandThumb && !islandThumb.src.endsWith(thumbUrl.replace('./', ''))) {
      islandThumb.src = thumbUrl;
    }
  }

  function go(i) {
    cur = (i + layers.length) % layers.length;
    layers.forEach((el, idx) => {
      const on = idx === cur;
      el.classList.toggle('is-off', !on);
      if (el.tagName === 'VIDEO') {
        if (on) { el.preload = 'auto'; el.play().catch(() => {}); } else { el.pause(); }
      }
    });
    bars.forEach((b, idx) => b.classList.toggle('is-active', idx === cur));
    if (noEl) noEl.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(layers.length).padStart(2, '0');
    if (nameEl) nameEl.textContent = SCENES[cur];
    if (prog) { prog.classList.remove('run'); void prog.offsetWidth; prog.classList.add('run'); }

    if (!activeSecLabel && CLOUD_SCENES[cur]) {
      setCloudStatus(CLOUD_SCENES[cur].label, CLOUD_SCENES[cur].thumb);
    }

    if (h1) {
      h1.style.opacity = '0';
      h1.style.transform = 'translateY(10px)';
      setTimeout(() => {
        const item = HEADLINES[cur % HEADLINES.length];
        h1.innerHTML = `<span class="h1-silver">${item.a}</span><span class="h1-pink">${item.b}</span>`;
        h1.style.opacity = '1';
        h1.style.transform = 'none';
      }, 380);
    }
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(cur + 1), 7000);
  }

  bars.forEach((b) => b.addEventListener('click', () => { go(Number(b.dataset.go)); restart(); }));
  if (fluidCloud) {
    fluidCloud.addEventListener('click', () => {
      if (window.scrollY > window.innerHeight * 0.6) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        go(cur + 1);
        restart();
      }
    });
  }
  if (CLOUD_SCENES[0] && islandThumb) islandThumb.src = CLOUD_SCENES[0].thumb;
  if (prog) requestAnimationFrame(() => prog.classList.add('run'));
  restart();

  // ColorOS Fluid-Droplet Gliding Nav Pill
  function moveGlider(link) {
    if (!glider || !link) {
      if (glider) glider.style.opacity = '0';
      return;
    }
    glider.style.width = link.offsetWidth + 'px';
    glider.style.transform = `translateX(${link.offsetLeft}px)`;
    glider.style.opacity = '1';
  }

  let pinnedLink = null;
  navLinks.forEach((a) => {
    a.addEventListener('mouseenter', () => moveGlider(a));
  });
  if (nav) {
    nav.addEventListener('mouseleave', () => moveGlider(pinnedLink));
  }

  // Scroll-driven Dynamic Island condensing + Fluid Cloud live section morphing
  const SEC_META = [
    { id: 'about',    label: '核心定位 · 07业务', thumb: './assets/site-original/still-city-original.png' },
    { id: 'services', label: '四大能力 · 分镜引擎', thumb: './assets/site-original/lipstick-reference-poster.jpg' },
    { id: 'works',    label: '原片作品 · 100%原色', thumb: './assets/site-original/work-01.png' },
    { id: 'identity', label: '品牌识别 · 重银粉棱', thumb: './assets/site-original/still-dusk-original.png' }
  ];

  const onScroll = () => {
    const y = window.scrollY;
    if (hd) hd.classList.toggle('is-shrunk', y > 48);

    let matched = null;
    const mid = y + window.innerHeight * 0.36;
    for (const s of SEC_META) {
      const el = document.getElementById(s.id);
      if (el && mid >= el.offsetTop && mid < el.offsetTop + el.offsetHeight) {
        matched = s;
        break;
      }
    }

    if (matched) {
      activeSecLabel = matched.label;
      setCloudStatus(matched.label, matched.thumb);
      pinnedLink = navLinks.find((a) => a.dataset.sec === matched.id) || null;
      navLinks.forEach((a) => a.classList.toggle('is-cur', a === pinnedLink));
      moveGlider(pinnedLink);
    } else if (y < window.innerHeight * 0.55) {
      activeSecLabel = '';
      if (CLOUD_SCENES[cur]) setCloudStatus(CLOUD_SCENES[cur].label, CLOUD_SCENES[cur].thumb);
      pinnedLink = null;
      navLinks.forEach((a) => a.classList.remove('is-cur'));
      moveGlider(null);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.14 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  // Chinese Geometric Display Font Live Switcher
  document.querySelectorAll('[data-set-cnfont]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.setCnfont;
      if (f === 'shuhei') document.documentElement.removeAttribute('data-cn-font');
      else document.documentElement.setAttribute('data-cn-font', f);
      document.querySelectorAll('[data-set-cnfont]').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });
})();
