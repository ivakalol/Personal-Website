import { interests } from '../../data/interests';
import { SectionHeader } from '../ui/SectionHeader';
import { InterestMedia } from '../ui/InterestMedia';

export function Interests() {
  return (
    <section
      id="interests"
      className="section interests"
      aria-labelledby="interests-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeader index="06" label="Beyond the code" note="Off the screen">
          <h2 id="interests-title">
            Outside the editor, <span className="soft">still making things.</span>
          </h2>
        </SectionHeader>
        <div className="interest-list">
          {interests.map((interest, index) => (
            <article
              key={interest.id}
              className={`interest${interest.media ? ' interest--media' : ''}`}
              aria-labelledby={`interest-${interest.id}`}
            >
              {interest.media && <InterestMedia media={interest.media} />}
              <p className="interest-subtitle">
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {interest.subtitle}
              </p>
              <h3 id={`interest-${interest.id}`}>{interest.title}</h3>
              <p className="interest-description">{interest.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
