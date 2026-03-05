import { useEffect } from 'react';

export default function FAQAccordion() {
  useEffect(() => {
    const faqSection = document.getElementById('faq');
    if (!faqSection) return;

    const items = faqSection.querySelectorAll('.faq-item');
    if (!items.length) return;

    function getIcon(button) {
      return button?.querySelector('span:last-child');
    }

    items.forEach((item, index) => {
      const button = item.querySelector('button');
      const answer = item.querySelector('.faq-answer');
      const icon = getIcon(button);

      if (!answer) return;

      answer.style.overflow = 'hidden';
      answer.style.transition = 'max-height 0.4s ease, opacity 0.3s ease';

      if (index > 0) {
        answer.style.maxHeight = '0';
        answer.style.opacity = '0';
        button?.setAttribute('aria-expanded', 'false');
        if (icon) icon.textContent = '+';
      } else {
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.opacity = '1';
      }
    });

    function handleClick(e) {
      const button = e.currentTarget;
      const item = button.closest('.faq-item');
      const answer = item?.querySelector('.faq-answer');
      const isOpen = button.getAttribute('aria-expanded') === 'true';

      items.forEach((i) => {
        const a = i.querySelector('.faq-answer');
        const b = i.querySelector('button');
        const ic = getIcon(b);
        if (a) {
          a.style.maxHeight = '0';
          a.style.opacity = '0';
        }
        b?.setAttribute('aria-expanded', 'false');
        if (ic) ic.textContent = '+';
      });

      if (!isOpen && answer) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.opacity = '1';
        button.setAttribute('aria-expanded', 'true');
        const icon = getIcon(button);
        if (icon) icon.textContent = '−';
      }
    }

    items.forEach((item) => {
      const button = item.querySelector('button');
      button?.addEventListener('click', handleClick);
    });

    return () => {
      items.forEach((item) => {
        const button = item.querySelector('button');
        button?.removeEventListener('click', handleClick);
      });
    };
  }, []);

  return null;
}
