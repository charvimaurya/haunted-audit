import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { axe, toHaveNoViolations } from 'jest-axe';
import { afterEach, describe, expect, it } from 'vitest';
import { HeroSection } from '../components/hero/HeroSection';
import { CALM_STORAGE_KEY } from '../immersion/motion';
import { ImmersionProvider } from '../immersion/ImmersionContext';

expect.extend(toHaveNoViolations);

function stubReducedMotion(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: query.includes('prefers-reduced-motion') ? matches : false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

describe('Home hero artwork', () => {
  afterEach(() => {
    stubReducedMotion(false);
    localStorage.clear();
  });

  it('is decorative, has no axe violations and renders the animated castle container', async () => {
    const { container } = render(
      <ImmersionProvider>
        <MemoryRouter>
          <HeroSection />
        </MemoryRouter>
      </ImmersionProvider>,
    );
    const castle = container.querySelector('[data-testid="hero-castle"]');
    expect(castle?.getAttribute('aria-hidden')).toBe('true');
    expect(castle?.querySelector('video')).toBeTruthy();
    expect(container.querySelector('.hero-art')).toBeNull();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('switches to static .hero-art when the system prefers reduced motion', () => {
    stubReducedMotion(true);
    const { container } = render(
      <ImmersionProvider>
        <MemoryRouter>
          <HeroSection />
        </MemoryRouter>
      </ImmersionProvider>,
    );
    const castle = container.querySelector('[data-testid="hero-castle"]');
    expect(castle?.getAttribute('aria-hidden')).toBe('true');
    expect(castle?.classList.contains('hero-art')).toBe(true);
    expect(container.querySelector('video')).toBeNull();
  });

  it('switches to static .hero-art when Calm mode is enabled', () => {
    localStorage.setItem(CALM_STORAGE_KEY, 'on');
    const { container } = render(
      <ImmersionProvider>
        <MemoryRouter>
          <HeroSection />
        </MemoryRouter>
      </ImmersionProvider>,
    );
    const castle = container.querySelector('[data-testid="hero-castle"]');
    expect(castle?.getAttribute('aria-hidden')).toBe('true');
    expect(castle?.classList.contains('hero-art')).toBe(true);
    expect(container.querySelector('video')).toBeNull();
  });
});
