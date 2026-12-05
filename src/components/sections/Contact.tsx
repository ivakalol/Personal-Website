import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionHeader } from '../ui/SectionHeader';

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
      <div className="contact-map" aria-hidden="true" />
      <div className="container">
        <SectionHeader index="07" label="Contact" note="Email · GitHub · LinkedIn">
          <h2 id="contact-title" className="contact-title">
            Let’s make <span className="soft">something together.</span>
          </h2>
        </SectionHeader>
        <div className="contact-layout">
          <div className="contact-email">
            <p className="contact-invite">
              Internships, projects, design work, or just a good question about any of it: email is
              the best way to reach me.
            </p>
            <div className="email-line">
              <a href={`mailto:${profile.email}`} className="email-link">
                <Mail size={22} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              <button type="button" className="copy-button" onClick={copy}>
                {copyState === 'copied' ? (
                  <Check size={17} aria-hidden="true" />
                ) : (
                  <Copy size={17} aria-hidden="true" />
                )}
                <span>{copyState === 'copied' ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>
            <p className="copy-status" role="status">
              {copyState === 'copied'
                ? 'Email address copied.'
                : copyState === 'failed'
                  ? 'Copying is unavailable here. Select the address to copy it.'
                  : ''}
            </p>
          </div>
          <ul className="contact-links">
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Github size={20} aria-hidden="true" />
                  <span>
                    GitHub<small>github.com/ivakalol</small>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {profile.linkedin && (
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={20} aria-hidden="true" />
                  <span>
                    LinkedIn<small>Ivaylo Chernev</small>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
