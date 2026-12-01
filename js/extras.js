/* ===== extras.js: fitur tambahan per tema =====
   Dimuat setelah efffects.js. Berdiri sendiri; membaca tema dari <html data-theme>.
   Isi: favicon+judul tab, napas Vader, kursor lightsaber, horizon latar,
        transmisi per halaman, easter egg, intro crawl. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);

  const INFO = {
    vader: { name: "Vader", rgb: "229,48,63" },
    luke:  { name: "Luke",  rgb: "61,220,74" },
    rey:   { name: "Rey",   rgb: "255,210,63" },
    ben:   { name: "Ben",   rgb: "79,179,217" },
  };
  const THEMES = Object.keys(INFO);
  const cur = () => (INFO[root.dataset.theme] ? root.dataset.theme : "vader");

  /* ---------- 1. Judul tab + favicon ---------- */
  const baseTitle = document.title;
  let iconLink = $('link[rel~="icon"]');
  if (!iconLink) { iconLink = document.createElement("link"); iconLink.rel = "icon"; document.head.appendChild(iconLink); }

  function brand(t) {
    document.title = `${baseTitle} · ${INFO[t].name}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#0d0d0d"/><circle cx="16" cy="16" r="9" fill="rgb(${INFO[t].rgb})"/><circle cx="16" cy="16" r="3.5" fill="#fff"/></svg>`;
    iconLink.type = "image/svg+xml";
    iconLink.href = "data:image/svg+xml," + encodeURIComponent(svg);
  }

  const themeBtn = $("#themeBtn");

  function labels(t) {
    if (themeBtn) {
      const next = THEMES[(THEMES.indexOf(t) + 1) % THEMES.length];
      themeBtn.title = `Ganti ke ${INFO[next].name}`;
      themeBtn.setAttribute("aria-label", `Ganti tema ke ${INFO[next].name}`);
    }
  }

  /* ---------- 3. Napas Vader (file MP3, khusus tema Vader) ----------
     Taruh file audio di: audio/vader-breathing.mp3  (ubah BREATH_SRC kalau namanya lain) */
  const BREATH_SRC = "audio/vader-breathing.mp3";
  const BREATH_VOL = 0.5;                 // 0 - 1
  let breathAudio = null, muted = false, unlocked = false, fadeT = 0;
  try { muted = localStorage.getItem("sfx") === "off"; } catch (e) {}

  function getAudio() {
    if (!breathAudio) {
      breathAudio = new Audio();
      breathAudio.src = BREATH_SRC;
      breathAudio.loop = true;
      breathAudio.preload = "none";       // baru diunduh saat mulai diputar
      breathAudio.volume = 0;
    }
    return breathAudio;
  }

  function fadeTo(v, done) {              // naik/turun volume pelan-pelan
    clearInterval(fadeT);
    const a = breathAudio; if (!a) return;
    fadeT = setInterval(() => {
      const d = v - a.volume;
      if (Math.abs(d) < 0.03) { a.volume = v; clearInterval(fadeT); if (done) done(); }
      else a.volume = Math.min(1, Math.max(0, a.volume + Math.sign(d) * 0.03));
    }, 40);
  }

  // Putar selama tema Vader aktif, tidak dimute, dan tab terlihat
  function syncBreath() {
    const on = unlocked && !muted && cur() === "vader" && !document.hidden;
    if (on) {
      const a = getAudio();
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      fadeTo(BREATH_VOL);
    } else if (breathAudio && !breathAudio.paused) {
      fadeTo(0, () => breathAudio.pause());
    }
  }

  // Browser mewajibkan interaksi dulu sebelum audio boleh bunyi
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    removeEventListener("pointerdown", unlock);
    removeEventListener("keydown", unlock);
    syncBreath();
  }
  addEventListener("pointerdown", unlock);
  addEventListener("keydown", unlock);
  document.addEventListener("visibilitychange", syncBreath);

  // tombol mute (hanya tampil di tema Vader)
  if (themeBtn) {
    const sfxBtn = document.createElement("button");
    sfxBtn.id = "sfxBtn"; sfxBtn.type = "button"; sfxBtn.className = "sfx-btn";
    themeBtn.after(sfxBtn);
    const paint = () => {
      sfxBtn.textContent = muted ? "🔇" : "🔊";
      sfxBtn.title = muted ? "Nyalakan napas Vader" : "Matikan napas Vader";
      sfxBtn.setAttribute("aria-label", sfxBtn.title);
      sfxBtn.setAttribute("aria-pressed", String(!muted));
    };
    paint();
    sfxBtn.addEventListener("click", () => {
      muted = !muted;
      try { localStorage.setItem("sfx", muted ? "off" : "on"); } catch (e) {}
      paint(); syncBreath();
    });
  }

  /* ---------- 4. Sinkron URL (?theme=) + reaksi saat tema berganti ---------- */
  let current = cur();
  new MutationObserver(() => {
    const t = cur();
    if (t === current) return;
    current = t;
    brand(t); labels(t); syncBreath();
    try {
      const u = new URL(location.href);
      u.searchParams.set("theme", t);
      history.replaceState(history.state, "", u);
    } catch (e) {}
  }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  brand(current); labels(current);

  /* ---------- 5. Horizon latar bawah per tema ---------- */
  const horizon = document.createElement("div");
  horizon.id = "horizon"; horizon.setAttribute("aria-hidden", "true");
  document.body.prepend(horizon);

  /* ---------- 6. Toast "transmisi" ---------- */
  const comm = document.createElement("div");
  comm.className = "comm"; comm.setAttribute("aria-live", "polite");
  comm.innerHTML = '<span class="comm-who"></span><span class="comm-text"></span>';
  document.body.appendChild(comm);
  let typeTimer = 0, hideTimer = 0;

  function say(text, who) {
    clearInterval(typeTimer); clearTimeout(hideTimer);
    const w = $(".comm-who", comm), tx = $(".comm-text", comm);
    w.textContent = who || INFO[cur()].name;
    tx.textContent = "";
    comm.classList.add("show");
    let i = 0;
    typeTimer = setInterval(() => {
      tx.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(typeTimer);
    }, reduce ? 0 : 24);
    if (reduce) tx.textContent = text;
    hideTimer = setTimeout(() => comm.classList.remove("show"), 3200 + text.length * 40);
  }

  /* ---------- 7. Kursor lightsaber (desktop) ---------- */
  if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cv = document.createElement("canvas");
    cv.id = "cursorFx"; cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:9998;pointer-events:none";
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, pts = [], slashes = [], raf = 0;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size(); addEventListener("resize", size);

    // aktif/nonaktif (tersimpan)
    let enabled = true;
    try { enabled = localStorage.getItem("cursorFx") !== "off"; } catch (e) {}
    const curBtn = document.createElement("button");
    curBtn.id = "cursorBtn"; curBtn.type = "button"; curBtn.className = "cursor-btn";
    curBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M18 6 9 15" stroke-width="2.6"/><path d="M8 16 5 19" stroke-width="4.5"/></svg>';
    if (themeBtn) ($("#sfxBtn") || themeBtn).after(curBtn);
    const paintCur = () => {
      curBtn.setAttribute("aria-pressed", String(enabled));
      curBtn.title = enabled ? "Matikan kursor lightsaber" : "Nyalakan kursor lightsaber";
      curBtn.setAttribute("aria-label", curBtn.title);
    };
    paintCur();
    curBtn.addEventListener("click", () => {
      enabled = !enabled;
      try { localStorage.setItem("cursorFx", enabled ? "on" : "off"); } catch (e) {}
      if (!enabled) { pts = []; slashes = []; ctx.clearRect(0, 0, W, H); }
      paintCur();
    });

    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    addEventListener("pointermove", (e) => {
      if (!enabled) return;
      pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (pts.length > 40) pts.shift();
      kick();
    }, { passive: true });
    addEventListener("pointerdown", (e) => {
      if (!enabled) return;
      slashes.push({ x: e.clientX, y: e.clientY, t: performance.now(), a: rand(-0.95, -0.45) });
      kick();
    }, { passive: true });

    function draw() {
      raf = 0;
      const now = performance.now(), c = INFO[cur()].rgb, LIFE = 320, SL = 300;
      ctx.clearRect(0, 0, W, H);
      pts = pts.filter((p) => now - p.t < LIFE);
      slashes = slashes.filter((s) => now - s.t < SL);
      ctx.lineCap = "round";
      ctx.shadowColor = `rgb(${c})`; ctx.shadowBlur = 14;
      for (let i = 1; i < pts.length; i++) {
        const a = 1 - (now - pts[i].t) / LIFE;
        ctx.strokeStyle = `rgba(${c},${a * 0.9})`; ctx.lineWidth = 1 + a * 3;
        ctx.beginPath(); ctx.moveTo(pts[i - 1].x, pts[i - 1].y); ctx.lineTo(pts[i].x, pts[i].y); ctx.stroke();
      }
      for (const s of slashes) {
        const k = (now - s.t) / SL, a = 1 - k, len = 70 + 90 * k;
        const dx = Math.cos(s.a) * len, dy = Math.sin(s.a) * len;
        ctx.shadowBlur = 22; ctx.lineWidth = 2.5;
        ctx.strokeStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath(); ctx.moveTo(s.x - dx, s.y + dy); ctx.lineTo(s.x + dx, s.y - dy); ctx.stroke();
      }
      ctx.shadowBlur = 0;
      if (pts.length || slashes.length) raf = requestAnimationFrame(draw);
    }
  }
/* ---------- 8. Easter egg: meteor (ledakan hanya di mode tertentu) ---------- */
/* ---------- 8. Easter egg: meteor + ledakan (self-contained) ---------- */
function meteor() {
  // --- konfigurasi ledakan per tema ---
  const BURST_CONFIG = {
    vader: { src: "img/gif/explosion-ben.gif",      duration: 5000, half: 60 }, // ~120px
    luke:  { src: "img/gif/explosion-ben.gif", duration: 5000, half: 60 }, // ~100px
    rey:   { src: "img/gif/explosion-ben.gif",  duration: 5000, half: 60 }, // ~110px
    ben:   { src: "img/gif/explosion-ben.gif",  duration: 5000, half: 60 }, // ~140px
  };
  // const DEFAULT_CONFIG = { src: "img/gif/explosion.gif", duration: 5000, half: 60 };

  // ambil konfigurasi sesuai tema aktif saat ini
  const theme = document.documentElement.dataset.theme || "vader";
  const cfg = BURST_CONFIG[theme] || DEFAULT_CONFIG;

  // --- ledakan lokal, khusus easter egg meteor ---
  const burst = (() => {
    const { src: SRC, duration: DURATION, half: BURST_HALF } = cfg;

    const pre = new Image();
    pre.onerror = () => console.warn("GIF ledakan tidak ditemukan:", SRC);
    pre.src = SRC;

    return function burst(x, y) {
      if (reduceMotion.matches) return;
      const img = new Image();
      img.className = "burst-gif";
      img.alt = "";
      img.src = SRC + "?" + Date.now();
      img.style.transform = `translate(${x - BURST_HALF}px, ${y - BURST_HALF}px)`;
      // opsional: sinkronkan ukuran visual dengan half
      // img.style.width = img.style.height = BURST_HALF * 2 + "px";
      document.body.appendChild(img);
      setTimeout(() => img.remove(), DURATION);
    };
  })();

  // --- meteor ---
  const el = document.createElement("div");
  el.className = "meteor";

  const len = rand(120, 220);
  el.style.setProperty("--len", len + "px");
  document.body.appendChild(el);

  const angle = rand(24, 40);
  const rad = angle * Math.PI / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const hx0 = rand(len, innerWidth * 0.9);
  const hy0 = rand(-20, innerHeight * 0.35);

  const dist = Math.max(
    160,
    Math.min(
      rand(400, 800),
      (innerWidth - 20 - hx0) / cos,
      (innerHeight - 20 - hy0) / sin
    )
  );

  const hx1 = hx0 + cos * dist;
  const hy1 = hy0 + sin * dist;

  const duration = rand(800, 1300);

  el.animate(
    [
      { opacity: 0, transform: `translate(${hx0 - len}px, ${hy0 - 1}px) rotate(${angle}deg) scaleX(0.4)` },
      { opacity: 1, offset: 0.12 },
      { opacity: 1, offset: 0.8 },
      { opacity: 0, transform: `translate(${hx1 - len}px, ${hy1 - 1}px) rotate(${angle}deg) scaleX(1)` },
    ],
    { duration, easing: "cubic-bezier(0.4, 0, 0.7, 1)" }
  ).onfinish = () => {
    el.remove();

    const impactX = hx1 + rand(-6, 6);
    const impactY = hy1 + rand(-6, 6);

    setTimeout(() => burst(impactX, impactY), rand(0, 80));
  };
}

  const FORCE_MSG = {
    vader: "Your focus is... impressive.",
    luke: "Did you feel that? The Force is with you.",
    rey: "The Force is calling. Listen.",
    ben: "Let it flow. You are not alone.",
  };

  function shower() {
    say(FORCE_MSG[cur()]);
    if (reduce) return;
    let d = 0;
    for (let i = 0; i < 26; i++) { d += rand(60, 220); setTimeout(meteor, d); }
  }

  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kbuf = [], tbuf = "";
  addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kbuf = [...kbuf, k].slice(-10);
    if (kbuf.length === 10 && KONAMI.every((x, i) => kbuf[i] === x)) { kbuf = []; shower(); }
    if (e.key.length === 1) {
      tbuf = (tbuf + k).slice(-5);
      if (tbuf === "force") { tbuf = ""; shower(); }
    }
  });

  // klik avatar 5x cepat = force choke
  const av = $("#avatarFixed img");
  if (av) {
    let clicks = [];
    av.addEventListener("click", () => {
      const n = performance.now();
      clicks = clicks.filter((t) => n - t < 2000); clicks.push(n);
      if (clicks.length < 5) return;
      clicks = [];
      av.classList.remove("choke"); void av.offsetWidth; av.classList.add("choke");
      setTimeout(() => av.classList.remove("choke"), 1300);
      say(cur() === "vader" ? "I find your lack of focus... disturbing." : "Easy! That's my best side.");
    });
  }

  /* ---------- 9. Intro crawl (sekali per sesi) ---------- */
  // (() => {
  //   if (reduce) return;
  //   try { if (sessionStorage.getItem("intro")) return; sessionStorage.setItem("intro", "1"); } catch (e) {}
  //   const INTRO = {
  //     vader: { title: "The Dark Portfolio", body: [
  //       "The Empire watches over every line of code. In the shadows of the back-end, a lone developer forges systems that obey.",
  //       "Power is built on discipline, and discipline on practice. Few dare to enter this domain.",
  //       "Step forward, traveler, and witness what has been built." ] },
  //     luke: { title: "The Apprentice's Portfolio", body: [
  //       "On a quiet world far from the core, a young developer dreams of building something that matters.",
  //       "Each late night brings a new lesson, each bug a small trial, and every project a little more hope.",
  //       "Come inside, traveler, and see how the journey began." ] },
  //     rey: { title: "The Scavenger's Portfolio", body: [
  //       "Among the wrecks of forgotten machines, a determined developer learned to build from scrap and stubbornness.",
  //       "No one handed over the tools. Every skill was earned by taking things apart and putting them back together.",
  //       "Welcome, traveler. Come in out of the sand." ] },
  //     ben: { title: "The Redeemed Portfolio", body: [
  //       "After long years in the dark, a developer found the way back to the light, one honest commit at a time.",
  //       "The past still weighs on every line, yet it taught what matters most: keep building, keep going.",
  //       "Welcome, traveler. I'm glad you came." ] },
  //   };
  //   const d = INTRO[cur()];
  //   const el = document.createElement("div");
  //   el.id = "intro";
  //   el.innerHTML =
  //     '<div class="intro-start">A long time ago in a portfolio far, far away....</div>' +
  //     '<div class="intro-stage"><div class="intro-crawl"><h2 class="star-wars">' + d.title + "</h2>" +
  //     d.body.map((p) => "<p>" + p + "</p>").join("") + "</div></div>" +
  //     '<button type="button" class="intro-skip">Skip ›</button>';
  //   document.body.appendChild(el);

  //   let closed = false;
  //   const key = (e) => { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") close(); };
  //   function close() {
  //     if (closed) return;
  //     closed = true;
  //     removeEventListener("keydown", key);
  //     el.classList.add("out");
  //     setTimeout(() => el.remove(), 700);
  //   }
  //   addEventListener("keydown", key);
  //   el.addEventListener("click", close);
  //   setTimeout(close, 24000);
  // })();
  /* ---------- 10. Toast saat Download CV ---------- */

  /* ---------- 11. Swipe kiri/kanan untuk pindah halaman (layar sentuh) ---------- */
  (() => {
    if (!matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    const links = $$("#nav .nav-link");
    const order = links.map((a) => a.getAttribute("href").slice(1));
    const activeId = () => (($("main > section.active") || {}).id);
    let sx = 0, sy = 0, st = 0, track = false;

    // jangan swipe saat menyentuh form, atau area yang bisa digeser menyamping
    const hscroll = (el) => {
      for (; el && el !== document.body; el = el.parentElement) {
        if (el.scrollWidth > el.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) return true;
      }
      return false;
    };
    const blocked = (el) => el.closest("input, textarea, select, dialog, [contenteditable]") || hscroll(el);

    addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || $("#intro") || document.querySelector("dialog[open]") || blocked(e.target)) { track = false; return; }
      const t = e.touches[0];
      sx = t.clientX; sy = t.clientY; st = Date.now(); track = true;
    }, { passive: true });

    addEventListener("touchend", (e) => {
      if (!track) return;
      track = false;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - st > 700 || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
      const i = order.indexOf(activeId());
      const next = i + (dx < 0 ? 1 : -1);            // geser kiri = halaman berikutnya
      if (i < 0 || next < 0 || next >= links.length) return;
      links[next].click();                            // pakai navigasi yang sudah ada
    }, { passive: true });

    // petunjuk sekali per sesi, setelah intro selesai
    try { if (sessionStorage.getItem("swipeHint")) return; } catch (e) {}
    const wait = setInterval(() => {
      if ($("#intro")) return;
      clearInterval(wait);
      try { sessionStorage.setItem("swipeHint", "1"); } catch (e) {}
      setTimeout(() => say("Swipe left or right to switch pages.", "Tip"), 1200);
    }, 1000);
  })();
})();