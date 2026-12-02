/// <reference types="vitest/globals" />
/**
 * Link crawl (REQ-SH-01, 04 to 07): render every page, follow every internal link in the top menu,
 * footer, sidebar, breadcrumbs and page body, and fail on any "Page not found".
 */
import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '../AppRoutes';
import { ImmersionProvider } from '../immersion/ImmersionContext';
import { APP_NAV, NAV, PAGES, REDIRECTS, to } from '../routes';

afterEach(cleanup);

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ImmersionProvider>
        <AppRoutes />
      </ImmersionProvider>
    </MemoryRouter>,
  );
}

async function h1At(path: string): Promise<string> {
  renderAt(path);
  try {
    const h1 = await screen.findByRole('heading', { level: 1 }, { timeout: 15000 });
    return h1.textContent ?? '';
  } finally {
    cleanup();
  }
}

function internalLinks(root: HTMLElement): string[] {
  return Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href]'))
    .map((a) => a.getAttribute('href') ?? '')
    .filter((h) => h.startsWith('/'));
}

describe('link crawl', () => {
  it('no internal link on any page lands on "Page not found"', async () => {
    const found = new Set<string>();
    const checkedNotDead = new Set<string>();
    for (const page of PAGES) {
      const { container } = renderAt(page.path);
      try {
        const h1 = await screen.findByRole('heading', { level: 1 }, { timeout: 15000 });
        if (h1.textContent !== 'Page not found') checkedNotDead.add(page.path);
        internalLinks(container).forEach((h) => found.add(h));
      } finally {
        cleanup();
      }
    }
    // every menu, footer and sidebar destination is in the crawl
    for (const item of NAV) expect(found).toContain(item.to);
    expect(found.size).toBeGreaterThanOrEqual(PAGES.length);
    const dead: string[] = [];
    for (const href of found) {
      if (checkedNotDead.has(href)) continue;
      if ((await h1At(href)) === 'Page not found') dead.push(href);
    }
    expect(dead).toEqual([]);
  }, 120_000); // renders every page and every link it finds

  it('every page shows the clean top menu, in the same order, and every sidebar link stays in /app', async () => {
    for (const item of APP_NAV) expect(item.to.startsWith('/app')).toBe(true);
    for (const page of PAGES) {
      renderAt(page.path);
      await screen.findByRole('heading', { level: 1 }, { timeout: 15000 });
      const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
      const labels = within(nav).getAllByRole('link').map((a) => a.getAttribute('aria-label') ?? a.textContent);
      expect(labels, page.path).toEqual([
        'Haunted Audit — home', 'How it works', 'App', 'Built with Kiro',
      ]);
      // Audio button and unified mobile drawer menu trigger sit cleanly in the bar.
      expect(within(nav).getByRole('button', { name: /halloween background audio/i })).toBeTruthy();
      expect(within(nav).getByRole('button', { name: /open navigation menu/i })).toBeTruthy();
      cleanup();
    }
  }, 60_000);

  it.each([
    [to('possession'), 'App'],
    [to('app-fixes'), 'App'],
    [to('app-reports'), 'App'],
    [to('app-scans'), 'App'],
    [to('app-settings'), 'App'],
    [to('how-it-works'), 'How it works'],
    [to('home'), 'Haunted Audit — home'],
    [to('kiro'), 'Built with Kiro'],
  ])('%s marks "%s" as the current top-menu item', async (path, label) => {
    renderAt(path);
    await screen.findByRole('heading', { level: 1 });
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    const current = within(nav).getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'page');
    expect(current.map((a) => a.getAttribute('aria-label') ?? a.textContent)).toEqual([label]);
  });

  it('Possession Mode and unified Fixes hub load', async () => {
    expect(await h1At(to('possession'))).toBe('Possession Mode');
    expect(await h1At(to('app-fixes'))).toBe('Fixes');
  });

  it('old and short URLs redirect cleanly', async () => {
    for (const r of REDIRECTS) {
      const from = r.from.replace(':step', 'verify');
      expect(await h1At(from), from).not.toBe('Page not found');
    }
    expect(await h1At('/try')).toBe('Possession Mode');
    expect(await h1At('/journeys/send-payment/fixes/verify')).toBe('Fixes');
    expect(await h1At('/journeys/send-payment/fixes/regression')).toBe('Fixes');
    expect(await h1At('/journeys/send-payment/possession')).toBe('Possession Mode');
    expect(await h1At('/fixes/fix')).toBe('Fixes');
    expect(await h1At('/app/regression')).toBe('Fixes');
  }, 30_000);

  it.each(['/no-such-page', '/app/no-such-page'])('%s shows Page not found with a way back', async (path) => {
    renderAt(path);
    expect((await screen.findByRole('heading', { level: 1 })).textContent).toBe('Page not found');
    const back = screen.getByRole('navigation', { name: 'Ways back' });
    expect(within(back).getByRole('link', { name: 'Home' }).getAttribute('href')).toBe(to('home'));
    expect(within(back).getByRole('link', { name: 'Possession Mode' }).getAttribute('href')).toBe(to('possession'));
  });

  it('the page H1 renders on Possession Mode', async () => {
    renderAt(to('possession'));
    const h1 = await screen.findByRole('heading', { level: 1, name: 'Possession Mode' });
    expect(h1.textContent).toBe('Possession Mode');
  });
});
