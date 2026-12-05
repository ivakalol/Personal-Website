import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { HeroEnvironment } from '../three/HeroEnvironment';
import { ArrowLink } from '../ui/ArrowLink';
import { ResumeDownload } from '../ui/ResumeDownload';
import { profile } from '../../data/profile';
import { resumeDocument } from '../../data/resume';
import { currentLeadership, currentRole } from '../../data/experience';
import { useHeroMotion } from '../../hooks/useHeroMotion';
import type { HeroMotionState } from '../../hooks/useHeroMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const motion = useRef<HeroMotionState>({ progress: 0, pointer: { x: 0, y: 0 }, paused: false });
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const onLiveChange = useCallback((value: boolean) => setLive(value), []);
  useHeroMotion(hero, motion);

  useEffect(() => {
    motion.current.paused = paused;
    if (paused) motion.current.pointer = { x: 0, y: 0 };
  }, [paused]);

  const [first, ...rest] = profile.name.split(' ');
  return (
    <section ref={hero} id="top" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-stage">
        <HeroEnvironment motion={motion} paused={paused} onLiveChange={onLiveChange} />
        <div className="hero-atmosphere" aria-hidden="true" />
      </div>

      <div className="hero-content">
        <p className="hero-kicker">
          <span className="kicker-mark" aria-hidden="true" />
          <span className="kicker-role">{profile.role} · </span>
          {profile.location}
        </p>

        <h1 id="hero-title" className="hero-name">
          <span className="hero-name-first">{first}</span>{' '}
          <span className="hero-name-last">{rest.join(' ')}</span>
        </h1>

        {profile.portrait && (
          <figure className="hero-portrait">
            <picture>
              {profile.portrait.webpSrcSet && (
                <source
                  type="image/webp"
                  srcSet={profile.portrait.webpSrcSet}
                  sizes="(max-width: 699px) 92vw, (max-width: 1179px) 50vw, 46vw"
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
          </figure>
        )}

        <div className="hero-intro">
          <p className="hero-role">
            Software developer<span className="hero-role-accent">.</span>
          </p>
          <p className="hero-summary">{profile.introduction}</p>
          <div className="hero-actions">
            <ArrowLink href="#projects" variant="filled" down>
              View Projects
            </ArrowLink>
            <ArrowLink href="#resume" variant="outline">
              View Resume
            </ArrowLink>
            {resumeDocument.url && <ResumeDownload variant="text" />}
          </div>
        </div>

        <dl className="hero-facts">
          <div>
            <dt>Now</dt>
            <dd>
              {currentRole.title}, {currentRole.team}
              <span>{currentRole.organization}</span>
            </dd>
          </div>
          <div>
            <dt>Studying</dt>
            <dd>
              Computer Science & Business Administration
              <span>AUBG · expected 2028</span>
            </dd>
          </div>
          <div>
            <dt>Leading</dt>
            <dd>
              {currentLeadership.title}
              <span>{currentLeadership.organization}</span>
            </dd>
          </div>
        </dl>

        <div className="hero-foot">
          <a href="#projects" className="scroll-cue">
            <ArrowDown size={15} aria-hidden="true" />
            <span>Scroll into the work</span>
          </a>
          {live && !reduced && (
            <button
              type="button"
              className="motion-toggle"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? (
                <Play size={14} aria-hidden="true" />
              ) : (
                <Pause size={14} aria-hidden="true" />
              )}
              <span>{paused ? 'Resume ambient motion' : 'Pause ambient motion'}</span>
            </button>
          )}
        </div>
      </div>
      <div className="hero-runway" aria-hidden="true" />
    </section>
  );
}
