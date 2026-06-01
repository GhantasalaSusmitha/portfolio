document.addEventListener('DOMContentLoaded', () => {
    
    // --- Responsive Mobile Navigation Logic ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close menu when a standard internal nav link is triggered
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // --- Dynamic Navigation Scroll Highlighting ---
    const sections = document.querySelectorAll('section[id]');
    
    const scrollTracker = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Structural offset clearance
            const sectionId = current.getAttribute('id');
            const targetNavLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                if (targetNavLink) targetNavLink.classList.add('active');
            } else {
                if (targetNavLink) targetNavLink.classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', scrollTracker);

    // --- Testimonial Segment Carousel Implementation ---
    const slides = document.querySelectorAll('.carousel-slide');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentSlideIndex = 0;

    const displaySlide = (index) => {
        slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.display = 'none';
        });
        
        slides[index].style.display = 'block';
        // Minor timeout execution to support clean computational hardware fade-in
        setTimeout(() => {
            slides[index].classList.add('active');
        }, 20);
    };

    const nextSlideTransition = () => {
        currentSlideIndex++;
        if (currentSlideIndex >= slides.length) {
            currentSlideIndex = 0;
        }
        displaySlide(currentSlideIndex);
    };

    const prevSlideTransition = () => {
        currentSlideIndex--;
        if (currentSlideIndex < 0) {
            currentSlideIndex = slides.length - 1;
        }
        displaySlide(currentSlideIndex);
    };

    if (nextBtn && prevBtn && slides.length > 0) {
        // Initialize structural visibility matrices
        displaySlide(currentSlideIndex);

        nextBtn.addEventListener('click', nextSlideTransition);
        prevBtn.addEventListener('click', prevSlideTransition);

        // Optional automated continuous background process checking interval
        setInterval(nextSlideTransition, 10000); 
    }
});
