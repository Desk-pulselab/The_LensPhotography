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

const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (finePointer.matches) {
  const flowers = ["\uD83C\uDF38", "\uD83C\uDF3C", "\uD83C\uDF3A", "\uD83C\uDF37"];
  const activeFlowers = [];
  let lastX = 0;
  let lastY = 0;
  let hasLastPosition = false;

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const spacing = reducedMotion.matches ? 54 : 26;
    if (hasLastPosition && Math.hypot(event.clientX - lastX, event.clientY - lastY) < spacing) return;

    lastX = event.clientX;
    lastY = event.clientY;
    hasLastPosition = true;

    const flower = document.createElement("span");
    flower.className = `flower-cursor-particle${reducedMotion.matches ? " flower-cursor-particle--reduced" : ""}`;
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.left = `${event.clientX}px`;
    flower.style.top = `${event.clientY}px`;
    flower.setAttribute("aria-hidden", "true");

    if (activeFlowers.length === 16) activeFlowers.shift().remove();
    activeFlowers.push(flower);
    document.body.append(flower);

    flower.addEventListener("animationend", () => {
      flower.remove();
      const index = activeFlowers.indexOf(flower);
      if (index !== -1) activeFlowers.splice(index, 1);
    }, { once: true });
  }, { passive: true });
}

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
