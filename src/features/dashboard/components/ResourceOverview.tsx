import type { DashboardResourceItem } from '@/features/dashboard/types/dashboard';

export interface ResourceOverviewProps {
  resources: DashboardResourceItem[];
}

export function ResourceOverview({ resources }: ResourceOverviewProps) {
  return (
    <section
      aria-label="Village Resources"
      className="grid h-full w-full grid-cols-2 gap-4 rounded-2xl border border-[#B832D4]/40 bg-gradient-to-br from-[#34124C]/92 to-[#230B35]/96 px-5 py-4 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.75)] sm:grid-cols-4 sm:items-center"
    >
      {resources.map((res) => (
        <div key={res.id} className="flex items-center gap-3 min-w-0">
          <img
            src={res.iconUrl}
            alt={res.label}
            className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(10,4,20,0.65)]"
          />
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#D3C0E6] truncate">{res.label}</p>
            <p className="text-base font-extrabold tabular-nums text-[#F8F1FF] sm:text-lg leading-tight">
              {res.amount.toLocaleString('en-US')}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
