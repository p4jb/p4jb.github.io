/* =========================================================
   P4JB UI CORE v2.0 — OFFICIAL LOGIC & AUTO-DETECTION ENGINE
   ========================================================= */
(function () {
  // 1. استعادة حالة Lite Mode
  var isLite = false;
  try { isLite = localStorage.getItem("p4jb_lite_mode") === "1"; } catch (e) {}
  if (isLite) document.body.classList.add("lite-mode");

  // 2. استعادة حالة Auto-FW (الفتح التلقائي)
  var isAuto = true;
  try {
    if (localStorage.getItem("p4jb_auto_fw") === "0") isAuto = false;
  } catch (e) {}

  // 3. فحص الجهاز ومؤقت الجلسة
  var ua = navigator.userAgent || "";
  var ps4Match = ua.match(/PlayStation 4\/([0-9]+\.[0-9]+)/i);
  var ps5Match = ua.match(/PlayStation 5\/([0-9]+\.[0-9]+)/i);

  var sysEl = document.getElementById("sys-ua");
  if (sysEl) {
    if (ps4Match && ps4Match) sysEl.textContent = "PlayStation 4 — FW " + ps4Match;
    else if (ps5Match && ps5Match) sysEl.textContent = "PlayStation 5 — FW " + ps5Match;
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

  // 4. مزامنة أزرار التحكم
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

  // 5. التوجيه التلقائي لسوفت وير البلايستيشن
  var btnDetect = document.getElementById("auto-fw-btn");
  if (btnDetect && ps4Match && ps4Match) {
    var fw = parseFloat(ps4Match);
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
        btnDetect.textContent = "Detected PS4 " + ps4Match + " — Loading...";
        setTimeout(function () {
          if (isAuto) window.location.href = target;
        }, 1500);
      } else {
        btnDetect.textContent = "Detected PS4 " + ps4Match + " (Auto-Load Paused — Click to Open)";
      }
    } else {
      btnDetect.textContent = "PS4 FW " + ps4Match + " — Select Firmware Below";
    }
  } else if (btnDetect && ps5Match && ps5Match) {
    btnDetect.textContent = "PS5 FW " + ps5Match + " Detected";
  } else if (btnDetect) {
    btnDetect.textContent = "Browse Firmware Library ↓";
  }

  // 6. تأثير التموج واللمعان الزجاجي الموحد (الهيدر + الصندوق الرئيسي + الكروت)
  var glassTargets = document.querySelectorAll(".glass-card, .core-hero, .core-header");
  for (var i = 0; i < glassTargets.length; i++) {
    (function (el) {
      var glow = document.createElement("span");
      glow.className = "liquid-glow";
      el.appendChild(glow);

      el.addEventListener("mousemove", function (e) {
        if (document.body.classList.contains("lite-mode")) return;
        var rect = el.getBoundingClientRect();
        glow.style.left = (e.clientX - rect.left) + "px";
        glow.style.top = (e.clientY - rect.top) + "px";
      });

      el.addEventListener("focus", function () {
        if (document.body.classList.contains("lite-mode")) return;
        glow.style.left = "50%";
        glow.style.top = "50%";
      });
    })(glassTargets[i]);
  }
})();
