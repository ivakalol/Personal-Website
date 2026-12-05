/* eslint-disable react-hooks/immutability -- GSAP writes the shared motion ref and a diagnostic data attribute imperatively. */
import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Shared, imperative motion state read by the WebGL frame loop. Never stored in React state. */
export interface HeroMotionState {
  /** Scrubbed scroll progress through the Hero sequence, 0–1. */
  progress: number;
  /** Damped in the scene; target pointer position in −1…1 viewport space. */
  pointer: { x: number; y: number };
  paused: boolean;
  /** Set by the scene so scroll updates can request a frame when rendering on demand. */
  invalidate?: () => void;
}

export const STICKY_QUERY =
  '(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
const FLOW_QUERY =
  '(prefers-reduced-motion: no-preference) and (max-width: 899px), (prefers-reduced-motion: no-preference) and (max-height: 599px)';

/**
 * Scroll choreography for the Hero.
 *
 * Desktop: the environment stage is sticky for a short runway (see `.hero-runway`) while the
 * reading layer scrolls natively. Scroll progress drives the camera, terrain and the parallax of
 * the name and portrait. Mobile: no sticky runway; the scene evolves as the Hero scrolls away.
 * Reduced motion: no scroll animation at all; the scene rests at its opening composition.
 */
export function useHeroMotion(
  hero: RefObject<HTMLElement | null>,
  motion: RefObject<HeroMotionState>,
) {
  useEffect(() => {
    const section = hero.current;
    if (!section) return;
    const write = (value: number) => {
      motion.current.progress = value;
      section.dataset.scrollProgress = value.toFixed(3);
      motion.current.invalidate?.();
    };
    section.dataset.scrollProgress = '0';
    const media = gsap.matchMedia();

    const build = (sticky: boolean) => {
      const proxy = { p: 0 };
      const trigger = {
        trigger: section,
        start: 'top top',
        end: sticky ? 'bottom bottom' : 'bottom top',
        scrub: sticky ? 0.6 : 0.4,
        invalidateOnRefresh: true,
      };
      const context = gsap.context(() => {
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          scrollTrigger: trigger,
          onUpdate: () => write(proxy.p),
        });
        if (!sticky) return;
        // Foreground parallax: the reading layer scrolls natively; only the name and portrait
        // gain depth. Buttons, introduction and the facts list are never transformed.
        gsap
          .timeline({ scrollTrigger: trigger, defaults: { ease: 'none' } })
          .to('.hero-name-first', { xPercent: -14, yPercent: -40 }, 0)
          .to('.hero-name-last', { xPercent: 14, yPercent: -40 }, 0)
          .to('.hero-portrait', { yPercent: 16, scale: 0.92, transformOrigin: '50% 100%' }, 0);
      }, section);
      return () => {
        context.revert();
        write(0);
      };
    };

    media.add(STICKY_QUERY, () => build(true));
    media.add(FLOW_QUERY, () => build(false));
    media.add('(prefers-reduced-motion: reduce)', () => write(0));

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    return () => media.revert();
  }, [hero, motion]);

  // Pointer: background-only, damped inside the scene. Fine pointers only.
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const move = (event: PointerEvent) => {
      if (!fine.matches || reduced.matches || motion.current.paused) return;
      motion.current.pointer = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      };
    };
    const reset = () => {
      motion.current.pointer = { x: 0, y: 0 };
    };
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) reset();
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leave);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leave);
      window.removeEventListener('blur', reset);
    };
  }, [motion]);
}
