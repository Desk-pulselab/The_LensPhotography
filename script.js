document.querySelectorAll(".menu-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const nav = button.closest(".nav");
    const isOpen = nav.classList.toggle("menu-open");
    const header = button.closest(".header");

    header.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const button = document.querySelector(".menu-toggle[aria-expanded='true']");
  if (button) {
    button.click();
    button.focus();
  }
});

if ("IntersectionObserver" in window) {
  const revealImages = document.querySelectorAll("main img");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  revealImages.forEach((image) => {
    const siblingImages = Array.from(image.parentElement.children).filter((child) => child.tagName === "IMG");
    const imageIndex = siblingImages.indexOf(image);
    image.style.setProperty("--motion-delay", `${Math.min(imageIndex, 3) * 60}ms`);
    image.classList.add("motion-reveal");
    revealObserver.observe(image);
  });
}
