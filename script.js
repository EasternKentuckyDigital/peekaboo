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

// Booking integration scaffold:
// Add the live hosted scheduling URL to data-booking-link on <body>.
// Every placeholder CTA will become an active "Book Online" link automatically.
const bookingLink = document.body.dataset.bookingLink?.trim();

if (bookingLink) {
  document.querySelectorAll("[data-booking-cta]").forEach((placeholder) => {
    const link = document.createElement("a");
    link.className = placeholder.className.replace("button--disabled", "").trim();
    link.href = bookingLink;
    link.textContent = "Book Online";
    link.setAttribute("data-booking-cta", "");
    placeholder.replaceWith(link);
  });
}
