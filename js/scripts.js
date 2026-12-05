/* Edit daftar ini untuk personalisasi.
   Project: [kategori, judul, stack, deskripsi, gambar, link demo, link repo] */
var B = [
    {
        id: "about",
        name: "about",
        title: "Albert Kolin",
        sub: "About me",
        desc: "Hello! I'm 22 years old and originally from East Nusa Tenggara, Indonesia. I am currently an Informatics Engineering student with a strong interest in software development, particularly Full Stack Web Development. I focus on building modern, responsive, and scalable web applications, covering everything from frontend development to backend engineering. I enjoy exploring technologies such as Laravel, JavaScript, REST APIs, and MySQL to create well-structured, efficient, and practical digital solutions that address real-world problems. For me, every project is an opportunity to keep learning, improve my skills, and build technology that makes a positive impact.",
        items: [
            "Full Stack Developer",
            "Dian Nuswantoro University",
            "Bina Karya Catholic Vocational High School, Larantuka",
        ],
        acts: [
            ["Email", "https://mail.google.com/mail/?view=cm&to=albertog4taz28@gmail.com"],
            ["GitHub", "https://github.com/godspeed28"],
        ],
    },
    {
        id: "skills",
        name: "skills",
        title: "Skills",
        sub: "Skills and technologies",
        desc: "The languages, frameworks, and tools I work with.",
        skills: [
            "HTML", "CSS", "JavaScript", "Tailwind CSS", "Bootstrap",
            "Next.js", "React", "Node.js", "PHP", "Laravel",
            "CodeIgniter", "Filament", "MySQL", "Git",
        ],
    },
    {
        id: "projects",
        name: "projects",
        title: "Projects",
        sub: "Selected projects",
        desc: "A selection of things I’ve built.",
        projects: [
            [
                "Website",
                "KATA Software Indonesia",
                "Next.js, Laravel, Filament",
                "Company profile website and API for KATA Software Indonesia.",
                "img/pr/kata.png",
                "https://katasoftwareindonesia.cloud",
                "",
            ],
            [
                "Web application",
                "Spin Cycle Laundry",
                "CodeIgniter, MySQL",
                "Laundry pickup and delivery system with a customer site and an admin dashboard.",
                "img/pr/spin-cycle.png",
                "",
                "https://github.com/godspeed28/spin-cycle",
            ],
            [
                "Web application",
                "Public Relations Information System",
                "Laravel, Filament, Livewire",
                "Web-based PTSP news portal and admin dashboard for agenda, media archive, and news publishing.",
                "img/pr/ptsp.png",
                "",
                "",
            ],
        ],
    },
    // {
    //     id: "experience",
    //     name: "experience",
    //     title: "Experience",
    //     sub: "Experience and collaboration",
    //     desc: "Where I’ve worked and the teams I’ve been part of.",
    //     items: [
    //         "B.Sc. in Computer Science · Dian Nuswantoro University · 2023 – Present",
    //         "Web Developer (Freelance) · Kata Software Indonesia · 2025 · Built company profile websites and APIs using Next.js, Laravel, and Filament",
    //         "Web Developer (Intern) · DPMPTSP of Central Java Province · Oct – Nov 2026 · Developed a web-based Public Relations Information System using Laravel, Filament, and Livewire",
    //     ],
    // },
    {
        id: "certificates",
        name: "certificates",
        title: "Certificates",
        sub: "Certificates and achievements",
        desc: "Courses, certifications, and awards.",
        items: [
            "IBM Machine Learning Professional Certificate · IBM via Coursera · 6 Courses · 29 Nov 2025 · <a href='https://www.coursera.org/account/accomplishments/professional-cert/H6EQODYLBT5J' target='_blank' rel='noopener noreferrer'>Verify certificate →</a>",
            "Official IMPHNEN Membership Certificate · IMPHNEN Community, East Nusa Tenggara · 30 Nov 2026 · <a href='https://imphnen.dev/sertifikat/abe_kolin' target='_blank' rel='noopener noreferrer'>Verify certificate →</a>",
        ],
    },
    {
        id: "music",
        name: "music",
        title: "blue hour",
        sub: "What I listen",
        desc: "",
        music: true,
        /* Format: "Judul | Artis utama" */
        tracks: [
            "For All the Dreams That Wings Could Fly | Themilo",
            "The Coffeeshop Where We First Met Right at the Corner | Hermione",
            "Unpleasant Path | Enamore",
            "Remembering Sunday | All time low",
            "your head as my favourite bookstore | eleventwelfth",
            "Penghujung Cerita | Murphy Radio",
            "Graduation Song | Murphy Radio",
            "another night awake with you on my mind | eleventwelfth",
            "Graduation Song | Murphy Radio",
            "Whispers of your death | Counterparts",
            "Snooze | SZA",
            "So far away(Live at the GRAMMY Museum) | Avenged Sevenfold",
            "Merra | COLORCODE",
            "If it Means A Lot To You | A day to remember",
            "Penghujung Cerita | Murphy Radio",
            "Watching over the Garden Wall With You | For When You Can't Breathe"
        ],
    },
    {
        id: "github",
        name: "github",
        title: "GitHub",
        sub: "Profile and repositories",
        gh: true,
        user: "godspeed28",
        desc: "",
        repos: [
            ["portfolio", "", "JavaScript", "#f1e05a", 5, 1],
            ["javascript", "", "JavaScript", "#f1e05a", 4, 1],
            ["php", "", "PHP", "#4f5d95", 4, 1],
            ["pbo", "Repository for Object-Oriented Programming Course", "Java", "#b07219", 4, 1],
        ],
    },
    {
        id: "steam",
        name: "steam",
        title: "Steam",
        steam: true,
        api: "https://steam-proxy.albertog4taz28.workers.dev/",
        sub: "Games and activity",
        desc: "What I’ve been playing lately.",
    },
    {
        id: "contact",
        name: "contact",
        title: "Contact",
        form: true,
        sub: "Get in touch",
        desc: "Open to projects, internships and full-time roles. Reach out any time.",
    },
    // {
    //     id: "cv",
    //     name: "cv",
    //     title: "CV",
    //     sub: "Resume",
    //     desc: "My resume with education, projects and experience.",
    //     items: ["Format: PDF"],
    //     acts: [["Open CV", "/files/cv-albert.pdf"]],
    // },
];
var PHOTO = "img/abekolin-3.jpg"; /* tempel foto sebagai data:image/... untuk mengganti huruf A */
var PHOTO_GIT = "img/github.jpg"; /* tempel foto sebagai data:image/... untuk mengganti huruf A di panel GitHub */
var root = document.documentElement,
    lang = "id";
var UI = {
    id: {
        hi: "Hi, saya",
        lead: "Full stack developer yang membuat aplikasi yang jelas dan berguna. Ketik untuk mencari bagian, atau pilih saran di bawah.",
        ph: "Cari: projects, skills…",
        all: "Semua",
        hideAll: "Tutup",
        contact: "Hubungi saya",
        github: "GitHub",
        empty: "Tidak ada hasil. Coba “projects” atau “skills”.",
        keys: "↑ ↓ pindah · Enter buka · Esc tutup · / cari",
        bio: "Full stack developer · membangun aplikasi yang jelas dan berguna.",
        contrib: "Kontribusi (contoh)",
        open: "Buka di GitHub",
        copy: "Salin email",
        copied: "Tersalin!",
        note: "Konten contoh. Ubah data di bagian atas script.",
        fName: "Nama",
        fEmail: "Email kamu",
        fMsg: "Pesan",
        fSend: "Kirim pesan",
        fSending: "Mengirim…",
        fOk: "Terkirim! Terima kasih, saya akan segera membalas.",
        fErr: "Gagal mengirim. Coba lagi atau hubungi lewat email.",
        fFill: "Lengkapi nama, email yang valid, dan pesan.",
        fCaptcha: "Centang “Saya bukan robot” dulu.",
        fCapErr: "reCAPTCHA gagal dimuat. Muat ulang halaman.",
        stLoad: "Memuat data Steam…",
        stErr: "Data Steam belum bisa dimuat.",
        stPlaying: "Sedang bermain:",
        stOnline: "Online",
        stOffline: "Offline",
        stNone: "Belum ada game yang dimainkan dua minggu terakhir.",
        stH2w: "jam / 2 minggu",
        stTotal: "jam total",
        stOpen: "Buka profil Steam",
        stGames: "game",
        stHours: "jam bermain",
        stActivity: "Aktivitas Terbaru",
        stOnRecord: "jam tercatat",
        stTop: "Paling banyak dimainkan",
    },
    en: {
        hi: "Hi, I’m",
        lead: "A full stack developer who builds clear, useful applications. Type to search a section, or pick a suggestion below.",
        ph: "Search: projects, skills…",
        all: "All",
        hideAll: "Hide",
        contact: "Contact me",
        github: "GitHub",
        empty: "No match. Try “projects” or “skills”.",
        keys: "↑ ↓ move · Enter open · Esc close · / search",
        bio: "Full stack developer · building clear, useful applications.",
        contrib: "Contributions (sample)",
        open: "Open on GitHub",
        copy: "Copy email",
        copied: "Copied!",
        note: "Placeholder content. Edit the data at the top of the script.",
        fName: "Name",
        fEmail: "Your email",
        fMsg: "Message",
        fSend: "Send message",
        fSending: "Sending…",
        fOk: "Sent! Thank you, I’ll get back to you soon.",
        fErr: "Could not send. Please try again or email me directly.",
        fFill: "Please fill in your name, a valid email, and a message.",
        fCaptcha: "Please tick “I’m not a robot” first.",
        fCapErr: "reCAPTCHA failed to load. Please reload the page.",
        stLoad: "Loading Steam data…",
        stErr: "Couldn’t load Steam data right now.",
        stPlaying: "Now playing:",
        stOnline: "Online",
        stOffline: "Offline",
        stNone: "No games played in the last two weeks.",
        stH2w: "h / 2 weeks",
        stTotal: "h total",
        stOpen: "Open Steam profile",
        stGames: "games",
        stHours: "hours played",
        stActivity: "Recent Activity",
        stOnRecord: "hrs on record",
        stTop: "Most played",
    },
};
var ID = {
    about: {
        sub: "Tentang saya",
        desc: "Halo! Saya berusia 22 tahun dan berasal dari Nusa Tenggara Timur (NTT). Saat ini, saya merupakan mahasiswa Teknik Informatika yang memiliki minat besar dalam bidang pengembangan perangkat lunak, khususnya Full Stack Web Development. Saya berfokus membangun aplikasi web modern, responsif, dan scalable, mulai dari pengembangan frontend hingga backend. Saya senang mengeksplorasi teknologi seperti Laravel, JavaScript, REST API, dan MySQL untuk menciptakan solusi digital yang terstruktur, efisien, dan bermanfaat dalam menyelesaikan permasalahan nyata. Bagi saya, setiap proyek adalah kesempatan untuk terus belajar, mengembangkan kemampuan, dan menciptakan teknologi yang memberikan dampak positif.",
        items: [
            "Full Stack Developer",
            "Universitas Dian Nuswantoro",
            "SMK Swasta Katolik Bina Karya Larantuka",
        ],
    },
    skills: {
        sub: "Keahlian dan teknologi",
        desc: "Bahasa, framework, dan tools yang saya gunakan.",
    },
    projects: {
        sub: "Proyek pilihan",
        desc: "Beberapa hal yang pernah saya buat.",
        pd: [
            "Website company profile dan API untuk KATA Software Indonesia.",
            "Sistem laundry pickup dan delivery dengan situs pelanggan dan dashboard admin.",
            "Portal berita PTSP Jawa Tengah berbasis web serta dashboard admin untuk agenda, arsip media, dan penerbitan berita.",
        ],
    },
    // experience: {
    //     sub: "Pengalaman dan kolaborasi",
    //     desc: "Tempat saya bekerja dan tim yang pernah saya ikuti.",
    //     items: [
    //         "S.Kom. Teknik Informatika · Universitas Dian Nuswantoro · 2023 – Sekarang",
    //         "Web Developer (Freelance) · Kata Software Indonesia · 2025 · Membangun website company profile dan API menggunakan Next.js, Laravel, dan Filament",
    //         "Web Developer (Magang) · DPMPTSP Provinsi Jawa Tengah · Okt – Nov 2026 · Mengembangkan Sistem Informasi Humas PTSP berbasis web menggunakan Laravel, Filament, dan Livewire",
    //     ],
    // },
    certificates: {
        sub: "Sertifikat dan pencapaian",
        desc: "Kursus, sertifikasi, dan penghargaan.",
        items: [
            'IBM Machine Learning Professional Certificate · IBM via Coursera · 6 Kursus · 29 Nov 2025 · <a href="https://www.coursera.org/account/accomplishments/professional-cert/H6EQODYLBT5J" target="_blank" rel="noopener noreferrer">Verifikasi sertifikat →</a>',
            'Sertifikat Resmi Anggota IMPHNEN · Komunitas IMPHNEN, Nusa Tenggara Timur · 30 Nov 2026 · <a href="https://imphnen.dev/sertifikat/abe_kolin" target="_blank" rel="noopener noreferrer">Verifikasi sertifikat →</a>',
        ],
    },
    music: {
        sub: "Apa yang saya dengarkan",
    },
    github: {
        sub: "Profil dan repositori",
        rd: ["", "", "", "Repo untuk Mata Kuliah Pemrograman Berorientasi Objek"],
    },
    steam: {
        sub: "Game dan aktivitas",
        desc: "Game yang belakangan saya mainkan.",
    },
    contact: {
        sub: "Hubungi saya",
        desc: "Terbuka untuk proyek, magang, dan kerja penuh waktu. Silakan hubungi kapan saja.",
        items: [
            "Email · albertog4taz28@gmail.com",
            "WhatsApp · +62 812 3626 2924",
            "Berdomisili di Indonesia",
        ],
    },
    // cv: {
    //     sub: "Resume",
    //     desc: "Resume saya berisi pendidikan, proyek, dan pengalaman.",
    //     items: ["Format: PDF"],
    //     acts: [["Buka CV", "/files/cv-albert.pdf"]],
    // },
};
function g(b, k) {
    var o = ID[b.id];
    return lang == "id" && o && o[k] !== undefined ? o[k] : b[k];
}
function avIn() {
    return PHOTO ? '<img src="' + PHOTO + '" alt="Albert">' : "A";
}
function avInGit() {
    return PHOTO_GIT ? '<img src="' + PHOTO_GIT + '" alt="Albert">' : "A";
}
var panel = document.getElementById("panel"),
    shade = document.getElementById("shade"),
    q = document.getElementById("q"),
    list = document.getElementById("list"),
    empty = document.getElementById("empty"),
    cur = null,
    shown = [] /* menu kosong saat halaman dibuka */,
    act = 0;

/* ============ TOMBOL "SEMUA MENU" ============ */
var all = false;
var allBtn = document.createElement("button");
allBtn.type = "button";
allBtn.className = "tg";
allBtn.id = "all";
q.parentNode.appendChild(allBtn);
allBtn.addEventListener("click", function () {
    all = !all;
    q.value = "";
    filter();
    q.focus({ preventScroll: true });
});

function draw() {
    list.innerHTML = shown
        .map(function (b, i) {
            return (
                '<li role="option" id="o-' + b.id + '" data-id="' + b.id +
                '" aria-selected="' + (i == act) + '"><span class="n">' +
                b.name + '</span><span class="s">' + g(b, "sub") + "</span></li>"
            );
        })
        .join("");
    var typed = q.value.trim().length > 0;
    var showing = all && !typed;
    allBtn.textContent = UI[lang][showing ? "hideAll" : "all"];
    allBtn.setAttribute("aria-expanded", showing);
    list.style.display = shown.length ? "" : "none";
    empty.style.display = typed && !shown.length ? "block" : "none";
    q.setAttribute("aria-activedescendant", shown[act] ? "o-" + shown[act].id : "");
    var on = list.querySelector('[aria-selected="true"]');
    if (on) on.scrollIntoView({ block: "nearest" });
}
function filter() {
    var t = q.value.trim().toLowerCase();
    shown = t
        ? B.filter(function (b) {
              return b.name.indexOf(t) > -1 || g(b, "sub").toLowerCase().indexOf(t) > -1;
          })
        : all
          ? B.slice()
          : [];
    act = 0;
    draw();
}

/* ============ MUSIC (Spotify look) ============ */
function spFmt(s) {
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
}
function spStop() {
    clearInterval(window.spT);
    if (window.spA) {
        window.spA.pause();
        window.spA = null;
    }
}

/* --- Pencarian lagu: buang versi slowed/sped up, cocokkan artis --- */
var SP_BAD = /slowed|sped|speed up|reverb|nightcore|8d audio/i;

function spParse(s) {
    var p = s.split("|");
    return { t: p[0].trim(), a: (p[1] || "").trim() };
}
function spPick(items, a, name, artist) {
    var good = items.filter(function (x) {
        return !SP_BAD.test(name(x));
    });
    if (!a) return good[0] || null;
    return (
        good.filter(function (x) {
            return artist(x).toLowerCase().indexOf(a.toLowerCase()) > -1;
        })[0] || null
    );
}

/* --- Spotify login (PKCE) --- */
var SP_ID = "921ce8ecc1c64aa6904740d91c22ec93";
var SP_REDIR = location.origin + location.pathname;
var SP_SCOPE =
    "streaming user-read-email user-read-private user-modify-playback-state user-read-playback-state";

function b64(buf) {
    return btoa(String.fromCharCode.apply(null, new Uint8Array(buf)))
        .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function spLogin() {
    var v = b64(crypto.getRandomValues(new Uint8Array(32)));
    localStorage.setItem("spVer", v);
    var c = b64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)));
    location.href =
        "https://accounts.spotify.com/authorize?" +
        new URLSearchParams({
            client_id: SP_ID,
            response_type: "code",
            redirect_uri: SP_REDIR,
            scope: SP_SCOPE,
            code_challenge_method: "S256",
            code_challenge: c,
        });
}
function spSave(d) {
    localStorage.setItem(
        "spTok",
        JSON.stringify({
            at: d.access_token,
            rt: d.refresh_token || JSON.parse(localStorage.getItem("spTok") || "{}").rt,
            exp: Date.now() + d.expires_in * 1000,
        }),
    );
}
async function spToken() {
    var t = JSON.parse(localStorage.getItem("spTok") || "null");
    if (!t) return null;
    if (Date.now() < t.exp - 60000) return t.at;
    var r = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: t.rt,
            client_id: SP_ID,
        }),
    });
    var d = await r.json();
    if (!d.access_token) {
        localStorage.removeItem("spTok");
        return null;
    }
    spSave(d);
    return d.access_token;
}
async function spCallback() {
    var c = new URLSearchParams(location.search).get("code");
    if (!c) return false;
    var r = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            grant_type: "authorization_code",
            code: c,
            redirect_uri: SP_REDIR,
            client_id: SP_ID,
            code_verifier: localStorage.getItem("spVer") || "",
        }),
    });
    var d = await r.json();
    history.replaceState(null, "", location.pathname);
    if (d.access_token) {
        spSave(d);
        return true;
    }
    return false;
}

function musicHtml(b) {
    return (
        '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>' +
        '<div class="sp">' +
        '<div class="sp-head"><div class="sp-cover" id="sp-cover">♪</div><div>' +
        "<small>" + g(b, "sub") + "</small><h2>" + b.title + "</h2>" +
        '<p id="sp-count">Albert</p></div></div>' +
        '<div class="sp-ctl"><button class="sp-play" id="sp-pp" aria-label="Play">▶</button>' +
        '<button class="sp-login" id="sp-login">' +
        (lang == "id" ? "Login Spotify Premium (durasi penuh)" : "Log in with Spotify Premium (full duration)") +
        "</button></div>" +
        '<ul class="sp-list" id="sp-list"><li class="sp-msg">' +
        (lang == "id" ? "Memuat lagu…" : "Loading songs…") + "</li></ul>" +
        '<div class="sp-bar" id="sp-bar"><div class="sp-now"><b id="sp-nt">–</b><small id="sp-na"></small></div>' +
        '<div class="sp-prog"><span id="sp-c">0:00</span><div class="sp-track" id="sp-tr"><i id="sp-f"></i></div><span id="sp-e">0:30</span></div></div>' +
        "</div>"
    );
}

/* --- Preview 30 detik (iTunes) untuk semua pengunjung --- */
function initMusic(b) {
    spStop();
    document.getElementById("sp-login").addEventListener("click", spLogin);
    if (localStorage.getItem("spTok")) {
        document.getElementById("sp-login").style.display = "none";
        return initMusicFull(b);
    }
    var audio = new Audio(),
        data = [],
        idx = -1,
        list = document.getElementById("sp-list"),
        pp = document.getElementById("sp-pp");
    window.spA = audio;

    function get(s) {
        var p = spParse(s);
        return fetch(
            "https://itunes.apple.com/search?media=music&entity=song&limit=15&term=" +
                encodeURIComponent(p.t + " " + p.a),
        )
            .then(function (r) { return r.json(); })
            .then(function (d) {
                var ok = (d.results || []).filter(function (x) { return x.previewUrl; });
                return spPick(
                    ok,
                    p.a,
                    function (x) { return x.trackName; },
                    function (x) { return x.artistName; },
                );
            })
            .catch(function () { return null; });
    }
    function paint() {
        var rows = list.querySelectorAll(".sp-row");
        rows.forEach(function (r, i) {
            r.classList.toggle("on", i == idx);
            r.classList.toggle("pl", i == idx && !audio.paused);
        });
        pp.textContent = audio.paused ? "▶" : "❚❚";
    }
    function play(i) {
        idx = i;
        var t = data[i];
        audio.src = t.previewUrl;
        audio.play().catch(function () {});
        document.getElementById("sp-nt").textContent = t.trackName;
        document.getElementById("sp-na").textContent = t.artistName;
        document.getElementById("sp-bar").classList.add("show");
        paint();
    }

    Promise.all(b.tracks.map(get)).then(function (res) {
        if (window.spA !== audio) return; /* panel sudah ditutup */
        data = res.filter(Boolean);
        if (!data.length) {
            list.innerHTML =
                '<li class="sp-msg">' +
                (lang == "id" ? "Lagu gagal dimuat." : "Could not load songs.") + "</li>";
            return;
        }
        document.getElementById("sp-count").textContent =
            "Albert · " + data.length + (lang == "id" ? " lagu" : " songs");
        document.getElementById("sp-cover").innerHTML =
            '<img src="' + data[0].artworkUrl100.replace("100x100", "300x300") + '" alt="">';
        list.innerHTML = data
            .map(function (t, i) {
                return (
                    '<li class="sp-row" data-i="' + i + '">' +
                    '<span class="sp-n">' + (i + 1) + "</span>" +
                    '<span class="sp-ic"><img src="' + t.artworkUrl100 + '" alt="" loading="lazy"></span>' +
                    '<span class="sp-t"><b>' + t.trackName + "</b><small>" + t.artistName + "</small></span>" +
                    '<span class="sp-d">0:30</span>' +
                    '<a class="sp-l" href="' + t.trackViewUrl + '" target="_blank" rel="noreferrer" aria-label="Apple Music">↗</a>' +
                    "</li>"
                );
            })
            .join("");
    });

    list.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        var li = e.target.closest(".sp-row");
        if (!li) return;
        var i = +li.dataset.i;
        if (i == idx) {
            audio.paused ? audio.play() : audio.pause();
        } else play(i);
    });
    pp.addEventListener("click", function () {
        if (!data.length) return;
        if (idx < 0) play(0);
        else audio.paused ? audio.play() : audio.pause();
    });
    document.getElementById("sp-tr").addEventListener("click", function (e) {
        if (idx < 0 || !audio.duration) return;
        var r = this.getBoundingClientRect();
        audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
    });
    audio.addEventListener("timeupdate", function () {
        if (!audio.duration) return;
        document.getElementById("sp-c").textContent = spFmt(Math.floor(audio.currentTime));
        document.getElementById("sp-f").style.width =
            (audio.currentTime / audio.duration) * 100 + "%";
    });
    audio.addEventListener("play", paint);
    audio.addEventListener("pause", paint);
    audio.addEventListener("ended", function () {
        play((idx + 1) % data.length);
    });
}

/* --- Lagu penuh (Spotify Web Playback SDK, Premium) --- */
function initMusicFull(b) {
    var me = {
            pause: function () {
                if (player) player.disconnect();
            },
        },
        list = document.getElementById("sp-list"),
        pp = document.getElementById("sp-pp"),
        data = [],
        idx = -1,
        dev = null,
        player = null,
        paused = true,
        pos = 0,
        dur = 0,
        last = 0;
    window.spA = me;

    function api(path, opt) {
        return spToken().then(function (t) {
            opt = opt || {};
            opt.headers = { Authorization: "Bearer " + t, "Content-Type": "application/json" };
            return fetch("https://api.spotify.com/v1" + path, opt);
        });
    }
    function msg(t) {
        list.innerHTML = '<li class="sp-msg">' + t + "</li>";
    }
    function paint() {
        list.querySelectorAll(".sp-row").forEach(function (r, i) {
            r.classList.toggle("on", i == idx);
            r.classList.toggle("pl", i == idx && !paused);
        });
        pp.textContent = paused ? "▶" : "❚❚";
        if (idx < 0 || !data[idx]) return;
        document.getElementById("sp-nt").textContent = data[idx].name;
        document.getElementById("sp-na").textContent = data[idx].artist;
        document.getElementById("sp-e").textContent = spFmt(Math.floor(dur / 1000));
        document.getElementById("sp-bar").classList.add("show");
    }
    function play(i) {
        if (!dev) return;
        player.activateElement();
        api("/me/player/play?device_id=" + dev, {
            method: "PUT",
            body: JSON.stringify({
                uris: data.map(function (t) { return t.uri; }),
                offset: { position: i },
            }),
        });
    }

    Promise.all(
        b.tracks.map(function (s) {
            var p = spParse(s);
            var query = "track:" + p.t + (p.a ? " artist:" + p.a : "");
            return api("/search?type=track&limit=10&q=" + encodeURIComponent(query))
                .then(function (r) { return r.json(); })
                .then(function (d) {
                    var t =
                        d.tracks &&
                        spPick(
                            d.tracks.items,
                            p.a,
                            function (x) { return x.name; },
                            function (x) {
                                return x.artists.map(function (a) { return a.name; }).join(" ");
                            },
                        );
                    return (
                        t && {
                            uri: t.uri,
                            name: t.name,
                            artist: t.artists[0].name,
                            img: t.album.images[t.album.images.length - 1].url,
                            big: t.album.images[0].url,
                            ms: t.duration_ms,
                            url: t.external_urls.spotify,
                        }
                    );
                })
                .catch(function () { return null; });
        }),
    ).then(function (res) {
        if (window.spA !== me) return;
        data = res.filter(Boolean);
        if (!data.length) {
            msg(
                lang == "id"
                    ? "Login kedaluwarsa atau akun belum didaftarkan."
                    : "Session expired or account not allowlisted.",
            );
            localStorage.removeItem("spTok");
            return;
        }
        document.getElementById("sp-count").textContent =
            "Albert · " + data.length + (lang == "id" ? " lagu" : " songs");
        document.getElementById("sp-cover").innerHTML =
            '<img src="' + data[0].big + '" alt="">';
        list.innerHTML = data
            .map(function (t, i) {
                return (
                    '<li class="sp-row" data-i="' + i + '"><span class="sp-n">' + (i + 1) + "</span>" +
                    '<span class="sp-ic"><img src="' + t.img + '" alt="" loading="lazy"></span>' +
                    '<span class="sp-t"><b>' + t.name + "</b><small>" + t.artist + "</small></span>" +
                    '<span class="sp-d">' + spFmt(Math.round(t.ms / 1000)) + "</span>" +
                    '<a class="sp-l" href="' + t.url + '" target="_blank" rel="noreferrer" aria-label="Spotify">↗</a></li>'
                );
            })
            .join("");
    });

    var s = document.createElement("script");
    function boot() {
        player = new Spotify.Player({
            name: "Albert Portfolio",
            getOAuthToken: function (cb) { spToken().then(cb); },
            volume: 0.8,
        });
        player.addListener("ready", function (e) { dev = e.device_id; });
        player.addListener("account_error", function () {
            msg(lang == "id" ? "Akun ini bukan Premium." : "This account is not Premium.");
        });
        player.addListener("authentication_error", function () {
            localStorage.removeItem("spTok");
            msg("Login gagal, coba lagi.");
        });
        player.addListener("player_state_changed", function (st) {
            if (!st) return;
            paused = st.paused;
            pos = st.position;
            dur = st.duration;
            last = Date.now();
            var u = st.track_window.current_track.uri;
            idx = data.findIndex(function (t) { return t.uri == u; });
            paint();
        });
        player.connect();
    }
    if (window.Spotify) boot();
    else {
        window.onSpotifyWebPlaybackSDKReady = boot;
        s.src = "https://sdk.scdn.co/spotify-player.js";
        document.body.appendChild(s);
    }

    window.spT = setInterval(function () {
        if (!dur) return;
        var p = paused ? pos : pos + (Date.now() - last);
        document.getElementById("sp-c").textContent = spFmt(Math.floor(p / 1000));
        document.getElementById("sp-f").style.width = Math.min(100, (p / dur) * 100) + "%";
    }, 500);

    list.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        var li = e.target.closest(".sp-row");
        if (!li) return;
        var i = +li.dataset.i;
        if (i == idx) {
            player.activateElement();
            player.togglePlay();
        } else play(i);
    });
    pp.addEventListener("click", function () {
        if (!data.length || !dev) return;
        if (idx < 0) play(0);
        else {
            player.activateElement();
            player.togglePlay();
        }
    });
    document.getElementById("sp-tr").addEventListener("click", function (e) {
        if (idx < 0 || !dur) return;
        var r = this.getBoundingClientRect();
        player.seek(((e.clientX - r.left) / r.width) * dur);
    });
}

/* ============ GITHUB PANEL ============ */
function ghHtml(b) {
    var u = "https://github.com/" + b.user;
    var rp = b.repos
        .map(function (p, j) {
            return (
                '<article class="gh-repo"><div class="gh-rt"><a href="' + u + "/" + p[0] +
                '" target="_blank" rel="noreferrer">' + p[0] +
                '</a><span class="gh-pub">Public</span></div><p>' +
                (lang == "id" ? ID.github.rd[j] : p[1]) +
                '</p><div class="gh-rm"><span><i class="gh-dot" style="background:' + p[3] +
                '"></i>' + p[2] + "</span><span>★ " + p[4] + "</span></div></article>"
            );
        })
        .join("");
    return (
        '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>' +
        '<div class="gh-head"><div class="gh-av">' + avInGit() +
        '</div><div><div class="gh-name">Alberto</div><div class="gh-user">' + b.user +
        "</div></div></div>" +
        '<p class="gh-bio"></p>' +
        '<a class="gh-btn" href="' + u + '" target="_blank" rel="noreferrer">Follow</a>' +
        '<div class="gh-stats"><span><b>33</b> repositories</span><span><b>14</b> followers</span><span><b>21</b> following</span></div>' +
        '<h3 class="gh-h">Pinned</h3><div class="gh-repos">' + rp + "</div>" +
        '<h3 class="gh-h"><p class="gh-total" id="gh-total"></p></h3>' +
        '<div class="gh-box">' +
        '<img class="gh-img" src="https://ghchart.rshah.org/39d353/godspeed28" alt="GitHub contributions" loading="lazy">' +
        '<div class="gh-leg"><span>Less</span><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>More</span></div>' +
        "</div>" +
        '<a class="gh-btn go" style="margin-top:20px" href="' + u + '" target="_blank" rel="noreferrer">' +
        UI[lang].open + "</a>"
    );
}
function loadContrib() {
    var el = document.getElementById("gh-total");
    if (!el) return;
    var y = String(new Date().getFullYear());
    fetch("https://github-contributions-api.jogruber.de/v4/godspeed28")
        .then(function (r) { return r.json(); })
        .then(function (d) {
            var n = d.total && d.total[y];
            el.textContent = n != null ? n + " contributions in " + y : "";
        })
        .catch(function () {});
}

/* ============ STEAM PANEL ============ */
function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
}
function stHdr(id) {
    return "https://cdn.cloudflare.steamstatic.com/steam/apps/" + (+id || 0) + "/header.jpg";
}
function stNum(n) {
    return (Number(n) || 0).toLocaleString(lang == "id" ? "id-ID" : "en-US");
}
function stHtml() {
    return (
        '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>' +
        '<div id="st-body"><p class="st-msg">' + UI[lang].stLoad + "</p></div>"
    );
}
function loadSteam(b) {
    var box = document.getElementById("st-body"),
        t = UI[lang];
    if (!box) return;

    function show(d) {
        if (!document.body.contains(box)) return; /* panel sudah ditutup */
        var av = /^https:\/\//.test(d.avatar || "") ? d.avatar : "",
            link = /^https:\/\/steamcommunity\.com\//.test(d.url || "") ? d.url : "",
            on = d.game || d.state > 0,
            cls = d.game ? "ingame" : on ? "online" : "offline",
            status = d.game ? t.stPlaying + " " + esc(d.game) : on ? t.stOnline : t.stOffline,
            recent = d.games || [],
            lib = (d.library || []).filter(function (x) { return x.total > 0; }).slice(0, 8),
            h2w = Math.round(recent.reduce(function (s, x) { return s + (Number(x.h2w) || 0); }, 0) * 10) / 10;

        var actHtml = recent
            .map(function (x) {
                return (
                    '<div class="st-act"><img class="st-cap" src="' + stHdr(x.id) +
                    '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' +
                    '<div class="st-ai"><b>' + esc(x.name) + "</b><span>" +
                    stNum(x.total) + " " + t.stOnRecord + "</span><small>" +
                    (Number(x.h2w) || 0) + " " + t.stH2w + "</small></div></div>"
                );
            })
            .join("");

        var rows = lib
            .map(function (x) {
                return (
                    '<li class="st-row">' +
                    (/^https:\/\//.test(x.icon || "")
                        ? '<img class="st-ic" src="' + esc(x.icon) + '" alt="" loading="lazy">'
                        : '<span class="st-ic"></span>') +
                    '<span class="st-t">' + esc(x.name) + "</span>" +
                    '<span class="st-d">' + stNum(x.total) + (lang == "id" ? " jam" : " hrs") + "</span></li>"
                );
            })
            .join("");

        box.innerHTML =
            '<div class="st-top"><div class="st-frame ' + cls + '">' +
            (av ? '<img src="' + esc(av) + '" alt="">' : "") + "</div>" +
            '<div class="st-id"><div class="st-name">' + esc(d.name) + "</div>" +
            '<div class="st-status ' + cls + '">' + status + "</div>" +
            (link ? '<a class="st-btn" href="' + esc(link) + '" target="_blank" rel="noreferrer">' + t.stOpen + "</a>" : "") +
            "</div></div>" +
            '<div class="st-stats"><div><b>' + stNum(d.totalGames) + "</b><span>" + t.stGames + "</span></div>" +
            "<div><b>" + stNum(d.totalHours) + "</b><span>" + t.stHours + "</span></div></div>" +
            '<div class="st-sec"><div class="st-sh"><span>' + t.stActivity + "</span><em>" +
            h2w + " " + t.stH2w + "</em></div>" +
            (actHtml || '<p class="st-msg">' + t.stNone + "</p>") + "</div>" +
            (rows ? '<div class="st-sec"><div class="st-sh"><span>' + t.stTop + '</span></div><ul class="st-list">' + rows + "</ul></div>" : "");
    }

    try {
        var c = JSON.parse(localStorage.getItem("stCache2") || "null");
        if (c && Date.now() - c.t < 600000) return show(c.d); /* cache 10 menit */
    } catch (e) {}

    fetch(b.api)
        .then(function (r) {
            if (!r.ok) throw 0;
            return r.json();
        })
        .then(function (d) {
            try {
                var slim = Object.assign({}, d, {
                    library: (d.library || []).slice(0, 8).map(function (x) {
                        return { id: x.id, name: x.name, icon: x.icon, total: x.total };
                    }),
                });
                localStorage.setItem("stCache2", JSON.stringify({ t: Date.now(), d: slim }));
            } catch (e) {}
            show(d);
        })
        .catch(function () {
            if (document.body.contains(box)) box.innerHTML = '<p class="st-msg">' + t.stErr + "</p>";
        });
}

/* ============ FORM KONTAK ============ */
function formHtml() {
    var t = UI[lang];
    return (
        '<form class="cf" id="cf" novalidate>' +
        "<label>" + t.fName + '<input name="name" type="text" autocomplete="name" maxlength="80"></label>' +
        "<label>" + t.fEmail + '<input name="email" type="email" autocomplete="email" maxlength="120"></label>' +
        "<label>" + t.fMsg + '<textarea name="message" maxlength="2000"></textarea></label>' +
        '<input class="cf-hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<div class="cf-captcha" id="cf-captcha"></div>' +
        '<button class="btn" type="submit" id="cf-send">' + t.fSend + "</button>" +
        '<p class="cf-msg" id="cf-msg" role="status"></p></form>'
    );
}
var EJS = {
    service: "service_qlgye0l",
    template: "template_ctp166f",
    key: "okyksMBrSIxlG56cy",
};
var RC = { site: "6LfxQEAuAAAAAF3FY3RRDdLnOHfLcnUjZGWocAvt" };

var rcReady = null;
function loadRecaptcha() {
    if (rcReady) return rcReady;
    rcReady = new Promise(function (resolve, reject) {
        window.onRcLoad = resolve;
        var s = document.createElement("script");
        s.src = "https://www.google.com/recaptcha/api.js?onload=onRcLoad&render=explicit&hl=" + lang;
        s.async = true;
        s.defer = true;
        s.onerror = function () {
            rcReady = null;
            reject();
        };
        document.head.appendChild(s);
    });
    return rcReady;
}
/* widget reCAPTCHA lebarnya tetap 304px: perkecil kalau kotaknya lebih sempit */
function fitCaptcha(box) {
    var w = box.clientWidth,
        el = box.firstElementChild;
    if (!el) return;
    var s = w > 0 && w < 304 ? w / 304 : 1;
    el.style.transformOrigin = "0 0";
    el.style.transform = s < 1 ? "scale(" + s + ")" : "";
    box.style.height = s < 1 ? Math.ceil(78 * s) + "px" : "";
}
window.addEventListener("resize", function () {
    var b = document.getElementById("cf-captcha");
    if (b) fitCaptcha(b);
});
function rcTheme() {
    var d = root.dataset.theme
        ? root.dataset.theme == "dark"
        : matchMedia("(prefers-color-scheme:dark)").matches;
    return d ? "dark" : "light";
}
function initForm() {
    var f = document.getElementById("cf"),
        btn = document.getElementById("cf-send"),
        out = document.getElementById("cf-msg"),
        box = document.getElementById("cf-captcha"),
        t = UI[lang],
        wid = null;

    loadRecaptcha()
        .then(function () {
            if (!document.body.contains(box)) return; /* panel sudah ditutup/digambar ulang */
            wid = grecaptcha.render(box, { sitekey: RC.site, theme: rcTheme() });
            fitCaptcha(box);
        })
        .catch(function () {
            out.textContent = t.fCapErr;
        });

    function done(text) {
        out.textContent = text;
        btn.disabled = false;
        btn.textContent = t.fSend;
        if (wid !== null) grecaptcha.reset(wid); /* token hanya berlaku sekali */
    }

    f.addEventListener("submit", function (e) {
        e.preventDefault();
        var d = new FormData(f);
        if (d.get("_honey")) return; /* jebakan bot */
        var name = d.get("name").trim(),
            email = d.get("email").trim(),
            msg = d.get("message").trim();
        if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
            out.textContent = t.fFill;
            return;
        }
        var token = wid !== null ? grecaptcha.getResponse(wid) : "";
        if (!token) {
            out.textContent = t.fCaptcha;
            return;
        }
        btn.disabled = true;
        btn.textContent = t.fSending;
        out.textContent = "";
        fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                service_id: EJS.service,
                template_id: EJS.template,
                user_id: EJS.key,
                template_params: {
                    name: name,
                    reply_to: email,
                    message: msg,
                    lang: lang.toUpperCase(),
                    page: location.href,
                    time: new Date().toLocaleString("id-ID"),
                    "g-recaptcha-response": token,
                },
            }),
        })
            .then(function (r) {
                return r.text().then(function (body) {
                    if (r.ok) {
                        f.reset();
                        done(t.fOk);
                    } else {
                        done(t.fErr + " (" + body + ")");
                    }
                });
            })
            .catch(function (err) {
                done(t.fErr + " (" + (err && err.message ? err.message : "network") + ")");
            });
    });
}

/* ============ ICONS ============ */
var ICO_COPY =
    '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="9" y="9" width="13" height="13" rx="2"></rect>' +
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
var ICO_OK =
    '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M20 6 9 17l-5-5"></path></svg>';

/* ============ PANEL ============ */
/* catat interaksi; aman dipanggil walau analitik tidak terpasang */
function track(name) {
    try {
        if (window.umami && umami.track) umami.track(name);
        else if (window.goatcounter && goatcounter.count)
            goatcounter.count({ path: "event/" + name, title: name, event: true });
    } catch (e) {}
}
function sel(id) {
    var b = B.filter(function (x) {
        return x.id == id;
    })[0];
    if (!b) return;
    spStop();
    cur = id;
    var h =
        '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>' +
        (b.id == "about"
            ? '<div class="gh-av" style="margin-bottom:14px">' + avIn() + "</div>"
            : "") +
        '<p class="eyebrow">' + g(b, "sub") + "</p><h2>" + b.title +
        '</h2><p class="desc">' + g(b, "desc") + "</p>";
    if (b.gh) h = ghHtml(b);
    if (b.music) h = musicHtml(b);
    if (b.steam) h = stHtml();
    if (b.skills)
        h +=
            '<div class="chips">' +
            b.skills.map(function (s) { return "<span>" + s + "</span>"; }).join("") +
            "</div>";
    if (b.projects)
        h +=
            '<div class="projs">' +
            b.projects
                .map(function (p, j) {
                    var im = p[4]
                        ? '<img class="shot" src="' + p[4] + '" alt="' + p[1] + '" loading="lazy">'
                        : '<div class="shot">' + p[1] + "</div>";
                    var lk =
                        (p[5] ? '<a href="' + p[5] + '" target="_blank" rel="noreferrer">Demo ↗</a>' : "") +
                        (p[6] ? '<a href="' + p[6] + '" target="_blank" rel="noreferrer">Repo ↗</a>' : "");
                    return (
                        '<article class="proj">' + im + "<small>" + p[0] + "</small><h3>" + p[1] +
                        "</h3><p>" + ((g(b, "pd") || [])[j] || p[3]) +
                        '</p><span class="stack">' + p[2] + "</span>" +
                        (lk ? '<div class="links">' + lk + "</div>" : "") +
                        "</article>"
                    );
                })
                .join("") +
            "</div>";
    if (b.form) h += formHtml();
    if (b.items)
        h +=
            '<ul class="d">' +
            g(b, "items").map(function (s) { return "<li>" + s + "</li>"; }).join("") +
            "</ul>";
    if (b.acts)
        h +=
            '<div class="acts">' +
            g(b, "acts")
                .map(function (a) {
                    return '<a href="' + a[1] + '" target="_blank" rel="noreferrer">' + a[0] + "</a>";
                })
                .join("") +
            "</div>";
    if (b.copy)
        h +=
            '<div class="acts"><button id="cp">' + ICO_COPY + "<span>" +
            UI[lang].copy + "</span></button></div>";
    panel.classList.toggle("gh", !!b.gh);
    panel.classList.toggle("steam", !!b.steam);
    panel.innerHTML = h;
    if (b.music) initMusic(b);
    if (b.gh) loadContrib();
    if (b.form) initForm();
    if (b.steam) loadSteam(b);
    panel.scrollTop = 0;
    panel.classList.add("open");
    shade.classList.add("open");
    document.getElementById("xb").addEventListener("click", close);
    document.getElementById("xb").focus({ preventScroll: true });
    var cp = document.getElementById("cp");
    if (cp)
        cp.addEventListener("click", function () {
            var t = b.copy;
            function ok() {
                cp.innerHTML = ICO_OK + "<span>" + UI[lang].copied + "</span>";
                setTimeout(function () {
                    cp.innerHTML = ICO_COPY + "<span>" + UI[lang].copy + "</span>";
                }, 2000);
            }
            function no() {
                cp.innerHTML = ICO_COPY + "<span>" + t + "</span>";
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(t).then(ok, no);
            } else {
                no();
            }
        });
}
function close() {
    if (!cur) return;
    spStop();
    cur = null;
    panel.classList.remove("open");
    shade.classList.remove("open");
}

/* ============ EVENTS ============ */
q.addEventListener("input", function () {
    all = false; /* mulai mengetik: mode "semua" mati, hasil mengikuti pencarian */
    filter();
});
q.addEventListener("keydown", function (e) {
    if (e.key == "ArrowDown") {
        e.preventDefault();
        if (shown.length) {
            act = (act + 1) % shown.length;
            draw();
        }
    } else if (e.key == "ArrowUp") {
        e.preventDefault();
        if (shown.length) {
            act = (act - 1 + shown.length) % shown.length;
            draw();
        }
    } else if (e.key == "Enter" && shown[act]) {
        e.preventDefault();
        sel(shown[act].id);
    }
});
list.addEventListener("click", function (e) {
    var li = e.target.closest("li");
    if (li) sel(li.dataset.id);
});
list.addEventListener("mousemove", function (e) {
    var li = e.target.closest("li");
    if (!li) return;
    var i = shown.findIndex(function (b) {
        return b.id == li.dataset.id;
    });
    if (i > -1 && i != act) {
        act = i;
        draw();
    }
});
shade.addEventListener("click", close);
document.addEventListener("keydown", function (e) {
    if (e.key == "Escape") close();
});
function ui() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (e) {
        e.textContent = UI[lang][e.dataset.t];
    });
    document.getElementById("lg").textContent = lang == "id" ? "EN" : "ID";
    q.placeholder = UI[lang].ph;
    filter();
}
function store(k, v) {
    try {
        localStorage.setItem(k, v);
    } catch (x) {}
}
document.addEventListener("keydown", function (e) {
    var t = e.target && e.target.tagName;
    if (
        (e.key == "/" && t != "INPUT" && t != "TEXTAREA") ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() == "k")
    ) {
        e.preventDefault();
        if (cur) close();
        q.focus();
        q.select();
    }
});
document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-open]");
    if (a) {
        e.preventDefault();
        sel(a.dataset.open);
    }
});
document.getElementById("lg").addEventListener("click", function () {
    lang = lang == "id" ? "en" : "id";
    store("lang", lang);
    ui();
    if (cur) sel(cur);
});
document.getElementById("tm").addEventListener("click", function () {
    var d = root.dataset.theme
        ? root.dataset.theme == "dark"
        : matchMedia("(prefers-color-scheme:dark)").matches;
    root.dataset.theme = d ? "light" : "dark";
    store("theme", root.dataset.theme);
});
try {
    var sl = localStorage.getItem("lang"),
        st = localStorage.getItem("theme");
    if (sl == "en" || sl == "id") lang = sl;
    if (st == "light" || st == "dark") root.dataset.theme = st;
} catch (x) {}
ui();
draw();
spCallback().then(function (ok) {
    if (ok) sel("music");
});

