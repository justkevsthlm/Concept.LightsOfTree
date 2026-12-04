import { useEffect, useState } from 'react';
import AsciiTree from './AsciiTree';
import Sky from './Sky';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export default function App() {
  const [isPaused, setIsPaused] = useState(
    () => window.matchMedia(reducedMotionQuery).matches,
  );

  useEffect(() => {
    const preference = window.matchMedia(reducedMotionQuery);

    function syncMotionPreference(event) {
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

      <AsciiTree />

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
