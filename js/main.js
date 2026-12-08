(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};
  var gaId = config.ga4MeasurementId || "";
  var cfToken = config.cfAnalyticsToken || "";

  function loadScript(src, attrs) {
    var s = document.createElement("script");
    s.src = src;
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === "defer") {
          s.defer = true;
        } else if (key === "async") {
          s.async = true;
        } else {
          s.setAttribute(key, attrs[key]);
        }
      });
    }
    document.head.appendChild(s);
  }

  function initCloudflareAnalytics() {
    if (!cfToken || cfToken.indexOf("REPLACE") !== -1) {
      return;
    }
    loadScript("https://static.cloudflareinsights.com/beacon.min.js", {
      defer: "true",
      "data-cf-beacon": JSON.stringify({ token: cfToken }),
    });
  }

  function initGa4() {
    if (!gaId || gaId.indexOf("REPLACE") !== -1) {
      return;
    }
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId), {
      async: "true",
    });
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  }

  function track(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  }

  function setupCookieNotice() {
    var notice = document.getElementById("cookie-notice");
    var ok = document.getElementById("cookie-ok");
    if (!notice || !ok) {
      return;
    }
    var needsGa = gaId && gaId.indexOf("REPLACE") === -1;
    if (!needsGa) {
      initCloudflareAnalytics();
      return;
    }
    if (localStorage.getItem("vinny_cookie_ok") === "1") {
      initGa4();
      initCloudflareAnalytics();
      return;
    }
    notice.classList.add("is-shown");
    ok.addEventListener("click", function () {
      localStorage.setItem("vinny_cookie_ok", "1");
      notice.classList.remove("is-shown");
      initGa4();
      initCloudflareAnalytics();
    });
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        nav.classList.toggle("is-open");
        var expanded = nav.classList.contains("is-open");
        toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function setupReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  }

  function setupFilters() {
    var chips = document.querySelectorAll(".filter-chip");
    var cards = document.querySelectorAll("[data-project-category]");
    if (!chips.length || !cards.length) {
      return;
    }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.getAttribute("data-filter");
        chips.forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
        });
        cards.forEach(function (card) {
          var cat = card.getAttribute("data-project-category");
          var show = filter === "all" || cat === filter;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function setupAnalyticsClicks() {
    document.querySelectorAll("[data-track-resume]").forEach(function (el) {
      el.addEventListener("click", function () {
        track("resume_download", {
          file_name: el.getAttribute("data-resume-name") || "request",
        });
      });
    });
    document.querySelectorAll("[data-track-guide]").forEach(function (el) {
      el.addEventListener("click", function () {
        track("guide_copy_request", {
          guide_title: el.getAttribute("data-guide-title") || "",
        });
      });
    });
    document.querySelectorAll("[data-track-linkedin]").forEach(function (el) {
      el.addEventListener("click", function () {
        track("outbound_linkedin", {});
      });
    });
    document.querySelectorAll("[data-track-email]").forEach(function (el) {
      el.addEventListener("click", function () {
        track("outbound_email", {});
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupNav();
    setupReveal();
    setupFilters();
    setupAnalyticsClicks();
    setupCookieNotice();
  });
})();