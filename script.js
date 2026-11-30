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
