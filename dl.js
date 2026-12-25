// ダウンロードのボタン：いちばん新しいインストーラーへ直接つなぐ。調べられなければ、配布ページを開く
(async () => {
  try {
    const r = await fetch('https://api.github.com/repos/afou2525-hash/gakushu-search-releases/releases/latest'); if (!r.ok) return;
    const j = await r.json(), a = (j.assets || []).find(x => /^GakushuSearch-Setup-[\d.]+\.exe$/.test(x.name)); if (!a) return;
    document.querySelectorAll('[data-dl]').forEach(e => { e.href = a.browser_download_url; });
    document.querySelectorAll('[data-ver]').forEach(e => { e.textContent = `バージョン ${j.tag_name.replace(/^v/, '')}・約${Math.round(a.size / 1048576)}MB・`; });
  } catch (e) {}
})();
// 予約投稿の動画：公開の時刻を過ぎたら出す
document.querySelectorAll('[data-from]').forEach(s => {
  const show = () => { s.querySelectorAll('iframe[data-src]').forEach(i => { i.src = i.dataset.src; }); s.hidden = false; }, ms = Date.parse(s.dataset.from) - Date.now();
  if (ms <= 0) show(); else if (ms < 864e5) setTimeout(show, ms);
});
