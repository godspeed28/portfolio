// ===== Helpers & shared refs =====
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)"); // pakai .matches
const main = $("main");
const sections = $$("main > section");

function setupModal(modal, closeBtn) {
  if (!modal) return;
  closeBtn?.addEventListener("click", () => modal.close());
  // Klik area gelap di luar modal untuk menutup
  modal.addEventListener("click", (e) => e.target === modal && modal.close());
}

// ===== Header: shadow border on scroll + mobile menu =====
const header = $(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 0);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuBtn = $(".menu-btn");
const nav = $("#nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

// ===== Age + year =====
function hitungUmur(tanggalLahir) {
  const now = new Date();
  const lahir = new Date(tanggalLahir);
  let umur = now.getFullYear() - lahir.getFullYear();
  const bulan = now.getMonth() - lahir.getMonth();
  if (bulan < 0 || (bulan === 0 && now.getDate() < lahir.getDate())) umur--;
  return umur;
}
const ageEl = $("#age");
ageEl.textContent = hitungUmur(ageEl.dataset.birthdate);
// $("#year").textContent = new Date().getFullYear();

// ===== Skills: data dari Netlify function, dianimasikan sekali saat terlihat =====
let langData = null;
let skillsSeen = false;

// Satu fungsi untuk update teks persen + ring sekaligus
function setSkillValue(el, n) {
  const pct = $(".pct", el);
  const ring = $(".ring .fg", el);
  if (pct) pct.textContent = n + "%";
  if (ring) ring.style.strokeDashoffset = 100 - n;
}

// State awal ring sesuai teks awal (menggantikan MutationObserver)
$$(".skill").forEach((el) => {
  const n = parseFloat($(".pct", el)?.textContent);
  if (!isNaN(n)) setSkillValue(el, Math.min(100, Math.max(0, n)));
});

function paintSkills() {
  if (!skillsSeen) return;
  const total = langData ? Object.values(langData).reduce((a, b) => a + b, 0) : 0;

  $$(".skill").forEach((el) => {
    if (el.dataset.painted) return; // jangan animasi dua kali

    let value;
    if (el.dataset.value !== undefined) {
      value = Number(el.dataset.value); // manual
    } else if (total) {
      value = Math.round(((langData[el.dataset.lang] || 0) / total) * 100); // dari API
    } else {
      return; // menunggu data API
    }
    if (isNaN(value)) return;
    value = Math.min(100, Math.max(0, value));
    el.dataset.painted = "1";

    const bar = $(".bar i", el);
    if (bar) bar.style.width = value + "%";
    if (reduceMotion.matches) return setSkillValue(el, value);

    const start = performance.now();
    (function tick(now) {
      const t = Math.min((now - start) / 1400, 1);
      setSkillValue(el, Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  });
}

fetch("/api/getLanguages")
  .then((res) => {
    if (!res.ok) throw new Error("Failed to fetch languages");
    return res.json();
  })
  .then((data) => {
    langData = data;
    paintSkills();
  })
  .catch((err) => console.error(err));

new IntersectionObserver((entries, obs) => {
  if (entries[0].isIntersecting) {
    skillsSeen = true;
    paintSkills();
    obs.disconnect();
  }
}, { threshold: 0.2 }).observe($(".skills"));

// ===== TheaterJS typing dialog (2 set percakapan, ikut tema) =====
const DIALOGS = {
  // tema Vader & Luke
  classic: [
    ["vader:Luke.", 600],
    ["luke:What?", 400],
    ["vader:I am your father.", 400],
    ["luke:Nooo...", -3, "!!! ", 600, "No! ", 600],
    ["luke:That's not true!", 600],
    ["luke:That's impossible!", 400],
    ["vader:Search your feelings.", 1600],
    ["vader:You know it to be true.", 1000],
    ["luke:Noooooooo! ", 600, "No!", 400],
    ["vader:Luke.", 600],
    ["vader:You can destroy the Emperor.", 1600],
    ["vader:He has foreseen this. ", 800],
    ["vader:It is your destiny.", 1600],
    ["vader:Join me.", 800],
    ["vader:Together we can rule the galaxy.", 800],
    ["vader:As father and son.", 1600],
    ["vader:Come with me. ", 800],
    ["vader:It is the only way.", 2000],
    ["luke:I'll never join you!", 800],
    ["vader:So be it.", 1000],
  ],
  // tema Rey & Ben
  sequel: [
    ["ben:Rey.", 600],
    ["rey:Ben?", 500],
    ["ben:I came to help you.", 900],
    ["rey:Why now?", 700],
    ["ben:Because you never gave up on me.", 1400],
    ["rey:The dark is so loud tonight.", 1200],
    ["ben:Then we face it together.", 1200],
    ["rey:I'm scared.", 800],
    ["ben:I know. ", 600, "So am I.", 1200],
    ["rey:Stay with me?", 900],
    ["ben:Always.", 1200],
    ["rey:Then let's finish this.", 1600],
  ],
};

const dialogSetFor = (theme) => (theme === "rey" || theme === "ben" ? "sequel" : "classic");

let theater = null;
let currentSet = null;

function startDialog(set) {
  if (!window.theaterJS || !DIALOGS[set] || set === currentSet) return;
  currentSet = set;

  // hentikan percakapan lama & bersihkan
  if (theater) { try { theater.stop(); } catch (e) {} }
  $$(".dialog .actor__content").forEach((n) => {
    n.textContent = "";
    n.classList.remove("actor__content--typing");
  });
  document.body.classList.remove("dark");
  delete document.body.dataset.speaker;

  const t = (theater = theaterJS());
  t.on("type:start, erase:start", () => {
    const actor = t.getCurrentActor();
    actor.$element.classList.add("actor__content--typing");
    document.body.dataset.speaker = actor.name;                  // warna nav-link, glow, dialog
    document.body.classList.toggle("dark", actor.name === "vader");
  }).on("type:end, erase:end", () => t.getCurrentActor().$element.classList.remove("actor__content--typing"));

  const names = [...new Set(DIALOGS[set].map((sc) => sc[0].split(":")[0]))];
  t.addActor(names[0], { speed: 0.8, accuracy: 0.6 });
  names.slice(1).forEach((n) => t.addActor(n));
  DIALOGS[set].forEach((sc) => t.addScene(...sc));
  t.addScene(t.replay.bind(t));
}
window.startDialog = startDialog;
window.dialogSetFor = dialogSetFor;
startDialog(dialogSetFor(document.documentElement.dataset.theme));

// ===== Spotify modal =====
const musicModal = $("#musicModal");
const musicImg = $("#musicImg");

$("#musicBtn").addEventListener("click", () => {
  // Cache-buster supaya lagu yang tampil selalu yang terbaru
  musicImg.src = `${musicImg.dataset.src}&t=${Date.now()}`;
  musicModal.showModal();
});
setupModal(musicModal, $("#musicClose"));

// ===== Certificate lightbox =====
const certModal = $("#certModal");
const certModalImg = $("#certModalImg");
const certModalTitle = $("#certModalTitle");

if (certModal) {
  $$(".cert-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.dataset.title || "Sertifikat";
      certModalImg.src = btn.dataset.full;
      certModalImg.alt = title;
      certModalTitle.textContent = title;
      certModal.showModal();
    });
  });
  setupModal(certModal, $("#certClose"));
}

// ===== Efek kursor (spotlight) =====
(() => {
  if (!matchMedia("(hover: hover)").matches) return;
  const root = document.documentElement;
  let x = 0, y = 0, queued = false;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      root.style.setProperty("--mx", x + "px");
      root.style.setProperty("--my", y + "px");
      queued = false;
    });
  });
})();

// ===== Meteor + ledakan =====
const burst = (() => {
  // const SRC = "img/gif/explosion-ben.gif";
  const SRC = "";
  const DURATION = 5000;

  const pre = new Image();
  // pre.onerror = () => console.warn("GIF ledakan tidak ditemukan:", SRC);
  pre.src = SRC;

  return function burst(x, y) {
    if (reduceMotion.matches) return;
    const img = new Image();
    img.className = "burst-gif";
    img.alt = "";
    img.src = SRC + "?" + Date.now();
    img.style.transform = `translate(${x}px, ${y}px)`;
    document.body.appendChild(img);
    setTimeout(() => img.remove(), DURATION);
  };
})();

(() => {
  if (reduceMotion.matches) return;

  const rand = (a, b) => a + Math.random() * (b - a);

  function spawn() {
    if (document.hidden) return;
    const el = document.createElement("div");
    el.className = "meteor";
    const len = rand(120, 220);
    el.style.setProperty("--len", len + "px");
    document.body.appendChild(el);

    const angle = rand(24, 40);
    const rad = angle * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);

    // koordinat KEPALA meteor (ujung kanan elemen)
    const hx0 = rand(len, innerWidth * 0.8);
    const hy0 = rand(0, innerHeight * 0.4);
    const dist = Math.max(120, Math.min(
      rand(350, 700),
      (innerWidth - 30 - hx0) / cos,
      (innerHeight - 30 - hy0) / sin
    ));
    const hx1 = hx0 + cos * dist;
    const hy1 = hy0 + sin * dist;

    // elemen diposisikan dari sisi kiri, jadi kurangi len dan setengah tinggi
    el.animate([
      { opacity: 0, transform: `translate(${hx0 - len}px, ${hy0 - 1}px) rotate(${angle}deg) scaleX(0.4)` },
      { opacity: 1, offset: 0.12 },
      { opacity: 1, offset: 0.8 },
      { opacity: 0, transform: `translate(${hx1 - len}px, ${hy1 - 1}px) rotate(${angle}deg) scaleX(1)` }
    ], { duration: rand(900, 1400), easing: "cubic-bezier(0.4, 0, 0.7, 1)" })
      .onfinish = () => {
        el.remove();
        burst(hx1, hy1);
      };
  }

  (function loop() {
    setTimeout(() => {
      spawn();
      if (Math.random() < 0.3) setTimeout(spawn, rand(150, 400));
      loop();
    }, rand(5000, 11000));
  })();

  setTimeout(spawn, 1500);
})();

// ===== Navigasi antar halaman (section) =====
(() => {
  const links = $$(".nav-link");

  function show(id) {
    if (!document.getElementById(id)) id = "home";
    sections.forEach((s) => s.classList.toggle("active", s.id === id));
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
    main.scrollTo({ top: 0, behavior: "instant" });
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    history.pushState(null, "", "#" + id);
    show(id);
    setMenu(false); // tutup menu mobile
  });

  window.addEventListener("popstate", () => show(location.hash.slice(1) || "home"));
  show(location.hash.slice(1) || "home");
})();

// ===== Animasi transisi halaman =====
(() => {
  const avatar = $("#avatarFixed");
  const STAGGER = "h1, h2, .role, .bio, .actions, .dialog, .muted, .skill, .tl-item, .project, .cert, .form";
  let current = sections.findIndex((s) => s.classList.contains("active"));
  let timer;

  const clearStagger = (el) => $$(".stg", el).forEach((n) => n.classList.remove("stg"));

  function stagger(el) {
    const items = $$(STAGGER, el).filter((n) => {
      const p = n.parentElement.closest(STAGGER);
      return !p || !el.contains(p); // hanya elemen terluar
    });
    items.forEach((n, i) => { n.style.setProperty("--i", i); n.classList.add("stg"); });
  }

  function kickAvatar(goingDown) {
    if (!avatar) return;
    avatar.style.setProperty("--ay", goingDown ? "60px" : "-60px");
    avatar.style.setProperty("--ar", goingDown ? "6deg" : "-6deg");
    avatar.classList.remove("kick");
    void avatar.offsetWidth;
    avatar.classList.add("kick");
  }

  const observer = new MutationObserver(() => {
    const next = sections.findIndex((s) => s.classList.contains("active"));
    if (next === -1 || next === current) return;

    const prev = current;
    current = next;
    if (reduceMotion.matches) return;

    const goingDown = next > prev;
    const el = sections[next];

    // bersihkan sisa transisi sebelumnya
    $$(":scope > .leaving", main).forEach((n) => n.remove());
    clearTimeout(timer);
    main.scrollTop = 0;

    // salinan halaman lama untuk animasi keluar
    if (prev !== -1) {
      const ghost = sections[prev].cloneNode(true);
      $$("[id]", ghost).forEach((n) => n.removeAttribute("id"));
      ghost.removeAttribute("id");
      ghost.setAttribute("aria-hidden", "true");
      ghost.inert = true;
      ghost.classList.add("active", "leaving", goingDown ? "to-top" : "to-bottom");
      main.appendChild(ghost);
      ghost.addEventListener("animationend", () => ghost.remove(), { once: true });
    }

    // halaman baru masuk
    el.classList.remove("from-bottom", "from-top");
    clearStagger(el);
    void el.offsetWidth; // restart animasi
    stagger(el);
    el.classList.add(goingDown ? "from-bottom" : "from-top");

    // kickAvatar(goingDown);

    main.classList.add("animating");
    timer = setTimeout(() => {
      main.classList.remove("animating");
      clearStagger(el);
    }, 2100);
  });

  sections.forEach((s) => observer.observe(s, { attributes: true, attributeFilter: ["class"] }));
})();

