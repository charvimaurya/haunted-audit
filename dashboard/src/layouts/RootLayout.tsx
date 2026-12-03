import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { CursorGhosts } from '../components/ghost/CursorGhosts';
import { MobileBottomBar } from '../components/layout/MobileBottomBar';
import { TopNav } from '../components/layout/TopNav';
import { useImmersion } from '../immersion/ImmersionContext';
import { halloweenAudio } from '../immersion/halloweenAudio';
import { SOUND_STORAGE_KEY } from '../immersion/motion';
import { useRouteAnnouncer } from '../lib/useRouteAnnouncer';
import { RunProvider } from '../runs/RunProvider';
import { FixProvider } from '../fixes/FixProvider';

function moveFocusToMain(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  document.getElementById('main-content')?.focus();
}

export function RootLayout() {
  useRouteAnnouncer();
  const { pathname } = useLocation();
  const { soundOn } = useImmersion();
  const isHome = pathname === '/';
  const isApp = pathname.startsWith('/app');

  // Sync underground Halloween sound with user sound preference, gesture unlock, and tab focus
  useEffect(() => {
    if (!soundOn) {
      halloweenAudio.stop();
      return;
    }

    const syncFocusAudio = () => {
      const focused = !document.hidden && (typeof document.hasFocus !== 'function' || document.hasFocus());
      if (focused) {
        halloweenAudio.resumeFromFocus();
      } else {
        halloweenAudio.pauseForBlur();
      }
    };

    halloweenAudio.start();
    const unlock = () => halloweenAudio.start();
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });
    window.addEventListener('blur', syncFocusAudio);
    window.addEventListener('focus', syncFocusAudio);
    document.addEventListener('visibilitychange', syncFocusAudio);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('blur', syncFocusAudio);
      window.removeEventListener('focus', syncFocusAudio);
      document.removeEventListener('visibilitychange', syncFocusAudio);
    };
  }, [soundOn]);

  // Spooky tactile sound on interactive button/link clicks unless user muted Sound
  useEffect(() => {
    const onInteractiveClick = (e: MouseEvent) => {
      if (!e.isTrusted) return;
      try {
        if (window.localStorage.getItem(SOUND_STORAGE_KEY) === 'off') return;
      } catch {
        // Ignore storage errors
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('[aria-label*="audio"], [aria-label*="Halloween sound"]')) return;
      if (target?.closest('button, a, [role="button"], [role="tab"]')) {
        halloweenAudio.playSpookyClick();
      }
    };
    window.addEventListener('click', onInteractiveClick, { capture: true, passive: true });
    return () => window.removeEventListener('click', onInteractiveClick, { capture: true });
  }, []);

  return (
    <RunProvider>
      <FixProvider>
        <div
          className={[
            'flex flex-col bg-base font-ui text-ink transition-colors duration-200',
            isHome ? 'min-h-dvh md:h-dvh md:overflow-hidden' : isApp ? 'min-h-dvh' : 'min-h-0',
          ].join(' ')}
        >
          <CursorGhosts />
          <a
            href="#main-content"
            onClick={moveFocusToMain}
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2
                       focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg
                       focus:bg-violet-600 focus:text-white focus:font-semibold
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-neon"
          >
            Skip to main content
          </a>
          <TopNav />
          <Suspense
            fallback={
              <p role="status" className="flex-1 px-4 py-10 text-base font-ui text-ink-muted">
                Loading page…
              </p>
            }
          >
            <Outlet />
          </Suspense>
          <MobileBottomBar />
          <div id="live-region" role="status" aria-live="polite" aria-atomic="true" className="sr-only" />
        </div>
      </FixProvider>
    </RunProvider>
  );
}
