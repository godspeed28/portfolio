/* ===== effects.js: lightsaber menu =====
   Berdiri sendiri: tidak perlu mengubah script.js.
   Dipasang setelah script.js (butuh .nav-link yang sudah ada). */

const reduceFx = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Lightsaber di menu ---------- */
(() => {
  const ul = document.querySelector("#nav ul");
  if (!ul) return;

  const saber = document.createElement("span");
  saber.className = "saber";
  saber.setAttribute("aria-hidden", "true");
  ul.appendChild(saber);

  const desktop = matchMedia("(min-width: 761px)");
  let first = true;

  function place() {
    const a = ul.querySelector(".nav-link.active");
    if (!a || !desktop.matches) {
      document.documentElement.classList.remove("has-saber");
      return;
    }
    const u = ul.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    if (!r.width) return; // nav sedang disembunyikan
    const pad = parseFloat(getComputedStyle(a).paddingLeft) || 0;

    if (first) saber.style.transition = "none"; // posisi awal tanpa meluncur dari kiri
    saber.style.setProperty("--x", r.left - u.left + pad + "px");
    saber.style.setProperty("--w", r.width - pad * 2 + "px");
    document.documentElement.classList.add("has-saber");
    if (first) {
      saber.offsetWidth; // paksa reflow
      saber.style.transition = "";
      first = false;
    }
  }

  new MutationObserver(place).observe(ul, { attributes: true, attributeFilter: ["class"], subtree: true });
  addEventListener("resize", place);
  desktop.addEventListener("change", place);
  addEventListener("load", place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { first = true; place(); });
  place();
})();

/* ---------- Cincin Skills menyala saat hitungan selesai ---------- */
document.querySelectorAll(".skill .ring").forEach((ring) => {
  const pct = ring.querySelector(".pct");
  if (!pct) return;

  let timer = 0;
  const obs = new MutationObserver(() => {
    clearTimeout(timer);
    // angka berhenti berubah ±150 ms = hitungan selesai
    timer = setTimeout(() => {
      if (!/\d/.test(pct.textContent)) return; // masih "–", data belum datang
      ring.classList.add("done");
      obs.disconnect();
    }, 150);
  });
  obs.observe(pct, { childList: true, characterData: true, subtree: true });
});

/* ---------- Ganti tema: Vader / Luke ---------- */
(() => {
  const THEMES = ["vader", "luke"];
  const COLORS = { vader: "#191414", luke: "#121715" };
  const root = document.documentElement;
  const btn = document.getElementById("themeBtn");
  const label = btn && btn.querySelector(".theme-label");
  const NAMES = { vader: "Vader", luke: "Luke" };
  const swaps = document.querySelectorAll("img[data-vader]");   // avatar + logo header
  const meta = document.querySelector('meta[name="theme-color"]');

  function setImages(t) {
    swaps.forEach((img) => {
      img.src = img.dataset.vader;                 // dasar: Vader (juga jadi cadangan)
      const src = img.dataset[t];
      if (t === "vader" || !src) return;
      const test = new Image();                    // pakai gambar tema hanya kalau file-nya ada
      test.onload = () => { if (root.dataset.theme === t) img.src = src; };
      test.src = src;
    });
  }

  function apply(t, save) {
    if (!THEMES.includes(t)) t = "vader";
    root.dataset.theme = t;
    if (label) label.textContent = NAMES[t];
    if (meta) meta.content = COLORS[t];
    setImages(t);
    if (save) { try { localStorage.setItem("theme", t); } catch (e) {} }
  }

  apply(root.dataset.theme, false);
  let busy = false;

  function wipe(next) {
    busy = true;

    // Browser modern: crossfade halaman lama ke baru
    if (document.startViewTransition) {
      document.startViewTransition(() => apply(next, true))
        .finished.finally(() => { busy = false; });
      return;
    }

    // Cadangan: fade veil
    const DUR = 250;
    const veil = document.createElement("div");
    veil.className = "theme-veil";
    veil.style.background = COLORS[next];
    veil.style.opacity = "0";
    document.body.append(veil);

    veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: DUR, easing: "ease", fill: "forwards" });
    setTimeout(() => {
      apply(next, true);
      veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DUR, easing: "ease", fill: "forwards" })
        .onfinish = () => { veil.remove(); busy = false; };
    }, DUR);
  }

  // klik = pindah ke tema berikutnya (Vader ⇄ Luke)
  if (btn) btn.addEventListener("click", () => {
    if (busy) return;
    const next = THEMES[(THEMES.indexOf(root.dataset.theme) + 1) % THEMES.length];
    if (reduceFx) apply(next, true); else wipe(next);
  });
})();


/* ---------- Partikel latar per tema ----------
   Vader: abu merah jatuh | Luke: bolt blaster hijau + debu melayang */
(() => {
  if (reduceFx) return;
  const root = document.documentElement;
  const cv = document.createElement("canvas");
  cv.id = "fxCanvas";
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");

  let W = 0, H = 0;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener("resize", size);

  const rand = (a, b) => a + Math.random() * (b - a);
  const RGB = { vader: "229,48,63", luke: "61,220,74" };
  const COUNT = { vader: 50, luke: 22 };

  let theme = "vader", parts = [], fade = 0, t = 0;

  function spawn(p, init) {
    if (theme === "vader") {                       // abu/bara jatuh pelan
      p.x = rand(0, W); p.y = init ? rand(0, H) : -10;
      p.vx = rand(-6, 6); p.vy = rand(18, 45);
      p.r = rand(0.7, 2); p.a = rand(0.25, 0.7); p.ph = rand(0, 6.28);
    } else if (p.i < 4) {                          // luke: bolt blaster (muncul sesekali)
      p.kind = "bolt"; p.on = false; p.wait = init ? rand(0, 3) : rand(1.5, 4.5);
    } else {                                       // luke: debu hijau melayang
      p.kind = "dust"; p.x = rand(0, W); p.y = init ? rand(0, H) : H + 10;
      p.vx = rand(-5, 5); p.vy = -rand(6, 20);
      p.r = rand(0.6, 1.5); p.a = rand(0.15, 0.4); p.ph = rand(0, 6.28);
    }
  }

  function reset() {
    theme = root.dataset.theme in RGB ? root.dataset.theme : "vader";
    const k = Math.min(1, W / 1100 + 0.4);        // lebih sedikit di layar kecil
    parts = Array.from({ length: Math.round(COUNT[theme] * k) }, (_, i) => {
      const p = { i }; spawn(p, true); return p;
    });
    fade = 0;
  }

  function update(p, dt) {
    if (theme === "vader") {
      p.x += p.vx * dt + Math.sin(t + p.ph) * 0.15; p.y += p.vy * dt;
      if (p.y > H + 10) spawn(p, false);
    } else if (p.kind === "bolt") {
      if (!p.on) {
        p.wait -= dt;
        if (p.wait <= 0) {
          const ang = rand(15, 35) * Math.PI / 180;
          p.on = true; p.x = rand(-100, W * 0.6); p.y = rand(-40, H * 0.4);
          p.vx = Math.cos(ang) * 900; p.vy = Math.sin(ang) * 900;
          p.len = rand(50, 90);
        }
      } else {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x - p.len > W || p.y - p.len > H) { p.on = false; p.wait = rand(1.5, 4.5); }
      }
    } else {                                       // dust
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y < -10) spawn(p, false);
    }
  }

  function draw(p) {
    const rgb = RGB[theme];
    if (theme === "vader") {
      const a = p.a * (0.6 + 0.4 * Math.sin(t * 2 + p.ph));
      ctx.fillStyle = `rgba(${rgb},${a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      if (p.r > 1.4) { ctx.fillStyle = `rgba(${rgb},${a * 0.18})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, 6.283); ctx.fill(); }
    } else if (p.kind === "bolt" && p.on) {
      const n = Math.hypot(p.vx, p.vy), tx = p.x - (p.vx / n) * p.len, ty = p.y - (p.vy / n) * p.len;
      const g = ctx.createLinearGradient(tx, ty, p.x, p.y);
      g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(1, `rgba(${rgb},0.95)`);
      ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(p.x, p.y); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fill();
    } else if (p.kind === "dust") {
      ctx.fillStyle = `rgba(${rgb},${p.a * (0.6 + 0.4 * Math.sin(t + p.ph))})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
    fade = Math.min(1, fade + dt);                  // muncul pelan setelah ganti tema
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = fade;
    for (const p of parts) { update(p, dt); draw(p); }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  new MutationObserver(reset).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  reset();
  requestAnimationFrame(frame);
})();