// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import ChristmasScene from './ChristmasScene';

function mockMotionPreference(matches: boolean) {
  const preference = Object.assign(new window.EventTarget(), { matches });
  const matchMedia = vi.fn(() => preference);
  vi.stubGlobal('matchMedia', matchMedia);

  function setMatches(matches: boolean) {
    act(() => {
      preference.matches = matches;
      preference.dispatchEvent(Object.assign(new window.Event('change'), { matches }));
    });
  }

  return { matchMedia, setMatches };
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test('the pause control pauses and resumes the scene', () => {
  mockMotionPreference(false);
  render(<ChristmasScene />);

  const scene = screen.getByRole('main');
  expect(scene.dataset.paused).toBe('false');

  fireEvent.click(screen.getByRole('button', { name: 'Pause animation' }));
  expect(scene.dataset.paused).toBe('true');

  fireEvent.click(screen.getByRole('button', { name: 'Resume animation' }));
  expect(scene.dataset.paused).toBe('false');
});

test('the scene starts paused for reduced motion and follows preference changes', () => {
  const { matchMedia, setMatches } = mockMotionPreference(true);
  render(<ChristmasScene />);

  const scene = screen.getByRole('main');
  expect(matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
  expect(scene.dataset.paused).toBe('true');

  setMatches(false);
  expect(scene.dataset.paused).toBe('false');

  setMatches(true);
  expect(scene.dataset.paused).toBe('true');
});
