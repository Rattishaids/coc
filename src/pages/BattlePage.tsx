import { RouteFoundationShell } from '@/components/shared/RouteFoundationShell';

export function BattlePage() {
  return (
    <RouteFoundationShell
      routePath="/battle"
      eyebrow="TACTICAL SCOUTING · BATTLE MODE"
      character="archerQueen"
      placeholderSummary="Dedicated workspace for enemy base scouting, React Konva tactical entry overlays, troop composition recommendations, and Critic verification."
      nextSuggestedPath="/village"
      nextSuggestedLabel="Go to Village Intelligence"
    />
  );
}
