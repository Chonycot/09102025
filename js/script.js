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
let imgArray = [
    'url("img/photo-02.jpg")', 
    'url("img/photo-03.jpg")', 
    'url("img/photo-04.jpg")', 
    'url("img/photo-05.jpg")'
]; // массив с ссылками на картинки

document.addEventListener('DOMContentLoaded', function(){
    const activeSection = document.querySelector('.tm-section.active') || document.querySelector('.tm-section');
    if (activeSection) {
        const activeId = activeSection.id;
        const sectionNumber = activeId.split('-')[1];
        const imgIndex = parseInt(sectionNumber) || 0;
        if (imgIndex >= 0 && imgIndex < imgArray.length) {
            document.body.style.backgroundImage = imgArray[imgIndex];
        }
    }
})

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const targetList = button.getAttribute('data-linkid');
        const activeList = document.getElementById(`tm-section-${targetList}`);

        function changeImage() {
            i = parseInt(targetList);
            if (i > imgArray.length - 1) {
                i = 0;
            } else {
                document.body.style.backgroundImage = imgArray[i];
            }
        }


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
            changeImage();
        }
    });
});






