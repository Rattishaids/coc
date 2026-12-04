import * as React from 'react';
import { AlertTriangle, Info, Pause, Play, Square } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { validateRaidEndConfirmation } from '@/features/raid/utils/raidUtils';

export interface RaidBottomControlsProps {
  isGuidancePaused: boolean;
  onTogglePauseGuidance: () => void;
  onEndRaid: () => void;
}

export function RaidBottomControls({
  isGuidancePaused,
  onTogglePauseGuidance,
  onEndRaid,
}: RaidBottomControlsProps) {
  const [endModalOpen, setEndModalOpen] = React.useState(false);
  const [confirmInput, setConfirmInput] = React.useState('');

  const handleConfirmEnd = () => {
    if (!validateRaidEndConfirmation(confirmInput)) return;
    onEndRaid();
    setEndModalOpen(false);
    setConfirmInput('');
  };

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#B832D4]/55 bg-gradient-to-r from-[#34124C]/95 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] lg:flex-row lg:items-center lg:justify-between">
      {/* Information Disclaimer */}
      <div className="flex items-start gap-3 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFC247]/20 text-[#FFC247]">
          <Info className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-xs font-medium text-[#E2D2F2] leading-relaxed">
          This is an AI-assisted replay guidance interface. It provides strategic suggestions and is not an automated gameplay bot.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <Button
          variant="purple"
          onClick={onTogglePauseGuidance}
          className="inline-flex items-center gap-2"
        >
          {isGuidancePaused ? (
            <>
              <Play className="h-4 w-4 text-[#49B77A]" aria-hidden="true" />
              <span>Resume Guidance</span>
            </>
          ) : (
            <>
              <Pause className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
              <span>Pause Guidance</span>
            </>
          )}
        </Button>

        <Button
          variant={isGuidancePaused ? 'gold' : 'purple'}
          onClick={onTogglePauseGuidance}
          className="inline-flex items-center gap-2"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          <span>Resume</span>
        </Button>

        <Button
          variant="destructive"
          onClick={() => {
            setConfirmInput('');
            setEndModalOpen(true);
          }}
          className="inline-flex items-center gap-2 bg-[#E45C55] hover:bg-[#D44C45] text-[#F8F1FF]"
        >
          <Square className="h-4 w-4" aria-hidden="true" />
          <span>End Raid</span>
        </Button>
      </div>

      {/* End Raid Confirmation Modal */}
      <Modal
        open={endModalOpen}
        onOpenChange={setEndModalOpen}
        title="End Raid Session Confirmation"
        description="Type 'end raid' below to confirm terminating the current active raid guidance session."
        footer={
          <>
            <Button variant="purple" onClick={() => setEndModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={!validateRaidEndConfirmation(confirmInput)}
              onClick={handleConfirmEnd}
              className="bg-[#E45C55] hover:bg-[#D44C45] text-[#F8F1FF]"
            >
              Confirm End Raid
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-2.5 rounded-xl border border-[#E45C55]/50 bg-[#E45C55]/15 p-3 text-[#F69893]">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-[#E45C55]" aria-hidden="true" />
            <p>
              Ending the raid session will archive the current replay timeline and return you to the War Room dashboard.
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="confirm-end-input" className="block font-bold text-[#FFC247]">
              Type <span className="text-[#F8F1FF] underline">end raid</span> to confirm:
            </label>
            <input
              id="confirm-end-input"
              type="text"
              value={confirmInput}
              onChange={(e) => setConfirmInput(e.target.value)}
              placeholder="end raid"
              className="w-full rounded-xl border border-[#B832D4]/55 bg-[#1B092B] px-3 py-2 text-xs font-semibold text-[#F8F1FF] focus:border-[#FFC247] focus:outline-none"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
