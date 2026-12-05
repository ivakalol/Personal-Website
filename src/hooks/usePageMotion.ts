import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** One restrained heading reveal per section. Reading content itself never animates. */
export function usePageMotion() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>('main > .section:not(#projects) .section-header')
          .forEach((element) => {
            gsap.from(element.querySelectorAll('.section-rule, h2'), {
              y: 18,
              duration: 0.8,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: { trigger: element, start: 'top 92%', once: true },
              clearProps: 'transform',
            });
          });
      });
      return () => context.revert();
    });
    return () => media.revert();
  }, []);
}
