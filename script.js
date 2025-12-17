// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Simple parallax shift on hero cards
const hero = document.querySelector('.hero');
const card = document.querySelector('.hero-card');

if (hero && card) {
    hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
        card.style.transform = `translate(${x}px, ${y}px)`;
    });

    hero.addEventListener('pointerleave', () => {
        card.style.transform = 'translate(0, 0)';
    });
}

