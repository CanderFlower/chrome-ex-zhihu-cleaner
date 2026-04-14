(function () {
  const PREFIX_RE = /^\(\d+\+? (?:封私信|条消息)(?:\s*\/\s*\d+\+? (?:封私信|条消息))?\)\s*/;

  function cleanTitle() {
    const title = document.title;
    if (PREFIX_RE.test(title)) {
      document.title = title.replace(PREFIX_RE, "");
    }
  }

  // 监听 <title> 元素的文本变化，知乎会动态修改标题
  const observer = new MutationObserver(cleanTitle);

  function observeTitle() {
    const titleEl = document.querySelector("title");
    if (titleEl) {
      observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
      cleanTitle();
    }
  }

  // document_start 时 <title> 可能还不存在，等 head 就绪后再挂载
  if (document.querySelector("title")) {
    observeTitle();
  } else {
    const headObserver = new MutationObserver(() => {
      if (document.querySelector("title")) {
        headObserver.disconnect();
        observeTitle();
      }
    });
    headObserver.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
