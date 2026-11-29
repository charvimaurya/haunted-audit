import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  Button,
  ScrollShadow,
  Tooltip,
} from '@heroui/react';
import {
  ChartColumn,
  Compass,
  LayoutGrid,
  ScanSearch,
  Send,
  Settings,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { InteractiveTour } from '../components/hero/InteractiveTour';
import { RunStateBadge } from '../components/journey/RunStateBadge';
import { APP_NAV, NOT_FOUND_TITLE, pageFor, to, trailFor } from '../routes';

const ICONS: Record<string, LucideIcon> = {
  Overview: LayoutGrid,
  Scans: ScanSearch,
  Journeys: Send,
  Agents: Users,
  Fixes: Wrench,
  Reports: ChartColumn,
  Settings,
};

const SIDEBAR_GROUPS = [
  { title: 'Workspace', labels: ['Overview', 'Scans', 'Journeys'] },
  { title: 'Audit & Repair', labels: ['Agents', 'Fixes'] },
  { title: 'System', labels: ['Reports', 'Settings'] },
];

export function AppLayout() {
  const { pathname } = useLocation();
  const [tourOpen, setTourOpen] = useState(false);
  const current = pageFor(pathname);
  const trail = current ? trailFor(current.id) : [];

  useEffect(() => {
    setTourOpen(false);
  }, [pathname]);

  const linkClass = (isActive: boolean) =>
    [
      'flex min-h-10 w-full items-center rounded-xl px-3 text-sm font-ui transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon',
      isActive
        ? 'bg-violet-600/25 font-semibold text-white shadow-glow-sm'
        : 'text-white/80 hover:bg-white/10 hover:text-white',
    ].join(' ');

  const renderGroups = () => (
    <div className="flex flex-col gap-4">
      {SIDEBAR_GROUPS.map((group) => {
        const items = APP_NAV.filter((i) => group.labels.includes(i.label));
        return (
          <div key={group.title}>
            <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              {group.title}
            </p>
            <ul className="m-0 flex list-none flex-col gap-1 p-0" role="list">
              {items.map((item) => {
                const Icon = ICONS[item.label];
                const active = item.isCurrent(pathname);
                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className={linkClass(active)}
                      aria-current={active ? 'page' : undefined}
                    >
                      {Icon && (
                        <Icon
                          size={17}
                          className={['mr-3 shrink-0', active ? 'text-violet-neon' : 'text-ink-muted'].join(' ')}
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-1 flex-col md:flex-row">
      {/* Desktop HeroUI Sidebar (lg+) */}
      <aside
        className="hidden w-64 shrink-0 bg-[#12091f]/95 lg:block border-r border-base-line/40"
        aria-label="App"
      >
        <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] flex-col p-3.5">
          <ScrollShadow className="flex-1 pr-0.5">
            <nav aria-label="App">{renderGroups()}</nav>
          </ScrollShadow>
        </div>
      </aside>

      {/* Tablet Compact Icon-Rail (md to lg, 768px - 1023px) */}
      <aside
        className="hidden w-16 shrink-0 bg-[#12091f]/95 md:flex lg:hidden flex-col items-center border-r border-base-line/40"
        aria-label="Tablet workspace rail"
      >
        <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] w-full flex-col items-center py-3 px-1">
          <ScrollShadow className="w-full flex-1">
            <nav aria-label="Workspace quick rail">
              <ul className="m-0 flex list-none flex-col items-center gap-1.5 p-0" role="list">
                {APP_NAV.map((item) => {
                  const Icon = ICONS[item.label];
                  const active = item.isCurrent(pathname);
                  return (
                    <li key={item.label} className="w-full flex justify-center">
                      <Tooltip content={item.label} placement="right" delay={150}>
                        <Link
                          to={item.to}
                          aria-label={item.label}
                          aria-current={active ? 'page' : undefined}
                          className={[
                            'flex h-11 w-11 items-center justify-center rounded-xl transition-all',
                            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon',
                            active
                              ? 'bg-violet-600/35 text-white shadow-glow-sm border border-violet-500/40'
                              : 'text-white/70 hover:bg-white/10 hover:text-white',
                          ].join(' ')}
                        >
                          {Icon && (
                            <Icon
                              size={18}
                              className={active ? 'text-violet-neon' : 'text-white/80'}
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </Tooltip>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </ScrollShadow>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Dashboard Sub-Header Breadcrumb Bar */}
        <div className="sticky top-14 z-30 bg-base-panel/80 px-4 py-2 sm:px-6 backdrop-blur-md border-b border-base-line/40">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5">
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-ui text-white/80 min-w-0">
              <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 sm:gap-2 p-0">
                <li>
                  <Link
                    to={to('app-home')}
                    className="inline-flex min-h-7 items-center rounded text-white/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon"
                  >
                    App
                  </Link>
                </li>
                {(current ? trail.filter((p) => p.id !== 'app-home') : [null]).map((p, i, all) => (
                  <li key={p?.id ?? 'not-found'} className="flex items-center gap-1.5 sm:gap-2">
                    <span aria-hidden="true" className="text-white/40">/</span>
                    {p && i < all.length - 1 ? (
                      <Link
                        to={to(p.id)}
                        className="inline-flex min-h-7 items-center rounded text-white/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon truncate max-w-[120px] sm:max-w-none"
                      >
                        {p.h1}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-white truncate max-w-[160px] sm:max-w-none">
                        {p ? p.h1 : NOT_FOUND_TITLE}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              {current && (
                <Button
                  type="button"
                  size="sm"
                  variant="flat"
                  startContent={<Compass size={13} className="text-violet-neon" aria-hidden="true" />}
                  onPress={() => setTourOpen(true)}
                  className="h-7 bg-violet-600/20 px-2.5 text-xs font-semibold text-white hover:bg-violet-600/35"
                >
                  Tour
                </Button>
              )}
              <RunStateBadge />
            </div>
          </div>
        </div>

        <main
          id="main-content"
          tabIndex={-1}
          aria-label="Haunted Audit app"
          className="relative z-[1] flex-1 px-4 py-5 sm:px-6 pb-24 md:pb-12 focus-visible:outline-none"
        >
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
        {current && (
          <InteractiveTour isOpen={tourOpen} onClose={() => setTourOpen(false)} pageId={current.id} />
        )}
      </div>
    </div>
  );
}
