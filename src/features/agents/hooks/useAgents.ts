import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { HumanApprovalAction } from '@/features/agents/types/agents';
import { agentService } from '@/services/agentService';

export const AGENT_COLLABORATION_QUERY_KEY = ['agents', 'collaboration'] as const;

export function useAgents() {
  const queryClient = useQueryClient();

  const workspaceQuery = useQuery({
    queryKey: AGENT_COLLABORATION_QUERY_KEY,
    queryFn: () => agentService.getCollaborationWorkspace(),
    staleTime: 30_000,
  });

  const decisionMutation = useMutation({
    mutationFn: async (payload: {
      action: HumanApprovalAction;
      note?: string;
    }) => {
      const current = workspaceQuery.data?.data;
      if (!current) {
        throw new Error('Agent collaboration state is not loaded yet.');
      }
      return agentService.submitHumanDecision(current, {
        runId: current.runId,
        action: payload.action,
        note: payload.note,
      });
    },
    onSuccess: (response) => {
      queryClient.setQueryData(AGENT_COLLABORATION_QUERY_KEY, response);
    },
  });

  return {
    data: workspaceQuery.data?.data ?? null,
    isMockData: workspaceQuery.data?.isMockData ?? true,
    isLoading: workspaceQuery.isLoading,
    isError: workspaceQuery.isError,
    error: workspaceQuery.error,
    refetch: workspaceQuery.refetch,
    submitDecision: decisionMutation.mutateAsync,
    isSubmittingDecision: decisionMutation.isPending,
  };
}
