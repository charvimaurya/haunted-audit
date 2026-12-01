/// <reference types="vitest/globals" />
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../AppRoutes';
import { ImmersionProvider } from '../immersion/ImmersionContext';

function renderAt(path: string) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      if (url.endsWith('/health')) return new Response(JSON.stringify({ status: 'ok' }), { status: 200 });
      return new Response(JSON.stringify({ detail: 'not stubbed' }), { status: 404 });
    }),
  );
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ImmersionProvider>
        <AppRoutes />
      </ImmersionProvider>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  cleanup();
});

describe('Possession Mode (Manual E2E only)', () => {
  /* Automated Agent mode commented out — Possession Mode runs in Manual E2E only
  it('Automated Voice run requires user details or commands instead of silently substituting defaults', async () => {
    const user = userEvent.setup();
    renderAt('/app/journeys/possession?agent=voice');
    const runBtn = await screen.findByRole('button', { name: /Run voice journey/i }, { timeout: 10000 });
    await user.click(runBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /No commands yet\. Type details in the form, use Push to talk, or Edit commands to add one\./i,
    );
  });
  */

  it('opens directly in Manual E2E Keyboard mode without Automated Agent switcher and detects Tab skip with Red Ghost', async () => {
    const user = userEvent.setup();
    renderAt('/app/journeys/possession');
    await screen.findByRole('heading', { level: 1, name: 'Possession Mode' }, { timeout: 10000 });
    expect(screen.queryByRole('button', { name: 'Automated Agent' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Manual E2E' })).toBeNull();

    // Amount has no accessible label on broken E2E (REQ-BAR-05)
    expect(screen.queryByLabelText('Amount')).toBeNull();
    // Send Payment is not a button and not focusable (REQ-PAY-02)
    expect(screen.queryByRole('button', { name: 'Send Payment' })).toBeNull();
    const payEl = document.getElementById('pm-send-payment');
    expect(payEl?.tagName).toBe('DIV');
    expect(payEl?.getAttribute('tabindex')).toBeNull();

    const refInput = screen.getByLabelText('Reference');
    refInput.focus();
    await user.tab();

    await waitFor(() => {
      expect(screen.getAllByText('Broken Control: Send Payment').length).toBeGreaterThanOrEqual(1);
    });
  });

  it('Manual E2E Voice reveals missing Amount label on broken and completes on fixed', async () => {
    const user = userEvent.setup();
    renderAt('/app/journeys/possession?agent=voice');

    const simBtn = await screen.findByRole('button', { name: /Simulate Voice Step/i }, { timeout: 10000 });
    await user.click(simBtn); // Step 1: Recipient
    expect((screen.getByLabelText('Recipient') as HTMLInputElement).value).toBe('Test recipient');

    await user.click(simBtn); // Step 2: Amount (unlabelled on broken!)
    expect(await screen.findByText('Missing Accessible Name: Amount')).toBeTruthy();

    // Switch fixture to fixed and complete all 3 steps via voice simulation
    await user.click(screen.getByRole('button', { name: /Fixture:/i }));
    expect(screen.getByLabelText('Amount')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Send Payment' })).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Simulate Voice Step/i }));
    await user.click(screen.getByRole('button', { name: /Simulate Voice Step/i }));
    await user.click(screen.getByRole('button', { name: /Simulate Voice Step/i }));

    expect(await screen.findByText(/Sent EUR 50\.00 to Test recipient\./i)).toBeTruthy();
  });

  it('auto-redirects to live sandbox for automatic agent verification and /app/fixes return when broken barrier is hit', async () => {
    const user = userEvent.setup();
    const assignMock = vi.fn();
    const originalLocation = window.location;
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...originalLocation, assign: assignMock },
    });

    try {
      const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
        if (url.endsWith('/health')) return new Response(JSON.stringify({ status: 'ok' }), { status: 200 });
        if (url.endsWith('/runs') && init?.method === 'POST') {
          return new Response(JSON.stringify({ run_id: 'auto-run-1', status: 'running' }), { status: 202 });
        }
        return new Response(JSON.stringify({ detail: 'not stubbed' }), { status: 404 });
      });
      vi.stubGlobal('fetch', fetchMock);

      render(
        <MemoryRouter initialEntries={['/app/journeys/possession']}>
          <ImmersionProvider>
            <AppRoutes />
          </ImmersionProvider>
        </MemoryRouter>,
      );

      const recipient = await screen.findByLabelText('Recipient', {}, { timeout: 10000 });
      await user.type(recipient, 'Test Ghost Q');
      const amount = document.getElementById('pm-amount') as HTMLInputElement;
      await user.type(amount, '10.00');
      const refInput = screen.getByLabelText('Reference');
      refInput.focus();
      await user.tab();

      await waitFor(() => {
        expect(screen.getByText(/Auto-redirecting to live server for automatic agent check/i)).toBeTruthy();
      });

      await waitFor(
        () => {
          expect(assignMock).toHaveBeenCalledTimes(1);
        },
        { timeout: 4000 },
      );

      const redirectedUrl = String(assignMock.mock.calls[0][0]);
      expect(redirectedUrl).toContain('/sandbox/haunted-bank?variant=broken&run_id=auto-run-1&return_to=');
      expect(redirectedUrl).toContain('%2Fapp%2Ffixes%2Fauto-run-1');
    } finally {
      Object.defineProperty(window, 'location', {
        configurable: true,
        value: originalLocation,
      });
    }
  });
});
