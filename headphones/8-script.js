// Toggle hamburger and mobile nav open/close
(function () {
  const btn = document.querySelector(".hamburger");
  const nav = document.querySelector(".main-nav");

  if (!btn || !nav) return;

  btn.addEventListener("click", function () {
    const isOpen = btn.classList.toggle("is-active");
    nav.classList.toggle("is-open", isOpen);
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
})();
