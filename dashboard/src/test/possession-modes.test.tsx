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

describe('Possession Mode (Automated Agent & Manual E2E)', () => {
  it('Automated Voice run requires user details or commands instead of silently substituting defaults', async () => {
    const user = userEvent.setup();
    renderAt('/app/journeys/send-payment/possession?agent=voice');
    const runBtn = await screen.findByRole('button', { name: /Run voice journey/i }, { timeout: 10000 });
    await user.click(runBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /No commands yet\. Type details in the form, use Push to talk, or Edit commands to add one\./i,
    );
  });

  it('Manual E2E Keyboard on broken removes role/tabindex on submit and detects Tab skip with Red Ghost', async () => {
    const user = userEvent.setup();
    renderAt('/app/journeys/send-payment/possession');
    const e2eBtn = await screen.findByRole('button', { name: 'Manual E2E' }, { timeout: 10000 });
    await user.click(e2eBtn);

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
      expect(screen.getByText('Broken Control: Send Payment')).toBeTruthy();
    });
  });

  it('Manual E2E Voice reveals missing Amount label on broken and completes on fixed', async () => {
    const user = userEvent.setup();
    renderAt('/app/journeys/send-payment/possession?agent=voice');
    const e2eBtn = await screen.findByRole('button', { name: 'Manual E2E' }, { timeout: 10000 });
    await user.click(e2eBtn);

    const simBtn = screen.getByRole('button', { name: /Simulate Voice Step/i });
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
});
