import { useLocation, useNavigate } from 'react-router-dom';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
  Bell,
  Check,
  ChevronDown,
  Menu,
  Shield,
  SlidersHorizontal,
  Swords,
  Trophy,
} from 'lucide-react';
import { CharacterArtwork } from '@/components/shared/CharacterArtwork';
import { useAppStore } from '@/store/appStore';
import { usePlayerStore } from '@/store/playerStore';
import { useUiStore } from '@/store/uiStore';
import { cn } from '@/utils/cn';
import { formatRelativeTime } from '@/utils/formatters';
import { getRouteMetaByPath } from '@/utils/workflow';

export interface TopbarProps {
  variant?: 'bar' | 'floating';
}

export function Topbar({ variant = 'bar' }: TopbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const routeMeta = getRouteMetaByPath(location.pathname);

  const selectedMode = useAppStore((s) => s.selectedMode);
  const setSelectedMode = useAppStore((s) => s.setSelectedMode);
  const useMockData = useAppStore((s) => s.useMockData);
  const setUseMockData = useAppStore((s) => s.setUseMockData);

  const profile = usePlayerStore((s) => s.profile);
  const notifications = usePlayerStore((s) => s.notifications);
  const markNotificationRead = usePlayerStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = usePlayerStore((s) => s.markAllNotificationsRead);

  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const isFloating = variant === 'floating';

  return (
    <header
      className={cn(
        isFloating
          ? 'pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 lg:justify-end lg:px-7'
          : 'sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#FFC247]/20 bg-[#1F0D32]/90 px-4 backdrop-blur-md sm:px-6'
      )}
    >
      {/* Left Zone: Mobile Trigger + Active Section (bar mode) */}
      <div
        className={cn(
          'flex items-center gap-3 min-w-0',
          isFloating ? 'pointer-events-auto lg:hidden' : ''
        )}
      >
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFC247]/35 bg-[#321344]/95 text-[#FFC247] shadow-md hover:bg-[#481B59] lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        {!isFloating ? (
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-lg tracking-wide text-[#F8F1FF] truncate">
              {routeMeta.navLabel}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#B832D4]/40 bg-[#321344]/90 px-2.5 py-1 text-xs font-semibold text-[#F8F1FF] whitespace-nowrap shrink-0">
              {selectedMode === 'battle' ? (
                <Swords className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
              ) : (
                <Shield className="h-3.5 w-3.5 text-[#43C7D9]" aria-hidden="true" />
              )}
              <span>{selectedMode === 'battle' ? 'Battle Mode' : 'Village Mode'}</span>
            </span>
          </div>
        ) : null}
      </div>

      {/* Right Zone: Town Hall Pill, Player Profile Dropdown, Notifications Bell */}
      <div
        className={cn(
          'flex items-center gap-2.5 sm:gap-3 shrink-0',
          isFloating && 'pointer-events-auto'
        )}
      >
        {/* Town Hall Pill */}
        <div
          className="hidden sm:flex items-center gap-2 rounded-full border border-[#B832D4]/55 bg-[#2A0E42]/88 px-3.5 py-1.5 shadow-[0_6px_18px_rgba(10,4,20,0.6)] backdrop-blur-md"
          title={`Town Hall Level ${profile.townHallLevel}`}
        >
          <img
            src="/images/buildings/town-hall.webp"
            alt=""
            className="h-6 w-6 shrink-0 object-contain drop-shadow-[0_2px_4px_rgba(10,4,20,0.75)]"
          />
          <span className="text-xs font-extrabold tracking-wide text-[#F8F1FF] tabular-nums whitespace-nowrap">
            TH {profile.townHallLevel}
          </span>
        </div>

        {/* Player Profile Dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              aria-label="Open player profile menu"
              className="flex items-center gap-2 rounded-full border border-[#B832D4]/55 bg-[#2A0E42]/88 py-1 pl-1 pr-3 shadow-[0_6px_18px_rgba(10,4,20,0.6)] backdrop-blur-md transition-colors hover:border-[#FFC247]/65 hover:bg-[#3F165D]/95 cursor-pointer"
            >
              <CharacterArtwork
                character="commander"
                size="sm"
                framed={false}
                className="h-8 w-8 rounded-full border border-[#FFC247]/70"
              />
              <span className="text-xs font-bold text-[#F8F1FF] leading-tight whitespace-nowrap">
                {profile.playerName}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#D3C0E6]" aria-hidden="true" />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="end"
              sideOffset={10}
              className="z-50 w-72 rounded-2xl cv-surface-gold-frame p-3 text-[#F8F1FF] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[#F8F1FF]/10 pb-3 px-1">
                <CharacterArtwork character="commander" size="md" className="h-12 w-12 rounded-xl" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#F8F1FF] truncate">
                    {profile.playerName}
                  </p>
                  <p className="text-xs text-[#D3C0E6] truncate">
                    {profile.clanName} · {profile.clanTag}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[#FFC247] tabular-nums">
                    <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{profile.trophies.toLocaleString('en-US')}</span>
                    <span className="text-[#9F86BA]">·</span>
                    <span>TH {profile.townHallLevel}</span>
                  </div>
                </div>
              </div>

              <div className="mt-2.5 space-y-1">
                <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-[#9F86BA]">
                  ACTIVE COMMAND MODE
                </p>
                <DropdownMenu.Item
                  onSelect={() => setSelectedMode('battle')}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold outline-none cursor-pointer',
                    selectedMode === 'battle'
                      ? 'bg-[#B832D4]/30 text-[#F8F1FF]'
                      : 'text-[#D3C0E6] hover:bg-[#481B59]/70'
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Swords className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
                    Battle Mode
                  </span>
                  {selectedMode === 'battle' ? (
                    <Check className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
                  ) : null}
                </DropdownMenu.Item>

                <DropdownMenu.Item
                  onSelect={() => setSelectedMode('village')}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold outline-none cursor-pointer',
                    selectedMode === 'village'
                      ? 'bg-[#B832D4]/30 text-[#F8F1FF]'
                      : 'text-[#D3C0E6] hover:bg-[#481B59]/70'
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-[#43C7D9]" aria-hidden="true" />
                    Village Mode
                  </span>
                  {selectedMode === 'village' ? (
                    <Check className="h-3.5 w-3.5 text-[#43C7D9]" aria-hidden="true" />
                  ) : null}
                </DropdownMenu.Item>
              </div>

              <div className="mt-2.5 border-t border-[#F8F1FF]/10 pt-2.5 space-y-1">
                <DropdownMenu.Item
                  onSelect={() => setUseMockData(!useMockData)}
                  className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold text-[#D3C0E6] outline-none hover:bg-[#481B59]/70 hover:text-[#F8F1FF] cursor-pointer"
                >
                  <span>Development Mock Mode</span>
                  <span className="text-[11px] font-bold text-[#FFC247]">
                    {useMockData ? 'ON' : 'OFF'}
                  </span>
                </DropdownMenu.Item>

                <DropdownMenu.Item
                  onSelect={() => navigate('/settings')}
                  className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#D3C0E6] outline-none hover:bg-[#481B59]/70 hover:text-[#F8F1FF] cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
                  Rules & Settings
                </DropdownMenu.Item>
              </div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {/* Notifications Popover */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              aria-label={`Notifications (${unreadCount} unread)`}
              className={cn(
                'relative inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(10,4,20,0.6)] transition-colors cursor-pointer',
                isFloating
                  ? 'border-[#F8F1FF]/80 bg-[#F8F1FF] text-[#190D29] hover:bg-[#FFE8FF]'
                  : 'border-[#FFC247]/25 bg-[#321344]/90 text-[#F8F1FF] hover:border-[#FFC247]/55 hover:bg-[#481B59]'
              )}
            >
              <Bell
                className={cn(
                  'h-4 w-4',
                  isFloating ? 'fill-[#190D29] text-[#190D29]' : 'fill-[#F8F1FF] text-[#F8F1FF]'
                )}
                aria-hidden="true"
              />
              {unreadCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-[#190D29] bg-[#D93DF2] px-1 text-[10px] font-extrabold tabular-nums text-[#F8F1FF]">
                  {unreadCount}
                </span>
              ) : null}
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="end"
              sideOffset={10}
              className="z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl cv-surface-gold-frame p-3 text-[#F8F1FF] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#F8F1FF]/10 pb-2.5 px-1">
                <span className="font-display text-base text-[#FFC247]">
                  War Room Alerts
                </span>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F06ACB] hover:text-[#F8F1FF] cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Mark all read
                  </button>
                ) : (
                  <span className="text-xs text-[#9F86BA]">All caught up</span>
                )}
              </div>

              <div className="mt-2 space-y-1.5 max-h-72 overflow-y-auto">
                {notifications.map((item) => (
                  <DropdownMenu.Item
                    key={item.id}
                    onSelect={() => markNotificationRead(item.id)}
                    className={cn(
                      'flex flex-col gap-1 rounded-xl border px-3 py-2.5 text-left outline-none transition-colors cursor-pointer',
                      item.read
                        ? 'border-transparent bg-[#190D29]/45 text-[#D3C0E6] hover:bg-[#321344]/80'
                        : 'border-[#B832D4]/40 bg-[#481B59]/55 text-[#F8F1FF] hover:bg-[#481B59]/80'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold leading-snug">
                        {item.title}
                      </span>
                      <span className="text-[11px] tabular-nums text-[#9F86BA] shrink-0">
                        {formatRelativeTime(item.createdAt)}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#D3C0E6]">
                      {item.description}
                    </p>
                  </DropdownMenu.Item>
                ))}
              </div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  );
}
