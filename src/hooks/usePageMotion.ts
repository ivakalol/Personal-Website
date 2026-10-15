import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePageMotion() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.from('.hero-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'all',
        });
        // One quiet heading reveal per section; reading content has no independent animations.
        gsap.utils
          .toArray<HTMLElement>('main > .section:not(#projects) .section-heading')
          .forEach((element) => {
            gsap.from(element, {
              y: 16,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: { trigger: element, start: 'top 94%', once: true },
              clearProps: 'all',
            });
          });
      });
      return () => context.revert();
    });
    return () => media.revert();
  }, []);
}
