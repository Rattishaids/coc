import { ChevronDown } from 'lucide-react';
import {
  CONSTRAINT_OPTIONS,
  GOAL_OPTIONS,
  STRATEGY_OPTIONS,
} from '@/features/battle/data/battle.mock';
import type {
  AttackPreferencesState,
  BattleConstraintOption,
  BattleGoalOption,
  BattleStrategyOption,
} from '@/features/battle/types/battle';

export interface AttackPreferencesProps {
  preferences: AttackPreferencesState;
  onChangePreference: <K extends keyof AttackPreferencesState>(
    key: K,
    value: AttackPreferencesState[K]
  ) => void;
}

export function AttackPreferences({
  preferences,
  onChangePreference,
}: AttackPreferencesProps) {
  return (
    <section aria-label="Attack Preferences" className="space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#D93DF2] to-[#9822B8] text-xs font-extrabold text-[#F8F1FF] shadow-[0_0_10px_rgba(216,61,242,0.5)]">
          3
        </span>
        <h2 className="text-sm font-bold text-[#F8F1FF] tracking-tight">
          Attack Preferences
        </h2>
      </div>

      <div className="space-y-2">
        {/* Strategy */}
        <div className="grid grid-cols-[74px_1fr] items-center gap-2">
          <label
            htmlFor="battle-pref-strategy"
            className="text-xs font-medium text-[#D3C0E6]"
          >
            Strategy
          </label>
          <div className="relative">
            <select
              id="battle-pref-strategy"
              value={preferences.strategy}
              onChange={(e) =>
                onChangePreference('strategy', e.target.value as BattleStrategyOption)
              }
              className="w-full appearance-none rounded-lg border border-[#B832D4]/45 bg-[#1B092B]/90 py-1.5 pl-2.5 pr-7 text-xs font-semibold text-[#F8F1FF] transition-colors hover:border-[#F06ACB]/75 focus:border-[#FFC247] focus:outline-none cursor-pointer"
            >
              {STRATEGY_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#190D29] text-[#F8F1FF]">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D3C0E6]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Goal */}
        <div className="grid grid-cols-[74px_1fr] items-center gap-2">
          <label
            htmlFor="battle-pref-goal"
            className="text-xs font-medium text-[#D3C0E6]"
          >
            Goal
          </label>
          <div className="relative">
            <select
              id="battle-pref-goal"
              value={preferences.goal}
              onChange={(e) =>
                onChangePreference('goal', e.target.value as BattleGoalOption)
              }
              className="w-full appearance-none rounded-lg border border-[#B832D4]/45 bg-[#1B092B]/90 py-1.5 pl-2.5 pr-7 text-xs font-semibold text-[#F8F1FF] transition-colors hover:border-[#F06ACB]/75 focus:border-[#FFC247] focus:outline-none cursor-pointer"
            >
              {GOAL_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#190D29] text-[#F8F1FF]">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D3C0E6]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Constraints */}
        <div className="grid grid-cols-[74px_1fr] items-center gap-2">
          <label
            htmlFor="battle-pref-constraints"
            className="text-xs font-medium text-[#D3C0E6]"
          >
            Constraints
          </label>
          <div className="relative">
            <select
              id="battle-pref-constraints"
              value={preferences.constraints}
              onChange={(e) =>
                onChangePreference('constraints', e.target.value as BattleConstraintOption)
              }
              className="w-full appearance-none rounded-lg border border-[#B832D4]/45 bg-[#1B092B]/90 py-1.5 pl-2.5 pr-7 text-xs font-semibold text-[#F8F1FF] transition-colors hover:border-[#F06ACB]/75 focus:border-[#FFC247] focus:outline-none cursor-pointer"
            >
              {CONSTRAINT_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#190D29] text-[#F8F1FF]">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D3C0E6]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
