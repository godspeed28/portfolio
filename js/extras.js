/* ===== extras.js: fitur tambahan per tema =====
   Dimuat setelah efffects.js. Berdiri sendiri; membaca tema dari <html data-theme>.
   Isi: favicon+judul tab, napas Vader, kursor lightsaber, horizon latar,
        toast transmisi, easter egg, swipe halaman. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);

  const INFO = {
    vader: { name: "Vader", rgb: "229,48,63" },
    luke:  { name: "Luke",  rgb: "61,220,74" },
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
  /* ---------- 8. Easter egg: hujan meteor ---------- */
  const FORCE_MSG = {
    vader: "Your focus is... impressive.",
    luke: "Did you feel that? The Force is with you.",
  };

  function shower() {
    say(FORCE_MSG[cur()]);
    if (reduce || !window.spawnMeteor) return;
    let d = 0;
    for (let i = 0; i < 26; i++) { d += rand(60, 220); setTimeout(window.spawnMeteor, d); }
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

  /* ---------- 9. Swipe kiri/kanan untuk pindah halaman (layar sentuh) ---------- */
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
      if (e.touches.length !== 1 || document.querySelector("dialog[open]") || blocked(e.target)) { track = false; return; }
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

    // petunjuk sekali per sesi
    try { if (sessionStorage.getItem("swipeHint")) return; sessionStorage.setItem("swipeHint", "1"); } catch (e) {}
    setTimeout(() => say("Swipe left or right to switch pages.", "Tip"), 2200);
  })();
})();