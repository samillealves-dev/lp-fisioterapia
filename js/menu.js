// ===== MENU MOBILE: fecha ao tocar em um link =====

// 1) Guarda o checkbox invisível que controla o menu (pelo id)
const menuToggle = document.getElementById('menu-toggle');

// 2) Guarda TODOS os links dentro do menu (pela classe)
const linksDoMenu = document.querySelectorAll('.header__menu a');

// 3) Para cada link, "escuta" o clique
linksDoMenu.forEach(function (link) {
  link.addEventListener('click', function () {
    // 4) Ao clicar, desmarca o checkbox: o menu fecha
    menuToggle.checked = false;
  });
}); 