/* Kredens Destine LLC — site behavior */
(function () {
  "use strict";

  // Tells the inline head-script guard that this file loaded, so it leaves the
  // `js` class in place and the reveal animations stay enabled.
  window.__kdReady = true;

  var nav = document.querySelector(".site-nav");
  var toggle = document.querySelector(".nav-toggle");

  // ------------------------------------------------------- mobile panel ----
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) { closeAll(); }
    });
  }

  // ----------------------------------------------------------- dropdowns ---
  var subs = Array.prototype.slice.call(document.querySelectorAll(".site-nav li.has-sub"));

  function closeAll(except) {
    subs.forEach(function (li) {
      if (li === except) { return; }
      li.classList.remove("open");
      var b = li.querySelector(".sub-toggle");
      if (b) { b.setAttribute("aria-expanded", "false"); }
    });
  }

  subs.forEach(function (li) {
    var btn = li.querySelector(".sub-toggle");
    if (!btn) { return; }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = li.classList.contains("open");
      closeAll(li);
      li.classList.toggle("open", !open);
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });

    // Hover-to-open is handled in CSS, gated on devices that genuinely
    // support hover. Doing it here too made a click on an already-hovered
    // menu toggle it straight back shut, which broke the menu on touch
    // devices wide enough to use the desktop layout.

    // Close once focus leaves the whole group.
    li.addEventListener("focusout", function (e) {
      if (!li.contains(e.relatedTarget)) {
        li.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (nav && !nav.contains(e.target) && e.target !== toggle) { closeAll(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAll();
      if (nav && nav.classList.contains("open")) {
        nav.classList.remove("open");
        if (toggle) { toggle.setAttribute("aria-expanded", "false"); }
      }
    }
  });

  // --------------------------------------------- current-page highlighting --
  // Pages without a top-level nav item of their own light up their section.
  // Every division-*.html page belongs to Services, so it is matched by prefix
  // rather than listed individually — new divisions need no change here.
  var SECTION = {
    "services.html": "services",
    "capabilities.html": "government",
    "certifications.html": "government",
    "experience.html": "government",
    "capability-statement.html": "government",
    "about.html": "company",
    "leadership.html": "company",
    "careers.html": "company",
    "partnerships.html": "company"
  };
  var page = window.location.pathname.split("/").pop() || "index.html";
  var section = SECTION[page] || (page.indexOf("division-") === 0 ? "services" : null);

  Array.prototype.forEach.call(nav ? nav.querySelectorAll("a") : [], function (a) {
    if (a.getAttribute("href") === page) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });
  if (section) {
    var secBtn = nav && nav.querySelector('.sub-toggle[data-section="' + section + '"]');
    if (secBtn) { secBtn.classList.add("active"); }
  }

  // ------------------------------------------------------------- reveal ----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    Array.prototype.forEach.call(revealEls, function (el) { observer.observe(el); });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add("visible"); });
  }

  // --------------------------------------------------------------- forms ---
  function val(id) { var f = document.getElementById(id); return f ? f.value.trim() : ""; }
  function checkedValue(name) {
    var f = document.querySelector('input[name="' + name + '"]:checked');
    return f ? f.value.replace(/&amp;/g, "&") : "";
  }
  function mailto(form, subject, body) {
    window.location.href = "mailto:" + form.getAttribute("data-recipient") +
      "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
      mailto(contactForm,
        "[Kredens Destine] " + val("cf-type") + " — " + val("cf-subject"),
        "Name: " + val("cf-name") + "\n" +
        "Agency / Organization: " + val("cf-org") + "\n" +
        "Email: " + val("cf-email") + "\n" +
        "Phone: " + val("cf-phone") + "\n" +
        "Inquiry Type: " + val("cf-type") + "\n" +
        "Solicitation / Reference No.: " + val("cf-solicitation") + "\n" +
        "Response Deadline: " + val("cf-deadline") + "\n\n" +
        "Message:\n" + val("cf-message"));
    });
  }

  var quoteForm = document.getElementById("quote-form");
  if (quoteForm) {
    var notice = document.getElementById("counseling-notice");

    // Crisis and privacy notices appear only on the behavioral health path.
    function syncNotice() {
      if (!notice) { return; }
      var sel = quoteForm.querySelector('input[name="service"]:checked');
      notice.hidden = !sel || sel.getAttribute("data-key") !== "behavioral";
    }
    Array.prototype.forEach.call(
      quoteForm.querySelectorAll('input[name="service"]'),
      function (r) { r.addEventListener("change", syncNotice); });

    // Preselect from ?service=... so division pages can deep-link in.
    var m = /[?&]service=([a-z]+)/i.exec(window.location.search);
    if (m) {
      var radio = quoteForm.querySelector(
        'input[name="service"][data-key="' + m[1].toLowerCase() + '"]');
      if (radio) { radio.checked = true; }
    }
    syncNotice();

    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!quoteForm.checkValidity()) { quoteForm.reportValidity(); return; }
      mailto(quoteForm,
        "[Quote Request] " + checkedValue("service") + " — " + val("qf-city"),
        "SERVICE REQUESTED\n" +
        "Division: " + checkedValue("service") + "\n" +
        "Frequency: " + checkedValue("frequency") + "\n" +
        "Preferred start: " + val("qf-start") + "\n" +
        "Solicitation no.: " + val("qf-solicitation") + "\n\n" +
        "LOCATION\n" +
        "Client / property type: " + val("qf-proptype") + "\n" +
        "City: " + val("qf-city") + "\n" +
        "State & ZIP: " + val("qf-zip") + "\n" +
        "Scale: " + val("qf-size") + "\n\n" +
        "CONTACT\n" +
        "Name: " + val("qf-name") + "\n" +
        "Agency / company: " + val("qf-org") + "\n" +
        "Email: " + val("qf-email") + "\n" +
        "Phone: " + val("qf-phone") + "\n" +
        "Preferred contact method: " + val("qf-contact-pref") + "\n\n" +
        "DETAILS\n" + val("qf-details"));
    });
  }

  // ---------------------------------------------------------------- misc ---
  Array.prototype.forEach.call(document.querySelectorAll(".js-year"), function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
