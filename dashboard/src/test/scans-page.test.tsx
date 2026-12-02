/// <reference types="vitest/globals" />
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Scans from '../pages/app/Scans';

afterEach(() => {
  vi.restoreAllMocks();
});

function renderScans() {
  return render(
    <MemoryRouter>
      <Scans />
    </MemoryRouter>,
  );
}

describe('Scans page Haunted Bank default + live scanned website telemetry', () => {
  it('shows 6/3/3 Haunted Bank default before scanning and renders Scan Haunted Bank button', () => {
    renderScans();
    expect(screen.getByText(/Controlled experiment · recorded \(Haunted Bank\)/i)).toBeTruthy();
    expect(screen.getByText('6')).toBeTruthy();
    expect(screen.getAllByText('3')).toHaveLength(2);
    expect(screen.getByRole('button', { name: /Scan Haunted Bank/i })).toBeTruthy();
  });

  it('requires a URL before submitting Scan URL', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    renderScans();

    await user.click(screen.getByRole('button', { name: 'Scan URL' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/Enter a URL to scan/i);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('replaces Haunted Bank defaults with live counts and hidden barriers from the scanned website', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          target: 'https://example.org/checkout',
          count: 4,
          findings: [
            { rule: 'label', impact: 'critical', help: 'Form elements must have labels', element: '#cvv' },
            { rule: 'color-contrast', impact: 'serious', help: 'Insufficient contrast', element: '.hint' },
            { rule: 'button-name', impact: 'critical', help: 'Buttons need text', element: '#close' },
            { rule: 'image-alt', impact: 'critical', help: 'Images need alt', element: 'img.hero' },
          ],
          hidden_count: 1,
          hidden_findings: [
            {
              rule: 'hidden-keyboard-target',
              impact: 'critical',
              help: 'Use a native button so keyboard Tab can reach it.',
              element: '#pay-now',
            },
          ],
          audit_type: 'all',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const user = userEvent.setup();
    renderScans();
    const input = screen.getByLabelText(/^URL$/i);
    await user.type(input, 'https://example.org/checkout');
    await user.click(screen.getByRole('button', { name: 'Scan URL' }));

    await waitFor(() => {
      expect(screen.getAllByText(/https:\/\/example\.org\/checkout/i).length).toBeGreaterThanOrEqual(1);
    });
    expect(screen.getByText('5')).toBeTruthy();
    expect(screen.getByText('4')).toBeTruthy();
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('hidden-keyboard-target')).toBeTruthy();
    expect(screen.getByText('#pay-now')).toBeTruthy();
    expect(screen.queryByText('6')).toBeNull();
  });

  it('supports actively scanning Haunted Bank via Scan Haunted Bank button', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          target: 'fixtures/haunted_bank/index.html?variant=broken',
          count: 3,
          findings: [
            { rule: 'label', impact: 'critical', help: 'Missing label', element: '#amount' },
            { rule: 'color-contrast', impact: 'serious', help: 'Low contrast', element: '#recipient-hint' },
            { rule: 'button-name', impact: 'critical', help: 'Missing name', element: '#cancel' },
          ],
          hidden_count: 3,
          hidden_findings: [
            { rule: 'hidden-keyboard-target', impact: 'critical', help: 'Not focusable', element: '#send-payment' },
            { rule: 'hidden-focus-indicator', impact: 'serious', help: 'No outline', element: '#recipient' },
            { rule: 'hidden-status-announcement', impact: 'moderate', help: 'No alert', element: '#form-error' },
          ],
          audit_type: 'all',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    renderScans();
    await user.click(screen.getByRole('button', { name: /Scan Haunted Bank/i }));
    expect((screen.getByLabelText(/^URL$/i) as HTMLInputElement).value).toContain('/sandbox/haunted-bank?variant=broken');

    await waitFor(() => {
      expect(screen.getByText(/Haunted Bank scan · live/i)).toBeTruthy();
    });
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/scan'),
      expect.objectContaining({ body: expect.stringContaining('"variant":"broken"') }),
    );
    expect(screen.getByText('6')).toBeTruthy();
    expect(screen.getAllByText('3')).toHaveLength(2);
  });
});
