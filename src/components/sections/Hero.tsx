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
          <div className="hero-topline">
            <span className="eyebrow">
              <i className="status-dot" /> ENGINEERING × CREATIVITY
            </span>
            <span className="mono hero-edition">IVAYLO.TECH / BUILT IN LAYERS</span>
          </div>
          <div className="hero-composition">
            <div className="hero-copy">
              <h1 id="hero-title">
                <span className="hero-first-name">IVAYLO</span>
                <span className="hero-last-name">
                  CHERNEV<span className="name-dot">.</span>
                </span>
              </h1>
              <div className="hero-details">
                <p className="hero-greeting">
                  {profile.role}
                  <span>Engineering × creative technology</span>
                </p>
                <div className="hero-intro">
                  <span className="intro-dash" />
                  <p>{profile.introduction}</p>
                </div>
                <div className="hero-actions">
                  <ArrowLink href="#projects" variant="filled" down>
                    View Projects
                  </ArrowLink>
                  <ArrowLink href="#resume" variant="outline">
                    View Resume
                  </ArrowLink>
                </div>
                {resumeDocument.url && (
                  <div className="hero-cv">
                    <ResumeDownload variant="text" />
                    <span>Experience, education & technical skills</span>
                  </div>
                )}
              </div>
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
            <span className="hero-location mono">
              SOFIA, BULGARIA
              <br />A PERSONAL PERSPECTIVE
            </span>
            <div className="hero-chapter" aria-hidden="true">
              <span className="mono">NEXT / SELECTED WORK</span>
              <span>
                Into the work<span className="name-dot">.</span>
              </span>
            </div>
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
