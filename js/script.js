/* let hello = () => {
    document.addEventListener('DOMContentLoaded', function () {
        alert('Сайт покорился, Владыка')
    });
};

hello(); */

//всплывание

const menuItems = document.querySelectorAll('.tm-nav-menu');
const pages = document.querySelectorAll('#tm-nav-links');

menuItems.forEach(menuItem => {
    menuItem.addEventListener('click', () => {
        const targetPage = menuItem.getAttribute('data-page');
        const activePage = document.getElementById(`${targetPage}-links`);
        
        // Надежная проверка активности
        if (activePage && activePage.getAttribute('class') && activePage.getAttribute('class').includes('active')) {
            // Скрываем активную страницу
            activePage.classList.remove('active');
        } else {
            // Скрываем все и показываем нужную
            pages.forEach(page => page.classList.remove('active'));
            if (activePage) activePage.classList.add('active');
        }
    });  
});

/* // Обработчики для кнопок внутри страниц
document.querySelectorAll('.inner-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // Предотвращаем всплытие
    alert(`Нажата кнопка на странице: ${e.target.closest('.page').id}`);
  });
}); */