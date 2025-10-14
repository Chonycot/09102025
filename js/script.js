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

const buttons = document.querySelectorAll('.tm-nav-link');
const list = document.querySelectorAll('.tm-section');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const targetList = button.getAttribute('data-linkid');
        const activeList = document.getElementById(`${targetList}-tm-section`);

        // Скрываем все страницы
        list.forEach(page => {
            page.classList.remove('active');
        });

        if (activeList && activeList.getAttribute('class') && activeList.getAttribute('class').includes('active')) {
            // Скрываем активную страницу
            activeList.classList.remove('active');
        } else {
            // Скрываем все и показываем нужную
            list.forEach(page => page.classList.remove('active'));
            if (activeList) activeList.classList.add('active');
        }
    });
});


