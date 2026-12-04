import * as React from 'react';
import { ArrowRight, GitBranch, PauseCircle, XCircle } from 'lucide-react';
import type { DecisionFlowNode } from '@/features/agents/types/agents';
import { getAgentStatusBadgeStyle } from '@/features/agents/utils/agentWorkflow';
import { cn } from '@/utils/cn';

export interface DecisionFlowPanelProps {
  nodes: DecisionFlowNode[];
  workflowPaused: boolean;
}

export function DecisionFlowPanel({
  nodes,
  workflowPaused,
}: DecisionFlowPanelProps) {
  const [selectedNodeId, setSelectedNodeId] = React.useState<string>(
    nodes[1]?.id ?? nodes[0]?.id ?? ''
  );

  const selectedNode =
    nodes.find((node) => node.id === selectedNodeId) ?? nodes[0] ?? null;
  const selectedStyle = selectedNode
    ? getAgentStatusBadgeStyle(selectedNode.status)
    : null;

  return (
    <section
      id="agent-panel-decision-flow"
      role="tabpanel"
      aria-labelledby="agent-tab-decision-flow"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GitBranch className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-[#F8F1FF]">
              End-to-End Decision Flow Graph
            </h2>
            <p className="text-xs text-[#D3C0E6]">
              Select any stage node to inspect input/output summaries and status gates (Mock Data)
            </p>
          </div>
        </div>

        {workflowPaused ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC247]/55 bg-[#3A2715]/80 px-3 py-1 text-xs font-bold text-[#FFC247]">
            <PauseCircle className="h-4 w-4" aria-hidden="true" />
            <span>Workflow Paused</span>
          </span>
        ) : null}
      </div>

      {/* Connected Graph Nodes */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, index) => {
          const isSelected = node.id === selectedNode?.id;
          const style = getAgentStatusBadgeStyle(node.status);
          return (
            <div key={node.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                aria-pressed={isSelected}
                className={cn(
                  'flex w-full flex-col rounded-xl border p-3 text-left transition-all cursor-pointer',
                  isSelected
                    ? 'border-[#FFC247] bg-[#481B59]/85 shadow-[0_0_20px_-4px_rgba(255,194,71,0.45)]'
                    : 'border-[#B832D4]/40 bg-[#200A32]/90 hover:border-[#F06ACB]/65'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-extrabold text-[#FFC247] tabular-nums">
                    STEP {index + 1}
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold border',
                      style.bgClass,
                      style.textClass,
                      style.borderClass
                    )}
                  >
                    {node.status === 'Failed' ? (
                      <XCircle className="h-3 w-3" aria-hidden="true" />
                    ) : node.status === 'Paused' ? (
                      <PauseCircle className="h-3 w-3" aria-hidden="true" />
                    ) : null}
                    {node.status}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#F8F1FF]">
                  {node.label}
                </p>
                <p className="text-[11px] text-[#D3C0E6]">{node.subtitle}</p>
              </button>

              {index < nodes.length - 1 ? (
                <ArrowRight
                  className="hidden lg:block h-4 w-4 shrink-0 text-[#F06ACB]/75"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Selected Node Input / Output Inspector */}
      {selectedNode && selectedStyle ? (
        <div className="rounded-xl border border-[#FFC247]/45 bg-[#1B092B]/90 p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-[#FFC247]">
              Selected Node: {selectedNode.label} ({selectedNode.subtitle})
            </h3>
            <span
              className={cn(
                'rounded px-2 py-0.5 text-[10.5px] font-bold border',
                selectedStyle.bgClass,
                selectedStyle.textClass,
                selectedStyle.borderClass
              )}
            >
              {selectedNode.status}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-[#B832D4]/30 bg-[#250C3B]/80 p-2.5">
              <p className="font-bold text-[#A78BFA]">Input Summary</p>
              <p className="mt-1 text-[#E9DDF7]">{selectedNode.inputSummary}</p>
            </div>
            <div className="rounded-lg border border-[#B832D4]/30 bg-[#250C3B]/80 p-2.5">
              <p className="font-bold text-[#7AE0A6]">Output Summary</p>
              <p className="mt-1 text-[#E9DDF7]">{selectedNode.outputSummary}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
