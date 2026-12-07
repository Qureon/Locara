(function () {
    "use strict";

    var ICONS = {
        shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        activity: '<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        crosshair: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>',
        barChart: '<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
        code: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
        fileText: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
        settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        refresh: '<svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
        download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
        copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
        check: '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
        checkCircle: '<svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
        filter: '<svg viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
        sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
        moon: '<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
        clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        alertTriangle: '<svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
        menu: '<svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
        chevronLeft: '<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>',
        chevronRight: '<svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>',
        chevronUp: '<svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>',
        chevronDown: '<svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',
        zap: '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        layers: '<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
        database: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>'
    };

    window.__LOCARA_ICONS__ = ICONS;

    function hydrateIcons() {
        document.querySelectorAll("[data-icon]").forEach(function (el) {
            var svg = ICONS[el.getAttribute("data-icon")];
            if (svg && !el.querySelector("svg")) el.innerHTML = svg;
        });
        syncThemeUi(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
    }

    function syncThemeUi(theme) {
        var label = document.getElementById("theme-label");
        var icon = document.getElementById("theme-icon");
        if (label) label.textContent = theme === "light" ? "Light Mode" : "Dark Mode";
        if (icon) icon.innerHTML = theme === "light" ? ICONS.sun : ICONS.moon;
    }

    function applyFilePreviewFallback() {
        var banner = document.getElementById("file-mode-banner");
        if (banner) banner.classList.remove("hidden");

        var connPill = document.getElementById("connection-pill");
        if (connPill) {
            connPill.innerHTML = '<span class="live-pulse preview"></span><span class="pill-text">PREVIEW MODE (FILE://)</span>';
        }

        var copyBtn = document.getElementById("btn-copy-server-cmd");
        if (copyBtn) {
            copyBtn.addEventListener("click", function () {
                var cmd = "python3 dashboard/server.py";
                var done = function () {
                    copyBtn.textContent = "Tersalin!";
                    setTimeout(function () { copyBtn.textContent = "Salin Perintah"; }, 1600);
                };
                if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
                    navigator.clipboard.writeText(cmd).then(done).catch(function () {});
                } else {
                    try {
                        var ta = document.createElement("textarea");
                        ta.value = cmd;
                        ta.style.position = "fixed";
                        ta.style.opacity = "0";
                        document.body.appendChild(ta);
                        ta.select();
                        document.execCommand("copy");
                        ta.remove();
                        done();
                    } catch (_) {}
                }
            });
        }

        var TITLES = {
            telemetry: ["Autonomous Self-Healing Mission Control", "Pemantauan real-time in-flight self-healing, ledgers, dan recovery locator aplikasi target."],
            "visual-diff": ["Visual Bounding Box & Deep Inspector", "Simulasi koordinat elemen pada layar mobile beserta analisis breakdown 5-vektor kecocokan."],
            analytics: ["Regression Health & Volatility Analytics", "Distribusi perbaikan otonom per modul transaksi aplikasi dan deteksi elemen UI paling rapuh."],
            playground: ["Interactive XML Reconnaissance Sandbox", "Uji pencocokan XML hierarki Appium dan ekspor instan spesifikasi Object Repository (.rs)."],
            "form-inspector": ["Universal Spatial & Form Relationship Inspector", "Analisis visual relasi spasial 2D (Left-to-Right & Top-to-Bottom), deteksi batas section, dan ekstraksi key-value otonom."],
            compliance: ["UAT Compliance & Audit Sign-Off", "Dokumentasi verifikasi resmi integritas pengujian otomasi regresi Locara Autonomous QA."],
            settings: ["Engine Configuration & Tuning", "Pengaturan bobot matematis heuristik, threshold sensitivitas, dan daftar proteksi tombol bahaya."]
        };

        var navItems = document.querySelectorAll(".sidebar-nav .nav-item");
        var panes = document.querySelectorAll(".tab-pane");
        var heading = document.getElementById("page-heading");
        var subtitle = document.getElementById("page-subtitle");
        var sidebar = document.querySelector(".sidebar");

        navItems.forEach(function (item) {
            item.addEventListener("click", function () {
                var key = item.getAttribute("data-tab");
                navItems.forEach(function (n) { n.classList.remove("active"); });
                item.classList.add("active");
                panes.forEach(function (p) { p.classList.remove("active"); });
                var target = document.getElementById("pane-" + key);
                if (target) target.classList.add("active");
                if (TITLES[key]) {
                    if (heading) heading.textContent = TITLES[key][0];
                    if (subtitle) subtitle.textContent = TITLES[key][1];
                }
                if (sidebar) sidebar.classList.remove("open");
            });
        });

        try {
            var savedTheme = localStorage.getItem("locara-theme");
            if (savedTheme === "light" || savedTheme === "dark") {
                document.documentElement.setAttribute("data-theme", savedTheme);
                syncThemeUi(savedTheme);
            }
        } catch (_) {}

        var themeBtn = document.getElementById("btn-theme-toggle");
        if (themeBtn) {
            themeBtn.addEventListener("click", function () {
                var cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
                var next = cur === "dark" ? "light" : "dark";
                document.documentElement.setAttribute("data-theme", next);
                try { localStorage.setItem("locara-theme", next); } catch (_) {}
                syncThemeUi(next);
            });
        }

        var menuBtn = document.getElementById("btn-mobile-menu");
        var backdrop = document.getElementById("sidebar-backdrop");
        if (menuBtn && sidebar) menuBtn.addEventListener("click", function () { sidebar.classList.toggle("open"); });
        if (backdrop && sidebar) backdrop.addEventListener("click", function () { sidebar.classList.remove("open"); });

        var chips = document.querySelectorAll(".filter-chips .chip");
        chips.forEach(function (chip) {
            chip.addEventListener("click", function () {
                chips.forEach(function (c) { c.classList.remove("active"); });
                chip.classList.add("active");
            });
        });

        var profileBtns = document.querySelectorAll(".profile-btn");
        profileBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                profileBtns.forEach(function (b) { b.classList.remove("active"); });
                btn.classList.add("active");
            });
        });

        [
            ["slider-min-sim", "val-min-sim"],
            ["slider-text-weight", "val-text-weight"],
            ["slider-id-weight", "val-id-weight"],
            ["slider-desc-weight", "val-desc-weight"]
        ].forEach(function (pair) {
            var sl = document.getElementById(pair[0]);
            var lbl = document.getElementById(pair[1]);
            if (sl && lbl) {
                sl.addEventListener("input", function () {
                    var v = parseFloat(sl.value);
                    if (isFinite(v)) lbl.textContent = Math.round(v * 100) + "%";
                });
            }
        });
    }

    hydrateIcons();
    if (window.location.protocol === "file:") {
        applyFilePreviewFallback();
    }
})();
