
const exploreButton = document.getElementById('explore');
const learnButton = document.getElementById('learn');

exploreButton.addEventListener('click', () => {
    document.getElementById('features').scrollIntoView({
        behavior: 'smooth'
    });
});

learnButton.addEventListener('click', () => {
    alert('Добро пожаловать в NEBULA! Исследуй новые возможности.');
});

// Анимация появления карточек при прокрутке

const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

cards.forEach((card) => {
    card.classList.add('hidden');
    observer.observe(card);
});
