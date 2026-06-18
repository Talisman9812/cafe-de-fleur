/* Café de Fleur — interactions */
(function () {
  "use strict";

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const mobile = document.getElementById("navMobile");

  /* Sticky nav shadow on scroll */
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu toggle */
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  if (mobile) {
    mobile.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* Scroll-reveal */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* Waitlist form (front-end only — no backend wired up) */
  const form = document.getElementById("waitlist");
  const msg = document.getElementById("waitlistMsg");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.querySelector("#email").value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        msg.textContent = "Please enter a valid email address.";
        msg.style.color = "#e7b98a";
        return;
      }
      msg.textContent = "You're on the list — see you soon! ☕";
      msg.style.color = "";
      form.reset();
    });
  }

  /* Highlight today's row in the hours table (visit page) */
  const hours = document.getElementById("hours");
  if (hours) {
    const today = String(new Date().getDay()); // 0 = Sunday
    const row = hours.querySelector('[data-day="' + today + '"]');
    if (row) row.classList.add("is-today");
  }

  /* Current year in footer */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
