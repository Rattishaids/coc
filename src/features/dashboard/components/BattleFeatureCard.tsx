import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function BattleFeatureCard() {
  return (
    <article className="group relative flex min-h-[176px] items-center justify-between gap-4 overflow-hidden rounded-2xl border-[1.5px] border-[#F06ACB]/75 bg-gradient-to-br from-[#4D1B6E]/92 via-[#2E0E45]/96 to-[#1F0931]/98 p-5 shadow-[0_0_26px_-4px_rgba(184,50,212,0.5),inset_0_1px_0_rgba(248,241,255,0.22)] transition-transform duration-150 hover:-translate-y-0.5 sm:p-6">
      {/* Subtle radial glow behind battle base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-[#B832D4]/30 blur-2xl"
      />

      <div className="relative z-10 flex items-center gap-4 sm:max-w-[66%] sm:gap-5">
        <img
          src="/images/icons/crossed-swords.webp"
          alt=""
          className="h-16 w-16 shrink-0 object-contain drop-shadow-[0_8px_16px_rgba(10,4,20,0.6)] sm:h-20 sm:w-20"
        />

        <div className="space-y-2">
          <h2 className="font-display text-2xl tracking-wide text-[#F8F1FF] leading-tight sm:text-[26px]">
            Battle Intelligence
          </h2>
          <p className="max-w-xs text-xs leading-relaxed text-[#E2D2F2] sm:text-sm">
            Analyze enemy bases, detect defenses and get the best attack strategy.
          </p>
          <div className="pt-1">
            <Button variant="gold" size="md" asChild className="rounded-xl px-5 font-bold">
              <Link to="/battle">
                <span>Start Battle Analysis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <img
        src="/images/buildings/battle-base.webp"
        alt="Enemy battle base isometric view"
        className="pointer-events-none absolute -bottom-1 right-0 z-10 hidden h-[178px] w-[220px] scale-[1.06] object-cover object-center [mask-image:radial-gradient(ellipse_at_60%_56%,black_48%,transparent_94%)] sm:block"
      />
    </article>
  );
}
