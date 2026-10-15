import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { HeroEnvironment } from '../three/HeroEnvironment';
import { ArrowLink } from '../ui/ArrowLink';
import { ResumeDownload } from '../ui/ResumeDownload';
import { profile } from '../../data/profile';
import { resumeDocument } from '../../data/resume';
import { useHeroMotion } from '../../hooks/useHeroMotion';
import type { HeroMotionState } from '../../hooks/useHeroMotion';

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const motion = useRef<HeroMotionState>({ progress: 0, pointer: { x: 0, y: 0 }, paused: false });
  useHeroMotion(hero, motion);
  return (
    <section
      ref={hero}
      id="top"
      className="hero cinematic-hero"
      aria-labelledby="hero-title"
      tabIndex={-1}
    >
      <div className="hero-stage">
        <HeroEnvironment motion={motion} />
        <div className="hero-stage-content">
          <div className="hero-topline hero-reveal">
            <span className="eyebrow">
              <i className="status-dot" /> ENGINEERING × CREATIVITY
            </span>
            <span className="mono hero-edition">IVAYLO.TECH / BUILT IN LAYERS</span>
          </div>
          <div className="hero-composition">
            <div className="hero-copy">
              <p className="hero-greeting hero-reveal">{profile.role}</p>
              <h1 id="hero-title" className="hero-reveal">
                IVAYLO
                <br />
                CHERNEV<span className="name-dot">.</span>
              </h1>
              <div className="hero-intro hero-reveal">
                <span className="intro-dash" />
                <p>{profile.introduction}</p>
              </div>
              <div className="hero-actions hero-reveal">
                <ArrowLink href="#projects" variant="filled" down>
                  View Projects
                </ArrowLink>
                <ArrowLink href="#resume" variant="outline">
                  View Resume
                </ArrowLink>
              </div>
              {resumeDocument.url && (
                <div className="hero-cv hero-reveal">
                  <ResumeDownload variant="text" />
                  <span>Experience, education & technical skills</span>
                </div>
              )}
            </div>
            {profile.portrait && (
              <div className="hero-portrait">
                <picture>
                  {profile.portrait.webpSrcSet && (
                    <source
                      type="image/webp"
                      srcSet={profile.portrait.webpSrcSet}
                      sizes="(max-width: 900px) 94vw, (max-width: 1100px) 58vw, 680px"
                    />
                  )}
                  <img
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
            )}
          </div>
          <div className="hero-baseline">
            <a href="#projects" className="scroll-cue">
              <span className="scroll-icon">
                <ArrowDown size={13} aria-hidden="true" />
              </span>
              <span>SCROLL INTO THE WORK</span>
            </a>
            <span className="hero-baseline-copy">
              A different perspective.<span> Layer by layer.</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
