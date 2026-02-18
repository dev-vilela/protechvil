// ===== MENU MOBILE =====
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
});

// Fecha o menu ao clicar em um link (UX melhor)
document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
    });
});

// ===== STICKY HEADER =====
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');

    if (window.scrollY > 100) {
        nav.classList.add('bg-navy', 'shadow-2xl');
        nav.classList.remove('bg-navy/95');
    } else {
        nav.classList.remove('bg-navy', 'shadow-2xl');
        nav.classList.add('bg-navy/95');
    }
});
