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

/* ---------- Ganti tema: Vader / Luke / Rey / Ben ---------- */
(() => {
  const THEMES = ["vader", "luke"]; // "rey", "ben" bisa ditambahkan kalau mau
  const COLORS = { vader: "#191414", luke: "#121715", rey: "#17140e", ben: "#101619" };
  const root = document.documentElement;
  const btn = document.getElementById("themeBtn");
  const label = btn && btn.querySelector(".theme-label");
  const NAMES = { vader: "Vader", luke: "Luke", rey: "Rey", ben: "Ben" };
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
    if (window.startDialog) window.startDialog(window.dialogSetFor(t));   // ganti percakapan
    if (save) { try { localStorage.setItem("theme", t); } catch (e) {} }
  }

  apply(root.dataset.theme, false);
  // Transisi: lightsaber menyapu layar kiri→kanan, tema berganti di balik sapuannya
  const ACCENT = { vader: "229,48,63", luke: "61,220,74", rey: "255,210,63", ben: "79,179,217" };
  let busy = false;

  function wipe(next) {
    busy = true;
    const DUR = 450;
    const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
    const veil = document.createElement("div");
    const beam = document.createElement("div");
    veil.className = "theme-veil";
    beam.className = "theme-beam";
    veil.style.background = COLORS[next];
    beam.style.setProperty("--beam", ACCENT[next]);
    document.body.append(veil, beam);

    veil.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: DUR, easing: ease, fill: "forwards" });
    beam.animate([{ transform: "translateX(-6px)" }, { transform: "translateX(100vw)" }], { duration: DUR, easing: ease, fill: "forwards" });

    setTimeout(() => {
      apply(next, true);                                   // layar sudah tertutup, ganti tema
      veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: "ease-out", fill: "forwards" })
        .onfinish = () => { veil.remove(); beam.remove(); busy = false; };
    }, DUR);
  }

  // klik = pindah ke tema berikutnya (Vader → Luke → Rey → Ben → Vader)
  if (btn) btn.addEventListener("click", () => {
    if (busy) return;
    const next = THEMES[(THEMES.indexOf(root.dataset.theme) + 1) % THEMES.length];
    if (reduceFx) apply(next, true); else wipe(next);
  });
})();


/* ---------- Partikel latar per tema ----------
   Vader: abu merah jatuh | Luke: bolt blaster hijau | Rey: pasir tertiup | Ben: percikan & kilat biru */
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
  const RGB = { vader: "229,48,63", luke: "61,220,74", rey: "255,210,63", ben: "79,179,217" };
  const COUNT = { vader: 50, luke: 22, rey: 70, ben: 38 };

  let theme = "vader", parts = [], fade = 0, t = 0;

  function spawn(p, init) {
    if (theme === "vader") {                       // abu/bara jatuh pelan
      p.x = rand(0, W); p.y = init ? rand(0, H) : -10;
      p.vx = rand(-6, 6); p.vy = rand(18, 45);
      p.r = rand(0.7, 2); p.a = rand(0.25, 0.7); p.ph = rand(0, 6.28);
    } else if (theme === "rey") {                  // pasir tertiup angin
      p.x = init ? rand(0, W) : -10; p.y = rand(0, H);
      p.vx = rand(90, 220); p.vy = rand(-10, 30);
      p.r = rand(0.5, 1.5); p.a = rand(0.2, 0.6); p.ph = rand(0, 6.28);
      p.c = Math.random() < 0.6 ? "255,210,63" : "214,178,120";
    } else if (theme === "luke") {
      if (p.i < 4) {                               // bolt blaster (muncul sesekali)
        p.kind = "bolt"; p.on = false; p.wait = init ? rand(0, 3) : rand(1.5, 4.5);
      } else {                                     // debu hijau melayang
        p.kind = "dust"; p.x = rand(0, W); p.y = init ? rand(0, H) : H + 10;
        p.vx = rand(-5, 5); p.vy = -rand(6, 20);
        p.r = rand(0.6, 1.5); p.a = rand(0.15, 0.4); p.ph = rand(0, 6.28);
      }
    } else if (theme === "ben") {
      if (p.i < 2) {                               // kilat biru pendek
        p.kind = "arc"; p.on = false; p.wait = init ? rand(1, 5) : rand(2.5, 6.5);
      } else {                                     // percikan berkedip
        p.kind = "spark"; p.x = rand(0, W); p.y = rand(0, H);
        p.vx = rand(-15, 15); p.vy = -rand(8, 35);
        p.r = rand(0.8, 1.8); p.life = rand(0.8, 2.2); p.age = init ? rand(0, p.life) : 0;
      }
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
    } else if (theme === "rey") {
      p.x += p.vx * dt; p.y += p.vy * dt + Math.sin(t * 2 + p.ph) * 0.3;
      if (p.x > W + 10) spawn(p, false);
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
    } else if (p.kind === "dust") {
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y < -10) spawn(p, false);
    } else if (p.kind === "arc") {
      if (!p.on) {
        p.wait -= dt;
        if (p.wait <= 0) {
          p.on = true; p.age = 0; p.life = 0.28;
          let x = rand(0, W), y = rand(0, H), a = rand(0, 6.28);
          p.pts = [[x, y]];
          for (let k = 0; k < 6; k++) { a += rand(-0.9, 0.9); x += Math.cos(a) * 18; y += Math.sin(a) * 18; p.pts.push([x, y]); }
        }
      } else {
        p.age += dt;
        if (p.age > p.life) { p.on = false; p.wait = rand(2.5, 6.5); }
      }
    } else if (p.kind === "spark") {
      p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.age > p.life) spawn(p, false);
    }
  }

  function draw(p) {
    const rgb = RGB[theme];
    if (theme === "vader") {
      const a = p.a * (0.6 + 0.4 * Math.sin(t * 2 + p.ph));
      ctx.fillStyle = `rgba(${rgb},${a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      if (p.r > 1.4) { ctx.fillStyle = `rgba(${rgb},${a * 0.18})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, 6.283); ctx.fill(); }
    } else if (theme === "rey") {
      ctx.fillStyle = `rgba(${p.c},${p.a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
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
    } else if (p.kind === "arc" && p.on) {
      const a = 1 - p.age / p.life;
      ctx.lineJoin = "round";
      ctx.beginPath(); p.pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = `rgba(${rgb},${a * 0.35})`; ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = `rgba(220,245,255,${a * 0.9})`; ctx.lineWidth = 1.2; ctx.stroke();
    } else if (p.kind === "spark") {
      const a = Math.sin(Math.PI * (p.age / p.life)) * (0.5 + 0.5 * Math.random());
      ctx.fillStyle = `rgba(${rgb},${a * 0.8})`;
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