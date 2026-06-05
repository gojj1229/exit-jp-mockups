/* Exit_sys 화면 목업 — 한/일 언어 토글 (파트너 공유용, default 日本語)
   각 화면 head에 <script src="<상대경로>/assets/toggle.js" defer></script> 로 로드.
   콘텐츠 텍스트는 <span data-lang="ko">한</span><span data-lang="ja">日</span> 병기. */
function setLang(l) {
  document.body.classList.remove('lang-ja', 'lang-ko');
  document.body.classList.add('lang-' + l);
  document.querySelectorAll('.lang-toggle button').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-l') === l);
  });
  try { localStorage.setItem('exit_mock_lang', l); } catch (e) {}
}
(function () {
  function init() {
    if (!document.querySelector('.lang-toggle')) {
      var d = document.createElement('div');
      d.className = 'lang-toggle';
      d.innerHTML =
        '<button data-l="ja" onclick="setLang(\'ja\')">日本語</button>' +
        '<button data-l="ko" onclick="setLang(\'ko\')">한국어</button>';
      document.body.appendChild(d);
    }
    var l = 'ja';
    try { l = localStorage.getItem('exit_mock_lang') || 'ja'; } catch (e) {}
    setLang(l);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
