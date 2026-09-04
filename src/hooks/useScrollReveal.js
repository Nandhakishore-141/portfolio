import { useEffect, useRef } from 'react';

export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options.threshold || 0.05,
        rootMargin: options.rootMargin || '50px 0px -20px 0px'
      }
    );

    // Observe all elements with any reveal class variant
    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur';
    const revealElements = element.querySelectorAll(selectors);
    revealElements.forEach((el) => observer.observe(el));

    // Also observe the element itself
    const revealClasses = ['reveal', 'reveal-left', 'reveal-right', 'reveal-scale', 'reveal-blur'];
    if (revealClasses.some(cls => element.classList.contains(cls))) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return ref;
}
