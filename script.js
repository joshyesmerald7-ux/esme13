function fnExecuteSlide(direction) {
    let slides = document.querySelectorAll('#slider li');
    let activeSlide = document.querySelector('#slider li.active');
    let index = [...slides].indexOf(activeSlide);

    activeSlide.classList.remove('active');

    if (direction === 'next') {
        index = (index + 1) % slides.length;
    } else if (direction === 'prev') {
        index = (index - 1 + slides.length) % slides.length;
    }

    slides[index].classList.add('active');
}

setInterval(() => fnExecuteSlide('next'), 5000);