class InteractiveSite {
    constructor() {
        this.initNavigation();
        this.initLogo();
        this.initCards();
        this.initGallery();
    }

    initNavigation() {
        const navContainer = document.querySelector('.nav-container');
        const navMenu = document.querySelector('.nav-menu');
        if (!navContainer || !navMenu) return;

        const hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.type = 'button';
        hamburger.setAttribute('aria-label', 'Открыть меню');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.innerHTML = '<span></span><span></span><span></span>';
        navContainer.appendChild(hamburger);

        const closeMenu = () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Открыть меню');
        };

        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
            hamburger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
        });

        navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) closeMenu();
        });
    }

    initLogo() {
        const logo = document.querySelector('.logo');
        if (!logo) return;

        logo.tabIndex = 0;
        logo.setAttribute('role', 'button');
        logo.setAttribute('aria-label', 'Запустить анимацию логотипа');
        const animateLogo = () => {
            logo.classList.remove('logo-spin');
            void logo.offsetWidth;
            logo.classList.add('logo-spin');
        };

        logo.addEventListener('click', animateLogo);
        logo.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                animateLogo();
            }
        });
    }

    initCards() {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        document.querySelectorAll('.card').forEach(card => {
            card.classList.add('interactive-card');
            card.addEventListener('pointermove', event => {
                const bounds = card.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                card.style.setProperty('--rotate-x', `${(-y * 8).toFixed(2)}deg`);
                card.style.setProperty('--rotate-y', `${(x * 8).toFixed(2)}deg`);
            });
            card.addEventListener('pointerleave', () => {
                card.style.setProperty('--rotate-x', '0deg');
                card.style.setProperty('--rotate-y', '0deg');
            });
        });
    }

    initGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        if (!galleryItems.length) return;

        const modal = document.createElement('div');
        modal.className = 'lightbox';
        modal.setAttribute('aria-hidden', 'true');
        modal.innerHTML = '<button class="lightbox-close" type="button" aria-label="Закрыть изображение">×</button><img class="lightbox-image" alt="">';
        document.body.appendChild(modal);

        const image = modal.querySelector('.lightbox-image');
        const close = () => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
        };

        galleryItems.forEach(item => {
            const preview = item.querySelector('img');
            if (!preview) return;
            item.tabIndex = 0;
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `Открыть: ${preview.alt}`);
            const open = () => {
                image.src = preview.currentSrc || preview.src;
                image.alt = preview.alt;
                modal.classList.add('active');
                modal.setAttribute('aria-hidden', 'false');
                document.body.classList.add('modal-open');
                modal.querySelector('.lightbox-close').focus();
            };
            item.addEventListener('click', open);
            item.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    open();
                }
            });
        });

        modal.querySelector('.lightbox-close').addEventListener('click', close);
        modal.addEventListener('click', event => {
            if (event.target === modal) close();
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && modal.classList.contains('active')) close();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => new InteractiveSite());
