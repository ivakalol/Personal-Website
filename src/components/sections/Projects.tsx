import { useRef } from 'react';
import { ArrowUpRight, LockKeyhole } from 'lucide-react';
import { useProjectEntrance } from '../../hooks/useProjectEntrance';
import { projects } from '../../data/projects';
import type { Project } from '../../data/types';
import { SectionHeader } from '../ui/SectionHeader';
import { ArrowLink } from '../ui/ArrowLink';

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, '0');
  const host = project.live ? new URL(project.live).hostname : undefined;
  return (
    <article
      className={`project project--${project.cover}`}
      aria-labelledby={`${project.id}-title`}
      id={`project-${project.id}`}
    >
      <figure className="project-visual">
        <span className="project-number" aria-hidden="true">
          {number}
        </span>
        <div className="project-plate" aria-hidden="true" />
        <div className="project-frame">
          <div className="project-chrome" aria-hidden="true">
            <span className="chrome-dots">
              <i />
              <i />
              <i />
            </span>
            {host && (
              <span className="chrome-address">
                <LockKeyhole size={11} />
                {host}
              </span>
            )}
          </div>
          {project.live && project.image ? (
            <a
              className="project-screen"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="lazy"
                decoding="async"
              />
              <span className="project-screen-cta">
                Open {host}
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
              <span className="sr-only"> (opens {project.name} in a new tab)</span>
            </a>
          ) : (
            project.image && (
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
              />
            )
          )}
        </div>
        {project.previewCaption && (
          <figcaption className="project-caption">{project.previewCaption}</figcaption>
        )}
      </figure>

      <div className="project-info">
        <p className="project-meta">
          <span>{number}</span>
          {project.category}
        </p>
        <h3 id={`${project.id}-title`} className="project-title">
          {project.name}
        </h3>
        <p className="project-description">{project.description}</p>
        {project.highlights && (
          <ul className="project-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {project.stack.length > 0 && (
          <div className="project-stack">
            <span className="label">Built with</span>
            <ul className="tags" aria-label={`${project.name} technologies`}>
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="project-actions">
          {project.live && (
            <ArrowLink href={project.live} external variant="filled">
              Live App<span className="sr-only"> — {project.name}</span>
            </ArrowLink>
          )}
          {project.github && (
            <ArrowLink href={project.github} external variant="outline">
              Source on GitHub<span className="sr-only"> — {project.name}</span>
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
      className="section projects"
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <div className="projects-map" aria-hidden="true" />
      <div className="container">
        <SectionHeader
          index="01"
          label="Selected work"
          note="Two live applications"
          aside={
            <nav className="project-legend" aria-label="Projects">
              {projects.map((project, index) => (
                <a
                  key={project.id}
                  href={`#project-${project.id}`}
                  className={`legend-item legend-item--${project.cover}`}
                >
                  <span className="legend-marker" aria-hidden="true" />
                  <span className="legend-index">0{index + 1}</span>
                  {project.name}
                </a>
              ))}
            </nav>
          }
        >
          <h2 id="projects-title">
            Two apps, <span className="soft">live on the web.</span>
          </h2>
        </SectionHeader>
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectEntry key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
