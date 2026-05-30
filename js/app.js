document.addEventListener('DOMContentLoaded', function () {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const name = contactForm.querySelector('input[name="name"]').value.trim();
            const email = contactForm.querySelector('input[name="email"]').value.trim();
            alert(`Thanks, ${name || 'there'}! We received your request and will contact you at ${email}.`);
            contactForm.reset();
        });
    }

    const pageLoader = document.getElementById('page-loader');
    if (pageLoader) {
        setTimeout(function () {
            pageLoader.classList.add('hide');
            document.body.classList.remove('loading');
            setTimeout(function () {
                if (pageLoader.parentNode) {
                    pageLoader.parentNode.removeChild(pageLoader);
                }
            }, 500);
        }, 5000);
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const header = document.querySelector('.site-header');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.main-nav a');

    const backToTop = document.createElement('button');
    backToTop.type = 'button';
    backToTop.className = 'back-to-top';
    backToTop.title = 'Back to top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function () {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
            mainNav.classList.toggle('show');
        });

        mainNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function (event) {
                const targetId = this.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    event.preventDefault();
                    const target = document.querySelector(targetId);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }

                if (mainNav.classList.contains('show')) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.setAttribute('aria-label', 'Open navigation menu');
                    mainNav.classList.remove('show');
                }
            });
        });
    }

    function updateScrollState() {
        const scrollY = window.scrollY;
        const offset = window.innerHeight * 0.4;

        if (header) {
            header.classList.toggle('scrolled', scrollY > 20);
        }

        backToTop.classList.toggle('visible', scrollY > 600);

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute('id');
            const isActive = scrollY >= sectionTop - 120 && scrollY < sectionTop + sectionHeight - 120;

            if (id) {
                navLinks.forEach(function (link) {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.toggle('active', isActive);
                    }
                });
            }

            const bounds = section.getBoundingClientRect();
            if (bounds.top < window.innerHeight - offset) {
                section.classList.add('visible');
            }
        });
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState);

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});