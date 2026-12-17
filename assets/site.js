/* 语言切换 / 言語切り替え / Language switching / Chuyển ngôn ngữ
   放在 <head> 里加载，页面显示前就选好语言，避免闪烁。
   顺序：网址 ?lang=ja → 访问者上次选过的语言 → 默认 English */
(function () {
  var HTML_LANG = { en: "en", ja: "ja", vi: "vi", zh: "zh-CN" };
  var root = document.documentElement;

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (HTML_LANG[q]) return q;
    try { var s = localStorage.getItem("site-lang"); if (HTML_LANG[s]) return s; } catch (e) {}
    return "en";
  }

  // 站内链接带上 ?lang=，这样即使浏览器不允许保存设置，切换页面也不会丢失语言
  function tagLinks(lang) {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var raw = a.getAttribute("href");
      if (/^(mailto:|tel:|#|[a-z]+:\/\/)/i.test(raw)) return;
      var url = new URL(raw, location.href);
      url.searchParams.set("lang", lang);
      a.setAttribute("href", url.pathname.split("/").pop() + url.search + url.hash);
    });
  }

  function apply(lang, remember) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", HTML_LANG[lang]);
    var t = root.getAttribute("data-title-" + lang);
    if (t) document.title = t;
    if (document.body) {
      document.querySelectorAll("[data-set-lang]").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang ? "true" : "false");
      });
      tagLinks(lang);
    }
    if (remember) {
      try { localStorage.setItem("site-lang", lang); } catch (e) {}
      try {
        var url = new URL(location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      } catch (e) {}
    }
  }

  var current = pick();
  apply(current, false);

  document.addEventListener("DOMContentLoaded", function () {
    apply(current, false);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        current = b.getAttribute("data-set-lang");
        apply(current, true);
      });
    });
  });
})();
