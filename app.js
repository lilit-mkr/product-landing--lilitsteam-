// === ACTIVE SECTION HIGHLIGHT IN NAVBAR ===
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveSection() {
  const scrollPos = window.scrollY + 100; // offset so we don't wait until title hits very top
  let activeIndex = 0;

  sections.forEach((section, index) => {
    if (section.offsetTop <= scrollPos) {
      activeIndex = index;
    }
  });

  navLinks.forEach((link, index) => {
    link.classList.toggle("active", index === activeIndex);
  });
}

window.addEventListener("scroll", setActiveSection);
window.addEventListener("load", setActiveSection);

// === MODAL OPEN/CLOSE ===
const modal = document.getElementById("cta-modal");
const headerBtn = document.getElementById("open-cta-header");
const heroBtn = document.getElementById("open-cta-hero");

function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// open modal from both CTAs
[headerBtn, heroBtn].forEach((btn) => {
  if (btn) {
    btn.addEventListener("click", openModal);
  }
});

// close on X button or backdrop click
modal.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") {
    closeModal();
  }
});

// close on Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

// === FORM VALIDATION ===
const form = document.getElementById("cta-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const errorEl = document.getElementById("form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nameValue) {
    errorEl.textContent = "Please enter your name.";
    return;
  }

  if (!emailValue || !emailRegex.test(emailValue)) {
    errorEl.textContent = "Please enter a valid email address.";
    return;
  }

  // Success
  errorEl.textContent = "";
  alert(`Thanks, ${nameValue}! We’ll email you at ${emailValue}.`);
  form.reset();
  closeModal();
});
