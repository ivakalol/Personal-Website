import { SectionLabel } from '../ui/SectionLabel';
import { ArrowLink } from '../ui/ArrowLink';
import { profile } from '../../data/profile';

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      <SectionLabel number="03">About</SectionLabel>
      <div className="about-layout">
        <div data-reveal>
          <h2 id="about-title" className="statement">
            Software, design <br />
            <span className="muted">
              & a business <br />
              perspective.
            </span>
          </h2>
          <div className="about-focus">
            <span>Web development</span>
            <span>Creative technology</span>
            <span>UI / UX</span>
          </div>
        </div>
        <div className="about-content" data-reveal>
          <p className="lead">
            I’m Ivaylo, a software developer studying a double major in Computer Science and
            Business Administration at AUBG.
          </p>
          <p>
            My experience includes enterprise Linux and database work at Cerillion Technologies,
            freelance frontend development, and design and development with The Hub AUBG.
          </p>
          <p>
            I also build personal web applications, including Instant Paste and Spendime. Away from
            the screen, my interests include 3D printing, running, fitness, and visual design.
          </p>
          <dl className="about-facts">
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>AUBG · expected graduation 2028</dd>
            </div>
            <div>
              <dt>Community</dt>
              <dd>The Hub AUBG · Design & Development</dd>
            </div>
          </dl>
          <ArrowLink href="#experience">Experience & education</ArrowLink>
        </div>
      </div>
    </section>
  );
}
