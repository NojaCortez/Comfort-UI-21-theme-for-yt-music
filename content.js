(function () {
  "use strict";

  var root = document.documentElement;
  var ATTR = "data-comfort-ui";
  var CACHE = "comfort-ui-21-enabled";
  var on = true;

  function set(v) {
    on = !!v;
    if (on) root.setAttribute(ATTR, "on"); else root.removeAttribute(ATTR);
    try { localStorage.setItem(CACHE, on ? "1" : "0"); } catch (e) {}
  }
  try {
    if (localStorage.getItem(CACHE) !== "0") root.setAttribute(ATTR, "on");
  } catch (e) {
    root.setAttribute(ATTR, "on");
  }

  function load() {
    chrome.storage.sync.get({ enabled: true }, function (s) { set(s.enabled); });
  }
  load();
  chrome.storage.onChanged.addListener(function (changes, area) {
    if (area === "sync" && changes.enabled) load();
  });
  new MutationObserver(function () {
    if (on && root.getAttribute(ATTR) !== "on") root.setAttribute(ATTR, "on");
  }).observe(root, { attributes: true, attributeFilter: [ATTR] });
})();
