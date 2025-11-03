document.addEventListener('DOMContentLoaded', function() {
    // Gestion de la navigation mobile
    const mobileMenuButton = document.querySelector('.bouton-menu-mobile');
    const mobileMenu = document.querySelector('.menu-mobile');
    const navLinksMobile = document.querySelectorAll('.liens-nav-mobile a');

    mobileMenuButton.addEventListener('click', () => {
        mobileMenuButton.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    navLinksMobile.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuButton.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // Effet de défilement pour la navigation
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    
    // Animations au défilement pour les sections (services, témoignages, etc.)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    function handleIntersect(entries, observer) {
        entries.forEach(entry => {
            // Supprime la classe 'animate' si l'élément n'est plus visible
            if (!entry.isIntersecting) {
                entry.target.classList.remove('animate');
            } else {
                // Ajoute la classe 'animate' si l'élément est visible
                entry.target.classList.add('animate');
            }
            // La ligne `observer.unobserve()` a été retirée pour permettre la répétition de l'effet.
        });
    }

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    const animatedElements = document.querySelectorAll('.carte-service, .carte-temoignage, .carte-valeur, .carte-passion, .element-timeline');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Compteur de statistiques animé
    const compteurs = document.querySelectorAll('.compteur');
    
    const countObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.getAttribute('data-target'));
                let currentValue = 0;
                const increment = finalValue / 200; // Vitesse de l'animation

                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= finalValue) {
                        target.textContent = finalValue;
                        clearInterval(timer);
                    } else {
                        target.textContent = Math.ceil(currentValue);
                    }
                }, 10);
                obs.unobserve(target);
            }
        });
    }, observerOptions);

    compteurs.forEach(compteur => {
        countObserver.observe(compteur);
    });
});