/* Edit daftar ini untuk personalisasi.
   Project: [kategori, judul, stack, deskripsi, gambar, link demo, link repo] */
var B = [
    {
        id: 'about', name: 'about', title: 'Albert', sub: 'About me',
        desc: 'I’m a full stack developer who builds clear, reliable web applications, from the interface to the database, that solve real problems.',
        items: ['Albert · Full Stack Developer', 'Education: Dian Nuswantoro University', 'I build useful, easy-to-use digital products'],
        acts: [['Email me', 'https://mail.google.com/mail/?view=cm&to=albertog4taz28@gmail.com'], ['GitHub', 'https://github.com/godspeed28']]
    },
    {
        id: 'skills', name: 'skills', title: 'Skills', sub: 'Skills and technologies',
        desc: 'The languages, frameworks, and tools I work with.',
        skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PHP', 'Laravel', 'MySQL', 'Git']
    },
    {
        id: 'projects', name: 'projects', title: 'Projects', sub: 'Selected projects',
        desc: 'A selection of things I’ve built.',
        projects: [
            ['Web application', 'Public Relations Information System', 'PHP, MySQL', 'Replace with your real role, features, and results.', 'img/pr.png', 'https://demo-kamu.com', 'https://github.com/godspeed28/pr-information-system'],
            ['Website', 'Company Profile Website', 'HTML, CSS, JavaScript', 'Add the project details and a link to the live site.', '', '', 'https://github.com/godspeed28/company-profile'],
            ['Dashboard', 'Inventory Dashboard', 'React, Database', 'Swap in one of your real projects.', '', '', 'https://github.com/godspeed28/inventory-dashboard']]
    },
    {
        id: 'experience', name: 'experience', title: 'Experience', sub: 'Experience and collaboration',
        desc: 'Where I’ve worked and the teams I’ve been part of.',
        items: ['Internship experience', 'Team collaboration', 'Organizations and volunteering']
    },
    {
        id: 'certificates', name: 'certificates', title: 'Certificates', sub: 'Certificates and achievements',
        desc: 'Courses, certifications, and awards.',
        items: ['Certificate title · Institution · Year', 'Certificate title · Institution · Year', 'Award or achievement']
    },
    {
        id: 'journey', name: 'journey', title: 'Journey', sub: 'My journey',
        desc: 'The path, interests, and mindset behind my work.',
        items: ['Learning by building', 'Exploring new technologies', 'Turning challenges into solutions']
    },
    {
        id: 'github', name: 'github', title: 'GitHub', sub: 'Profile and repositories', gh: true, user: 'godspeed28',
        desc: '',
        repos: [
            ['pr-information-system', 'Public relations information system built with PHP and MySQL.', 'PHP', '#4f5d95', 12, 3],
            ['company-profile', 'Responsive company profile website.', 'JavaScript', '#f1e05a', 8, 2],
            ['inventory-dashboard', 'Inventory dashboard with charts and reports.', 'React', '#58a6ff', 15, 4],
            ['portfolio-godspeed28', 'This portfolio, built with HTML, CSS and JS.', 'HTML', '#e34c26', 6, 1]]
    },
    {
        id: 'contact', name: 'contact', title: 'Contact', sub: 'Get in touch',
        desc: 'Open to projects, internships and full-time roles. Reach out any time.',
        items: ['Email · hello@example.com', 'WhatsApp · +62 800 0000 0000', 'Based in Indonesia'], copy: 'hello@example.com',
        acts: [['Email', 'mailto:hello@example.com'], ['WhatsApp', 'https://wa.me/6280000000000'], ['LinkedIn', 'https://www.linkedin.com/']]
    },
    {
        id: 'cv', name: 'cv', title: 'CV', sub: 'Resume',
        desc: 'My resume with education, projects and experience.',
        items: ['Format: PDF', 'Replace the link with your own CV file'],
        acts: [['Open CV', 'https://example.com/cv.pdf']]
    }
];
var PHOTO = '';/* tempel foto sebagai data:image/... untuk mengganti huruf A */
var root = document.documentElement, lang = 'id';
var UI = {
    id: { lead: 'Full stack developer yang membuat aplikasi yang jelas dan berguna. Ketik atau pilih bagian di samping untuk melihat karya saya.', contact: 'Hubungi saya', cv: 'Unduh CV', empty: 'Tidak ada hasil. Coba “projects” atau “skills”.', keys: '↑ ↓ pindah · Enter buka · Esc tutup · / cari', bio: 'Full stack developer · membangun aplikasi yang jelas dan berguna.', contrib: 'Kontribusi (contoh)', open: 'Buka di GitHub', copy: 'Salin email', copied: 'Tersalin!', note: 'Konten contoh. Ubah data di bagian atas script.' },
    en: { lead: 'A full stack developer who builds clear, useful applications. Type or pick a section to see my work.', contact: 'Contact me', cv: 'Download CV', empty: 'No match. Try “projects” or “skills”.', keys: '↑ ↓ move · Enter open · Esc close · / search', bio: 'Full stack developer · building clear, useful applications.', contrib: 'Contributions (sample)', open: 'Open on GitHub', copy: 'Copy email', copied: 'Copied!', note: 'Placeholder content. Edit the data at the top of the script.' }
};
var ID = {
    about: { sub: 'Tentang saya', desc: 'Saya full stack developer yang membuat aplikasi web yang jelas dan andal, dari tampilan hingga database, untuk menyelesaikan masalah nyata.', items: ['Albert · Full Stack Developer', 'Pendidikan: tambahkan sekolah atau kampusmu', 'Saya membuat produk digital yang berguna dan mudah dipakai'] },
    skills: { sub: 'Keahlian dan teknologi', desc: 'Bahasa, framework, dan tools yang saya gunakan.' },
    projects: { sub: 'Proyek pilihan', desc: 'Beberapa hal yang pernah saya buat.', pd: ['Ganti dengan peran, fitur, dan hasil aslimu.', 'Tambahkan detail proyek dan tautan ke situs aslinya.', 'Ganti dengan salah satu proyek aslimu.'] },
    experience: { sub: 'Pengalaman dan kolaborasi', desc: 'Tempat saya bekerja dan tim yang pernah saya ikuti.', items: ['Pengalaman magang', 'Kerja sama tim', 'Organisasi dan kegiatan sukarela'] },
    certificates: { sub: 'Sertifikat dan pencapaian', desc: 'Kursus, sertifikasi, dan penghargaan.', items: ['Judul sertifikat · Lembaga · Tahun', 'Judul sertifikat · Lembaga · Tahun', 'Penghargaan atau pencapaian'] },
    journey: { sub: 'Perjalanan saya', desc: 'Jalan, minat, dan pola pikir di balik karya saya.', items: ['Belajar dengan membangun', 'Menjelajahi teknologi baru', 'Mengubah tantangan menjadi solusi'] },
    github: { sub: 'Profil dan repositori', rd: ['Sistem informasi humas dengan PHP dan MySQL.', 'Website company profile yang responsif.', 'Dashboard inventaris dengan grafik dan laporan.', 'Portofolio ini, dibuat dengan HTML, CSS, dan JS.'] },
    contact: { sub: 'Hubungi saya', desc: 'Terbuka untuk proyek, magang, dan kerja penuh waktu. Silakan hubungi kapan saja.', items: ['Email · hello@example.com', 'WhatsApp · +62 800 0000 0000', 'Berdomisili di Indonesia'] },
    cv: { sub: 'Resume', desc: 'Resume saya berisi pendidikan, proyek, dan pengalaman.', items: ['Format: PDF', 'Ganti tautan dengan file CV-mu sendiri'], acts: [['Buka CV', 'https://example.com/cv.pdf']] }
};
function g(b, k) { var o = ID[b.id]; return lang == 'id' && o && o[k] !== undefined ? o[k] : b[k] }
function avIn() { return PHOTO ? '<img src="' + PHOTO + '" alt="Albert">' : 'A' }
var panel = document.getElementById('panel'), shade = document.getElementById('shade'), q = document.getElementById('q'), list = document.getElementById('list'), empty = document.getElementById('empty'), cur = null, shown = B.slice(), act = 0;
function draw() {
    list.innerHTML = shown.map(function (b, i) { return '<li role="option" id="o-' + b.id + '" data-id="' + b.id + '" aria-selected="' + (i == act) + '"><span class="n">' + b.name + '</span><span class="s">' + g(b, 'sub') + '</span></li>' }).join('');
    empty.style.display = shown.length ? 'none' : 'block';
    q.setAttribute('aria-activedescendant', shown[act] ? 'o-' + shown[act].id : '');
}
function filter() {
    var t = q.value.trim().toLowerCase();
    shown = B.filter(function (b) { return !t || b.name.indexOf(t) > -1 || g(b, 'sub').toLowerCase().indexOf(t) > -1 });
    act = 0; draw();
}
function ghHtml(b) {
    var s = 7, gr = '', i;
    for (i = 0; i < 154; i++) { s = (s * 9301 + 49297) % 233280; var r = s / 233280; gr += '<i class="l' + (r < .35 ? 0 : r < .6 ? 1 : r < .8 ? 2 : r < .93 ? 3 : 4) + '" style="animation-delay:' + (Math.floor(i / 7) * 30) + 'ms"></i>' }
    var u = 'https://github.com/' + b.user;
    var rp = b.repos.map(function (p, j) { return '<article class="gh-repo"><div class="gh-rt"><a href="' + u + '/' + p[0] + '" target="_blank" rel="noreferrer">' + p[0] + '</a><span class="gh-pub">Public</span></div><p>' + (lang == 'id' ? ID.github.rd[j] : p[1]) + '</p><div class="gh-rm"><span><i class="gh-dot" style="background:' + p[3] + '"></i>' + p[2] + '</span><span>★ ' + p[4] + '</span><span>⑂ ' + p[5] + '</span></div></article>' }).join('');
    return '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>'
        + '<div class="gh-head"><div class="gh-av">' + avIn() + '</div><div><div class="gh-name">Albert</div><div class="gh-user">' + b.user + '</div></div></div>'
        + '<p class="gh-bio">' + UI[lang].bio + '</p>'
        + '<a class="gh-btn" href="' + u + '" target="_blank" rel="noreferrer">Follow</a>'
        + '<div class="gh-stats"><span><b>24</b> repositories</span><span><b>48</b> followers</span><span><b>31</b> following</span></div>'
        + '<h3 class="gh-h">Pinned</h3><div class="gh-repos">' + rp + '</div>'
        + '<h3 class="gh-h">' + UI[lang].contrib + '</h3><div class="gh-box"><div class="gh-graph" aria-hidden="true">' + gr + '</div><div class="gh-leg"><span>Less</span><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>More</span></div></div>'
        + '<a class="gh-btn go" style="margin-top:20px" href="' + u + '" target="_blank" rel="noreferrer">' + UI[lang].open + '</a>';
}
function sel(id) {
    var b = B.filter(function (x) { return x.id == id })[0]; if (!b) return;
    cur = id;
    var h = '<div class="p-top"><button class="x" id="xb" aria-label="Tutup panel">×</button></div>' + (b.id == 'about' ? '<div class="gh-av" style="margin-bottom:14px">' + avIn() + '</div>' : '') + '<p class="eyebrow">' + g(b, 'sub') + '</p><h2>' + b.title + '</h2><p class="desc">' + g(b, 'desc') + '</p>';
    if (b.gh) h = ghHtml(b);
    if (b.skills) h += '<div class="chips">' + b.skills.map(function (s) { return '<span>' + s + '</span>' }).join('') + '</div>';
    if (b.projects) h += '<div class="projs">' + b.projects.map(function (p, j) {
        var im = p[4] ? '<img class="shot" src="' + p[4] + '" alt="' + p[1] + '" loading="lazy">' : '<div class="shot">' + p[1] + '</div>';
        var lk = (p[5] ? '<a href="' + p[5] + '" target="_blank" rel="noreferrer">Demo ↗</a>' : '') + (p[6] ? '<a href="' + p[6] + '" target="_blank" rel="noreferrer">Repo ↗</a>' : '');
        return '<article class="proj">' + im + '<small>' + p[0] + '</small><h3>' + p[1] + '</h3><p>' + ((g(b, 'pd') || [])[j] || p[3]) + '</p><span class="stack">' + p[2] + '</span>' + (lk ? '<div class="links">' + lk + '</div>' : '') + '</article>'
    }).join('') + '</div>';
    if (b.items) h += '<ul class="d">' + g(b, 'items').map(function (s) { return '<li>' + s + '</li>' }).join('') + '</ul>';
    if (b.acts) h += '<div class="acts">' + g(b, 'acts').map(function (a) { return '<a href="' + a[1] + '" target="_blank" rel="noreferrer">' + a[0] + '</a>' }).join('') + '</div>';
    if (b.copy) h += '<div class="acts"><button id="cp">' + UI[lang].copy + '</button></div>';
    h += '<p class="note">' + UI[lang].note + '</p>';
    panel.classList.toggle('gh', !!b.gh); panel.innerHTML = h; panel.scrollTop = 0;
    panel.classList.add('open'); shade.classList.add('open');
    document.getElementById('xb').addEventListener('click', close);
    document.getElementById('xb').focus({ preventScroll: true });
    var cp = document.getElementById('cp');
    if (cp) cp.addEventListener('click', function () { var t = b.copy; function ok() { cp.textContent = UI[lang].copied } function no() { cp.textContent = t } if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(ok, no) } else { no() } });
}
function close() {
    if (!cur) return; cur = null;
    panel.classList.remove('open'); shade.classList.remove('open');
    q.focus({ preventScroll: true });
}
q.addEventListener('input', filter);
q.addEventListener('keydown', function (e) {
    if (e.key == 'ArrowDown') { e.preventDefault(); if (shown.length) { act = (act + 1) % shown.length; draw() } }
    else if (e.key == 'ArrowUp') { e.preventDefault(); if (shown.length) { act = (act - 1 + shown.length) % shown.length; draw() } }
    else if (e.key == 'Enter' && shown[act]) { e.preventDefault(); sel(shown[act].id) }
});
list.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) sel(li.dataset.id) });
list.addEventListener('mousemove', function (e) { var li = e.target.closest('li'); if (!li) return; var i = shown.findIndex(function (b) { return b.id == li.dataset.id }); if (i > -1 && i != act) { act = i; draw() } });
shade.addEventListener('click', close);
document.addEventListener('keydown', function (e) { if (e.key == 'Escape') close() });
function ui() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = UI[lang][e.dataset.t] });
    document.getElementById('lg').textContent = lang == 'id' ? 'EN' : 'ID';
    filter();
}
function store(k, v) { try { localStorage.setItem(k, v) } catch (x) { } }
document.addEventListener('keydown', function (e) { var t = e.target && e.target.tagName; if ((e.key == '/' && t != 'INPUT') || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() == 'k')) { e.preventDefault(); if (cur) close(); q.focus(); q.select() } });
document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-open]'); if (a) { e.preventDefault(); sel(a.dataset.open) } });
document.getElementById('lg').addEventListener('click', function () { lang = lang == 'id' ? 'en' : 'id'; store('lang', lang); ui(); if (cur) sel(cur) });
document.getElementById('tm').addEventListener('click', function () { var d = root.dataset.theme ? root.dataset.theme == 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; root.dataset.theme = d ? 'light' : 'dark'; store('theme', root.dataset.theme) });
try { var sl = localStorage.getItem('lang'), st = localStorage.getItem('theme'); if (sl == 'en' || sl == 'id') lang = sl; if (st == 'light' || st == 'dark') root.dataset.theme = st } catch (x) { }
ui();
draw();