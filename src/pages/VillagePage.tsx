import { RouteFoundationShell } from '@/components/shared/RouteFoundationShell';

export function VillagePage() {
  return (
    <RouteFoundationShell
      routePath="/village"
      eyebrow="PROGRESSION PLANNING · VILLAGE MODE"
      character="commander"
      placeholderSummary="Dedicated workspace for Town Hall progression analytics, builder queue optimization, and upgrade priority blueprints."
      nextSuggestedPath="/agents"
      nextSuggestedLabel="Go to Agent Collaboration"
    />
  );
}
