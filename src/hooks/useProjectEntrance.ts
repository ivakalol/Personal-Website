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
    // Initial fragments can resolve before React has inserted their target into the DOM.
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
        const preview = element.querySelector('.project-case:first-child .project-preview-depth');
        if (!preview) return;
        const sequence = gsap.timeline({
          scrollTrigger: {
            trigger: preview,
            start: 'top bottom+=40',
            end: () => `top ${small ? '25%' : '38%'}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        // The actual screenshot moves from the architecture's vanishing plane into a flat browser.
        // Text and actions are never part of this transform, so they stay usable throughout.
        sequence
          .fromTo(
            preview,
            {
              y: small ? 14 : 95,
              z: small ? -35 : -170,
              rotationX: small ? 5 : 13,
              rotationY: small ? -3 : -12,
              rotationZ: small ? -0.7 : -2,
              scale: small ? 0.96 : 0.91,
              transformOrigin: '50% 15%',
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
            element,
            { '--project-arrival': 0 },
            { '--project-arrival': 1, duration: 1, ease: 'none' },
            0,
          );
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
