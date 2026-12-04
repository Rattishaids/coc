import { CheckCircle2, Lightbulb } from 'lucide-react';

export interface KeyTakeawaysPanelProps {
  takeaways: string[];
}

export function KeyTakeawaysPanel({ takeaways }: KeyTakeawaysPanelProps) {
  return (
    <section
      aria-label="Key Takeaways & Future Suggestions"
      className="flex h-full flex-col rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Lightbulb className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Key Takeaways & Future Suggestions
        </h2>
      </div>

      <div className="space-y-2.5">
        {takeaways.map((tip, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2.5 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#49B77A] mt-0.5" aria-hidden="true" />
            <p className="text-xs text-[#F8F1FF] leading-snug">{tip}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
