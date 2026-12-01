/**
 * Route table: the only place a path is written (spec: .kiro/specs/site-shell-repair/).
 * The router, every nav item, sidebar item, breadcrumb and "Next step" link
 * all read from here.
 */
export type FixStep = 'find' | 'fix' | 'verify' | 'regression';
export const FIX_STEPS: FixStep[] = ['find', 'fix', 'verify', 'regression'];
export const FIX_STEP_LABEL: Record<FixStep, string> = {
  find: 'Find',
  fix: 'Fix',
  verify: 'Verify',
  regression: 'Regression',
};

const APP = '/app';

/** Every page and its path. */
export const PATHS = {
  home: '/',
  'how-it-works': '/how-it-works',
  results: '/results',
  trust: '/trust',
  kiro: '/kiro',
  about: '/about',
  accessibility: '/accessibility',
  'app-home': APP,
  'app-scans': `${APP}/scans`,
  'app-journeys': `${APP}/journeys`,
  possession: `${APP}/journeys/possession`,
  'app-agents': `${APP}/agents`,
  'app-fixes': `${APP}/fixes`,
  'app-reports': `${APP}/reports`,
  'app-settings': `${APP}/settings`,
} as const;

export type PageId = keyof typeof PATHS;

/** The path for a page. */
export function to(id: PageId): string {
  return PATHS[id];
}

export interface PageDef {
  id: PageId;
  path: string;
  /** Visible page title (the only H1 on the page; Home uses the hero). */
  h1: string;
  /** Plain-English line: what this page shows. */
  shows: string;
  /** Which chrome shell renders this page. */
  shell: 'marketing' | 'app';
  /** Breadcrumb parent (app pages). */
  parent?: PageId;
  next?: { prompt?: string; label: string; page: PageId };
}

type PageSpec = Omit<PageDef, 'path'>;

const SPECS: PageSpec[] = [
  // ── Public pages ───────────────────────────────────────────
  { id: 'home', h1: 'Haunted Audit', shell: 'marketing',
    shows: 'The accessibility guardrail for every web application.' },
  { id: 'how-it-works', h1: 'How it works', shell: 'marketing',
    shows: 'Discover, experience, investigate, repair, verify and monitor accessibility barriers throughout development.',
    next: { prompt: 'Ready to hunt your first ghost?', label: 'Experience the Journey', page: 'app-journeys' } },
  { id: 'results', h1: 'Results', shell: 'marketing',
    shows: 'Measured results from a run. Anything not measured yet shows -- and "not yet measured".',
    next: { prompt: 'See the impact of your fixes', label: 'View Accessibility Report', page: 'app-reports' } },
  { id: 'trust', h1: 'Trust', shell: 'marketing',
    shows: 'How Haunted Audit keeps results honest: deterministic verdicts, real measurements only, and human approval.',
    next: { prompt: 'Inspect measured evidence', label: 'See measured results', page: 'results' } },
  { id: 'kiro', h1: 'Kiro', shell: 'marketing',
    shows: 'Connect accessibility checks to the way you build with Kiro.',
    next: { prompt: 'Review the proposed remediation.', label: 'Explore Fixes', page: 'app-fixes' } },
  { id: 'about', h1: 'About', shell: 'marketing',
    shows: 'What Haunted Audit is, why mouse-free journey testing matters, and who it is built for.',
    next: { prompt: 'Review our WCAG 2.2 AA commitments', label: 'Accessibility statement', page: 'accessibility' } },
  { id: 'accessibility', h1: 'Accessibility', shell: 'marketing',
    shows: 'How this dashboard meets WCAG 2.2 AA: keyboard navigation, high contrast, calm mode, and focus management.',
    next: { prompt: 'Ready to begin?', label: 'Back to the start', page: 'home' } },
  // ── App ────────────────────────────────────────────────────
  { id: 'app-home', h1: 'Dashboard', shell: 'app',
    shows: 'Your Haunted Audit workspace. Pick a tool from the sidebar — no metrics are invented here.',
    next: { prompt: 'Pick a domain to test', label: 'Experience the Journey', page: 'app-journeys' } },
  { id: 'app-scans', h1: 'Scans', shell: 'app', parent: 'app-home',
    shows: 'Scan for detectable accessibility issues, then test whether users can complete critical tasks.',
    next: { prompt: 'Go beyond the scan', label: 'Experience the Journey', page: 'app-journeys' } },
  { id: 'app-journeys', h1: 'Journeys', shell: 'app', parent: 'app-home',
    shows: 'Explore interactive sandboxes across multiple domains. Compare keyboard and voice-command journeys before and after remediation.' },
  { id: 'possession', h1: 'Possession Mode', shell: 'app', parent: 'app-journeys',
    shows: 'Experience keyboard and voice-command journeys in an interactive sandbox.',
    next: { prompt: 'Review the proposed fix', label: 'Review the proposed fix', page: 'app-fixes' } },
  { id: 'app-agents', h1: 'Agents', shell: 'app', parent: 'app-home',
    shows: 'Follow the evidence. Identify the root cause and understand its impact on users.',
    next: { prompt: 'Turn evidence into an approved fix.', label: 'Review proposed fixes', page: 'app-fixes' } },
  { id: 'app-fixes', h1: 'Fixes', shell: 'app', parent: 'app-home',
    shows: 'Review evidence, approve targeted repairs and verify that critical journeys work before testing for regressions.',
    next: { prompt: 'See the impact of your fixes', label: 'View Accessibility Report', page: 'app-reports' } },
  { id: 'app-reports', h1: 'Reports', shell: 'app', parent: 'app-home',
    shows: 'Track journey completion, verified repairs and regression protection. Unmeasured values always show --.',
    next: { prompt: 'Put another journey to the test', label: 'Explore More Journeys', page: 'app-journeys' } },
  { id: 'app-settings', h1: 'Settings', shell: 'app', parent: 'app-home',
    shows: 'Manage execution preferences, accessibility controls, saved evidence and backend connectivity.',
    next: { prompt: 'Return to dashboard', label: 'Back to dashboard', page: 'app-home' } },
];

export const PAGES: PageDef[] = SPECS.map((p) => ({ ...p, path: PATHS[p.id] }));

export function page(id: PageId): PageDef {
  return PAGES.find((p) => p.id === id)!;
}

export const NOT_FOUND_TITLE = 'Page not found';

export function pageFor(pathname: string): PageDef | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const exact = PAGES.find((p) => p.path === clean);
  if (exact) return exact;
  if (clean.startsWith(`${PATHS['app-fixes']}/`)) return page('app-fixes');
  return undefined;
}

export function titleFor(pathname: string): string {
  const p = pageFor(pathname);
  if (!p) return `${NOT_FOUND_TITLE} · Haunted Audit`;
  return p.id === 'home' ? 'Haunted Audit' : `${p.h1} · Haunted Audit`;
}

/** Breadcrumb trail for a page, from the app dashboard down to the page itself. */
export function trailFor(id: PageId): PageDef[] {
  const out: PageDef[] = [];
  let cur: PageDef | undefined = page(id);
  while (cur) {
    out.unshift(cur);
    cur = cur.parent ? page(cur.parent) : undefined;
  }
  return out;
}

export interface NavItem {
  label: string;
  to: string;
  isCurrent: (pathname: string) => boolean;
}

function item(label: string, id: PageId, section?: string): NavItem {
  const path = to(id);
  const prefix = section ?? path;
  return {
    label,
    to: path,
    isCurrent: (p) => p === path || (prefix !== '/' && (p === prefix || p.startsWith(`${prefix}/`))),
  };
}

/** Global top bar. */
export const NAV: NavItem[] = [
  item('How it works', 'how-it-works'),
  { ...item('App', 'app-home'), isCurrent: (p) => p === APP || p.startsWith(`${APP}/`) },
];

/** Public pages and quick entry points. */
export const FOOTER_NAV: NavItem[] = [
  item('How it works', 'how-it-works'),
  { ...item('Possession Mode', 'possession'), isCurrent: (p) => p === PATHS.possession },
  item('Results', 'results'),
  item('Trust', 'trust'),
  item('About', 'about'),
  item('Accessibility', 'accessibility'),
];

/** App sidebar: consolidated single Fixes hub plus Overview, Scans, Journeys, Agents, Reports, Settings. */
export const APP_NAV: NavItem[] = [
  { ...item('Overview', 'app-home'), isCurrent: (p) => p === APP },
  item('Scans', 'app-scans'),
  { ...item('Journeys', 'app-journeys'), isCurrent: (p) => p.startsWith(`${APP}/journeys`) },
  item('Agents', 'app-agents'),
  { ...item('Fixes', 'app-fixes'), isCurrent: (p) => p.startsWith(`${APP}/fixes`) },
  item('Reports', 'app-reports'),
  item('Settings', 'app-settings'),
];

/** Redirects from old paths to canonical routes. */
export const REDIRECTS: { from: string; to: string }[] = [
  { from: '/try', to: to('possession') },
  { from: '/journeys', to: to('app-journeys') },
  { from: '/journeys/send-payment', to: to('possession') },
  { from: '/journeys/send-payment/possession', to: to('possession') },
  { from: '/journeys/send-payment/agents', to: to('app-agents') },
  { from: '/journeys/send-payment/fixes', to: to('app-fixes') },
  { from: '/journeys/send-payment/fixes/:step', to: to('app-fixes') },
  { from: '/possession', to: to('possession') },
  { from: '/agents', to: to('app-agents') },
  { from: '/fixes', to: to('app-fixes') },
  { from: '/fixes/:step', to: to('app-fixes') },
  { from: '/scans', to: to('app-scans') },
  { from: '/reports', to: to('app-reports') },
  { from: '/settings', to: to('app-settings') },
  { from: `${APP}/possession`, to: to('possession') },
  { from: `${APP}/journeys/send-payment`, to: to('possession') },
  { from: `${APP}/journeys/send-payment/possession`, to: to('possession') },
  { from: `${APP}/regression`, to: to('app-fixes') },
];
