import * as React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { BuilderCard } from '@/features/village/components/BuilderCard';
import type {
  VillageBuilderSlot,
  VillageUpgradeItem,
} from '@/features/village/types/village';
import { validateBuilderAssignment } from '@/features/village/utils/villageMetrics';

export interface BuilderAllocationPanelProps {
  builders: VillageBuilderSlot[];
  upgrades: VillageUpgradeItem[];
  onAssignBuilder: (payload: {
    builderId: string;
    upgradeId: string | null;
  }) => Promise<unknown>;
  isUpdating: boolean;
}

export function BuilderAllocationPanel({
  builders,
  upgrades,
  onAssignBuilder,
  isUpdating,
}: BuilderAllocationPanelProps) {
  const [selectedBuilderId, setSelectedBuilderId] = React.useState<string | null>(null);
  const [candidateUpgradeId, setCandidateUpgradeId] = React.useState<string>('');
  const [confirmMode, setConfirmMode] = React.useState(false);

  const selectedBuilder = React.useMemo(
    () => builders.find((b) => b.id === selectedBuilderId) ?? null,
    [builders, selectedBuilderId]
  );

  const openBuilderModal = (builder: VillageBuilderSlot) => {
    setSelectedBuilderId(builder.id);
    setConfirmMode(false);
    const firstUnassigned = upgrades.find((u) => !u.assignedBuilderId);
    setCandidateUpgradeId(builder.assignedUpgradeId ?? firstUnassigned?.id ?? '');
  };

  const closeModal = () => {
    setSelectedBuilderId(null);
    setConfirmMode(false);
  };

  const validation = React.useMemo(() => {
    if (!selectedBuilder) return { valid: true };
    return validateBuilderAssignment(
      builders,
      upgrades,
      selectedBuilder.id,
      candidateUpgradeId || null
    );
  }, [builders, candidateUpgradeId, selectedBuilder, upgrades]);

  const handleConfirmApply = async () => {
    if (!selectedBuilder || !validation.valid) return;
    await onAssignBuilder({
      builderId: selectedBuilder.id,
      upgradeId: candidateUpgradeId || null,
    });
    closeModal();
  };

  const selectedUpgradeObj = upgrades.find((u) => u.id === candidateUpgradeId);

  return (
    <section
      aria-label="Builder Allocation"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5">
        <div className="flex items-center gap-2">
          <img
            src="/images/resources/builder.png"
            alt=""
            className="h-6 w-6 shrink-0 object-contain"
          />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Builder Allocation
          </h2>
        </div>

        <span className="text-[11px] font-medium text-[#B89FD4]">
          Select to assign
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {builders.map((builder) => (
          <BuilderCard
            key={builder.id}
            builder={builder}
            selected={selectedBuilderId === builder.id}
            onSelect={() => openBuilderModal(builder)}
          />
        ))}
      </div>

      {/* Builder Assignment & Confirmation Modal */}
      <Modal
        open={Boolean(selectedBuilder)}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
        title={
          selectedBuilder
            ? `${selectedBuilder.name} — Planning Assignment`
            : 'Builder Planning'
        }
        description="Assign an upgrade or release this builder in your CLANVYRE plan. Planning controls do not modify the live game directly."
        footer={
          selectedBuilder ? (
            <>
              <Button variant="purple" onClick={closeModal}>
                Cancel
              </Button>
              {!confirmMode ? (
                <Button
                  variant="gold"
                  disabled={!validation.valid || isUpdating}
                  onClick={() => setConfirmMode(true)}
                >
                  Review Assignment
                </Button>
              ) : (
                <Button
                  variant="gold"
                  disabled={!validation.valid || isUpdating}
                  onClick={handleConfirmApply}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm Assignment</span>
                </Button>
              )}
            </>
          ) : null
        }
      >
        {selectedBuilder ? (
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-3 rounded-xl border border-[#B832D4]/35 bg-[#1B092B]/80 p-3">
              <img
                src={selectedBuilder.portraitUrl}
                alt={selectedBuilder.name}
                className="h-11 w-11 rounded-lg border border-[#FFC247]/50 object-cover"
              />
              <div>
                <p className="font-bold text-[#F8F1FF]">
                  {selectedBuilder.name} · Current Status: {selectedBuilder.status}
                </p>
                <p className="text-[#D3C0E6]">
                  {selectedBuilder.assignedName
                    ? `Currently assigned: ${selectedBuilder.assignedName} (${selectedBuilder.remainingLabel})`
                    : 'Currently idle and ready for upgrade assignment.'}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="builder-upgrade-select"
                className="block font-bold text-[#FFC247]"
              >
                Select Planned Upgrade (or Release Builder)
              </label>
              <select
                id="builder-upgrade-select"
                value={candidateUpgradeId}
                onChange={(e) => {
                  setCandidateUpgradeId(e.target.value);
                  setConfirmMode(false);
                }}
                className="w-full rounded-xl border border-[#B832D4]/55 bg-[#1B092B] px-3 py-2 text-xs font-semibold text-[#F8F1FF] focus:border-[#FFC247] focus:outline-none"
              >
                <option value="">Release Builder (Set Available)</option>
                {upgrades.map((u) => {
                  const owner = builders.find(
                    (b) => b.status === 'Busy' && b.assignedUpgradeId === u.id && b.id !== selectedBuilder.id
                  );
                  return (
                    <option key={u.id} value={u.id}>
                      {u.name} (Lv. {u.currentLevel} → {u.targetLevel} · {u.durationLabel})
                      {owner ? ` [Assigned: ${owner.name}]` : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            {!validation.valid && validation.reason ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-[#E45C55]/60 bg-[#E45C55]/15 p-2.5 text-[#F69893]"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{validation.reason}</span>
              </div>
            ) : confirmMode ? (
              <div
                role="status"
                className="rounded-xl border border-[#FFC247]/55 bg-[#3A2715]/70 p-2.5 text-[#FFE28A]"
              >
                {selectedUpgradeObj
                  ? `Confirm assigning ${selectedBuilder.name} to ${selectedUpgradeObj.name} (${selectedUpgradeObj.durationLabel})?`
                  : `Confirm releasing ${selectedBuilder.name} to Available status?`}
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
