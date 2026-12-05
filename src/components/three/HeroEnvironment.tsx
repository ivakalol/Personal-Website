import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type { HeroMotionState } from '../../hooks/useHeroMotion';

// The Three.js bundle is fetched only when WebGL is available and the Hero is on screen.
const ContourScene = lazy(() => import('./ContourScene'));

function supportsWebGL() {
  try {
    const context = document
      .createElement('canvas')
      .getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroEnvironment({
  motion,
  paused,
  onLiveChange,
}: {
  motion: RefObject<HeroMotionState>;
  paused: boolean;
  onLiveChange: (live: boolean) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const small = useMediaQuery('(max-width: 899px)');
  // Decided after mount so the prerendered HTML and the first client render match.
  const [supported, setSupported] = useState(false);
  const [visible, setVisible] = useState(false);
  const [requested, setRequested] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);
  const live = supported && ready && !failed;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time capability probe after hydration
    setSupported(supportsWebGL());
    setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setRequested(true);
    });
    if (stage.current) observer.observe(stage.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => onLiveChange(live), [live, onLiveChange]);

  return (
    <div
      ref={stage}
      className={`environment${live ? ' environment--live' : ''}`}
      data-scene={live ? 'live' : 'artwork'}
      aria-hidden="true"
    >
      <img
        className="environment-fallback"
        src="/images/hero-contours.webp"
        alt=""
        width="1600"
        height="1000"
        decoding="async"
      />
      {supported && requested && !failed && (
        <SceneBoundary onFailure={onFailure}>
          <Suspense fallback={null}>
            <ContourScene
              small={small}
              active={visible && pageVisible}
              animated={visible && pageVisible && !paused && !reduced}
              motion={motion}
              onReady={onReady}
              onFailure={onFailure}
            />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
