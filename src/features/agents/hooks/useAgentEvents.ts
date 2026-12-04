import * as React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { AGENT_COLLABORATION_QUERY_KEY } from '@/features/agents/hooks/useAgents';
import type {
  AgentCollaborationData,
  AgentTimelineEvent,
} from '@/features/agents/types/agents';
import type { ApiEnvelope } from '@/types/api';
import { resolveApiBaseUrl } from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { eventService, type SseConnectionState } from '@/services/eventService';
import { useAppStore } from '@/store/appStore';

/**
 * Connects to the EventStreamClient SSE endpoint only when live backend mode is configured.
 * In mock mode, keeps connection state idle and never simulates fake live AI streaming.
 */
export function useAgentEvents(enabled: boolean = true) {
  const queryClient = useQueryClient();
  const useMockData = useAppStore((s) => s.useMockData);
  const hasLiveBackend = !useMockData && resolveApiBaseUrl().length > 0;
  const [sseState, setSseState] = React.useState<SseConnectionState>('disconnected');

  React.useEffect(() => {
    if (!enabled || !hasLiveBackend) {
      setSseState('disconnected');
      return;
    }

    const unsubscribe = eventService.connect<AgentTimelineEvent>({
      endpointPath: API_ENDPOINTS.agents.eventsStream,
      eventNames: ['agent_event', 'decision_update'],
      onStateChange: setSseState,
      onMessage: (message) => {
        if (!message.data) return;
        queryClient.setQueryData<ApiEnvelope<AgentCollaborationData> | undefined>(
          AGENT_COLLABORATION_QUERY_KEY,
          (prev) => {
            if (!prev?.data) return prev;
            const exists = prev.data.timelineEvents.some(
              (e) => e.id === message.data.id
            );
            if (exists) return prev;
            return {
              ...prev,
              data: {
                ...prev.data,
                timelineEvents: [
                  { ...message.data, isNew: true },
                  ...prev.data.timelineEvents,
                ],
                updatedAt: message.receivedAt,
              },
            };
          }
        );
      },
    });

    return () => {
      unsubscribe();
    };
  }, [enabled, hasLiveBackend, queryClient]);

  return {
    sseState,
    isLiveStream: hasLiveBackend,
  };
}
