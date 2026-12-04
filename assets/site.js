/* CGC Labs site: mobile drawer and nav scroll state. */
(function () {
  "use strict";

  /* Nav solid after 80px scroll */
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 80); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Mobile drawer */
  var hamburger = document.querySelector(".hamburger");
  var drawer = document.querySelector(".drawer");
  var scrim = document.querySelector(".scrim");
  var closeBtn = document.querySelector(".drawer-close");
  var desktop = window.matchMedia("(min-width: 1200px)");
  var drawerOpen = false;
  var backgroundState = [];
  var previousOverflow = "";

  function drawerControls() {
    return drawer.querySelectorAll("a[href], button:not([disabled])");
  }

  function focusFirstControl() {
    var first = drawerControls()[0];
    if (first) first.focus();
  }

  function setDrawer(open, restoreFocus) {
    if (!drawer || open === drawerOpen || (open && desktop.matches)) return;
    drawerOpen = open;
    if (open) {
      previousOverflow = document.body.style.overflow;
      backgroundState = Array.from(document.body.children)
        .filter(function (element) { return element !== drawer && element !== scrim; })
        .map(function (element) {
          var state = { element: element, inert: element.inert };
          element.inert = true;
          return state;
        });
    } else {
      backgroundState.forEach(function (state) { state.element.inert = state.inert; });
      backgroundState = [];
    }
    drawer.inert = !open;
    drawer.setAttribute("aria-hidden", String(!open));
    if (open) drawer.setAttribute("aria-modal", "true");
    else drawer.removeAttribute("aria-modal");
    drawer.classList.toggle("open", open);
    if (scrim) scrim.classList.toggle("open", open);
    if (hamburger) hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : previousOverflow;
    if (open) focusFirstControl();
    else if (restoreFocus !== false && hamburger && !desktop.matches) hamburger.focus();
  }
  if (hamburger) hamburger.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
  if (scrim) scrim.addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (!drawerOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setDrawer(false);
    } else if (e.key === "Tab") {
      var controls = drawerControls();
      var first = controls[0];
      var last = controls[controls.length - 1];
      if (!first) { e.preventDefault(); return; }
      if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  document.addEventListener("focusin", function (e) {
    if (drawerOpen && !drawer.contains(e.target)) focusFirstControl();
  });
  desktop.addEventListener("change", function (e) {
    if (e.matches && drawerOpen) {
      setDrawer(false, false);
      var target = document.querySelector('.nav-links a[aria-current="page"]') || document.querySelector(".nav .logo");
      if (target) target.focus();
    }
  });
  if (drawer) {
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setDrawer(false); });
    });
  }

  /* The address remains selectable without JavaScript or clipboard access. */
  var emailFallback = document.querySelector(".email-fallback");
  if (emailFallback) {
    var emailLink = emailFallback.querySelector("a");
    var emailCopy = emailFallback.querySelector(".email-copy");
    var emailStatus = emailFallback.querySelector(".email-copy-status");
    var emailHref = emailLink && emailLink.getAttribute("href");
    var emailAddress = emailHref && emailHref.indexOf("mailto:") === 0 ? emailHref.slice(7).split("?")[0] : "";
    if (emailCopy && emailStatus && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      emailCopy.addEventListener("click", async function () {
        if (emailCopy.disabled) return;
        emailCopy.disabled = true;
        try {
          if (typeof navigator === "undefined" || !navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
            emailStatus.textContent = "Select the email address and copy it manually.";
            return;
          }
          await navigator.clipboard.writeText(emailAddress);
          emailStatus.textContent = "Email address copied.";
        } catch {
          emailStatus.textContent = "Select the email address and copy it manually.";
        } finally {
          emailCopy.disabled = false;
        }
      });
      emailCopy.hidden = false;
    }
  }


  /* Contact form: FormSubmit when possible, mailto fallback otherwise. */
  var form = document.querySelector("#inquiry-form");
  if (form) {
    var success = document.querySelector("#inquiry-success");
    var errorBox = document.querySelector("#inquiry-error");
    var emailTo = "christian.g.callahan@cgclabs.org";

    function fieldValue(name) {
      var field = form.elements.namedItem(name);
      if (!field) return "";
      if (field instanceof RadioNodeList) {
        return field.value ? String(field.value).trim() : "";
      }
      return String(field.value || "").trim();
    }

    function showError(message) {
      if (!errorBox) return;
      errorBox.hidden = false;
      errorBox.textContent = message;
    }

    function hideError() {
      if (!errorBox) return;
      errorBox.hidden = true;
      errorBox.textContent = "";
    }

    function showSuccess() {
      hideError();
      if (success) {
        form.hidden = true;
        success.hidden = false;
        success.focus();
      }
    }

    function buildMailto() {
      var lines = [
        "Name: " + fieldValue("name"),
        "Work email: " + fieldValue("email"),
        "Company: " + fieldValue("company"),
        "Role: " + fieldValue("role"),
        "Need: " + fieldValue("need"),
        "Data stack: " + fieldValue("data_stack"),
        "Timeline: " + fieldValue("timeline"),
        "Budget range: " + fieldValue("budget"),
        "",
        fieldValue("message")
      ];
      return "mailto:" + emailTo +
        "?subject=" + encodeURIComponent("CGC Labs inquiry") +
        "&body=" + encodeURIComponent(lines.join("\n"));
    }

    function fallbackToMail(message) {
      showError(message);
      window.location.href = buildMailto();
    }

    if (new URLSearchParams(window.location.search).get("sent") === "1") {
      showSuccess();
    }

    form.addEventListener("submit", function (event) {
      hideError();
      if (fieldValue("_honey")) {
        event.preventDefault();
        showSuccess();
        return;
      }
      if (!form.checkValidity()) {
        event.preventDefault();
        form.reportValidity();
        showError("Please complete the required fields.");
        return;
      }
      event.preventDefault();
      var payload = {
        name: fieldValue("name"),
        email: fieldValue("email"),
        company: fieldValue("company"),
        role: fieldValue("role"),
        need: fieldValue("need"),
        data_stack: fieldValue("data_stack"),
        timeline: fieldValue("timeline"),
        budget: fieldValue("budget"),
        message: fieldValue("message"),
        _subject: "CGC Labs inquiry",
        _template: "table",
        _captcha: "false"
      };
      var button = form.querySelector("button[type='submit']");
      if (button) button.disabled = true;
      fetch("https://formsubmit.co/ajax/" + emailTo, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      }).then(function (response) {
        return response.json().catch(function () { return {}; }).then(function (data) {
          return { ok: response.ok, data: data };
        });
      }).then(function (result) {
        if (result.ok && String(result.data.success || "").toLowerCase() !== "false") {
          showSuccess();
          return;
        }
        fallbackToMail("I could not send the form from this browser. Your email app should open with the brief filled in.");
      }).catch(function () {
        fallbackToMail("I could not send the form from this browser. Your email app should open with the brief filled in.");
      }).finally(function () {
        if (button) button.disabled = false;
      });
    });
  }

  /* Footer year */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

})();
