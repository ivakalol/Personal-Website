import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Each project preview lifts off the map: it starts lying back on the ground plane (CSS 3D),
 * then rises upright as it scrolls in. Only the visual frame moves; titles, copy and actions
 * stay still. Keyboard focus or a direct #projects jump flattens the frames immediately.
 */
export function useProjectEntrance(section: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.project').forEach((project, index) => {
          const frame = project.querySelector<HTMLElement>('.project-frame');
          const plate = project.querySelector<HTMLElement>('.project-plate');
          if (!frame || !plate) return;
          const side = index % 2 === 0 ? -1 : 1;
          const scrollTrigger = {
            trigger: project,
            start: 'top 92%',
            end: 'top 30%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          };
          gsap
            .timeline({ scrollTrigger, defaults: { ease: 'none' } })
            .fromTo(
              frame,
              { rotateX: 64, rotateZ: side * 7, yPercent: 18, z: -140, scale: 0.9 },
              { rotateX: 0, rotateZ: 0, yPercent: 0, z: 0, scale: 1, ease: 'power2.out' },
              0,
            )
            .fromTo(
              plate,
              { rotateX: 64, rotateZ: side * 7, yPercent: 22, z: -220, opacity: 0.35 },
              {
                rotateX: 0,
                rotateZ: side * -2.2,
                yPercent: 0,
                z: -60,
                opacity: 1,
                ease: 'power2.out',
              },
              0,
            );
        });
      }, root);
      return () => context.revert();
    });

    // Focus or direct navigation should never wait for an animation.
    const settle = () => root.classList.add('projects--settled');
    const onHash = () => {
      if (window.location.hash === '#projects') settle();
    };
    const onScroll = () => {
      if (root.getBoundingClientRect().top > window.innerHeight)
        root.classList.remove('projects--settled');
    };
    onHash();
    root.addEventListener('focusin', settle);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      media.revert();
      root.removeEventListener('focusin', settle);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
    };
  }, [section]);
}
