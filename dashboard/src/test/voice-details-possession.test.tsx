/// <reference types="vitest/globals" />
/**
 * Possession Mode, voice mode: Manual E2E speech recognition fills Recipient / Amount and detects blockers.
 * MOCKED SPEECH: SpeechRecognition is a fake that returns one transcript. This is not a real speech test.
 */
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../AppRoutes';
import { ImmersionProvider } from '../immersion/ImmersionContext';

/** A fake recogniser: start() hands back the transcript, then ends. */
let transcript = '';
class FakeRecognition {
  continuous = false; interimResults = false; lang = '';
  onresult: ((e: unknown) => void) | null = null;
  onerror: ((e: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  start() {
    setTimeout(() => {
      this.onresult?.({ results: [[{ transcript, confidence: 0.9 }]] });
      this.onend?.();
    }, 0);
  }
  stop() {}
  abort() {}
}

beforeEach(() => {
  vi.stubGlobal('webkitSpeechRecognition', FakeRecognition);
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
    if (url.endsWith('/health')) return json({ status: 'ok' });
    if (url.endsWith('/runs') && init?.method === 'POST') return json({ run_id: 'manual-voice-1', status: 'running' }, 202);
    return json({ detail: 'not stubbed' }, 404);
  }));
});
afterEach(() => vi.unstubAllGlobals());

function renderPossession() {
  return render(
    <MemoryRouter initialEntries={['/app/journeys/possession?agent=voice']}>
      <ImmersionProvider>
        <AppRoutes />
      </ImmersionProvider>
    </MemoryRouter>,
  );
}
const recipient = () => screen.getByLabelText('Recipient') as HTMLInputElement;
const amount = () => screen.getByLabelText('Amount') as HTMLInputElement;

async function speak(user: ReturnType<typeof userEvent.setup>, text: string) {
  transcript = text;
  await user.click(await screen.findByRole('button', { name: /Push to talk/i }, { timeout: 10000 }));
}

describe('voice run fills the Test details form (mocked speech)', () => {
  it('Recipient fills from spoken command; broken Amount step triggers missing-label blocker and leaves Amount empty', async () => {
    const user = userEvent.setup();
    renderPossession();

    await speak(user, 'type Test Recipient in Recipient');
    await waitFor(() => expect(recipient().value).toBe('Test Recipient'));

    await speak(user, 'type 10.00 in Amount');
    expect(await screen.findByText('Missing Accessible Name: Amount')).toBeTruthy();
    expect((document.getElementById('pm-amount') as HTMLInputElement).value).toBe('');
    expect(recipient().value).toBe('Test Recipient');
  });

  it('on Fixed fixture, mocked speech fills Amount and completes payment', async () => {
    const user = userEvent.setup();
    renderPossession();

    await user.click(await screen.findByRole('button', { name: /Fixture:/i }, { timeout: 10000 }));
    await speak(user, 'type Test Recipient in Recipient');
    await waitFor(() => expect(recipient().value).toBe('Test Recipient'));

    await speak(user, 'type 10.00 in Amount');
    await waitFor(() => expect(amount().value).toBe('10.00'));

    await speak(user, 'click Send Payment');
    expect(await screen.findByText(/Sent EUR 10\.00 to Test Recipient\./i)).toBeTruthy();
  });

  it('Reset clears the blocker so a new spoken check can start fresh', async () => {
    const user = userEvent.setup();
    renderPossession();

    await speak(user, 'type Test Recipient in Recipient');
    await waitFor(() => expect(recipient().value).toBe('Test Recipient'));
    await speak(user, 'type 10.00 in Amount');
    expect(await screen.findByText('Missing Accessible Name: Amount')).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.queryByText('Missing Accessible Name: Amount')).toBeNull();
    expect(recipient().value).toBe('');
  });
});
