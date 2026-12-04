import * as React from 'react';
import { AlertTriangle, CheckCircle2, Info, RotateCcw, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export interface SettingsFooterProps {
  onReset: () => void;
  onSave: () => void;
}

export function SettingsFooter({ onReset, onSave }: SettingsFooterProps) {
  const [resetModalOpen, setResetModalOpen] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const handleSaveClick = () => {
    onSave();
    setToastMessage('Settings saved successfully!');
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleResetConfirm = () => {
    onReset();
    setResetModalOpen(false);
    setToastMessage('Settings reset to default values.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <>
      <div className="flex flex-col gap-3 rounded-2xl border border-[#B832D4]/55 bg-gradient-to-r from-[#34124C]/95 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] lg:flex-row lg:items-center lg:justify-between">
        {/* Information Note */}
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFC247]/20 text-[#FFC247]">
            <Info className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium text-[#E2D2F2] leading-relaxed">
            These settings help CLANVYRE make better decisions while keeping your strategy safe and under your control.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="purple"
            onClick={() => setResetModalOpen(true)}
            className="inline-flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
            <span>Reset to Default</span>
          </Button>

          <Button
            variant="gold"
            onClick={handleSaveClick}
            className="inline-flex items-center gap-2"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>Save Settings</span>
          </Button>
        </div>
      </div>

      {/* Success Toast Notification */}
      {toastMessage ? (
        <aside
          role="status"
          aria-label="Success Notification"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border border-[#49B77A]/60 bg-[#1D092E]/95 px-4 py-3 text-xs font-bold text-[#7AE0A6] shadow-2xl backdrop-blur-md animate-bounce"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#49B77A]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </aside>
      ) : null}

      {/* Reset Confirmation Modal */}
      <Modal
        open={resetModalOpen}
        onOpenChange={setResetModalOpen}
        title="Reset Settings to Default"
        description="Are you sure you want to restore all default rule configurations and AI preferences?"
        footer={
          <>
            <Button variant="purple" onClick={() => setResetModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="gold" onClick={handleResetConfirm}>
              Confirm Reset
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-2.5 rounded-xl border border-[#FFC247]/50 bg-[#FFC247]/15 p-3 text-[#FFE28A]">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-[#FFC247]" aria-hidden="true" />
            <p>
              This action will reset your strategy preferences, upgrade priorities, war protection schedules, resource reserves, spending limits, and agent permissions back to initial factory standards.
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}
