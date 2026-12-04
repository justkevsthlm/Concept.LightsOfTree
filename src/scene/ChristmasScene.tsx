import { useEffect, useState } from 'react';
import ForestClearing from './clearing/ForestClearing';
import Sky from './sky/Sky';
import AsciiTree from './tree/AsciiTree';
import './scene.css';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export default function ChristmasScene() {
  const [isPaused, setIsPaused] = useState(
    () => window.matchMedia(reducedMotionQuery).matches,
  );

  useEffect(() => {
    const preference = window.matchMedia(reducedMotionQuery);

    function syncMotionPreference(event: MediaQueryListEvent) {
      setIsPaused(event.matches);
    }

    preference.addEventListener('change', syncMotionPreference);

    return () => {
      preference.removeEventListener('change', syncMotionPreference);
    };
  }, []);

  let motionLabel = 'Pause animation';

  if (isPaused) {
    motionLabel = 'Resume animation';
  }

  return (
    <main className="scene" data-paused={isPaused}>
      <Sky />

      <h1 className="scene-title">
        Christmas <em>in ASCII</em>
      </h1>

      <AsciiTree>
        <ForestClearing />
      </AsciiTree>

      <button
        className="motion-button"
        type="button"
        onClick={() => setIsPaused((paused) => !paused)}
      >
        <span className="motion-icon" aria-hidden="true" />
        {motionLabel}
      </button>
    </main>
  );
}
