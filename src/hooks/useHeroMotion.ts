/* eslint-disable react-hooks/immutability -- GSAP and R3F share an imperative ref outside React rendering. */
import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface HeroMotionState {
  progress: number;
  pointer: { x: number; y: number };
  paused: boolean;
  invalidate?: () => void;
}

gsap.registerPlugin(ScrollTrigger);

export function useHeroMotion(
  root: RefObject<HTMLElement | null>,
  motion: RefObject<HeroMotionState>,
) {
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia();
    element.dataset.scrollProgress = '0';
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const driver = { progress: 0, exit: 0, handoff: 0 };
      const context = gsap.context(() => {
        const sequence = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: element,
            start: () =>
              `top top+=${parseFloat(getComputedStyle(element).getPropertyValue('--header-height')) || 82}`,
            end: () => (window.innerWidth <= 900 ? 'bottom top' : 'bottom bottom'),
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            motion.current.progress = driver.progress;
            element.style.setProperty('--hero-progress', String(driver.progress));
            element.style.setProperty('--hero-exit', String(driver.exit));
            element.style.setProperty('--hero-handoff', String(driver.handoff));
            element.dataset.scrollProgress = driver.progress.toFixed(3);
            motion.current.invalidate?.();
          },
        });
        // A compact dolly, then a foreground departure and the next chapter in the same space.
        sequence
          .to(driver, { progress: 1, duration: 1 }, 0)
          .to(driver, { exit: 1, duration: 0.85, ease: 'sine.inOut' }, 0.15)
          .to(driver, { handoff: 1, duration: 0.52, ease: 'sine.inOut' }, 0.48);
      }, element);
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || motion.current.paused) return;
        const bounds = element.getBoundingClientRect();
        motion.current.pointer = {
          x: Math.max(-1, Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2)),
          y: Math.max(
            -1,
            Math.min(
              1,
              ((event.clientY - bounds.top) / Math.min(bounds.height, innerHeight) - 0.5) * 2,
            ),
          ),
        };
      };
      const onLeave = () => {
        motion.current.pointer = { x: 0, y: 0 };
      };
      element.addEventListener('pointermove', onMove);
      element.addEventListener('pointerleave', onLeave);
      return () => {
        context.revert();
        element.removeEventListener('pointermove', onMove);
        element.removeEventListener('pointerleave', onLeave);
        motion.current.progress = 0;
        motion.current.pointer = { x: 0, y: 0 };
        element.style.removeProperty('--hero-progress');
        element.style.removeProperty('--hero-exit');
        element.style.removeProperty('--hero-handoff');
        element.dataset.scrollProgress = '0';
        motion.current.invalidate?.();
      };
    });
    return () => media.revert();
  }, [root, motion]);
}
