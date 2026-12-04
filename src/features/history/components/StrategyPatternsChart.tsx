import { Layers } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import type { StrategyDistributionItem } from '@/features/history/types/history';

export interface StrategyPatternsChartProps {
  distribution: StrategyDistributionItem[];
  totalAttacks: number;
}

export function StrategyPatternsChart({ distribution, totalAttacks }: StrategyPatternsChartProps) {
  return (
    <section
      aria-label="Strategy Patterns (Learned)"
      className="flex h-full flex-col rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Layers className="h-5 w-5 text-[#F06ACB]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Strategy Patterns (Learned)
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 items-center">
        {/* Donut Chart */}
        <div className="relative h-48 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distribution}
                dataKey="percentage"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={76}
                paddingAngle={3}
                stroke="none"
              >
                {distribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: '#190D29',
                  borderColor: '#B832D4',
                  borderRadius: '12px',
                  color: '#F8F1FF',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="font-display text-xl text-[#F8F1FF]">{totalAttacks}</p>
            <p className="text-[10px] font-bold text-[#D3C0E6] uppercase tracking-wider">Attacks</p>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-2">
          {distribution.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="h-3 w-3 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-semibold text-[#F8F1FF] truncate">{item.name}</span>
              </div>
              <span className="font-extrabold tabular-nums text-[#FFC247] shrink-0">
                {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
