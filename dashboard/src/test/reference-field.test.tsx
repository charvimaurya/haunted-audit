/// <reference types="vitest/globals" />
/** Reference field in Possession Mode (spec .kiro/specs/reference-field, REQ-RF-06). */
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PossessionMode } from '../components/journey/PossessionMode';
import type { JourneyResult } from '../types';

const snap = (hint: string, name: string) => ({
  tag: 'input', role: 'textbox', accessible_name: name, selector_hint: hint, bounding_box: null, is_visible: true,
});

const base: JourneyResult = {
  run_id: 'r1', verdict: 'BLOCKED', reason_code: 'TARGET_NOT_FOCUSABLE',
  blocked_element: { selector: 'div.pay-btn', bounding_box: null, tag: 'div', accessible_name: null, text: 'Send Payment' },
  focus_trail: [snap('input#recipient', 'Recipient'), snap('input#amount', ''), snap('input#reference', 'Reference')],
  screenshots: [], agent_mode: 'scripted', step_events: [],
  tokens: { input_tokens: 0, output_tokens: 0, total_tokens: 0 }, latency_ms: 800, cost_usd: 0,
  agent_claim: null, agent_claim_reason: null, agent_claim_mismatch: false, target_ever_focused: false,
  last_focused_element: null, skipped_element: null, variant: 'broken', goal: 'g', stop_reason: 'completed', error: null,
};

const row = (label: string) => screen.getByText(label).closest('li') as HTMLElement;

describe('Reference field in Manual E2E Possession Mode', () => {
  it('renders the three Manual E2E steps pending before interaction', () => {
    render(<PossessionMode result={null} />);
    const labels = screen.getAllByText(/^Tab to /).map((el) => el.textContent);
    expect(labels).toEqual([
      'Tab to Recipient and type a name',
      'Tab to Amount and enter euros',
      'Tab to Send Payment and press Enter',
    ]);
    expect(row('Tab to Recipient and type a name').textContent).toMatch(/pending/i);
  });

  it('places Reference between Amount and Send Payment in DOM focus order', () => {
    render(<PossessionMode result={base} />);
    const amount = document.getElementById('pm-amount')!;
    const reference = screen.getByLabelText('Reference');
    const submit = document.getElementById('pm-send-payment')!;
    expect(Boolean(amount.compareDocumentPosition(reference) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    expect(Boolean(reference.compareDocumentPosition(submit) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
  });

  it('turns Send Payment red when Tab leaves Reference over the broken div', async () => {
    const userEvent = (await import('@testing-library/user-event')).default.setup();
    render(<PossessionMode result={base} />);
    const refInput = screen.getByLabelText('Reference');
    refInput.focus();
    await userEvent.tab();
    expect(row('Tab to Send Payment and press Enter').textContent).toMatch(/fail/i);
  });

  it('shows an empty, labelled Reference input the tester can type in', () => {
    render(<PossessionMode result={base} />);
    expect((screen.getByLabelText('Reference') as HTMLInputElement).value).toBe('');
  });
});
