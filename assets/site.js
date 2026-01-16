(function () {
  const btn = document.getElementById("navToggle");
  const menu = document.getElementById("mobileNav");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    const isOpen = menu.style.display === "block";
    menu.style.display = isOpen ? "none" : "block";
    btn.setAttribute("aria-expanded", String(!isOpen));
  });
})();
