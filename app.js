// Get elements
const modal = document.getElementById("cta-modal");
const headerBtn = document.getElementById("open-cta-header");
const heroBtn = document.getElementById("open-cta-hero");

// open + close helpers
function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// open on both buttons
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
