// Scroll to pricing when clicking any "Get Started" button
document.querySelectorAll(".cta").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pricingSection = document.querySelector("#pricing");
      pricingSection.scrollIntoView({ behavior: "smooth" });
    });
  });
  