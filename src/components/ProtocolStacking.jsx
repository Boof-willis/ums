import { useEffect } from 'react';

export default function ProtocolStacking() {
  useEffect(() => {
    if (!window.matchMedia('(min-width: 768px)').matches) return;

    let ctx;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const cards = document.querySelectorAll('.protocol-card');
          if (!cards.length) return;

          cards.forEach((card, i) => {
            if (i < cards.length - 1) {
              ScrollTrigger.create({
                trigger: card,
                start: 'top top',
                pin: true,
                pinSpacing: false,
                endTrigger: cards[i + 1],
                end: 'top top',
                onUpdate: (self) => {
                  const p = self.progress;
                  gsap.set(card, {
                    scale: 1 - p * 0.08,
                    opacity: 1 - p * 0.6,
                    filter: `blur(${p * 20}px)`,
                  });
                },
              });
            }
          });
        });
      }
    );

    return () => ctx?.revert();
  }, []);

  return null;
}
