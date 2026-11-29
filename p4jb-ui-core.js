/* P4JB Host 2.0 Update */
/* =========================================================
   P4JB UI CORE v2.0 — OFFICIAL LOGIC & AUTO-DETECTION ENGINE
   ========================================================= */
(function () {
  var isLite = false;
  try { isLite = localStorage.getItem("p4jb_lite_mode") === "1"; } catch (e) {}
  if (isLite) document.body.classList.add("lite-mode");

  var isAuto = true;
  try {
    if (localStorage.getItem("p4jb_auto_fw") === "0") isAuto = false;
  } catch (e) {}

  var ua = navigator.userAgent || "";
  var ps4Match = ua.match(/PlayStation 4\/([0-9]+\.[0-9]+)/i);
  var ps5Match = ua.match(/PlayStation 5\/([0-9]+\.[0-9]+)/i);

  var sysEl = document.getElementById("sys-ua");
  if (sysEl) {
    if (ps4Match && ps4Match[1]) sysEl.textContent = "PlayStation 4 — FW " + ps4Match[1];
    else if (ps5Match && ps5Match[1]) sysEl.textContent = "PlayStation 5 — FW " + ps5Match[1];
    else sysEl.textContent = "Web Browser (" + (navigator.onLine ? "Online" : "Offline") + ")";
  }

  var timerEl = document.getElementById("session-timer");
  if (timerEl) {
    var sec = 0;
    setInterval(function () {
      sec++;
      var m = String(Math.floor(sec / 60)).padStart(2, "0");
      var s = String(sec % 60).padStart(2, "0");
      timerEl.textContent = m + ":" + s + "s";
    }, 1000);
  }

  function syncButtons() {
    var btnLite = document.getElementById("btn-lite");
    if (btnLite) {
      btnLite.textContent = isLite ? "🚀 Lite Mode: ON" : "🚀 Lite Mode: OFF";
      btnLite.classList.toggle("active", isLite);
    }
    var btnAuto = document.getElementById("btn-auto");
    if (btnAuto) {
      btnAuto.textContent = isAuto ? "⚡ Auto-FW: ON" : "⏸ Auto-FW: PAUSED";
      btnAuto.classList.toggle("active", isAuto);
    }
  }
  syncButtons();

  window.toggleLite = function () {
    isLite = !isLite;
    document.body.classList.toggle("lite-mode", isLite);
    try { localStorage.setItem("p4jb_lite_mode", isLite ? "1" : "0"); } catch (e) {}
    syncButtons();
  };

  window.toggleAuto = function () {
    isAuto = !isAuto;
    try { localStorage.setItem("p4jb_auto_fw", isAuto ? "1" : "0"); } catch (e) {}
    syncButtons();
  };

  window.openModal = function (id) {
    var m = document.getElementById(id);
    if (m) m.classList.add("open");
  };

  window.closeModal = function (id) {
    var m = document.getElementById(id);
    if (m) m.classList.remove("open");
  };

  var btnDetect = document.getElementById("auto-fw-btn");
  if (btnDetect && ps4Match && ps4Match[1]) {
    var fw = parseFloat(ps4Match[1]);
    var target = "#firmwares";

    if (fw >= 14.00 && fw <= 14.02) target = "./1400/index.html";
    else if (fw >= 13.02 && fw <= 13.52) target = "./13.52/index.html";
    else if (fw >= 11.00 && fw <= 13.00) target = "./13.00/index.html";
    else if (fw >= 9.00 && fw <= 9.60) target = "./900/version-selector.html";
    else if (fw >= 7.00 && fw <= 8.52) target = "./7.00/version-selector.html";
    else if (fw === 6.72) target = "./6.72/cache.html";
    else if (fw === 5.05) target = "./5.05/cache.html";

    if (target !== "#firmwares") {
      btnDetect.href = target;
      if (isAuto) {
        btnDetect.textContent = "Detected PS4 " + ps4Match[1] + " — Loading...";
        setTimeout(function () {
          if (isAuto) window.location.replace(target);
        }, 450);
      } else {
        btnDetect.textContent = "Detected PS4 " + ps4Match[1] + " (Auto-Load Paused — Click to Open)";
      }
    } else {
      btnDetect.textContent = "PS4 FW " + ps4Match[1] + " — Select Firmware Below";
    }
  } else if (btnDetect && ps5Match && ps5Match[1]) {
    btnDetect.textContent = "PS5 FW " + ps5Match[1] + " Detected";
  } else if (btnDetect) {
    btnDetect.textContent = "Browse Firmware Library ↓";
  }

  var prefetched = {};
  function prefetchUrl(url) {
    if (!url || prefetched[url] || url.indexOf("http") === 0 || url.indexOf("#") === 0) return;
    prefetched[url] = true;
    var link = document.createElement("link");
    link.rel = "prefetch";
    link.href = url;
    document.head.appendChild(link);
  }
  document.addEventListener("mouseover", function (e) {
    var a = e.target.closest("a");
    if (a) prefetchUrl(a.getAttribute("href"));
  }, { passive: true });
  document.addEventListener("focusin", function (e) {
    var a = e.target.closest("a");
    if (a) prefetchUrl(a.getAttribute("href"));
  }, { passive: true });
  var targets = document.querySelectorAll(".glass-card, .core-hero, .core-header");
  for (var i = 0; i < targets.length; i++) {
    (function (el) {
      var glow = document.createElement("span");
      glow.className = "liquid-glow";
      el.appendChild(glow);
      var rect = null, ticking = false, lx = 0, ly = 0;
      el.addEventListener("mouseenter", function () { rect = el.getBoundingClientRect(); }, { passive: true });
      el.addEventListener("mousemove", function (e) {
        if (document.body.classList.contains("lite-mode")) return;
        lx = e.clientX; ly = e.clientY;
        if (!ticking) {
          requestAnimationFrame(function () {
            if (!rect) rect = el.getBoundingClientRect();
            glow.style.left = (lx - rect.left) + "px";
            glow.style.top = (ly - rect.top) + "px";
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
      el.addEventListener("focus", function () {
        if (document.body.classList.contains("lite-mode")) return;
        glow.style.left = "50%"; glow.style.top = "50%";
      }, { passive: true });
    })(targets[i]);
  }
})();
