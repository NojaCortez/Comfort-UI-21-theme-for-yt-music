(function () {
  "use strict";

  var enabled = document.getElementById("enabled");
  var status = document.getElementById("status");

  function paint(on) {
    enabled.checked = on;
    status.textContent = on ? "Comfort UI jest włączony" : "Motyw wyłączony";
    status.classList.toggle("off", !on);
  }

  chrome.storage.sync.get({ enabled: true }, function (s) { paint(!!s.enabled); });

  enabled.addEventListener("change", function () {
    chrome.storage.sync.set({ enabled: enabled.checked }, function () { paint(enabled.checked); });
  });
})();
