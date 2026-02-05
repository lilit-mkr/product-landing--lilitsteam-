// === CTA smooth scroll (keep v1 behavior) ===
document.querySelectorAll(".cta").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pricingSection = document.querySelector("#pricing");
      if (pricingSection) {
        pricingSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
  
  // === GALLERY LIGHTBOX ===
  const thumbs = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  
  let currentIndex = 0;
  
  // open/close helpers
  function openLightbox(index) {
    currentIndex = index;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    renderLightbox();
  }
  
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  
  function renderLightbox() {
    // just for effect: change hue based on index so each image looks different
    lightboxImage.style.filter = `hue-rotate(${currentIndex * 30}deg)`;
  }
  
  // click thumbs to open
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      openLightbox(index);
    });
  });
  
  // next/prev buttons
  function goNext() {
    currentIndex = (currentIndex + 1) % thumbs.length;
    renderLightbox();
  }
  
  function goPrev() {
    currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
    renderLightbox();
  }
  
  nextBtn.addEventListener("click", goNext);
  prevBtn.addEventListener("click", goPrev);
  
  // close on backdrop or X
  lightbox.addEventListener("click", (event) => {
    if (event.target.dataset.close === "true") {
      closeLightbox();
    }
  });
  
  // keyboard navigation: Esc / arrows
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
  
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowRight") {
      goNext();
    } else if (event.key === "ArrowLeft") {
      goPrev();
    }
  });
// === GALLERY FILTERS ===
const filterButtons = Array.from(document.querySelectorAll(".gallery-filter-btn"));

function applyFilter(filter) {
  thumbs.forEach((thumb) => {
    const category = thumb.dataset.category;
    const shouldShow = filter === "all" || category === filter;
    thumb.hidden = !shouldShow;
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // update active button
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // apply filter
    applyFilter(btn.dataset.filter);

    // if lightbox is open, close it safely
    if (lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
});

// init default filter
applyFilter("all");
  