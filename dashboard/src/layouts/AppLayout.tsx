import { Fragment, useState } from 'react';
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
import { SidebarArt } from '../components/layout/SidebarArt';
import { APP_NAV, NOT_FOUND_TITLE, pageFor, trailFor } from '../routes';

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
  const crumbs = current ? trailFor(current.id) : [];

  const linkClass = (isActive: boolean) =>
    [
      'flex min-h-10 w-full items-center rounded-xl px-3 text-sm font-ui transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]',
      isActive
        ? 'bg-[#4b385f] font-semibold text-white shadow-[inset_0_0_0_1px_#9275ae]'
        : 'text-[#e5def2] hover:bg-[#4b385f]/55 hover:text-white',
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
        className="hidden w-52 shrink-0 bg-[linear-gradient(180deg,#211b32_0%,#211b32_55%,#2d2144_100%)] lg:block border-r border-[#655478]"
        aria-label="App"
      >
        <div className="sticky top-[53px] flex h-[calc(100dvh-53px)] flex-col p-3">
          <ScrollShadow className="flex-1 pr-0.5">
            <nav aria-label="App">{renderGroups()}</nav>
          </ScrollShadow>
          <div
            className="pointer-events-none -mx-3 -mb-3 mt-2 hidden h-[200px] shrink-0 overflow-hidden [@media(min-height:560px)]:block"
            aria-hidden="true"
          >
            <SidebarArt />
          </div>
        </div>
      </aside>

      {/* Tablet Compact Icon-Rail (md to lg, 768px - 1023px) */}
      <aside
        className="hidden w-16 shrink-0 bg-[linear-gradient(180deg,#211b32_0%,#211b32_55%,#2d2144_100%)] md:flex lg:hidden flex-col items-center border-r border-[#655478]"
        aria-label="Tablet workspace rail"
      >
        <div className="sticky top-[53px] flex h-[calc(100dvh-53px)] w-full flex-col items-center py-3 px-1">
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
                            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]',
                            active
                              ? 'bg-[#4b385f] text-white shadow-[inset_0_0_0_1px_#9275ae]'
                              : 'text-[#d0c8e0] hover:bg-[#4b385f]/55 hover:text-white',
                          ].join(' ')}
                        >
                          {Icon && (
                            <Icon
                              size={18}
                              className={active ? 'text-[#d8b8ff]' : 'text-[#d0c8e0]'}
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

      <div className="flex min-w-0 flex-1 flex-col bg-[#151225]/60">
        <div className="sticky top-[53px] z-30 border-b border-[#655478]/50 bg-[#1a142d]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-1 sm:px-6">
            <nav aria-label="Breadcrumb" className="text-sm font-ui text-[#c9bbdf]">
              <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
                {crumbs.length > 0 ? (
                  crumbs.map((crumb, idx) => {
                    const isLast = idx === crumbs.length - 1;
                    return (
                      <Fragment key={crumb.id}>
                        {idx > 0 && (
                          <li aria-hidden="true" className="text-[#9e89be]">
                            /
                          </li>
                        )}
                        <li>
                          {isLast ? (
                            <span aria-current="page" className="font-semibold text-[#f3edff]">
                              {crumb.h1}
                            </span>
                          ) : (
                            <Link
                              to={crumb.path}
                              className="inline-flex min-h-9 items-center rounded text-[#d9c9f5] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]"
                            >
                              {crumb.h1}
                            </Link>
                          )}
                        </li>
                      </Fragment>
                    );
                  })
                ) : (
                  <li>
                    <span aria-current="page" className="font-semibold text-[#f3edff]">
                      {NOT_FOUND_TITLE}
                    </span>
                  </li>
                )}
              </ol>
            </nav>

            <div className="flex items-center gap-2">
              {current && (
                <Button
                  type="button"
                  size="sm"
                  variant="flat"
                  startContent={<Compass size={14} className="text-[#d8b8ff]" aria-hidden="true" />}
                  onPress={() => setTourOpen(true)}
                  className="h-7 border border-[#927bb0] bg-[#30263f] px-2.5 text-xs font-semibold text-[#eee4ff] hover:bg-[#49375e]"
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
          className="relative z-[1] flex-1 px-4 py-3 sm:px-6 pb-24 md:pb-6 focus-visible:outline-none"
        >
          <div className="mx-auto max-w-[1280px]">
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
