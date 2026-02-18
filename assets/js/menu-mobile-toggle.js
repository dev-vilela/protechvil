        // Menu Mobile Toggle
        const menuBtn = document.getElementById('menuBtn');
        menuBtn.addEventListener('click', () => {
            alert('Menu mobile ativado. Implementar lógica de slide para produção.');
        });

        // Sticky Header Effect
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