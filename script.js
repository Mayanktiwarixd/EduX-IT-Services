document.addEventListener('DOMContentLoaded', () => {

    // 1. Premium Loading Screen Automation
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 600);
        }, 800);
    });

    // 2. Sticky Navbar Blur & Accent Mechanics
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Responsive Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 4. Advanced Scroll Reveal Engine using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .about-digital-panel');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                
                // Trigger counts if found inside container
                const counters = entry.target.querySelectorAll('.counter');
                if(counters.length > 0) {
                    counters.forEach(counter => runCounter(counter));
                }
                
                // If it is the dashboard panel, trigger radial stroke meter calculation
                if (entry.target.classList.contains('about-digital-panel')) {
                    animateRadialMeter(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(element => revealObserver.observe(element));

    // 5. Digital Increment Counters
    function runCounter(counterElement) {
        const target = +counterElement.getAttribute('data-target');
        const count = +counterElement.innerText;
        const speed = target / 40;

        if(count < target) {
            counterElement.innerText = Math.ceil(count + speed);
            setTimeout(() => runCounter(counterElement), 25);
        } else {
            counterElement.innerText = target;
        }
    }

    // 5b. Custom Radial Dashboard Fill Calculator
    function animateRadialMeter(panelElement) {
        const circle = panelElement.querySelector('.prog-circle');
        if (circle) {
            const radius = circle.r.baseVal.value;
            const circumference = 2 * Math.PI * radius; // 251.2 standard units
            
            // Efficiency value is 98%
            const targetOffset = circumference - (98 / 100) * circumference;
            circle.style.strokeDashoffset = targetOffset;
        }
    }

    // 6. Interactive Active Navigation Element Tracking (Scroll Spy)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 7. Dynamic Parallax Mouse Trajectory Vector on Hero Section
    const hero = document.getElementById('home');
    if(hero) {
        hero.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX * -0.02);
            const moveY = (e.clientY * -0.02);
            document.querySelectorAll('.floating-card').forEach(card => {
                card.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    // 8. Lead Capture Engine & Dynamic WhatsApp Routing Setup
    const inquiryForm = document.getElementById('inquiryForm');
    if(inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('serviceRequired').value;
            const message = document.getElementById('message').value;

            const whatsappText = `Hello EduX IT Services, I would like to inquire about standard deployments.%0A%0A` +
                                 `*Name:* ${encodeURIComponent(name)}%0A` +
                                 `*Email:* ${encodeURIComponent(email)}%0A` +
                                 `*Phone:* ${encodeURIComponent(phone)}%0A` +
                                 `*Service Required:* ${encodeURIComponent(service)}%0A` +
                                 `*Project Scope:* ${encodeURIComponent(message)}`;

            const targetURL = `https://wa.me/918856815411?text=${whatsappText}`;
            window.open(targetURL, '_blank');
        });
    }

    // 9. Modern Dark / Bright Mode Engine
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');

        // Local storage check karke last saved theme apply karo
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'light') {
            document.body.classList.add('light-theme');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            
            // Icon toggle aur state save automation
            if (document.body.classList.contains('light-theme')) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'light');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
});