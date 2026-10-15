import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useProjectEntrance(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const syncAnchor = () =>
      element.classList.toggle('projects-arrival--direct', location.hash === '#projects');
    syncAnchor();
    const initialJump =
      location.hash === '#projects'
        ? requestAnimationFrame(() =>
            element.scrollIntoView({ block: 'start', behavior: 'instant' }),
          )
        : undefined;
    window.addEventListener('hashchange', syncAnchor);
    const media = gsap.matchMedia();
    media.add(
      {
        desktop: '(min-width: 901px)',
        small: '(max-width: 900px)',
        motion: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        if (!context.conditions?.motion) return;
        const small = context.conditions.small;
        element.querySelectorAll<HTMLElement>('.project-case').forEach((article, index) => {
          const figure = article.querySelector('.project-case-preview');
          const preview = article.querySelector('.project-preview-depth');
          if (!figure || !preview) return;
          const sequence = gsap.timeline({
            scrollTrigger: {
              trigger: figure,
              start: 'top bottom+=40',
              end: () => `top ${small ? '25%' : '38%'}`,
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });
          // Each real application arrives from a different side of the same vanishing space.
          // Browser links flatten on keyboard focus; titles, descriptions and actions never move.
          sequence
            .fromTo(
              preview,
              {
                y: small ? 26 : 115,
                z: small ? -55 : -320,
                rotationX: small ? 6 : 15,
                rotationY: (index ? 1 : -1) * (small ? 5 : 22),
                rotationZ: (index ? 1 : -1) * (small ? 1 : 4),
                scale: small ? 0.95 : 0.9,
                transformOrigin: '50% 20%',
              },
              {
                y: 0,
                z: 0,
                rotationX: 0,
                rotationY: 0,
                rotationZ: 0,
                scale: 1,
                duration: 1,
                ease: 'sine.inOut',
              },
              0,
            )
            .fromTo(
              article,
              { '--project-progress': 0 },
              { '--project-progress': 1, duration: 1, ease: 'none' },
              0,
            );
          if (index === 0)
            sequence.fromTo(
              element,
              { '--project-arrival': 0 },
              { '--project-arrival': 1, duration: 1, ease: 'none' },
              0,
            );
        });
      },
    );
    return () => {
      media.revert();
      window.removeEventListener('hashchange', syncAnchor);
      if (initialJump !== undefined) cancelAnimationFrame(initialJump);
      element.classList.remove('projects-arrival--direct');
    };
  }, [root]);
}
