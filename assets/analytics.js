/* CGC Labs analytics: Google Analytics 4 with no blocking banner.
   - Not loaded at all when the browser sends Global Privacy Control.
   - Not loaded when the visitor used the footer opt-out (stored as cgc-analytics-optout in local storage).
   - Google signals and ad personalization are off; ad storage is denied.
   - Only runs on cgclabs.org, so previews and local copies send nothing.
   - Fires generate_lead when someone clicks a Calendly link. */
(function () {
  "use strict";

  var MEASUREMENT_ID = "G-3ZSF1DB7Y0";
  var OPT_OUT_KEY = "cgc-analytics-optout";
  var doc = document;

  function readOptOut() {
    try { return window.localStorage.getItem(OPT_OUT_KEY) === "1"; } catch (e) { return false; }
  }
  function writeOptOut(value) {
    try {
      if (value) window.localStorage.setItem(OPT_OUT_KEY, "1");
      else window.localStorage.removeItem(OPT_OUT_KEY);
    } catch (e) { /* storage unavailable: the page still reloads state below */ }
  }
  function expireGaCookies() {
    var names = doc.cookie.split(";").map(function (part) { return part.split("=")[0].replace(/^\s+/, ""); });
    var host = window.location.hostname.split(".");
    var domains = ["", host.join(".")];
    if (host.length > 2) domains.push(host.slice(-2).join("."));
    names.forEach(function (name) {
      if (name !== "_ga" && name.indexOf("_ga_") !== 0) return;
      domains.forEach(function (domain) {
        doc.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (domain ? "; domain=" + domain : "");
      });
    });
  }

  var gpc = window.navigator && window.navigator.globalPrivacyControl === true;
  var optedOut = readOptOut();
  var host = window.location.hostname;
  var onSite = host === "cgclabs.org" || /\.cgclabs\.org$/.test(host);
  var enabled = onSite && !gpc && !optedOut;

  function setupToggle() {
    var buttons = doc.querySelectorAll("[data-analytics-toggle]");
    if (!buttons.length) return;
    Array.prototype.forEach.call(buttons, function (button) {
      if (gpc) {
        button.textContent = "Analytics off (Global Privacy Control)";
        button.disabled = true;
        return;
      }
      button.textContent = optedOut ? "Turn analytics on" : "Opt out of analytics";
      button.setAttribute("aria-pressed", String(optedOut));
      button.addEventListener("click", function () {
        var next = !readOptOut();
        writeOptOut(next);
        if (next) {
          window["ga-disable-" + MEASUREMENT_ID] = true;
          expireGaCookies();
        }
        optedOut = next;
        button.textContent = next ? "Turn analytics on" : "Opt out of analytics";
        button.setAttribute("aria-pressed", String(next));
        var status = doc.querySelector("[data-analytics-status]");
        if (status) status.textContent = next ? "Analytics is off in this browser." : "Analytics is on in this browser. It starts on your next page view.";
      });
    });
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", setupToggle);
  else setupToggle();

  if (!enabled) {
    window["ga-disable-" + MEASUREMENT_ID] = true;
    if (optedOut) expireGaCookies();
    return;
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var script = doc.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  doc.head.appendChild(script);

  doc.addEventListener("click", function (event) {
    var node = event.target;
    while (node && node !== doc && !(node.tagName === "A" && node.href)) node = node.parentNode;
    if (!node || node === doc) return;
    var url;
    try { url = new URL(node.href); } catch (e) { return; }
    if (url.hostname !== "calendly.com" && !/\.calendly\.com$/.test(url.hostname)) return;
    gtag("event", "generate_lead", {
      link_url: url.origin + url.pathname,
      link_text: (node.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80),
      page_path: window.location.pathname,
      transport_type: "beacon"
    });
  }, true);
})();
