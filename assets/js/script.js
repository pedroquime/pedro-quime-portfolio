// Ano automático no rodapé
const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Fecha o menu Bootstrap depois de clicar num link (especialmente em telemóveis)
const menuElement = document.getElementById("menu");
const menuLinks = document.querySelectorAll("#menu .nav-link, #menu .btn");

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992 && menuElement.classList.contains("show")) {
      const menu = bootstrap.Collapse.getOrCreateInstance(menuElement);
      menu.hide();
    }
  });
});
