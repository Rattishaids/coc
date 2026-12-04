import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';

export function AppLayout() {
  const location = useLocation();
  const isFullBleedHero =
    location.pathname === '/dashboard' ||
    location.pathname === '/' ||
    location.pathname === '/battle' ||
    location.pathname === '/village' ||
    location.pathname === '/agents' ||
    location.pathname === '/raid' ||
    location.pathname === '/history' ||
    location.pathname === '/settings';

  return (
    <div className="relative flex min-h-screen w-full bg-[#190D29] text-[#F8F1FF] overflow-x-hidden">
      {/* Atmospheric Castle War Room Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src="/images/backgrounds/dashboard-atmosphere.png"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#190D29]/95 via-[#190D29]/88 to-[#321344]/85" />
      </div>

      {/* Persistent Global Sidebar */}
      <div className="relative z-20 flex shrink-0">
        <Sidebar />
      </div>

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <Topbar variant={isFullBleedHero ? 'floating' : 'bar'} />
        <main className="flex-1">
          {isFullBleedHero ? (
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <Outlet />
            </motion.div>
          ) : (
            <PageContainer>
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                <Outlet />
              </motion.div>
            </PageContainer>
          )}
        </main>
      </div>
    </div>
  );
}
