// api/getLanguages.js

module.exports = async function handler(req, res) {
  const username = "godspeed28";
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return res.status(500).json({ error: "Token not configured" });
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-languages",
  };

  try {
    let repos = [];
    let page = 1;

    while (true) {
      const r = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&page=${page}`,
        { headers }
      );

      if (!r.ok) {
        return res.status(r.status).json({ error: "Failed to fetch repos" });
      }

      const data = await r.json();
      repos = repos.concat(data);
      if (data.length < 100) break;
      page++;
    }

    const ownRepos = repos.filter((repo) => !repo.fork);

    const results = await Promise.all(
      ownRepos.map(async (repo) => {
        const r = await fetch(repo.languages_url, { headers });
        return r.ok ? r.json() : {};
      })
    );

    const totalLanguages = {};
    for (const langData of results) {
      for (const [lang, bytes] of Object.entries(langData)) {
        totalLanguages[lang] = (totalLanguages[lang] || 0) + bytes;
      }
    }

    // Cache di CDN Vercel 1 jam, supaya tidak boros rate limit GitHub
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    return res.status(200).json(totalLanguages);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};