const hammenu = document.querySelector(".ham-menu");
const offmenu = document.querySelector(".offscreen-menu");

hammenu.addEventListener('click', () => {
    hammenu.classList.toggle('active');
    offmenu.classList.toggle('active');
});