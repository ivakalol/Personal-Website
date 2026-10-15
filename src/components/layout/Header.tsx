import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ResumeDownload } from '../ui/ResumeDownload';
import { resumeDocument } from '../../data/resume';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-18% 0px -60% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const main = document.querySelector('main');
    const previousInert = main?.inert ?? false;
    document.body.style.overflow = 'hidden';
    if (main) main.inert = true;
    panel.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === 'Tab') {
        const focusable = [
          toggle.current,
          ...Array.from(panel.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []),
        ].filter(Boolean) as HTMLElement[];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (main) main.inert = previousInert;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const navigate = (id: string) => {
    setOpen(false);
    // Move focus out of the removed mobile panel and into the destination.
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(id)?.focus({ preventScroll: true }),
    );
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a href="#top" className="identity">
          <span className="monogram" aria-hidden="true">
            i<span>c</span>
            <i />
          </span>
          <span className="identity-word">
            ivaylo<span>.tech</span>
          </span>
          <span className="sr-only"> — Ivaylo Chernev, home</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
            >
              {link.label}
              <span className="nav-dot" />
            </a>
          ))}
        </nav>
        {resumeDocument.url && (
          <div className="header-resume">
            <ResumeDownload />
          </div>
        )}
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>
      {open && (
        <nav
          ref={panel}
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <span className="mono muted">Explore the portfolio</span>
          {[...links, { href: '#interests', label: 'Beyond the code' }].map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              onClick={() => navigate(link.href)}
            >
              <span className="mono">0{index + 1}</span>
              {link.label}
              <ArrowUpRight size={23} aria-hidden="true" />
            </a>
          ))}
          <p>Engineering × Creativity</p>
        </nav>
      )}
    </>
  );
}
