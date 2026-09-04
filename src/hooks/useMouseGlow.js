import { useEffect, useCallback } from 'react';

export function useMouseGlow() {
  const handleMouseMove = useCallback((e) => {
    const glow = document.querySelector('.mouse-glow');
    if (!glow) return;

    glow.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(16, 185, 129, 0.04), transparent 40%)`;
    glow.classList.add('active');
  }, []);

  const handleMouseLeave = useCallback(() => {
    const glow = document.querySelector('.mouse-glow');
    if (glow) glow.classList.remove('active');
  }, []);

  useEffect(() => {
    // Disable on mobile / touch devices
    const isMobile = window.matchMedia('(max-width: 768px)').matches ||
                     window.matchMedia('(hover: none)').matches;
    if (isMobile) return;

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);
}
