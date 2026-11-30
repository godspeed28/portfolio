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