import { useEffect } from 'react';

export default function HeroAnimations() {
  useEffect(() => {
    if (!window.matchMedia('(min-width: 768px)').matches) return;

    const heroContent = document.getElementById('hero-content');
    if (!heroContent) return;

    const wrapper = heroContent.querySelector('.max-w-2xl');
    if (!wrapper) return;

    const elements = wrapper.children;
    if (!elements.length) return;

    let ctx;

    import('gsap').then(({ gsap }) => {
      ctx = gsap.context(() => {
        gsap.from(elements, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
        });
      });
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return null;
}
