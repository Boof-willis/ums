import { useEffect } from 'react';

export default function CounterStatsAnimation() {
  useEffect(() => {
    if (!window.matchMedia('(min-width: 768px)').matches) return;

    const section = document.getElementById('stats');
    if (!section) return;

    const counters = section.querySelectorAll('.counter-number');
    let animated = false;

    function formatNumber(value, hasDecimal) {
      if (hasDecimal) return value.toFixed(1);
      const rounded = Math.round(value);
      return rounded >= 1000 ? rounded.toLocaleString('en-US') : String(rounded);
    }

    function easeOutQuad(t) {
      return t * (2 - t);
    }

    function animateCounter(el) {
      const originalText = el.textContent.trim();
      const target = parseFloat(el.dataset.target);
      if (isNaN(target) || target === 0) return;

      const hasDecimal = el.dataset.target.includes('.');
      const suffix = originalText.replace(/[\d,.\s]/g, '');

      const duration = 2000;
      let start = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuad(progress);
        const current = easedProgress * target;

        el.textContent = formatNumber(current, hasDecimal) + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      el.textContent = hasDecimal ? '0.0' : '0';
      requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach(animateCounter);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return null;
}
