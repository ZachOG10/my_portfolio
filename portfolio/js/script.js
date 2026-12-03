/* Portfolio behaviour: mobile menu, active link highlighting, photo fallback, footer year. */
(function () {
  "use strict";

  // Mobile navigation
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("open", open);
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the nav link of the section in view
  const navLinks = [...links.querySelectorAll("a")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => s && observer.observe(s));
  }

  // If assets/profile-photo.jpg is missing, show a clearly labelled placeholder
  const photo = document.getElementById("profile-photo");
  photo.addEventListener("error", function onError() {
    photo.removeEventListener("error", onError);
    photo.src = "assets/photo-placeholder.svg";
    photo.alt = "Temporary placeholder for profile photo";
    document.getElementById("photo-note").hidden = false;
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
