const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Keep every booking CTA synchronized with the public booking URL on <body>.
const bookingLink = document.body.dataset.bookingLink?.trim();

if (bookingLink) {
  document.querySelectorAll("[data-booking-cta]").forEach((bookingCta) => {
    bookingCta.setAttribute("href", bookingLink);
    bookingCta.classList.remove("button--disabled");
  });
}
