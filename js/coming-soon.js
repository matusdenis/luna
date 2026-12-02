/* Stránka „pripravujeme“: odkaz na YouTube sa berie z Admin → Nastavenia
   (YouTube kanál, prípadne playlist alebo video ukážka), ak je vyplnený. */
(async function () {
  try {
    const r = await fetch("api.php?a=get", { cache: "no-store" });
    if (!r.ok || !(r.headers.get("content-type") || "").includes("json")) return;
    const s = ((await r.json()).data || {}).settings || {};
    const url = [s.youtube, s.youtubePlaylist, s.trailerUrl].find((u) => /^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//i.test(String(u || "").trim()));
    if (url) document.getElementById("ytLink").href = url.trim();
  } catch (e) { /* ostane predvolený odkaz */ }
})();
