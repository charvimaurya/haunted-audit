import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Button,
  Chip,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  ScrollShadow,
} from '@heroui/react';
import {
  ChartColumn,
  CheckCircle2,
  Compass,
  Ghost,
  Home,
  LayoutGrid,
  Menu,
  ScanSearch,
  Send,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react';
import brandLogo from '../../assets/brand-logo.png';
import kiroLogo from '../../assets/kiro-logo.png';
import { useImmersion } from '../../immersion/ImmersionContext';
import { NAV, to } from '../../routes';
import { HauntedHouseSidebar } from './HauntedHouseSidebar';

interface NavEntry {
  label: string;
  to: string;
  icon: React.ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  isCurrent: (pathname: string) => boolean;
  badge?: string;
}

const WORKSPACE_LINKS: NavEntry[] = [
  {
    label: 'Overview',
    to: to('app-home'),
    icon: LayoutGrid,
    isCurrent: (p) => p === '/app',
  },
  {
    label: 'Scans',
    to: to('app-scans'),
    icon: ScanSearch,
    isCurrent: (p) => p.startsWith('/app/scans'),
  },
  {
    label: 'Journeys',
    to: to('app-journeys'),
    icon: Send,
    isCurrent: (p) => p === '/app/journeys',
  },
  {
    label: 'Possession Mode',
    to: to('possession'),
    icon: Ghost,
    isCurrent: (p) => p.startsWith('/app/journeys/send-payment/possession'),
    badge: 'Sandbox',
  },
  {
    label: 'Agents',
    to: to('app-agents'),
    icon: Users,
    isCurrent: (p) => p.startsWith('/app/agents'),
  },
  {
    label: 'Fixes Hub',
    to: to('app-fixes'),
    icon: Wrench,
    isCurrent: (p) => p.startsWith('/app/fixes'),
  },
  {
    label: 'Reports',
    to: to('app-reports'),
    icon: ChartColumn,
    isCurrent: (p) => p.startsWith('/app/reports'),
  },
  {
    label: 'Settings',
    to: to('app-settings'),
    icon: Settings,
    isCurrent: (p) => p.startsWith('/app/settings'),
  },
];

const EXPLORE_LINKS: NavEntry[] = [
  {
    label: 'Home',
    to: to('home'),
    icon: Home,
    isCurrent: (p) => p === '/',
  },
  {
    label: 'How it works',
    to: to('how-it-works'),
    icon: Compass,
    isCurrent: (p) => p.startsWith('/how-it-works'),
  },
  {
    label: 'Results & Honesty',
    to: to('results'),
    icon: CheckCircle2,
    isCurrent: (p) => p.startsWith('/results'),
  },
  {
    label: 'Trust Model',
    to: to('trust'),
    icon: Shield,
    isCurrent: (p) => p.startsWith('/trust'),
  },
  {
    label: 'About Haunted Audit',
    to: to('about'),
    icon: Sparkles,
    isCurrent: (p) => p.startsWith('/about'),
  },
  {
    label: 'Accessibility (WCAG 2.2 AA)',
    to: to('accessibility'),
    icon: ShieldCheck,
    isCurrent: (p) => p.startsWith('/accessibility'),
  },
];

export function TopNav() {
  const { pathname } = useLocation();
  const { soundOn, toggleSound } = useImmersion();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close drawer on route navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Auto-close drawer if resized into desktop (>= 1024px)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => {
      if (mq.matches) setMenuOpen(false);
    };
    sync();
    mq.addEventListener('change', sync);
    window.addEventListener('resize', sync);
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  const linkClass = (isActive: boolean) =>
    [
      'inline-flex h-9 items-center font-ui text-sm sm:text-[15px] transition-colors duration-150 rounded-xl px-3 border',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]',
      isActive
        ? 'bg-[#4a355e] border-[#bda6d6] text-white font-semibold shadow-[0_0_10px_rgba(189,166,214,0.16)]'
        : 'border-transparent text-[#e5def2] hover:text-white hover:bg-[#2e263e]/75',
    ].join(' ');

  return (
    <Navbar
      maxWidth="xl"
      height="auto"
      aria-label="Primary navigation"
      className="sticky top-0 z-50 bg-[linear-gradient(100deg,#100b20,#191331)] py-1.5 sm:py-2 backdrop-blur-xl text-[#faf7ff] border-b border-[#655478]/70"
      classNames={{
        wrapper: 'px-4 sm:px-6',
      }}
    >
      <NavbarBrand className="grow-0">
        <Link
          to={to('home')}
          className="brand-swoosh flex shrink-0 items-center gap-2.5 rounded-lg px-1 py-1 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]"
          aria-label="Haunted Audit — home"
          aria-current={pathname === to('home') ? 'page' : undefined}
        >
          <img
            src={brandLogo}
            alt=""
            aria-hidden="true"
            className="h-9 w-9 rounded-[10px] object-contain"
          />
          <span
            className="text-[1.15rem] leading-none text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Haunted Audit
          </span>
        </Link>
      </NavbarBrand>

      {/* Desktop Main Navigation (>= 1024px) */}
      <NavbarContent id="tour-nav-links" justify="center" className="hidden lg:flex gap-1.5">
        {NAV.map((link) => (
          <NavbarItem key={link.label}>
            <Link
              to={link.to}
              className={linkClass(link.isCurrent(pathname))}
              aria-current={link.isCurrent(pathname) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      {/* Right Controls: Audio + Kiro + Mobile/Tablet Drawer Trigger */}
      <NavbarContent justify="end" id="tour-top-controls" className="gap-2">
        <NavbarItem>
          <Button
            type="button"
            isIconOnly
            radius="full"
            variant="flat"
            size="sm"
            onPress={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Turn Halloween background audio off' : 'Turn Halloween background audio on'}
            className={[
              'h-8 w-8 min-w-8 border text-[#f4eaff]',
              soundOn
                ? 'border-[#bda6d6] bg-[#4b386e]'
                : 'border-[#8872a5] bg-[#2e263e] hover:bg-[#3d3252]',
            ].join(' ')}
          >
            {soundOn ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
          </Button>
        </NavbarItem>

        <NavbarItem className="hidden sm:flex">
          <Link
            to={to('kiro')}
            className={[
              'inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-bold text-[#f4eaff] transition-colors shrink-0',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd28c]',
              pathname === to('kiro')
                ? 'border-[#bda6d6] bg-[#4b386e]'
                : 'border-[#8872a5] bg-[#2e263e] hover:bg-[#3d3252]',
            ].join(' ')}
            aria-label="Built with Kiro"
            aria-current={pathname === to('kiro') ? 'page' : undefined}
          >
            <img
              src={kiroLogo}
              alt=""
              aria-hidden="true"
              className="h-6 w-6 rounded-md object-contain"
            />
            <span>Kiro</span>
          </Link>
        </NavbarItem>

        {/* Mobile & Tablet Unified Menu Trigger (< 1024px) */}
        <NavbarItem className="lg:hidden">
          <Button
            type="button"
            isIconOnly
            size="sm"
            variant="flat"
            className="h-9 w-9 min-w-9 border border-[#8872a5] bg-[#2e263e] text-[#f4eaff] hover:bg-[#3d3252]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onPress={() => setMenuOpen((o) => !o)}
          >
            <Menu size={18} aria-hidden="true" />
          </Button>
        </NavbarItem>
      </NavbarContent>

      {/* Unified Mobile & Tablet Navigation Drawer (< 1024px) */}
      <Drawer
        isOpen={menuOpen}
        onOpenChange={setMenuOpen}
        placement="right"
        size="sm"
        classNames={{
          wrapper: 'lg:hidden',
          backdrop: 'lg:hidden',
          base: 'bg-[#171229] text-[#faf7ff] border-l border-[#655478]',
          header: 'text-[#faf7ff] border-b border-[#655478]/60 px-4 py-3',
        }}
      >
        <DrawerContent>
          <DrawerHeader className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={brandLogo}
                alt=""
                aria-hidden="true"
                className="h-8 w-8 rounded-[9px] object-contain"
              />
              <span className="font-bold text-white text-base">Haunted Audit</span>
            </div>
            <div className="flex items-center gap-2">
              <Chip size="sm" variant="flat" color="secondary" className="font-semibold text-[11px]">
                WCAG 2.2 AA
              </Chip>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="grid h-8 w-8 place-items-center rounded-lg text-ink-muted hover:bg-base-surface hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
          </DrawerHeader>

          <DrawerBody className="p-0 overflow-hidden flex flex-col">
            <ScrollShadow className="flex-1 px-4 py-4">
              <nav aria-label="Comprehensive site navigation" className="flex flex-col gap-5">
                {/* Section 1: Workspace & App Tools */}
                <div>
                  <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    Workspace & Tools
                  </p>
                  <ul className="m-0 flex list-none flex-col gap-1 p-0" role="list">
                    {WORKSPACE_LINKS.map((item) => {
                      const Icon = item.icon;
                      const active = item.isCurrent(pathname);
                      return (
                        <li key={item.label}>
                          <Link
                            to={item.to}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => setMenuOpen(false)}
                            className={[
                              'flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-sm font-ui transition-colors',
                              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon',
                              active
                                ? 'bg-violet-600/30 font-semibold text-white shadow-glow-sm'
                                : 'text-white/80 hover:bg-white/10 hover:text-white',
                            ].join(' ')}
                          >
                            <div className="flex items-center gap-3">
                              <Icon
                                size={18}
                                className={active ? 'text-violet-neon' : 'text-white/70'}
                                aria-hidden="true"
                              />
                              <span>{item.label}</span>
                            </div>
                            {item.badge && (
                              <Chip size="sm" variant="flat" color="secondary" className="h-5 text-[10px]">
                                {item.badge}
                              </Chip>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Section 2: Explore & Guardrails */}
                <div>
                  <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    Explore & Guardrails
                  </p>
                  <ul className="m-0 flex list-none flex-col gap-1 p-0" role="list">
                    {EXPLORE_LINKS.map((item) => {
                      const Icon = item.icon;
                      const active = item.isCurrent(pathname);
                      return (
                        <li key={item.label}>
                          <Link
                            to={item.to}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => setMenuOpen(false)}
                            className={[
                              'flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-ui transition-colors',
                              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon',
                              active
                                ? 'bg-violet-600/30 font-semibold text-white shadow-glow-sm'
                                : 'text-white/80 hover:bg-white/10 hover:text-white',
                            ].join(' ')}
                          >
                            <Icon
                              size={17}
                              className={active ? 'text-violet-neon' : 'text-white/70'}
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Section 3: Immersion & Kiro Integration */}
                <div className="mt-1 border-t border-base-line/40 pt-4 flex flex-col gap-2.5">
                  <Link
                    to={to('kiro')}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center justify-between rounded-xl border border-violet-neon/40 bg-violet-600/20 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-600/30"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={kiroLogo}
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5 rounded object-contain"
                      />
                      <span>Built with Kiro</span>
                    </div>
                    <span className="text-xs text-violet-300 font-normal">Specs & Hooks →</span>
                  </Link>

                  <div className="flex items-center justify-between rounded-xl bg-base-panel/60 px-3.5 py-2.5 text-xs text-ink-muted">
                    <span className="flex items-center gap-2">
                      <Volume2 size={14} className="text-violet-neon" aria-hidden="true" />
                      <span>Underground Halloween Audio</span>
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="flat"
                      onPress={toggleSound}
                      className="h-7 px-2.5 text-xs font-semibold text-white bg-white/10"
                    >
                      {soundOn ? 'Turn Off' : 'Turn On'}
                    </Button>
                  </div>
                </div>
              </nav>
            </ScrollShadow>

            {/* Shared Sidebar: Haunted House */}
            <div className="px-4 pb-4">
              <HauntedHouseSidebar />
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Navbar>
  );
}
