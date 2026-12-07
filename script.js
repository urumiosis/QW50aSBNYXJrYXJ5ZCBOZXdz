
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // Current year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Swedish publication date
  const date = document.getElementById("current-date");

  if (date) {
    date.textContent = new Intl.DateTimeFormat("sv-SE", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(new Date()).toUpperCase();
  }

  // Smooth navigation
  document.querySelectorAll('.site-nav a, .text-link').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(
        link.getAttribute("href")
      );

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

      history.replaceState(null, "", link.getAttribute("href"));
    });
  });

});
