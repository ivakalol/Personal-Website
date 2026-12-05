import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <a className="footer-mark" href="#top">
          ivaylo<span>.tech</span>
        </a>
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} Ivaylo Chernev · Sofia, Bulgaria
        </span>
        <span className="footer-note">Built with React, Three.js and GSAP</span>
        <a href="#top" className="back-top">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
