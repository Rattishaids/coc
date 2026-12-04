import { RouteFoundationShell } from '@/components/shared/RouteFoundationShell';

export function RaidPage() {
  return (
    <RouteFoundationShell
      routePath="/raid"
      eyebrow="LEVEL 2 HUMAN-ASSISTED EXECUTION"
      character="archerQueen"
      placeholderSummary="Dedicated workspace for human-in-the-loop Live Raid phase checklists and timing guidance. Never executes automated gameplay."
      nextSuggestedPath="/history"
      nextSuggestedLabel="Go to History & Memory"
    />
  );
}
