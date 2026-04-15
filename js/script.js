/************** Scroll *************/

document.addEventListener('DOMContentLoaded', function() {
    const navBackgrounds = document.querySelectorAll('.nav-background');
    const mobileNavBacks = document.querySelectorAll('.mobile-nav-back');
    const navMenus = document.querySelectorAll('nav ul');
    const navIcons = document.querySelectorAll('.jq--nav-icon');

    function toggleDisplay(element, visibleDisplay) {
        if (!element) {
            return;
        }

        const currentDisplay = window.getComputedStyle(element).display;
        element.style.display = currentDisplay === 'none' ? visibleDisplay : 'none';
    }

    function closeMobileNavigation() {
        if (window.innerWidth > 1025) {
            return;
        }

        navBackgrounds.forEach(function(background) {
            background.style.display = '';
        });

        mobileNavBacks.forEach(function(background) {
            background.style.display = 'none';
        });

        navMenus.forEach(function(menu) {
            menu.style.display = 'none';
        });
    }

    function scrollToSection(targetSelector, offset) {
        const target = document.querySelector(targetSelector);

        if (!target) {
            return;
        }

        const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
            top: targetTop,
            behavior: 'smooth'
        });
    }

    function bindScrollTrigger(triggerSelector, targetSelector, offset) {
        const triggers = document.querySelectorAll(triggerSelector);

        triggers.forEach(function(trigger) {
            trigger.addEventListener('click', function(event) {
                event.preventDefault();
                closeMobileNavigation();
                scrollToSection(targetSelector, offset);
            });
        });
    }

    bindScrollTrigger('.jq--scroll-our-pizza', '.about-us', 170);
    bindScrollTrigger('.jq--scroll-about-us', '.our-pizza', 120);
    bindScrollTrigger('.jq--scroll-references', '.references', 120);
    bindScrollTrigger('.jq--scroll-gallery', '.photo-gallery', 100);
    bindScrollTrigger('.jq--scroll-contact', '.contact-form', 280);
    bindScrollTrigger('.jq--scroll-button-first', '.contact-form', 100);
    bindScrollTrigger('.jq--scroll-button-second', '.photo-gallery', 100);

    function scrollToHashTarget() {
        if (!window.location.hash) {
            return;
        }

        const target = document.querySelector(window.location.hash);

        if (!target) {
            return;
        }

        const offset = target.classList.contains('references') ? 280 : 140;

        scrollToSection(window.location.hash, offset);
    }

    scrollToHashTarget();


    /*********** Contact Form *************/

    const contactModel = document.querySelector('.contact-model');
    const openContactTriggers = document.querySelectorAll('.jq--open-contact-model');
    const closeContactTriggers = document.querySelectorAll('.jq--close-contact-model');

    function openContactModel() {
        if (!contactModel) {
            return;
        }

        contactModel.classList.add('is-open');
        contactModel.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeContactModel() {
        if (!contactModel) {
            return;
        }

        contactModel.classList.remove('is-open');
        contactModel.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    openContactTriggers.forEach(function(trigger) {
        trigger.addEventListener('click', function(event) {
            event.preventDefault();
            closeMobileNavigation();
            openContactModel();
        });
    });

    closeContactTriggers.forEach(function(trigger) {
        trigger.addEventListener('click', function(event) {
            event.preventDefault();
            closeContactModel();
        });
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeContactModel();
        }
    });

    /*********** Mobile Navigation *************/

    navIcons.forEach(function(icon) {
        icon.addEventListener('click', function(event) {
            event.preventDefault();

            navBackgrounds.forEach(function(background) {
                toggleDisplay(background, 'block');
            });

            mobileNavBacks.forEach(function(background) {
                toggleDisplay(background, 'block');
            });

            navMenus.forEach(function(menu) {
                toggleDisplay(menu, 'block');
            });
        });
    });

    mobileNavBacks.forEach(function(background) {
        background.addEventListener('click', function() {
            closeMobileNavigation();
        });
    });
});
