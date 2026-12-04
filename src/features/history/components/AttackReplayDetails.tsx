import * as React from 'react';
import { Fullscreen, Play, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import type { AttackRecord } from '@/features/history/types/history';

export interface AttackReplayDetailsProps {
  attack: AttackRecord;
}

export function AttackReplayDetails({ attack }: AttackReplayDetailsProps) {
  const [replayModalOpen, setReplayModalOpen] = React.useState(false);

  return (
    <section
      aria-label="Attack Replay & Details"
      className="flex flex-col rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-4"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-3 w-3 rounded-full bg-[#FFC247]" />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Attack Replay & Details
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="gold"
            onClick={() => setReplayModalOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Watch Full Replay</span>
          </Button>

          <button
            type="button"
            onClick={() => setReplayModalOpen(true)}
            aria-label="Fullscreen Replay"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#B832D4]/55 bg-[#2A0E42]/95 text-[#F8F1FF] hover:bg-[#3B1554] cursor-pointer"
          >
            <Fullscreen className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        {/* Replay Preview Box */}
        <div className="relative group overflow-hidden rounded-xl border border-[#B832D4]/50 bg-[#150824] aspect-[16/10] flex items-center justify-center shadow-lg">
          <img
            src={attack.thumbnailUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#190D29]/90 via-[#190D29]/30 to-transparent" />

          <button
            type="button"
            onClick={() => setReplayModalOpen(true)}
            aria-label="Play attack replay preview"
            className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FFC247] bg-[#321344]/90 text-[#FFC247] shadow-[0_0_24px_rgba(255,194,71,0.5)] transition-transform hover:scale-110 cursor-pointer"
          >
            <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-xs font-bold text-[#F8F1FF]">
            <span>{attack.opponentName} Replay Preview</span>
            <span className="rounded bg-[#190D29]/80 px-2 py-0.5 text-[#FFC247]">3m 00s</span>
          </div>
        </div>

        {/* Selected Attack Details & Resources */}
        <div className="flex flex-col justify-between space-y-3">
          <div className="rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base font-extrabold text-[#F8F1FF]">{attack.opponentName}</p>
                <p className="text-xs font-semibold text-[#D3C0E6]">TH {attack.townHallLevel}</p>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`h-3.5 w-3.5 ${
                        s <= attack.stars
                          ? 'fill-[#FFC247] text-[#FFC247]'
                          : 'fill-transparent text-[#F8F1FF]/30'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs font-extrabold text-[#FFC247]">
                  {attack.destructionPct}% Destruction
                </span>
              </div>
            </div>

            <div className="border-t border-[#F8F1FF]/10 pt-2 grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-[#B89FD4]">Trophies</p>
                <p className="font-extrabold text-[#49B77A]">+{attack.resources.trophies}</p>
              </div>
              <div>
                <p className="text-[#B89FD4]">Gold Loot</p>
                <p className="font-extrabold text-[#FFC247]">
                  {attack.resources.gold.toLocaleString('en-US')}
                </p>
              </div>
              <div>
                <p className="text-[#B89FD4]">Elixir Loot</p>
                <p className="font-extrabold text-[#F06ACB]">
                  {attack.resources.elixir.toLocaleString('en-US')}
                </p>
              </div>
              <div>
                <p className="text-[#B89FD4]">Dark Elixir</p>
                <p className="font-extrabold text-[#A78BFA]">
                  {attack.resources.darkElixir.toLocaleString('en-US')}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3 space-y-1.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#FFC247]">Strategy Used</p>
              <span className="rounded-md border border-[#49B77A]/40 bg-[#49B77A]/15 px-2 py-0.5 text-[10.5px] font-extrabold text-[#7AE0A6]">
                {attack.strategyUsed.successLevel}
              </span>
            </div>
            <p className="text-sm font-extrabold text-[#F8F1FF]">
              {attack.strategyUsed.name}
            </p>
            <p className="text-[11px] text-[#D3C0E6]">
              Execution Time: {attack.strategyUsed.executionTime} · Army Cost: {attack.strategyUsed.armyCost} · Spells: {attack.strategyUsed.spells.join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* Full Replay Modal */}
      <Modal
        open={replayModalOpen}
        onOpenChange={setReplayModalOpen}
        title={`Full Replay: ${attack.opponentName} (TH ${attack.townHallLevel})`}
        description="Simulated attack replay preview using stored strategic coordinates and agent timelines."
        footer={
          <Button variant="gold" onClick={() => setReplayModalOpen(false)}>
            Close Replay
          </Button>
        }
      >
        <div className="space-y-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#FFC247]/55 bg-[#12051E] flex items-center justify-center">
            <img src={attack.thumbnailUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-85" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,50,212,0.3)_0%,rgba(25,13,41,0.9)_100%)]" />
            <div className="relative z-10 text-center space-y-2">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFC247] text-[#190D29] shadow-2xl animate-pulse">
                <Play className="h-8 w-8 fill-current ml-1" aria-hidden="true" />
              </div>
              <p className="font-display text-lg text-[#FFC247]">Replay Simulation Active</p>
              <p className="text-xs text-[#D3C0E6]">3-Star Victory · {attack.strategyUsed.name}</p>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  );
}
