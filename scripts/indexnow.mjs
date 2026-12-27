// Tells IndexNow search engines (Bing and others) which pages changed. Run after a deploy.
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://justrifkyy-github-io.vercel.app").replace(/\/+$/, "");
const key = "3bae902b7b8bdfa455d8605f007bc7ef"; // Public by design: it must match public/3bae902b7b8bdfa455d8605f007bc7ef.txt

const sitemap = await fetch(`${site}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Sitemap: HTTP ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
if (!response.ok) throw new Error(`IndexNow: HTTP ${response.status} ${await response.text()}`);
console.log(`IndexNow: ${urlList.length} URL terkirim (HTTP ${response.status})`);
