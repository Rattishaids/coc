import { RouteFoundationShell } from '@/components/shared/RouteFoundationShell';

export function HistoryPage() {
  return (
    <RouteFoundationShell
      routePath="/history"
      eyebrow="STRATEGIC CHRONICLE · ARCHIVE"
      character="emblem"
      placeholderSummary="Dedicated workspace for reviewing approved battle blueprints, village plans, Critic sign-offs, and historical outcomes."
      nextSuggestedPath="/settings"
      nextSuggestedLabel="Go to Rules & Settings"
    />
  );
}
