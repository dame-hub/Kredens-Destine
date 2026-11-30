/* Kredens Destine — site behavior */
(function () {
  "use strict";

  // Tells the inline head-script guard that this file loaded, so it leaves the
  // `js` class in place and the reveal animations stay enabled.
  window.__kdReady = true;

  // ---------------------------------------------------------------- nav ----
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Highlight the current page. Sub-pages of the government section keep the
  // "Government" nav item lit, since they have no nav item of their own.
  var govPages = ["capabilities.html", "past-performance.html",
                  "contracting.html", "capability-statement.html"];
  var page = window.location.pathname.split("/").pop() || "index.html";
  var navTarget = govPages.indexOf(page) !== -1 ? "government.html" : page;
  Array.prototype.forEach.call(document.querySelectorAll(".site-nav a"), function (link) {
    if (link.getAttribute("href") === navTarget) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // ------------------------------------------------------------- reveal ----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    Array.prototype.forEach.call(revealEls, function (el) { observer.observe(el); });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add("visible"); });
  }

  // --------------------------------------------------------------- forms ---
  function val(id) {
    var f = document.getElementById(id);
    return f ? f.value.trim() : "";
  }
  function checkedValue(name) {
    var f = document.querySelector('input[name="' + name + '"]:checked');
    // the value attribute carries an HTML entity for "&"; decode it for email
    return f ? f.value.replace(/&amp;/g, "&") : "";
  }
  function mailto(form, subject, body) {
    window.location.href =
      "mailto:" + form.getAttribute("data-recipient") +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  // Procurement contact form
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
      var subject = "[Kredens Destine] " + val("cf-type") + " — " + val("cf-subject");
      var body =
        "Name: " + val("cf-name") + "\n" +
        "Agency / Organization: " + val("cf-org") + "\n" +
        "Email: " + val("cf-email") + "\n" +
        "Phone: " + val("cf-phone") + "\n" +
        "Inquiry Type: " + val("cf-type") + "\n" +
        "Solicitation / Reference No.: " + val("cf-solicitation") + "\n" +
        "Response Deadline: " + val("cf-deadline") + "\n\n" +
        "Message:\n" + val("cf-message");
      mailto(contactForm, subject, body);
    });
  }

  // Quote request form
  var quoteForm = document.getElementById("quote-form");
  if (quoteForm) {
    var notice = document.getElementById("counseling-notice");

    // Show the crisis and privacy notices only on the counseling path.
    function syncNotice() {
      if (!notice) return;
      var sel = quoteForm.querySelector('input[name="service"]:checked');
      var key = sel ? sel.getAttribute("data-key") : "";
      notice.hidden = key !== "counseling";
    }
    Array.prototype.forEach.call(
      quoteForm.querySelectorAll('input[name="service"]'),
      function (r) { r.addEventListener("change", syncNotice); }
    );

    // Preselect from ?service=... so the service pages can deep-link in.
    var match = /[?&]service=([a-z]+)/i.exec(window.location.search);
    if (match) {
      var wanted = match[1].toLowerCase();
      var radio = quoteForm.querySelector('input[name="service"][data-key="' + wanted + '"]');
      if (radio) { radio.checked = true; }
    }
    syncNotice();

    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!quoteForm.checkValidity()) { quoteForm.reportValidity(); return; }
      var service = checkedValue("service");
      var subject = "[Quote Request] " + service + " — " + val("qf-city");
      var body =
        "SERVICE REQUESTED\n" +
        "Service: " + service + "\n" +
        "Frequency: " + checkedValue("frequency") + "\n" +
        "Preferred start: " + val("qf-start") + "\n\n" +
        "LOCATION\n" +
        "Property / client type: " + val("qf-proptype") + "\n" +
        "City: " + val("qf-city") + "\n" +
        "State & ZIP: " + val("qf-zip") + "\n" +
        "Approximate size: " + val("qf-size") + "\n\n" +
        "CONTACT\n" +
        "Name: " + val("qf-name") + "\n" +
        "Company / organization: " + val("qf-org") + "\n" +
        "Email: " + val("qf-email") + "\n" +
        "Phone: " + val("qf-phone") + "\n" +
        "Preferred contact method: " + val("qf-contact-pref") + "\n\n" +
        "DETAILS\n" + val("qf-details");
      mailto(quoteForm, subject, body);
    });
  }

  // ---------------------------------------------------------------- misc ---
  Array.prototype.forEach.call(document.querySelectorAll(".js-year"), function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
