import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => cleanup());

// next/image needs the next runtime; a plain img is enough for component tests
vi.mock('next/image', () => ({
  default: function MockImage({ src, alt }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={typeof src === 'string' ? src : src?.src} alt={alt} />;
  },
}));

// jsdom has no media playback
window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
window.HTMLMediaElement.prototype.pause = vi.fn();
