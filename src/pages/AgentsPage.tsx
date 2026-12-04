import { RouteFoundationShell } from '@/components/shared/RouteFoundationShell';

export function AgentsPage() {
  return (
    <RouteFoundationShell
      routePath="/agents"
      eyebrow="PS-AI-03 · AUTONOMOUS PROBLEM-SOLVERS"
      character="emblem"
      placeholderSummary="Dedicated workspace for observing Base Scout, War Strategist, Village Architect, and Tactical Critic collaboration and SSE reasoning streams."
      nextSuggestedPath="/raid"
      nextSuggestedLabel="Go to Live Raid"
    />
  );
}
