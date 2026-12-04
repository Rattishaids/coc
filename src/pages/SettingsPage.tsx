import * as React from 'react';
import { SettingsPageHeader } from '@/features/settings/components/SettingsPageHeader';
import { AttackStrategyPreferences } from '@/features/settings/components/AttackStrategyPreferences';
import { WarProtectionRules } from '@/features/settings/components/WarProtectionRules';
import { UpgradePrioritiesPanel } from '@/features/settings/components/UpgradePrioritiesPanel';
import { ResourceReserveSettings } from '@/features/settings/components/ResourceReserveSettings';
import { AiSpendingLimits } from '@/features/settings/components/AiSpendingLimits';
import { HumanApprovalRequirements } from '@/features/settings/components/HumanApprovalRequirements';
import { AgentPermissionsPanel } from '@/features/settings/components/AgentPermissionsPanel';
import { SettingsFooter } from '@/features/settings/components/SettingsFooter';
import { INITIAL_SETTINGS_DATA } from '@/features/settings/data/settings.mock';
import type {
  AiSpendingLimitsConfig,
  HumanApprovalConfig,
  ResourceReserveConfig,
  SettingsTabId,
  WarSettingsConfig,
} from '@/features/settings/types/settings';
import { reorderUpgradePriorities } from '@/features/settings/utils/settingsUtils';

export function SettingsPage() {
  const [activeTab, setActiveTab] = React.useState<SettingsTabId>('Attack Strategy');
  const [settings, setSettings] = React.useState(INITIAL_SETTINGS_DATA);

  const handleSelectStrategy = (preferredStrategyId: string) => {
    setSettings((prev) => ({ ...prev, preferredStrategyId }));
  };

  const handleWarProtectionChange = (patch: Partial<WarSettingsConfig>) => {
    setSettings((prev) => ({
      ...prev,
      warProtection: { ...prev.warProtection, ...patch },
    }));
  };

  const handleReorderPriorities = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const reordered = reorderUpgradePriorities(settings.upgradePriorities, index, targetIndex);
    const updated = reordered.map((item, idx) => ({ ...item, order: idx + 1 }));
    setSettings((prev) => ({ ...prev, upgradePriorities: updated }));
  };

  const handleResourceReservesChange = (patch: Partial<ResourceReserveConfig>) => {
    setSettings((prev) => ({
      ...prev,
      resourceReserves: { ...prev.resourceReserves, ...patch },
    }));
  };

  const handleSpendingLimitsChange = (patch: Partial<AiSpendingLimitsConfig>) => {
    setSettings((prev) => ({
      ...prev,
      spendingLimits: { ...prev.spendingLimits, ...patch },
    }));
  };

  const handleHumanApprovalChange = (patch: Partial<HumanApprovalConfig>) => {
    setSettings((prev) => ({
      ...prev,
      humanApproval: { ...prev.humanApproval, ...patch },
    }));
  };

  const handleToggleAgent = (agentId: string) => {
    setSettings((prev) => ({
      ...prev,
      agents: prev.agents.map((ag) => (ag.id === agentId ? { ...ag, enabled: !ag.enabled } : ag)),
    }));
  };

  const handleReset = () => {
    setSettings(INITIAL_SETTINGS_DATA);
  };

  const handleSave = () => {
    // Persists settings to localStorage or state
    localStorage.setItem('clanvyre_game_settings', JSON.stringify(settings));
  };

  return (
    <div className="min-h-screen bg-[#190D29] text-[#F8F1FF]">
      <SettingsPageHeader activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:pl-[132px] space-y-4">
        {activeTab === 'Attack Strategy' ? (
          <>
            {/* Top Grid: Attack Strategy Preferences & War Protection Rules */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
              <AttackStrategyPreferences
                strategies={settings.strategies}
                preferredId={settings.preferredStrategyId}
                onSelectStrategy={handleSelectStrategy}
              />
              <WarProtectionRules
                config={settings.warProtection}
                onChange={handleWarProtectionChange}
              />
            </div>

            {/* Middle Grid: Upgrade Priorities, Resource Reserves, AI Spending Limits */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <UpgradePrioritiesPanel
                priorities={settings.upgradePriorities}
                onReorder={handleReorderPriorities}
              />
              <ResourceReserveSettings
                reserves={settings.resourceReserves}
                onChange={handleResourceReservesChange}
              />
              <AiSpendingLimits
                limits={settings.spendingLimits}
                onChange={handleSpendingLimitsChange}
              />
            </div>

            {/* Lower Grid: Human Approval Requirements & Agent Permissions */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)]">
              <HumanApprovalRequirements
                config={settings.humanApproval}
                onChange={handleHumanApprovalChange}
              />
              <AgentPermissionsPanel
                agents={settings.agents}
                onToggleAgent={handleToggleAgent}
              />
            </div>
          </>
        ) : activeTab === 'Upgrade Priorities' ? (
          <div className="max-w-xl mx-auto">
            <UpgradePrioritiesPanel
              priorities={settings.upgradePriorities}
              onReorder={handleReorderPriorities}
            />
          </div>
        ) : activeTab === 'War Rules' ? (
          <div className="space-y-4">
            <WarProtectionRules
              config={settings.warProtection}
              onChange={handleWarProtectionChange}
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <ResourceReserveSettings
                reserves={settings.resourceReserves}
                onChange={handleResourceReservesChange}
              />
              <AiSpendingLimits
                limits={settings.spendingLimits}
                onChange={handleSpendingLimitsChange}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <HumanApprovalRequirements
              config={settings.humanApproval}
              onChange={handleHumanApprovalChange}
            />
            <AgentPermissionsPanel
              agents={settings.agents}
              onToggleAgent={handleToggleAgent}
            />
          </div>
        )}

        {/* Footer Actions & Disclaimer */}
        <SettingsFooter onReset={handleReset} onSave={handleSave} />
      </main>
    </div>
  );
}

export default SettingsPage;
