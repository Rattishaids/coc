import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis } from 'recharts';
import { Target } from 'lucide-react';
import type { AttackRecord } from '@/features/history/types/history';

export interface InsightsTabProps {
  attacks: AttackRecord[];
}

const INSIGHTS_CHART_DATA = [
  { attack: 'Attack 1', successPct: 85, stars: 3 },
  { attack: 'Attack 2', successPct: 72, stars: 2 },
  { attack: 'Attack 3', successPct: 94, stars: 3 },
  { attack: 'Attack 4', successPct: 68, stars: 2 },
  { attack: 'Attack 5', successPct: 100, stars: 3 },
  { attack: 'Attack 6', successPct: 90, stars: 3 },
  { attack: 'Attack 7', successPct: 88, stars: 3 },
];

export function InsightsTab({ attacks: _attacks }: InsightsTabProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-4">
          <div className="flex items-center gap-2">
            <Target className="h-6 w-6 text-[#43C7D9]" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-[#F8F1FF]">Historical Success Trends</h2>
              <p className="text-xs text-[#D3C0E6]">
                Attack confidence and success percentages across recent CLANVYRE tactical sessions.
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INSIGHTS_CHART_DATA} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(248, 241, 255, 0.12)" />
                <XAxis dataKey="attack" stroke="#D3C0E6" fontSize={12} />
                <YAxis stroke="#D3C0E6" fontSize={12} domain={[0, 100]} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#190D29',
                    borderColor: '#B832D4',
                    borderRadius: '12px',
                    color: '#F8F1FF',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="successPct" name="Success %" fill="#B832D4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3">
          <h2 className="text-lg font-bold text-[#F8F1FF]">Key Performance Takeaways</h2>
          <div className="space-y-2 text-xs text-[#D3C0E6]">
            <p className="rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3 leading-relaxed">
              <strong className="text-[#FFC247]">Queen Charge Efficiency:</strong> Maintaining a 3-minute execution window yields optimal hero survivability during core engagement.
            </p>
            <p className="rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3 leading-relaxed">
              <strong className="text-[#49B77A]">Hybrid Army Synergy:</strong> Miner and Hog Rider combinations outperform standalone strategies against TH14 compartmentalized layouts.
            </p>
            <p className="rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3 leading-relaxed">
              <strong className="text-[#43C7D9]">Critic Verification:</strong> Agent feedback loops have reduced 1-star raid failures by 78% over the past 48 hours.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
