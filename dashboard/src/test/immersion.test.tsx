/**
 * Motion rules: decoration stays under the UI, Calm mode and mute are real
 * controls, and a counter never moves toward a number that was not measured.
 */

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { halloweenAudio } from '../immersion/halloweenAudio';

import { GhostMascot } from '../components/ghost/GhostMascot';
import { MetricValueDisplay } from '../components/results/MetricValue';
import { AmbientLayer } from '../immersion/AmbientLayer';
import { ImmersionProvider } from '../immersion/ImmersionContext';
import { SenseControls } from '../immersion/SenseControls';
import {
  MIN_FLASH_CYCLE_MS,
  PARTICLE_MS,
  ROAM_MS,
  ROAM_REVERSE_MS,
  deviceQuality,
  nextQuality,
  shouldAnimateCounter,
} from '../immersion/motion';

function Harness() {
  return (
    <ImmersionProvider>
      <AmbientLayer />
      <SenseControls />
      <GhostMascot state="blocked" />
    </ImmersionProvider>
  );
}

describe('motion rules', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.calm;
    delete document.documentElement.dataset.quality;
  });

  it('keeps ambient cycles slower than three flashes a second', () => {
    expect(ROAM_MS).toBe(15_000);
    expect(ROAM_REVERSE_MS).toBe(16_000);
    expect(ROAM_MS).toBeGreaterThan(MIN_FLASH_CYCLE_MS);
    expect(ROAM_REVERSE_MS).toBeGreaterThan(MIN_FLASH_CYCLE_MS);
    expect(PARTICLE_MS).toBeGreaterThan(MIN_FLASH_CYCLE_MS);
  });

  it('downgrades only after fps stays under 40 for 2 seconds', () => {
    expect(nextQuality('full', 55, 3000)).toBe('full');
    expect(nextQuality('full', 30, 1999)).toBe('full');
    expect(nextQuality('full', 30, 2000)).toBe('reduced');
    expect(nextQuality('reduced', 20, 2000)).toBe('reduced');
  });

  it('skips 3D and particles on mobile, low-power, and reduced motion', () => {
    expect(deviceQuality({ reducedMotion: true, mobile: false, lowPower: false })).toBe('static');
    expect(deviceQuality({ reducedMotion: false, mobile: true, lowPower: false })).toBe('reduced');
    expect(deviceQuality({ reducedMotion: false, mobile: false, lowPower: true })).toBe('reduced');
    expect(deviceQuality({ reducedMotion: false, mobile: false, lowPower: false })).toBe('full');
  });

  it('animates a counter only toward a real number when motion is allowed', () => {
    expect(shouldAnimateCounter(null, true)).toBe(false);
    expect(shouldAnimateCounter(undefined, true)).toBe(false);
    expect(shouldAnimateCounter(Number.NaN, true)).toBe(false);
    expect(shouldAnimateCounter(4, false)).toBe(false);
    expect(shouldAnimateCounter(4, true)).toBe(true);
  });

  it('paints an unmeasured metric as --', () => {
    render(
      <MetricValueDisplay value={null} label="Barriers detected" agentMode="scripted" />,
    );
    expect(screen.getByLabelText('not yet measured')).toHaveTextContent('--');
  });

  it('keeps the roaming ghost decorative and separate from the semantic ghost', async () => {
    render(<Harness />);

    const layer = screen.getByTestId('ambient-layer');
    expect(layer).toHaveAttribute('aria-hidden', 'true');
    expect(layer.className).toContain('ambient-layer');
    expect(layer.querySelector('[data-semantic-ghost]')).toBeNull();
    expect(layer.querySelector('button, a, input, audio')).toBeNull();
    expect(document.querySelector('audio')).toBeNull();

    const semantic = screen.getByTestId('ghost-mascot');
    expect(semantic).toHaveAttribute('data-semantic-ghost', 'true');
    expect(layer.contains(semantic)).toBe(false);

    if (layer.getAttribute('data-quality') !== 'static') {
      const roams = await screen.findAllByTestId('ambient-ghost', {}, { timeout: 10000 });
      expect(roams).toHaveLength(2);
      const ltr = roams.find((node) => node.getAttribute('data-roam') === 'ltr');
      const rtl = roams.find((node) => node.getAttribute('data-roam') === 'rtl');
      expect(ltr).toBeTruthy();
      expect(rtl).toBeTruthy();
      for (const roam of roams) {
        expect(layer.contains(roam)).toBe(true);
        expect(roam).toHaveAttribute('aria-hidden', 'true');
        expect(roam).not.toHaveAttribute('data-semantic-ghost');
        expect(Number.parseFloat(roam.style.animationDuration)).toBeGreaterThan(MIN_FLASH_CYCLE_MS);
      }
      expect(Number.parseFloat(ltr!.style.animationDuration)).toBe(ROAM_MS);
      expect(Number.parseFloat(rtl!.style.animationDuration)).toBe(ROAM_REVERSE_MS);
      // Our SVG ghost replaced the emoji (owner-approved edit, docs/ui-fidelity.md D1)
      expect(ltr!.querySelector('svg[data-ghost-glyph]')).not.toBeNull();
      expect(rtl?.querySelector('.ambient-ghost-alt')).not.toBeNull();
    }
  });

  it('turns Calm mode on from the keyboard control and remembers it', async () => {
    render(<Harness />);
    const calm = screen.getByRole('button', { name: 'Calm mode off' });
    expect(calm).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(calm);
    expect(screen.getByRole('button', { name: 'Calm mode on' })).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.dataset.calm).toBe('true');
    expect(localStorage.getItem('haunted-audit.calm')).toBe('on');
    await waitFor(() =>
      expect(screen.getByTestId('ambient-layer')).toHaveAttribute('data-ambient', 'off'),
    );
    expect(screen.queryAllByTestId('ambient-ghost')).toHaveLength(0);
    expect(screen.getByTestId('ghost-mascot')).toBeInTheDocument();
  });

  it('starts sound on initially, lets visitors mute it, and never mounts an audio element', () => {
    render(<Harness />);
    const sound = screen.getByRole('button', { name: 'Sound on' });
    expect(sound).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(sound);
    expect(screen.getByRole('button', { name: 'Sound off' })).toBeInTheDocument();
    expect(localStorage.getItem('haunted-audit.sound')).toBe('off');
    expect(document.querySelector('audio')).toBeNull();
    expect(document.body.innerHTML.toLowerCase()).not.toContain('autoplay');
  });

  it('suspends playback immediately on stop and tab blur, resuming on focus only when unmuted', () => {
    const suspend = vi.fn(async () => {
      fakeCtx.state = 'suspended';
    });
    const resume = vi.fn(async () => {
      fakeCtx.state = 'running';
    });
    const makeParam = () => ({
      value: 0,
      cancelScheduledValues: vi.fn(),
      setTargetAtTime: vi.fn(),
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    });
    const fakeCtx = {
      state: 'running' as AudioContextState,
      currentTime: 0,
      sampleRate: 44100,
      destination: {},
      suspend,
      resume,
      createGain: () => ({ gain: makeParam(), connect: vi.fn() }),
      createOscillator: () => ({ type: 'sine', frequency: makeParam(), connect: vi.fn(), start: vi.fn(), stop: vi.fn() }),
      createBiquadFilter: () => ({ type: 'lowpass', frequency: makeParam(), Q: makeParam(), connect: vi.fn() }),
      createBuffer: () => ({ getChannelData: () => new Float32Array(128) }),
      createBufferSource: () => ({ buffer: null, loop: false, connect: vi.fn(), start: vi.fn(), stop: vi.fn(), disconnect: vi.fn() }),
    };

    const origAudioCtx = window.AudioContext;
    const origHasFocus = document.hasFocus;
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      value: function MockAudioContext() {
        return fakeCtx;
      },
    });
    document.hasFocus = () => true;

    try {
      localStorage.removeItem('haunted-audit.sound');
      halloweenAudio.start();
      expect(fakeCtx.state).toBe('running');

      halloweenAudio.pauseForBlur();
      expect(suspend).toHaveBeenCalledTimes(1);

      halloweenAudio.resumeFromFocus();
      expect(resume).toHaveBeenCalled();

      localStorage.setItem('haunted-audit.sound', 'off');
      halloweenAudio.stop();
      expect(fakeCtx.state).toBe('suspended');

      const resumeCountBefore = resume.mock.calls.length;
      halloweenAudio.resumeFromFocus();
      expect(resume.mock.calls.length).toBe(resumeCountBefore);
    } finally {
      halloweenAudio.stop();
      Object.defineProperty(window, 'AudioContext', { configurable: true, value: origAudioCtx });
      document.hasFocus = origHasFocus;
    }
  });
});
