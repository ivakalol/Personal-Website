import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionLabel } from '../ui/SectionLabel';

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setCopyState('idle'), 4000);
  };
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title" tabIndex={-1}>
      <SectionLabel number="08">Contact</SectionLabel>
      <div className="contact-main" data-reveal>
        <div>
          <p className="contact-intro">Have something interesting in mind?</p>
          <h2 id="contact-title">
            Let’s build
            <br />
            <span className="serif-word">something.</span>
            <a
              href={`mailto:${profile.email}`}
              className="contact-arrow"
              aria-label="Email Ivaylo Chernev"
            >
              <ArrowUpRight strokeWidth={1} aria-hidden="true" />
            </a>
          </h2>
        </div>
      </div>
      <div className="contact-details">
        <div className="email-block">
          <span className="mono muted">SAY HELLO</span>
          <div className="email-line">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button
              type="button"
              onClick={copy}
              aria-label={copyState === 'copied' ? 'Email copied' : 'Copy email address'}
            >
              {copyState === 'copied' ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <span className="copy-status" role="status">
            {copyState === 'copied'
              ? 'Email address copied.'
              : copyState === 'failed'
                ? 'Please select the email address to copy it.'
                : ''}
          </span>
        </div>
        <div className="social-links">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github size={17} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={17} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
      <footer className="site-footer">
        <a className="footer-name" href="#top">
          ivaylo<span>.tech</span>
        </a>
        <span>© {new Date().getFullYear()} Ivaylo Chernev</span>
        <span className="footer-credit">Built in layers. Made with curiosity.</span>
        <a href="#top" className="back-top">
          BACK TO TOP <ArrowUp size={14} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
