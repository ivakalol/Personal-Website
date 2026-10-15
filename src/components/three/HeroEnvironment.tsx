/* eslint-disable react-hooks/immutability -- This effect bridges the pause state into the shared frame-loop ref. */
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Pause, Play } from 'lucide-react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type { HeroMotionState } from '../../hooks/useHeroMotion';

const SpatialEnvironment = lazy(() => import('./SpatialEnvironment'));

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

export function HeroEnvironment({ motion }: { motion: RefObject<HeroMotionState> }) {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const small = useMediaQuery('(max-width: 900px)');
  const [supported] = useState(supportsWebGL);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    });
    if (stage.current) observer.observe(stage.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  useEffect(() => {
    motion.current.paused = paused;
    if (paused) motion.current.pointer = { x: 0, y: 0 };
  }, [paused, motion]);

  return (
    <div className="hero-environment-layer">
      <div
        ref={stage}
        className={`environment-stage${ready && !failed ? ' environment-stage--ready' : ''}`}
        aria-hidden="true"
      >
        <img
          className="environment-fallback"
          src="/images/hero-environment.svg"
          alt=""
          width="1600"
          height="1000"
          fetchPriority="high"
        />
        {supported && loaded && !failed && (
          <SceneBoundary onFailure={onFailure}>
            <Suspense fallback={null}>
              <SpatialEnvironment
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
      <div className="environment-reading-veil" aria-hidden="true" />
      <div className="environment-exit-veil" aria-hidden="true" />
      {supported && ready && !failed && !reduced && (
        <button
          type="button"
          className="environment-motion-toggle"
          aria-label={paused ? 'Resume ambient motion' : 'Pause ambient motion'}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span>{paused ? 'Resume ambient motion' : 'Pause ambient motion'}</span>
        </button>
      )}
    </div>
  );
}
