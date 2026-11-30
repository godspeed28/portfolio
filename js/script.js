const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Header: shadow border on scroll + mobile menu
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

// Active nav link
const links = $$(".nav-link");
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
$$("main section[id]").forEach((s) => navObserver.observe(s));

// Age + year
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
$("#year").textContent = new Date().getFullYear();

// Skills: data from the Netlify function, animated once when scrolled into view
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let langData = null;
let skillsSeen = false;

function paintSkills() {
  if (!skillsSeen) return;
  const total = langData ? Object.values(langData).reduce((a, b) => a + b, 0) : 0;

  $$(".skill").forEach((el) => {
    if (el.dataset.painted) return; // jangan animasi dua kali

    let value;
    if (el.dataset.value !== undefined) {
      value = Number(el.dataset.value);            // manual
    } else if (total) {
      value = Math.round(((langData[el.dataset.lang] || 0) / total) * 100); // dari API
    } else {
      return; // menunggu data API
    }
    if (isNaN(value)) return;
    value = Math.min(100, Math.max(0, value));
    el.dataset.painted = "1";

    const pct = $(".pct", el);
    const bar = $(".bar i", el);
    if (bar) bar.style.width = value + "%";
    if (reduceMotion) return (pct.textContent = value + "%");

    const start = performance.now();
    (function tick(now) {
      const t = Math.min((now - start) / 1400, 1);
      pct.textContent = Math.round(value * (1 - Math.pow(1 - t, 3))) + "%";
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

const skillsList = $(".skills");
new IntersectionObserver((entries, obs) => {
  if (entries[0].isIntersecting) {
    skillsSeen = true;
    paintSkills();
    obs.disconnect();
  }
}, { threshold: 0.2 }).observe(skillsList);

// TheaterJS typing dialog
if (window.theaterJS) {
  const theater = theaterJS();
  theater
    .on("type:start, erase:start", () => {
      const actor = theater.getCurrentActor();
      actor.$element.classList.add("actor__content--typing");
      document.body.classList.toggle("dark", actor.name === "vader");
    })
    .on("type:end, erase:end", () => theater.getCurrentActor().$element.classList.remove("actor__content--typing"));

  theater
    .addActor("vader", { speed: 0.8, accuracy: 0.6 })
    .addActor("luke")
    .addScene("vader:Luke.", 600)
    .addScene("luke:What?", 400)
    .addScene("vader:I am your father.", 400)
    .addScene("luke:Nooo...", -3, "!!! ", 600, "No! ", 600)
    .addScene("luke:That's not true!", 600)
    .addScene("luke:That's impossible!", 400)
    .addScene("vader:Search your feelings.", 1600)
    .addScene("vader:You know it to be true.", 1000)
    .addScene("luke:Noooooooo! ", 600, "No!", 400)
    .addScene("vader:Luke.", 600)
    .addScene("vader:You can destroy the Emperor.", 1600)
    .addScene("vader:He has foreseen this. ", 800)
    .addScene("vader:It is your destiny.", 1600)
    .addScene("vader:Join me.", 800)
    .addScene("vader:Together we can rule the galaxy.", 800)
    .addScene("vader:As father and son.", 1600)
    .addScene("vader:Come with me. ", 800)
    .addScene("vader:It is the only way.", 2000)
    .addScene("luke:I'll never join you!", 800)
    .addScene("vader:So be it.", 1000)
    .addScene(theater.replay.bind(theater));
}

document.querySelectorAll(".skill").forEach((li) => {
  const pct = li.querySelector(".pct");
  const fg = li.querySelector(".ring .fg");
  if (!pct || !fg) return;

  const update = () => {
    const n = parseFloat(pct.textContent);
    if (!isNaN(n)) fg.style.strokeDashoffset = 100 - Math.min(100, Math.max(0, n));
  };

  new MutationObserver(update).observe(pct, { childList: true, characterData: true, subtree: true });
  update();
});

// Spotify modal
const musicModal = $("#musicModal");
const musicImg = $("#musicImg");

$("#musicBtn").addEventListener("click", () => {
  // Cache-buster supaya lagu yang tampil selalu yang terbaru
  musicImg.src = `${musicImg.dataset.src}&t=${Date.now()}`;
  musicModal.showModal();
});
$("#musicClose").addEventListener("click", () => musicModal.close());
// Klik area gelap di luar modal untuk menutup
musicModal.addEventListener("click", (e) => e.target === musicModal && musicModal.close());

(() => {
  if (!matchMedia('(hover: hover)').matches) return;
  const root = document.documentElement;
  let x = 0, y = 0, queued = false;
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      root.style.setProperty('--mx', x + 'px');
      root.style.setProperty('--my', y + 'px');
      queued = false;
    });
  });
})();

(() => {
  const root = document.documentElement;
  let queued = false;
  function update() {
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
    queued = false;
  }
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();
})();

(() => {
  const root = document.documentElement;
  const links = [...document.querySelectorAll('nav .nav-link')];
  const n = links.length;
  let queued = false;

  function update() {
    const max = root.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    root.style.setProperty('--p', p.toFixed(4));
    links.forEach((a, i) => a.classList.toggle('show', p >= i / n));
    queued = false;
  }

  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();
})();   


(() => {
  const img = document.querySelector('.avatar');
  if (!img || img.parentElement.classList.contains('orbit')) return;

  const wrap = document.createElement('div');
  wrap.className = 'orbit';
  const ring = document.createElement('span');
  ring.className = 'orbit-ring';
  ring.setAttribute('aria-hidden', 'true');

  img.replaceWith(wrap);
  wrap.append(img, ring);
})();
const burst = (() => {
  const SRC = 'img/gif/explosion.gif';
  const DURATION = 5000;

  const pre = new Image();
  pre.onerror = () => console.warn('GIF ledakan tidak ditemukan:', SRC);
  pre.src = SRC;

  return function burst(x, y) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const img = new Image();
    img.className = 'burst-gif';
    img.alt = '';
    img.src = SRC + '?' + Date.now();
    img.style.transform = `translate(${x}px, ${y}px)`;
    document.body.appendChild(img);
    setTimeout(() => img.remove(), DURATION);
  };
})();

(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rand = (a, b) => a + Math.random() * (b - a);

  function spawn() {
    if (document.hidden) return;
    const el = document.createElement('div');
    el.className = 'meteor';
    const len = rand(120, 220);
    el.style.setProperty('--len', len + 'px');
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
    ], { duration: rand(900, 1400), easing: 'cubic-bezier(0.4, 0, 0.7, 1)' })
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

// Certificate lightbox
const certModal = $("#certModal");
const certModalImg = $("#certModalImg");
const certModalTitle = $("#certModalTitle");

if (certModal) {
  $$(".cert-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      certModalImg.src = btn.dataset.full;
      certModalImg.alt = btn.dataset.title || "Sertifikat";
      certModalTitle.textContent = btn.dataset.title || "Sertifikat";
      certModal.showModal();
    });
  });
  $("#certClose").addEventListener("click", () => certModal.close());
  certModal.addEventListener("click", (e) => e.target === certModal && certModal.close());
}