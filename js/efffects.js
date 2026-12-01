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
  const THEMES = ["vader", "luke", "rey", "ben"];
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
  // klik = pindah ke tema berikutnya (Vader → Luke → Rey → Ben → Vader)
  if (btn) btn.addEventListener("click", () => apply(THEMES[(THEMES.indexOf(root.dataset.theme) + 1) % THEMES.length], true));
})();