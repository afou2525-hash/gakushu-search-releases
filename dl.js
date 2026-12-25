// ダウンロードのボタン：いちばん新しいインストーラーへ直接つなぐ。調べられなければ、配布ページを開く
(async () => {
  try {
    const r = await fetch('https://api.github.com/repos/afou2525-hash/gakushu-search-releases/releases/latest'); if (!r.ok) return;
    const j = await r.json(), a = (j.assets || []).find(x => /^GakushuSearch-Setup-[\d.]+\.exe$/.test(x.name)); if (!a) return;
    document.querySelectorAll('[data-dl]').forEach(e => { e.href = a.browser_download_url; });
    document.querySelectorAll('[data-ver]').forEach(e => { e.textContent = `バージョン ${j.tag_name.replace(/^v/, '')}・約${Math.round(a.size / 1048576)}MB・`; });
  } catch (e) {}
})();
