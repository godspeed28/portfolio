/* Edit daftar ini untuk personalisasi.
   Project: [kategori, judul, stack, deskripsi, gambar, link demo, link repo] */
var B = [
    {
        id: "about",
        name: "about",
        title: "Albert",
        sub: "About me",
        desc: "I’m a full stack developer who builds clear, reliable web applications, from the interface to the database, that solve real problems.",
        items: [
            "Albert · Full Stack Developer",
            "Education: Dian Nuswantoro University",
            "I build useful, easy-to-use digital products",
        ],
        acts: [
            [
                "Email",
                "https://mail.google.com/mail/?view=cm&to=albertog4taz28@gmail.com",
            ],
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
            "HTML",
            "CSS",
            "JavaScript",
            "Tailwind CSS",
            "Bootstrap",
            "Next.js",
            "React",
            "Node.js",
            "PHP",
            "Laravel",
            "CodeIgniter",
            "Filament",
            "MySQL",
            "Git",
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
    {
        id: "experience",
        name: "experience",
        title: "Experience",
        sub: "Experience and collaboration",
        desc: "Where I’ve worked and the teams I’ve been part of.",
        items: [
            "B.Sc. in Computer Science · Dian Nuswantoro University · 2023 – Present",
            "Web Developer (Freelance) · Kata Software Indonesia · 2025 · Built company profile websites and APIs using Next.js, Laravel, and Filament",
            "Web Developer (Intern) · DPMPTSP of Central Java Province · Oct – Nov 2026 · Developed a web-based Public Relations Information System using Laravel, Filament, and Livewire",
        ],
    },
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
        id: "journey",
        name: "journey",
        title: "Journey",
        sub: "My journey",
        desc: "The path, interests, and mindset behind my work.",
        items: [
             "Learning by building, while cracking the whip so the AI works overtime",
        "Exploring new tech, with AI as the horse and me as the coachman",
        "Turning challenges into solutions, and blaming the AI when it fails",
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
            [
                "portfolio",
                "",
                "JavaScript",
                "#f1e05a",
                // "#4f5d95",
                5,
                1,
            ],
            [
                "javascript",
                "",
                "JavaScript",
                "#f1e05a",
                4,
                1,
            ],
            [
                "php",
                "",
                "PHP",
                // "#58a6ff",
                "#4f5d95",
                4,
                1,
            ],
            [
                "pbo",
                "Repository for Object-Oriented Programming Course",
                "Java",
                "#b07219",
                4,
                1,
            ],
        ],
    },
    {
        id: "contact",
        name: "contact",
        title: "Contact",
        sub: "Get in touch",
        desc: "Open to projects, internships and full-time roles. Reach out any time.",
        items: [
            "Email · albertog4taz28@gmail.com",
            "WhatsApp · +62 812 3626 2924",
            "Based in Indonesia",
        ],
        copy: "albertog4taz28@gmail.com",
        acts: [
            ["Email", "https://mail.google.com/mail/?view=cm&to=albertog4taz28@gmail.com"],
            ["WhatsApp", "https://wa.me/6281236262924"],
            //   ["LinkedIn", "https://www.linkedin.com/"],
        ],
    },
    {
        id: "cv",
        name: "cv",
        title: "CV",
        sub: "Resume",
        desc: "My resume with education, projects and experience.",
        items: ["Format: PDF"],
        acts: [["Open CV", "/files/cv-albert.pdf"]],
    },
];
var PHOTO = "img/abekolin.jpg"; /* tempel foto sebagai data:image/... untuk mengganti huruf A */
var PHOTO_GIT = "img/github.jpg"; /* tempel foto sebagai data:image/... untuk mengganti huruf A di panel GitHub */
var root = document.documentElement,
    lang = "id";
var UI = {
    id: {
        hi: "Hi, saya",
        lead: "Full stack developer yang membuat aplikasi yang jelas dan berguna. Ketik atau pilih bagian di samping untuk melihat karya saya.",
        contact: "Hubungi saya",
        cv: "Unduh CV",
        empty: "Tidak ada hasil. Coba “projects” atau “skills”.",
        keys: "↑ ↓ pindah · Enter buka · Esc tutup · / cari",
        bio: "Full stack developer · membangun aplikasi yang jelas dan berguna.",
        contrib: "Kontribusi (contoh)",
        open: "Buka di GitHub",
        copy: "Salin email",
        copied: "Tersalin!",
        note: "Konten contoh. Ubah data di bagian atas script.",
    },
    en: {
        hi: "Hi, I’m",
        lead: "A full stack developer who builds clear, useful applications. Type or pick a section to see my work.",
        contact: "Contact me",
        cv: "Download CV",
        empty: "No match. Try “projects” or “skills”.",
        keys: "↑ ↓ move · Enter open · Esc close · / search",
        bio: "Full stack developer · building clear, useful applications.",
        contrib: "Contributions (sample)",
        open: "Open on GitHub",
        copy: "Copy email",
        copied: "Copied!",
        note: "Placeholder content. Edit the data at the top of the script.",
    },
};
var ID = {
    about: {
        sub: "Tentang saya",
        desc: "Saya full stack developer yang membuat aplikasi web yang jelas dan andal, dari tampilan hingga database, untuk menyelesaikan masalah nyata.",
        items: [
            "Albert · Full Stack Developer",
            "Pendidikan: Universitas Dian Nuswantoro",
            "Saya membuat produk digital yang berguna dan mudah dipakai",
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
            "Kompany profile website dan API untuk KATA Software Indonesia.",
            "Sistem laundry pickup dan delivery dengan situs pelanggan dan dashboard admin.",
            "Portal berita PTSP Jawa Tengah berbasis web serta dashboard admin untuk agenda, arsip media, dan penerbitan berita.",
        ],
    },
    experience: {
        sub: "Pengalaman dan kolaborasi",
        desc: "Tempat saya bekerja dan tim yang pernah saya ikuti.",
        items: [
            "S.Kom. Teknik Informatika · Universitas Dian Nuswantoro · 2023 – Sekarang",
            "Web Developer (Freelance) · Kata Software Indonesia · 2025 · Membangun website company profile dan API menggunakan Next.js, Laravel, dan Filament",
            "Web Developer (Magang) · DPMPTSP Provinsi Jawa Tengah · Okt – Nov 2026 · Mengembangkan Sistem Informasi Humas PTSP berbasis web menggunakan Laravel, Filament, dan Livewire",
        ],
    },
    certificates: {
        sub: "Sertifikat dan pencapaian",
        desc: "Kursus, sertifikasi, dan penghargaan.",
        items: [
            'IBM Machine Learning Professional Certificate · IBM via Coursera · 6 Kursus · 29 Nov 2025 · <a href="https://www.coursera.org/account/accomplishments/professional-cert/H6EQODYLBT5J" target="_blank" rel="noopener noreferrer">Verifikasi sertifikat →</a>',
            'Sertifikat Resmi Anggota IMPHNEN · Komunitas IMPHNEN, Nusa Tenggara Timur · 30 Nov 2026 · <a href="https://imphnen.dev/sertifikat/abe_kolin" target="_blank" rel="noopener noreferrer">Verifikasi sertifikat →</a>',
        ],
    },
   journey: {
    sub: "Perjalanan saya",
    desc: "Jalan, minat, dan pola pikir di balik karya saya.",
    items: [
        "Belajar dengan membangun, sambil memecut AI supaya ikut lembur",
        "Menjelajahi teknologi baru, dengan AI sebagai kuda dan saya sebagai kusirnya",
        "Mengubah tantangan menjadi solusi, kalau gagal ya AI yang disalahkan",
    ],
},
    github: {
        sub: "Profil dan repositori",
        rd: [
            "",
            "",
            "",
            "Repo untuk Mata Kuliah Pemrograman Berorientasi Objek",
        ],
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
    cv: {
        sub: "Resume",
        desc: "Resume saya berisi pendidikan, proyek, dan pengalaman.",
        items: ["Format: PDF"],
        acts: [["Buka CV", "/files/cv-albert.pdf"]],
    },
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
    shown = B.slice(),
    act = 0;
function draw() {
    list.innerHTML = shown
        .map(function (b, i) {
            return (
                '<li role="option" id="o-' +
                b.id +
                '" data-id="' +
                b.id +
                '" aria-selected="' +
                (i == act) +
                '"><span class="n">' +
                b.name +
                '</span><span class="s">' +
                g(b, "sub") +
                "</span></li>"
            );
        })
        .join("");
    empty.style.display = shown.length ? "none" : "block";
    q.setAttribute(
        "aria-activedescendant",
        shown[act] ? "o-" + shown[act].id : "",
    );
}
function filter() {
    var t = q.value.trim().toLowerCase();
    shown = B.filter(function (b) {
        return (
            !t || b.name.indexOf(t) > -1 || g(b, "sub").toLowerCase().indexOf(t) > -1
        );
    });
    act = 0;
    draw();
}
function ghHtml(b) {
    var s = 7,
        gr = "",
        i;
    for (i = 0; i < 154; i++) {
        s = (s * 9301 + 49297) % 233280;
        var r = s / 233280;
        gr +=
            '<i class="l' +
            (r < 0.35 ? 0 : r < 0.6 ? 1 : r < 0.8 ? 2 : r < 0.93 ? 3 : 4) +
            '" style="animation-delay:' +
            Math.floor(i / 7) * 30 +
            'ms"></i>';
    }
    var u = "https://github.com/" + b.user;
    var rp = b.repos
        .map(function (p, j) {
            return (
                '<article class="gh-repo"><div class="gh-rt"><a href="' +
                u +
                "/" +
                p[0] +
                '" target="_blank" rel="noreferrer">' +
                p[0] +
                '</a><span class="gh-pub">Public</span></div><p>' +
                (lang == "id" ? ID.github.rd[j] : p[1]) +
                '</p><div class="gh-rm"><span><i class="gh-dot" style="background:' +
                p[3] +
                '"></i>' +
                p[2] +
                "</span><span>★ " +
                p[4] +
                // "</span><span>⑂ " +
                // p[5] +
                "</span></div></article>"
            );
        })
        .join("");
    return (
        '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>' +
        '<div class="gh-head"><div class="gh-av">' +
        avInGit() +
        '</div><div><div class="gh-name">Alberto</div><div class="gh-user">' +
        b.user +
        "</div></div></div>" +
        '<p class="gh-bio">' +
        // UI[lang].bio +
        "</p>" +
        '<a class="gh-btn" href="' +
        u +
        '" target="_blank" rel="noreferrer">Follow</a>' +
        '<div class="gh-stats"><span><b>33</b> repositories</span><span><b>14</b> followers</span><span><b>21</b> following</span></div>' +
        '<h3 class="gh-h">Pinned</h3><div class="gh-repos">' +
        rp +
        "</div>" +
        '<h3 class="gh-h">' + '<p class="gh-total" id="gh-total"></p>' + '</h3>' +
        '<div class="gh-box">' +
        '<img class="gh-img" src="https://ghchart.rshah.org/39d353/godspeed28" alt="GitHub contributions" loading="lazy">' +
        '<div class="gh-leg"><span>Less</span><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>More</span></div>' +
        '</div>' +
        '<a class="gh-btn go" style="margin-top:20px" href="' + u + '" target="_blank" rel="noreferrer">' +
        UI[lang].open +
        "</a>"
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
        .catch(function () { });
}
var ICO_COPY =
    '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="9" y="9" width="13" height="13" rx="2"></rect>' +
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
var ICO_OK =
    '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M20 6 9 17l-5-5"></path></svg>'; var ICO_COPY =
        '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
        '<rect x="9" y="9" width="13" height="13" rx="2"></rect>' +
        '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
var ICO_OK =
    '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M20 6 9 17l-5-5"></path></svg>';
function sel(id) {
    var b = B.filter(function (x) {
        return x.id == id;
    })[0];
    if (!b) return;
    cur = id;
    var h =
        '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>' +
        (b.id == "about"
            ? '<div class="gh-av" style="margin-bottom:14px">' + avIn() + "</div>"
            : "") +
        '<p class="eyebrow">' +
        g(b, "sub") +
        "</p><h2>" +
        b.title +
        '</h2><p class="desc">' +
        g(b, "desc") +
        "</p>";
    if (b.gh) h = ghHtml(b);
    if (b.skills)
        h +=
            '<div class="chips">' +
            b.skills
                .map(function (s) {
                    return "<span>" + s + "</span>";
                })
                .join("") +
            "</div>";
    if (b.projects)
        h +=
            '<div class="projs">' +
            b.projects
                .map(function (p, j) {
                    var im = p[4]
                        ? '<img class="shot" src="' +
                        p[4] +
                        '" alt="' +
                        p[1] +
                        '" loading="lazy">'
                        : '<div class="shot">' + p[1] + "</div>";
                    var lk =
                        (p[5]
                            ? '<a href="' +
                            p[5] +
                            '" target="_blank" rel="noreferrer">Demo ↗</a>'
                            : "") +
                        (p[6]
                            ? '<a href="' +
                            p[6] +
                            '" target="_blank" rel="noreferrer">Repo ↗</a>'
                            : "");
                    return (
                        '<article class="proj">' +
                        im +
                        "<small>" +
                        p[0] +
                        "</small><h3>" +
                        p[1] +
                        "</h3><p>" +
                        ((g(b, "pd") || [])[j] || p[3]) +
                        '</p><span class="stack">' +
                        p[2] +
                        "</span>" +
                        (lk ? '<div class="links">' + lk + "</div>" : "") +
                        "</article>"
                    );
                })
                .join("") +
            "</div>";
    if (b.items)
        h +=
            '<ul class="d">' +
            g(b, "items")
                .map(function (s) {
                    return "<li>" + s + "</li>";
                })
                .join("") +
            "</ul>";
    if (b.acts)
        h +=
            '<div class="acts">' +
            g(b, "acts")
                .map(function (a) {
                    return (
                        '<a href="' +
                        a[1] +
                        '" target="_blank" rel="noreferrer">' +
                        a[0] +
                        "</a>"
                    );
                })
                .join("") +
            "</div>";
    if (b.copy)
        h +=
            '<div class="acts"><button id="cp">' +
            ICO_COPY +
            "<span>" +
            UI[lang].copy +
            "</span></button></div>";
    panel.classList.toggle("gh", !!b.gh);
    panel.innerHTML = h;
    panel.innerHTML = h;
    if (b.gh) loadContrib();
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
    cur = null;
    panel.classList.remove("open");
    shade.classList.remove("open");
    q.focus({ preventScroll: true });
}
q.addEventListener("input", filter);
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
    filter();
}
function store(k, v) {
    try {
        localStorage.setItem(k, v);
    } catch (x) { }
}
document.addEventListener("keydown", function (e) {
    var t = e.target && e.target.tagName;
    if (
        (e.key == "/" && t != "INPUT") ||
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
} catch (x) { }
ui();
draw();
