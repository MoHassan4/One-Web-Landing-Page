const activeClass = 'active';

const images = document.querySelectorAll('.slider');

images[0].classList.add(activeClass);

function removeActiveClass(){
    const elem = document.querySelector(`.${activeClass}`);
    if(elem){
        elem.classList.remove(activeClass);
    }
}

function addActiveClass($event){
    $event.stopPropagation();
    removeActiveClass();
    const target = $event.currentTarget;
    target.classList.add(activeClass);
}

images.forEach(image => {
    image.addEventListener('click',addActiveClass);
});

$(document).ready(function(){
    $('.fa-bars').click(function(){
        $(this).toggleClass('fa-times');
        $('nav').toggleClass('nav-toggle');
    })
})