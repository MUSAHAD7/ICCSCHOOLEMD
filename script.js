document.addEventListener('DOMContentLoaded', () => {
    // Mouse-Reactive Background Blobs
    const blob1 = document.querySelector('.blob-1');
    const blob2 = document.querySelector('.blob-2');
    const blob3 = document.querySelector('.blob-3');
    const blob4 = document.querySelector('.blob-4');
    const blob5 = document.querySelector('.blob-5');
    const blob6 = document.querySelector('.blob-6');

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        if (blob1) blob1.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
        if (blob2) blob2.style.transform = `translate(${-x * 30}px, ${-y * 30}px)`;
        if (blob3) blob3.style.transform = `translate(${x * 20 - 10}px, ${y * 20 - 10}px)`;
        if (blob4) blob4.style.transform = `translate(${-x * 40 + 20}px, ${-y * 40 + 10}px)`;
        if (blob5) blob5.style.transform = `translate(${x * 30 - 20}px, ${y * 30 - 10}px)`;
        if (blob6) blob6.style.transform = `translate(${-x * 25 + 5}px, ${y * 25 - 5}px)`;
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const icon = menuToggle.querySelector('i');
            if(navLinks.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
                navLinks.classList.remove('open');
                menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Stats Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const countUp = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(() => countUp(counter), 10);
        } else {
            counter.innerText = target + '+';
        }
    };

    // Intersection Observer for Stats
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));

    // iOS Style Smooth Reveal Animations
    const iosObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    // Apply iOS reveal to all prominent elements
    document.querySelectorAll('.stat-card, .program-card, .training-card, .trophy-card, .about-text, .about-image, .section-header, .contact-card').forEach((el, index) => {
        el.classList.add('ios-reveal');
        // Progressive delay for staggered grid entrance
        el.style.transitionDelay = `${(index % 4) * 0.1}s`; 
        iosObserver.observe(el);
    });

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Basic Form Submission (Visual Only)
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Message Sent!';
            btn.style.background = '#28a745';
            btn.style.color = 'white';
            form.reset();
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 3000);
        });
    }
});
