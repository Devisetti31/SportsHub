import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const { pathname, search } = useLocation();

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(next);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(scheduleUpdate);
      observer.observe(document.body);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer?.disconnect();
    };
  }, [pathname, search]);

  return (
    <div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      className="fixed top-0 left-0 right-0 h-[3px] z-[45] pointer-events-none bg-[#171717]/90"
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[#D7263D] via-[#FF4D6D] to-[#FFE0E6] shadow-[0_0_8px_rgba(255,77,109,0.6)] will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};
