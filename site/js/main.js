// EDIT THESE: business contact details, used on every page.
const PHONE = "";      // digits only, starting with 91
const EMAIL = "";
const INSTAGRAM = "";  // full link, or leave empty to hide

const $$ = (selector) => document.querySelectorAll(selector);

// With no PHONE set, WhatsApp opens and asks the visitor to pick a contact.
const whatsappUrl = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

// Contact links
$$("[data-whatsapp]").forEach((a) => {
  a.href = whatsappUrl("Hello Skinteriors, I would like to book a consultation.");
});
function fillLink(name, value, href, text) {
  $$(`[data-${name}]`).forEach((a) => {
    if (!value) return;
    a.href = href;
    a.textContent = text;
  });
}
fillLink("phone", PHONE, `tel:+${PHONE}`, `+${PHONE}`);
fillLink("email", EMAIL, `mailto:${EMAIL}`, EMAIL);
$$("[data-instagram]").forEach((a) => {
  a.href = INSTAGRAM;
  a.hidden = !INSTAGRAM;
});

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = document.querySelector(".menu").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

// Portfolio filters
$$(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".filters button").forEach((b) => b.setAttribute("aria-pressed", b === button));
    $$(".photo").forEach((photo) => {
      photo.hidden = button.dataset.filter !== "all" && photo.dataset.room !== button.dataset.filter;
    });
  });
});

// Click to enlarge (Esc also closes it)
const dialog = document.querySelector("dialog");
$$(".photo").forEach((photo) => {
  photo.addEventListener("click", () => {
    const image = photo.querySelector("img");
    const large = dialog.querySelector("img");
    large.src = image.src;
    large.alt = image.alt;
    dialog.showModal();
  });
});

// Contact form opens WhatsApp with the visitor's details
document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const text = `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nMessage: ${data.get("message")}`;
  window.open(whatsappUrl(text), "_blank", "noopener");
});
