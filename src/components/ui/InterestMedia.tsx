import type { CSSProperties } from 'react';
import type { InterestMedia as Media } from '../../data/types';

export function InterestMedia({ media }: { media: Media }) {
  const ratio: CSSProperties = { aspectRatio: `${media.width} / ${media.height}` };
  return (
    <figure className="interest-media">
      {media.kind === 'image' ? (
        <img
          src={media.src}
          srcSet={media.srcSet}
          sizes={media.srcSet ? (media.sizes ?? '(max-width: 700px) 90vw, 30vw') : undefined}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          decoding="async"
          style={{ ...ratio, objectPosition: media.objectPosition ?? '50% 50%' }}
        />
      ) : (
        <video
          src={media.src}
          poster={media.poster}
          width={media.width}
          height={media.height}
          style={ratio}
          controls
          playsInline
          preload="none"
          aria-label={media.title}
        >
          {media.captions?.map((track, index) => (
            <track
              key={track.language}
              kind="captions"
              src={track.src}
              srcLang={track.language}
              label={track.label}
              default={index === 0}
            />
          ))}
          Your browser does not support embedded video.
        </video>
      )}
      {media.caption && <figcaption>{media.caption}</figcaption>}
      {media.kind === 'video' && media.transcript && (
        <details className="interest-transcript">
          <summary>Video transcript</summary>
          <p>{media.transcript}</p>
        </details>
      )}
    </figure>
  );
}
