document.querySelectorAll(".nav-dropdown > a").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      event.preventDefault();
      link.parentElement.classList.toggle("open");
    }
  });
});
