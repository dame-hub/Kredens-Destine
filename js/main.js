/* Kredens Destine — site behavior */
(function () {
  "use strict";

  // Tells the inline head-script guard that this file loaded, so it leaves the
  // `js` class in place and the reveal animations stay enabled.
  window.__kdReady = true;

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Highlight the current page in the navigation
  var page = window.location.pathname.split("/").pop() || "index.html";
  Array.prototype.forEach.call(document.querySelectorAll(".site-nav a"), function (link) {
    if (link.getAttribute("href") === page) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Reveal-on-scroll animations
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

  // Contact form: compose a pre-filled email in the visitor's mail client.
  // No server is required to host this site, so submissions hand off to mailto.
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var get = function (id) {
        var field = document.getElementById(id);
        return field ? field.value.trim() : "";
      };
      var subject = "[Kredens Destine] " + get("cf-type") + " — " + get("cf-subject");
      var body =
        "Name: " + get("cf-name") + "\n" +
        "Agency / Organization: " + get("cf-org") + "\n" +
        "Email: " + get("cf-email") + "\n" +
        "Phone: " + get("cf-phone") + "\n" +
        "Inquiry Type: " + get("cf-type") + "\n" +
        "Solicitation / Reference No.: " + get("cf-solicitation") + "\n" +
        "Response Deadline: " + get("cf-deadline") + "\n\n" +
        "Message:\n" + get("cf-message");
      window.location.href =
        "mailto:" + form.getAttribute("data-recipient") +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  // Current year in the footer
  Array.prototype.forEach.call(document.querySelectorAll(".js-year"), function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
