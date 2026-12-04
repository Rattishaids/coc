import * as React from 'react';
import type {
  AgentCollaborationTabId,
  AgentId,
} from '@/features/agents/types/agents';

export function useAgentWorkflow() {
  const [activeTab, setActiveTab] =
    React.useState<AgentCollaborationTabId>('collaboration');
  const [selectedWorkflowAgentId, setSelectedWorkflowAgentId] =
    React.useState<AgentId>('scout');
  const [expandedAgentIds, setExpandedAgentIds] = React.useState<AgentId[]>([]);
  const [timelineAgentFilter, setTimelineAgentFilter] = React.useState<
    'all' | AgentId
  >('all');
  const [expandedEventIds, setExpandedEventIds] = React.useState<string[]>([]);
  const [expandedDiscussionIds, setExpandedDiscussionIds] = React.useState<
    string[]
  >([]);
  const [expandedCheckIds, setExpandedCheckIds] = React.useState<string[]>([]);
  const [reportModalOpen, setReportModalOpen] = React.useState(false);

  const toggleAgentExpand = (id: AgentId) => {
    setExpandedAgentIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleEventExpand = (id: string) => {
    setExpandedEventIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleDiscussionExpand = (id: string) => {
    setExpandedDiscussionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCheckExpand = (id: string) => {
    setExpandedCheckIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return {
    activeTab,
    setActiveTab,
    selectedWorkflowAgentId,
    setSelectedWorkflowAgentId,
    expandedAgentIds,
    toggleAgentExpand,
    timelineAgentFilter,
    setTimelineAgentFilter,
    expandedEventIds,
    toggleEventExpand,
    expandedDiscussionIds,
    toggleDiscussionExpand,
    expandedCheckIds,
    toggleCheckExpand,
    reportModalOpen,
    setReportModalOpen,
  };
}
