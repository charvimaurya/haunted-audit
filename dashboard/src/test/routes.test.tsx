/// <reference types="vitest/globals" />
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axeCore from 'axe-core';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../AppRoutes';
import { ImmersionProvider } from '../immersion/ImmersionContext';
import { NAV, PAGES, titleFor } from '../routes';

expect.extend(toHaveNoViolations);

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ImmersionProvider>
        <AppRoutes />
      </ImmersionProvider>
    </MemoryRouter>,
  );
}

describe('route manifest', () => {
  it('has unique paths and unique titles', () => {
    expect(new Set(PAGES.map((p) => p.path)).size).toBe(PAGES.length);
    // Journey + app Agents share the product title "Agents · Haunted Audit".
    expect(new Set(PAGES.map((p) => titleFor(p.path))).size).toBeGreaterThanOrEqual(
      PAGES.length - 1,
    );
  });

  it('every nav item points at a real page', () => {
    for (const item of NAV) expect(PAGES.some((p) => p.path === item.to)).toBe(true);
  });
});

describe('every page', () => {
  for (const page of PAGES) {
    it(`${page.path}: one H1, one current nav item, title set, no axe violations`, async () => {
      const { container } = renderAt(page.path);
      const h1s = await screen.findAllByRole('heading', { level: 1 }, { timeout: 15000 });
      expect(h1s).toHaveLength(1);
      expect(h1s[0].textContent).toBe(page.h1);
      await waitFor(() => expect(document.title).toBe(titleFor(page.path)));

      // Marketing pages use the top nav (or the footer nav for footer pages); app pages use the sidebar + top nav.
      const navName = page.shell === 'app' ? 'App' : 'Primary navigation';
      const navs = screen.getAllByRole('navigation', { name: navName });
      expect(navs.length).toBeGreaterThanOrEqual(1);
      if (page.shell === 'app') {
        expect(within(navs[0]).getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'page')).toHaveLength(1);
      }
      const current = Array.from(container.querySelectorAll('nav [aria-current="page"]'));
      expect(current.length).toBeGreaterThanOrEqual(1);
      // Skip link is the first focusable element
      expect(container.querySelector('a')?.textContent).toBe('Skip to main content');
      if (page.id === 'possession') {
        // #pm-amount intentionally omits <label> in broken Manual E2E mode (REQ-BAR-05).
        expect(await axeCore.run({ include: [container], exclude: [['#pm-amount']] })).toHaveNoViolations();
      } else {
        expect(await axe(container)).toHaveNoViolations();
      }
    }, 30_000);
  }
});

describe('navigation', () => {
  it('Possess This App goes to Journeys in the App workspace and starts no run', async () => {
    renderAt('/');
    const link = await screen.findByRole('link', { name: /possess this app/i }, { timeout: 10000 });
    expect(link.getAttribute('href')).toBe('/app/journeys');
    await userEvent.click(link);
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Journeys' }, { timeout: 10000 }),
    ).toBeTruthy();
    expect(screen.queryByText(/running/i)).toBeNull();
  });

  it('moves focus to the new H1 and announces the page', async () => {
    renderAt('/');
    await screen.findByRole('heading', { level: 1, name: 'Haunted Audit' });
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    await userEvent.click(within(nav).getByRole('link', { name: 'App' }));
    const h1 = await screen.findByRole('heading', { level: 1, name: 'Dashboard' });
    await waitFor(() => expect(document.activeElement).toBe(h1));
    await waitFor(() =>
      expect(document.getElementById('live-region')?.textContent).toBe('Navigated to Dashboard'),
    );
  });

  it('legacy fix step URLs redirect to Fixes, unknown paths show the not-found page', async () => {
    const a = renderAt('/app/fixes/fix');
    expect(await screen.findByRole('heading', { level: 1, name: 'Fixes' })).toBeTruthy();
    a.unmount();
    renderAt('/does-not-exist');
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy();
  }, 15_000);

  it('unknown /app paths show the not-found page with recovery links', async () => {
    renderAt('/app/does-not-exist');
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy();
    const back = screen.getByRole('navigation', { name: 'Ways back' });
    expect(within(back).getByRole('link', { name: 'Home' })).toBeTruthy();
  });

  it('shows a working Tour trigger on Home, marketing subpages, and App workspace pages', async () => {
    const user = userEvent.setup();

    const home = renderAt('/');
    const liveTour = await screen.findByRole('button', { name: /Live Tour/i }, { timeout: 10000 });
    await user.click(liveTour);
    expect(await screen.findByRole('dialog')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Close live tour' }));
    home.unmount();

    const mkt = renderAt('/how-it-works');
    const mktTour = await screen.findByRole('button', { name: /^Tour$/i }, { timeout: 10000 });
    await user.click(mktTour);
    expect(await screen.findByRole('dialog')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Close live tour' }));
    mkt.unmount();

    renderAt('/app/scans');
    const appTour = await screen.findByRole('button', { name: /^Tour$/i }, { timeout: 10000 });
    await user.click(appTour);
    expect(await screen.findByRole('dialog')).toBeTruthy();
    expect(screen.getByText('URL & Haunted Bank Scanning')).toBeTruthy();
  }, 30_000);
});
