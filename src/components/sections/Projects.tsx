import { useRef } from 'react';
import { ArrowUpRight, Layers3, LockKeyhole } from 'lucide-react';
import { useProjectEntrance } from '../../hooks/useProjectEntrance';
import { projects } from '../../data/projects';
import type { Project } from '../../data/types';
import { SectionLabel } from '../ui/SectionLabel';
import { ArrowLink } from '../ui/ArrowLink';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className={`project-case project-case--${project.cover}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="project-case-top">
        <span className="eyebrow">
          0{index + 1} / {project.category}
        </span>
        <span className="project-live-label">
          <i className="status-dot" />
          Live application
        </span>
      </div>
      <h3 className="project-display-title" id={`${project.id}-title`} aria-label={project.name}>
        {project.live ? (
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            {project.name}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          project.name
        )}
      </h3>
      <div className="project-visual-stage">
        <span className="project-index" aria-hidden="true">
          0{index + 1}
        </span>
        <figure className="project-case-preview">
          <div className="project-preview-backing" aria-hidden="true" />
          <div className="project-preview-depth">
            {project.live ? (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <div className="project-browser-bar" aria-hidden="true">
                  <span className="browser-window-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>
                    <LockKeyhole size={11} />
                    {new URL(project.live).hostname}
                  </span>
                  <span className="browser-window-spacer" />
                </div>
                {project.image ? (
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    width="1200"
                    height="833"
                    loading="lazy"
                  />
                ) : (
                  <div className={`project-graphic graphic--${project.cover}`}>
                    <Layers3 size={40} aria-hidden="true" />
                    <span className="project-fallback-name">{project.name}</span>
                  </div>
                )}
                <span className="project-preview-open">
                  <ArrowUpRight size={20} aria-hidden="true" />
                  <span className="sr-only">Open {project.name} (opens in a new tab)</span>
                </span>
              </a>
            ) : project.image ? (
              <img
                src={project.image.src}
                alt={project.image.alt}
                width="1200"
                height="833"
                loading="lazy"
              />
            ) : (
              <div className="project-graphic">{project.name}</div>
            )}
          </div>
          <figcaption>
            {project.image
              ? project.id === 'spendime'
                ? 'Actual public sign-in page'
                : 'Actual public landing page'
              : 'Graphic project cover · screenshot to be added'}
          </figcaption>
        </figure>
      </div>
      <div className="project-case-body">
        <div>
          <p>{project.description}</p>
          {project.highlights && (
            <ul className="project-highlights">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="project-tools">
          {project.stack.length > 0 && <span className="project-tools-label mono">BUILT WITH</span>}
          {project.stack.length > 0 && (
            <ul className="technology-list" aria-label={`${project.name} technologies`}>
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="project-case-actions">
          {project.live && (
            <ArrowLink href={project.live} external variant="filled">
              Live App<span className="sr-only"> — {project.name}</span>
            </ArrowLink>
          )}
          {project.github && (
            <ArrowLink href={project.github} external variant="outline">
              GitHub<span className="sr-only"> — {project.name}</span>
            </ArrowLink>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const section = useRef<HTMLElement>(null);
  useProjectEntrance(section);
  return (
    <section
      ref={section}
      id="projects"
      className="section projects projects-arrival"
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <div className="projects-light-seam" aria-hidden="true" />
      <SectionLabel number="02">Featured projects</SectionLabel>
      <div className="section-heading" data-reveal>
        <h2 id="projects-title">
          Ideas, made
          <br />
          <span className="serif-word">interactive.</span>
        </h2>
        <p>Explore the live applications, see the work, and open the source where available.</p>
      </div>
      <div className="project-cases">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
