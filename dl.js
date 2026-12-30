// ダウンロードのボタン：いちばん新しいインストーラーへ直接つなぐ。調べられなければ、配布ページを開く
(async () => {
  try {
    const r = await fetch('https://api.github.com/repos/afou2525-hash/gakushu-search-releases/releases/latest'); if (!r.ok) return;
    const j = await r.json(), find = re => (j.assets || []).find(x => re.test(x.name));
    // Mac 版（試験版）：いちばん新しい版にあるときだけボタンを出す
    const m = find(/^GakushuSearch-Mac-[\d.]+\.dmg$/); if (m) { document.querySelectorAll('[data-dl-mac]').forEach(e => { e.href = m.browser_download_url; e.hidden = false; }); document.querySelectorAll('[data-mac]').forEach(e => { e.hidden = false; }); }
    const a = find(/^GakushuSearch-Setup-[\d.]+\.exe$/); if (!a) return;
    document.querySelectorAll('[data-dl]').forEach(e => { e.href = a.browser_download_url; });
    document.querySelectorAll('[data-ver]').forEach(e => { e.textContent = `バージョン ${j.tag_name.replace(/^v/, '')}・約${Math.round(a.size / 1048576)}MB・`; });
  } catch (e) {}
})();
// 予約投稿の動画：公開の時刻を過ぎたら出す
document.querySelectorAll('[data-from]').forEach(s => {
  const show = () => { s.querySelectorAll('iframe[data-src]').forEach(i => { i.src = i.dataset.src; }); s.hidden = false; }, ms = Date.parse(s.dataset.from) - Date.now();
  if (ms <= 0) show(); else if (ms < 864e5) setTimeout(show, ms);
});
