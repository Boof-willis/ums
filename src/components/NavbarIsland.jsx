import { useEffect } from 'react';

export default function NavbarIsland() {
  useEffect(() => {
    const pill = document.getElementById('navbar-pill');
    const hero = document.getElementById('hero');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    if (!pill || !hero) return;

    const logo = document.getElementById('navbar-logo');
    const desktopLinks = pill.querySelectorAll('ul a');

    let menuOpen = false;

    // --- Scroll-based navbar morph via IntersectionObserver ---

    function setTransparent() {
      pill.style.background = 'transparent';
      pill.style.borderColor = 'transparent';
      pill.style.backdropFilter = 'none';
      pill.style.webkitBackdropFilter = 'none';

      if (logo) { logo.style.filter = 'brightness(0) invert(1)'; }
      desktopLinks.forEach((link) => { link.style.color = 'rgba(255,255,255,0.85)'; });
      if (hamburgerBtn) hamburgerBtn.style.color = '#ffffff';
    }

    function clearTransparent() {
      pill.style.background = '';
      pill.style.borderColor = '';
      pill.style.backdropFilter = '';
      pill.style.webkitBackdropFilter = '';

      if (logo) { logo.style.filter = 'none'; }
      desktopLinks.forEach((link) => { link.style.color = ''; });
      if (hamburgerBtn) hamburgerBtn.style.color = '';
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (menuOpen) return;
        if (entry.isIntersecting) {
          setTransparent();
        } else {
          clearTransparent();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(hero);

    // --- Mobile menu toggle ---

    function openMenu() {
      menuOpen = true;
      mobileMenu.classList.remove('opacity-0', 'invisible', 'pointer-events-none');
      mobileMenu.classList.add('opacity-100', 'visible', 'pointer-events-auto');
      mobileMenu.setAttribute('aria-hidden', 'false');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      hamburgerBtn.setAttribute('aria-label', 'Close menu');
      hamburgerIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');

      clearTransparent();
      if (hamburgerBtn) hamburgerBtn.style.color = '#ffffff';

      mobileMenu.querySelectorAll('a[tabindex="-1"]').forEach((a) => {
        a.removeAttribute('tabindex');
      });

      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      menuOpen = false;
      mobileMenu.classList.add('opacity-0', 'invisible', 'pointer-events-none');
      mobileMenu.classList.remove('opacity-100', 'visible', 'pointer-events-auto');
      mobileMenu.setAttribute('aria-hidden', 'true');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      hamburgerBtn.setAttribute('aria-label', 'Open menu');
      hamburgerIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');

      if (hamburgerBtn) hamburgerBtn.style.color = '';

      mobileMenu.querySelectorAll('a').forEach((a) => {
        a.setAttribute('tabindex', '-1');
      });

      document.body.style.overflow = '';

      const heroRect = hero.getBoundingClientRect();
      const heroVisible = heroRect.bottom > 0 && heroRect.top < window.innerHeight;
      if (heroVisible) {
        setTransparent();
      } else {
        clearTransparent();
      }
    }

    function toggleMenu() {
      if (menuOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', toggleMenu);
    }

    const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    function onKeyDown(e) {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu();
        hamburgerBtn?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);

    return () => {
      observer.disconnect();
      if (hamburgerBtn) hamburgerBtn.removeEventListener('click', toggleMenu);
      mobileLinks.forEach((link) => {
        link.removeEventListener('click', closeMenu);
      });
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, []);

  return null;
}
