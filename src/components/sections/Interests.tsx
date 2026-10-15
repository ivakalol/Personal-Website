import { interests } from '../../data/interests';
import { SectionLabel } from '../ui/SectionLabel';
import { InterestMedia } from '../ui/InterestMedia';

export function Interests() {
  return (
    <section
      id="interests"
      className="section interests"
      aria-labelledby="interests-title"
      tabIndex={-1}
    >
      <SectionLabel number="07">Beyond the code</SectionLabel>
      <div className="section-heading">
        <h2 id="interests-title">Outside the editor.</h2>
        <p>
          3D printing, running, fitness, and visual design. A few of the interests I make time for.
        </p>
      </div>
      <div className="personal-interests">
        {interests.map((interest, index) => (
          <article key={interest.id}>
            {interest.media && <InterestMedia media={interest.media} />}
            <p className="interest-category">
              <span className="mono" aria-hidden="true">
                0{index + 1}
              </span>
              {interest.subtitle}
            </p>
            <h3>{interest.title}</h3>
            <p>{interest.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
