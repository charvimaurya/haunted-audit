/// <reference types="vitest/globals" />
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { NextStep } from '../components/layout/NextStep';
import Journeys from '../pages/app/Journeys';
import { page, to, type PageId } from '../routes';

expect.extend(toHaveNoViolations);

afterEach(cleanup);

describe('NextStep wordings match Haunted-Audit-Final-Polished_1.html', () => {
  it.each<[PageId, string, string, PageId]>([
    ['how-it-works', 'Ready to hunt your first ghost?', 'Experience the Journey', 'app-journeys'],
    ['kiro', 'Review the proposed remediation.', 'Explore Fixes', 'app-fixes'],
    ['app-scans', 'Go beyond the scan', 'Experience the Journey', 'app-journeys'],
    ['possession', 'Review the proposed fix', 'Review the proposed fix', 'app-fixes'],
    ['app-agents', 'Turn evidence into an approved fix.', 'Review proposed fixes', 'app-fixes'],
    ['app-fixes', 'See the impact of your fixes', 'View Accessibility Report', 'app-reports'],
    ['app-reports', 'Put another journey to the test', 'Explore More Journeys', 'app-journeys'],
    ['app-settings', 'Return to dashboard', 'Back to dashboard', 'app-home'],
  ])('%s shows "%s" and button "%s" -> %s', (id, prompt, buttonLabel, target) => {
    render(
      <MemoryRouter>
        <NextStep page={page(id)} />
      </MemoryRouter>,
    );
    expect(screen.getByText(prompt, { selector: 'p' })).toBeTruthy();
    const link = screen.getByRole('button', { name: buttonLabel });
    expect(link.getAttribute('href')).toBe(to(target));
  });

  it('Journeys renders the roadmap footer and Coming Soon modal with all 6 upcoming scenarios', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <Journeys />
      </MemoryRouter>,
    );

    expect(screen.getByText('✧ BEYOND THE CURRENT JOURNEYS')).toBeTruthy();
    expect(screen.getByText('More domains. More journeys. Fewer barriers.')).toBeTruthy();
    expect(screen.getByText('Expanding accessibility protection across industries.')).toBeTruthy();
    expect(screen.getByText('Coming soon')).toBeTruthy();

    const openBtn = screen.getByRole('button', { name: /Explore Upcoming Scenarios/i });
    await user.click(openBtn);

    const dialog = screen.getByRole('dialog', { name: /Upcoming scenarios/i });
    expect(dialog).toBeTruthy();
    for (const title of [
      'Phantom Insurance',
      'Haunted Horizons',
      'GhostConnect',
      'Phantom Parcel',
      'Specter Careers',
      'Haunted Energy',
    ]) {
      expect(within(dialog).getByRole('heading', { level: 3, name: title })).toBeTruthy();
    }
    expect(await axe(container)).toHaveNoViolations();

    await user.click(within(dialog).getByRole('button', { name: 'Back to available journeys' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(openBtn);
  });
});
