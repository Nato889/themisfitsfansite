// fade in al hacer scroll
document.addEventListener('DOMContentLoaded', () => {
    const elementos = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach(el => observer.observe(el));
});

// carousel 3D peek (integrantes mobile)
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('carouselIntegrantes');
    if (!carousel) return;

    function marcarPeek() {
        const items = carousel.querySelectorAll('.carousel-item');
        const total = items.length;
        const activeIdx = Array.from(items).findIndex(i => i.classList.contains('active'));

        items.forEach(i => i.classList.remove('peek-prev', 'peek-next'));
        items[(activeIdx - 1 + total) % total].classList.add('peek-prev');
        items[(activeIdx + 1) % total].classList.add('peek-next');
    }

    marcarPeek();

    carousel.addEventListener('slide.bs.carousel', () => {
        carousel.querySelectorAll('.carousel-item').forEach(i => i.classList.remove('peek-prev', 'peek-next'));
    });

    carousel.addEventListener('slid.bs.carousel', marcarPeek);
});
