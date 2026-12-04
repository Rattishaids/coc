import { HelpCircle, ShieldAlert, X } from 'lucide-react';
import type { HumanApprovalConfig } from '@/features/settings/types/settings';
import { validateApprovalThreshold } from '@/features/settings/utils/settingsUtils';

export interface HumanApprovalRequirementsProps {
  config: HumanApprovalConfig;
  onChange: (patch: Partial<HumanApprovalConfig>) => void;
}

export function HumanApprovalRequirements({ config, onChange }: HumanApprovalRequirementsProps) {
  return (
    <section
      aria-label="Human Approval Requirements"
      className="relative rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-4"
    >
      <button
        type="button"
        aria-label="Dismiss panel notice"
        className="absolute right-3 top-3 text-[#D3C0E6] hover:text-[#F8F1FF] cursor-pointer"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-2 pb-1">
        <ShieldAlert className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <div>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Human Approval Requirements
          </h2>
          <p className="text-xs text-[#D3C0E6]">Configure when human approval is needed</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Radio Options */}
        <div className="space-y-3">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="radio"
              name="approval-policy"
              checked={config.policy === 'always'}
              onChange={() => onChange({ policy: 'always' })}
              className="mt-0.5 h-4 w-4 border-[#B832D4] bg-[#190D29] accent-[#FFC247] cursor-pointer"
            />
            <div>
              <p className="text-xs font-bold text-[#F8F1FF]">Always require approval</p>
              <p className="text-[11px] text-[#D3C0E6]">For all major decisions</p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="radio"
              name="approval-policy"
              checked={config.policy === 'high-risk'}
              onChange={() => onChange({ policy: 'high-risk' })}
              className="mt-0.5 h-4 w-4 border-[#B832D4] bg-[#190D29] accent-[#FFC247] cursor-pointer"
            />
            <div>
              <p className="text-xs font-bold text-[#F8F1FF]">Only for high-risk actions</p>
              <p className="text-[11px] text-[#D3C0E6]">(e.g. full army deployment)</p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="radio"
              name="approval-policy"
              checked={config.policy === 'never'}
              onChange={() => onChange({ policy: 'never' })}
              className="mt-0.5 h-4 w-4 border-[#B832D4] bg-[#190D29] accent-[#FFC247] cursor-pointer"
            />
            <div>
              <p className="text-xs font-bold text-[#F8F1FF]">Never require approval</p>
              <p className="text-[11px] text-[#D3C0E6]">Let AI decide automatically</p>
            </div>
          </label>
        </div>

        {/* Approval Threshold Slider */}
        <div className="rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-[#D3C0E6]">Approval Threshold</span>
              <HelpCircle className="h-3.5 w-3.5 text-[#B89FD4]" aria-hidden="true" />
            </div>
            <span className="text-sm font-extrabold tabular-nums text-[#FFC247]">
              {config.approvalThreshold}%
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={config.approvalThreshold}
            onChange={(e) => onChange({ approvalThreshold: validateApprovalThreshold(Number(e.target.value)) })}
            aria-label="Approval Threshold"
            className="w-full h-2 appearance-none rounded-lg bg-[#2A0E42] accent-[#FFC247] cursor-pointer"
          />

          <p className="text-[11px] text-[#B89FD4]">
            Require approval for strategies with confidence below {config.approvalThreshold}%
          </p>
        </div>
      </div>
    </section>
  );
}
