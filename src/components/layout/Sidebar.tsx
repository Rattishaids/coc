import * as React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CharacterArtwork } from '@/components/shared/CharacterArtwork';
import { GameIcon } from '@/components/shared/GameIcon';
import { Tooltip } from '@/components/ui/Tooltip';
import { useUiStore } from '@/store/uiStore';
import { cn } from '@/utils/cn';
import { APP_ROUTES } from '@/utils/workflow';

function SidebarContent({
  collapsed,
  onNavigate,
  onToggleCollapse,
  showCollapseToggle,
  onCloseMobile,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  onToggleCollapse?: () => void;
  showCollapseToggle?: boolean;
  onCloseMobile?: () => void;
}) {
  const location = useLocation();

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#2A0E42] via-[#210A35] to-[#170626] border-r border-[#B832D4]/35">
      {/* Subtle warm radial glow behind bottom shield artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#B832D4]/25 blur-3xl"
      />

      {/* Top Section: Brand + Nav */}
      <div className="relative z-10">
        {/* Brand Header */}
        <div
          className={cn(
            'flex items-center px-4 pt-5 pb-4',
            collapsed ? 'justify-center px-2' : 'justify-between gap-3'
          )}
        >
          <NavLink
            to="/dashboard"
            onClick={onNavigate}
            aria-label="CLANVYRE — The AI War Room"
            className="flex items-center gap-3 min-w-0 focus-visible:outline-none"
          >
            <CharacterArtwork
              character="emblem"
              size="md"
              framed={false}
              className={cn(
                'bg-transparent shrink-0 drop-shadow-[0_4px_12px_rgba(255,194,71,0.35)]',
                collapsed ? 'h-10 w-10' : 'h-12 w-12'
              )}
            />
            {!collapsed ? (
              <div className="min-w-0">
                <span className="block font-display text-[26px] tracking-wide text-[#F8F1FF] leading-none drop-shadow-[0_2px_6px_rgba(10,4,20,0.8)]">
                  CLANVYRE
                </span>
                <span className="mt-1 block text-[11.5px] font-bold tracking-wide text-[#FFC247] truncate">
                  Scout. Strategize. Conquer.
                </span>
              </div>
            ) : null}
          </NavLink>

          {onCloseMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F8F1FF]/15 text-[#D3C0E6] hover:bg-[#481B59] hover:text-[#F8F1FF] lg:hidden cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Subtle divider under brand */}
        <div className="mx-4 h-px bg-gradient-to-r from-[#FFC247]/25 via-[#B832D4]/30 to-transparent" />

        {/* Navigation Links */}
        <nav aria-label="Main War Room Navigation" className="mt-4 space-y-1.5 px-3">
          {APP_ROUTES.map((route) => {
            const isActive = location.pathname === route.path;

            const linkEl = (
              <NavLink
                key={route.path}
                to={route.path}
                onClick={onNavigate}
                aria-label={route.navLabel}
                className={cn(
                  'group flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition-all duration-150',
                  collapsed ? 'justify-center px-2' : 'justify-start',
                  isActive
                    ? 'border border-[#F06ACB]/80 bg-gradient-to-r from-[#D93DF2] via-[#B832D4] to-[#6E1A9E] text-[#F8F1FF] shadow-[0_0_22px_-2px_rgba(216,61,242,0.6),inset_0_1px_0_rgba(255,255,255,0.28)]'
                    : 'border border-transparent text-[#EDE2FA] hover:border-[#B832D4]/35 hover:bg-[#3B1554]/75 hover:text-[#F8F1FF]'
                )}
              >
                <GameIcon name={route.iconName} active={isActive} size="sm" bare />
                {!collapsed ? (
                  <span className="truncate whitespace-nowrap drop-shadow-[0_1px_2px_rgba(10,4,20,0.75)]">
                    {route.navLabel}
                  </span>
                ) : null}
              </NavLink>
            );

            if (collapsed) {
              return (
                <Tooltip key={route.path} content={route.navLabel} side="right">
                  {linkEl}
                </Tooltip>
              );
            }

            return linkEl;
          })}
        </nav>
      </div>

      {/* Bottom Artwork & Subtle Collapse Control */}
      <div className="relative z-10 mt-auto flex flex-col justify-end">
        {!collapsed ? (
          <div className="pointer-events-none relative -mb-1 select-none">
            <img
              src="/images/icons/shield-decoration.webp"
              alt=""
              aria-hidden="true"
              className="w-full max-h-[240px] object-cover object-top opacity-95 [mask-image:linear-gradient(to_bottom,transparent_0%,black_28%,black_100%)]"
            />
          </div>
        ) : null}

        {showCollapseToggle && onToggleCollapse ? (
          <div
            className={cn(
              'relative z-20 flex p-2.5',
              collapsed ? 'justify-center' : 'absolute bottom-2 right-2 p-0'
            )}
          >
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className={cn(
                'flex items-center justify-center rounded-xl border border-[#FFC247]/30 bg-[#190D29]/75 text-xs font-semibold text-[#D3C0E6] backdrop-blur-sm transition-colors hover:border-[#FFC247]/65 hover:bg-[#321344]/95 hover:text-[#F8F1FF] cursor-pointer',
                collapsed ? 'h-9 w-full' : 'h-8 w-8'
              )}
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
              )}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Sidebar() {
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebarCollapsed = useUiStore((s) => s.toggleSidebarCollapsed);
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);

  React.useEffect(() => {
    if (!mobileNavOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen, setMobileNavOpen]);

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={cn(
          'hidden lg:block shrink-0 transition-[width] duration-200 ease-out',
          sidebarCollapsed ? 'w-20' : 'w-[275px]'
        )}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent
            collapsed={sidebarCollapsed}
            showCollapseToggle
            onToggleCollapse={toggleSidebarCollapsed}
          />
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileNavOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-[#0D0518]/80 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[275px] max-w-[85vw] shadow-2xl">
            <SidebarContent
              collapsed={false}
              onNavigate={() => setMobileNavOpen(false)}
              onCloseMobile={() => setMobileNavOpen(false)}
            />
          </aside>
        </div>
      ) : null}
    </>
  );
}
