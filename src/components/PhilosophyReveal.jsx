import { useEffect } from 'react';

export default function PhilosophyReveal() {
  useEffect(() => {
    if (!window.matchMedia('(min-width: 768px)').matches) return;

    let ctx;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const words = document.querySelectorAll('.philosophy-word');
          if (!words.length) return;

          gsap.from(words, {
            y: 10,
            opacity: 0,
            duration: 0.6,
            stagger: 0.03,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#philosophy',
              start: 'top 70%',
            },
          });
        });
      }
    );

    return () => ctx?.revert();
  }, []);

  return null;
}
