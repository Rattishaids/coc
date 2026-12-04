import { Link } from 'react-router-dom';
import { ArrowRight, Loader2, RotateCcw, Swords } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/ErrorState';
import { Modal } from '@/components/ui/Modal';
import { AgentAnalysisPanel } from '@/features/battle/components/AgentAnalysisPanel';
import { ArmyConfiguration } from '@/features/battle/components/ArmyConfiguration';
import { AttackBlueprint } from '@/features/battle/components/AttackBlueprint';
import { AttackPreferences } from '@/features/battle/components/AttackPreferences';
import { BattlefieldCanvas } from '@/features/battle/components/BattlefieldCanvas';
import { BattlePageHeader } from '@/features/battle/components/BattlePageHeader';
import { EnemyBaseUpload } from '@/features/battle/components/EnemyBaseUpload';
import { FinalRecommendationCard } from '@/features/battle/components/FinalRecommendationCard';
import { useBattleAnalysis } from '@/features/battle/hooks/useBattleAnalysis';
import { cn } from '@/utils/cn';

export function BattlePage() {
  const {
    workflowStage,
    uploadedBase,
    uploadError,
    troops,
    armyError,
    preferences,
    analysisResult,
    isAnalyzing,
    analysisError,
    actionFeedback,
    zoom,
    pan,
    setPan,
    layers,
    selectedBuildingId,
    setSelectedBuildingId,
    hoveredBuildingId,
    setHoveredBuildingId,
    activeBuilding,
    selectedPhaseId,
    expandedAgentIds,
    planModalOpen,
    setPlanModalOpen,
    approvalEnabled,
    handleFileUpload,
    removeBaseImage,
    loadDemoBaseImage,
    updateTroopQuantity,
    updatePreference,
    startAnalysis,
    toggleAgentExpanded,
    toggleLayer,
    zoomIn,
    zoomOut,
    resetCanvasView,
    selectPhase,
    handleRecommendationDecision,
  } = useBattleAnalysis();

  return (
    <div className="pb-4">
      {/* Page 02 Hero Header with 4-Stage Workflow Stepper */}
      <BattlePageHeader currentStage={workflowStage} />

      <div className="relative z-20 mx-auto -mt-2.5 max-w-[1440px] space-y-2.5 px-4 sm:px-6 lg:px-7">
        {/* Inline Error or Action Feedback Strip */}
        {analysisError ? (
          <ErrorState
            title="Battle Analysis Failed"
            description={analysisError}
            onRetry={() => startAnalysis()}
            className="py-5"
          />
        ) : actionFeedback ? (
          <div
            role="status"
            className={cn(
              'flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold',
              actionFeedback.tone === 'success'
                ? 'border-[#49B77A]/50 bg-[#183828]/85 text-[#7AE0A6]'
                : actionFeedback.tone === 'warning'
                  ? 'border-[#FFC247]/50 bg-[#3B2614]/85 text-[#FFE28A]'
                  : actionFeedback.tone === 'critical'
                    ? 'border-[#E45C55]/50 bg-[#3D1620]/85 text-[#F69893]'
                    : 'border-[#B832D4]/45 bg-[#2A0E42]/85 text-[#E2D2F2]'
            )}
          >
            <span>{actionFeedback.message}</span>
            {workflowStage === 'review' ? (
              <button
                type="button"
                onClick={() => startAnalysis()}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FFC247] hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Re-run Analysis
              </button>
            ) : null}
          </div>
        ) : null}

        {/* Dense 3-Column Layout: Left Config | Central Konva Battlefield | Right Agents + Final Rec */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:grid-cols-[295px_minmax(0,1fr)_360px] lg:items-stretch">
          {/* Left Configuration Column */}
          <aside
            aria-label="Battle Setup Configuration"
            className="flex flex-col justify-between gap-2.5 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5 lg:col-span-4 xl:col-span-1"
          >
            <div className="space-y-2.5">
              <EnemyBaseUpload
                uploadedBase={uploadedBase}
                uploadError={uploadError}
                onFileSelected={handleFileUpload}
                onRemove={removeBaseImage}
                onLoadDemo={loadDemoBaseImage}
              />

              <div className="h-px bg-[#F8F1FF]/10" />

              <ArmyConfiguration
                troops={troops}
                armyError={armyError}
                onAdjustQuantity={updateTroopQuantity}
              />

              <div className="h-px bg-[#F8F1FF]/10" />

              <AttackPreferences
                preferences={preferences}
                onChangePreference={updatePreference}
              />
            </div>

            <div className="pt-1">
              <Button
                variant="gold"
                size="lg"
                disabled={isAnalyzing}
                onClick={() => startAnalysis()}
                className="w-full rounded-xl text-sm font-extrabold shadow-[0_6px_22px_-4px_rgba(255,194,71,0.45)]"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Analyzing Base...</span>
                  </>
                ) : (
                  <>
                    <Swords className="h-4 w-4" aria-hidden="true" />
                    <span>Start AI Analysis</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </div>
          </aside>

          {/* Center Battlefield Analysis Column (Largest Section) */}
          <div className="min-w-0 lg:col-span-8 xl:col-span-1">
            <BattlefieldCanvas
              analysis={analysisResult}
              isAnalyzing={isAnalyzing}
              zoom={zoom}
              pan={pan}
              layers={layers}
              selectedBuildingId={selectedBuildingId}
              hoveredBuildingId={hoveredBuildingId}
              activeBuilding={activeBuilding}
              onPanChange={setPan}
              onZoomIn={zoomIn}
              onZoomOut={zoomOut}
              onResetView={resetCanvasView}
              onToggleLayer={toggleLayer}
              onSelectBuilding={setSelectedBuildingId}
              onHoverBuilding={setHoveredBuildingId}
            />
          </div>

          {/* Right Agent Analysis + Final Recommendation Column */}
          <div className="flex flex-col justify-between gap-2.5 lg:col-span-12 xl:col-span-1">
            <AgentAnalysisPanel
              agents={analysisResult.agentFindings}
              expandedAgentIds={expandedAgentIds}
              onToggleExpand={toggleAgentExpanded}
            />

            <FinalRecommendationCard
              recommendation={analysisResult.recommendation}
              approvalEnabled={approvalEnabled}
              onViewAttackPlan={() => setPlanModalOpen(true)}
              onRequestRevision={() => handleRecommendationDecision('revise')}
              onApprove={() => handleRecommendationDecision('approve')}
              onReject={() => handleRecommendationDecision('reject')}
            />
          </div>
        </div>

        {/* Bottom 5-Phase Attack Blueprint */}
        <AttackBlueprint
          phases={analysisResult.phases}
          selectedPhaseId={selectedPhaseId}
          onSelectPhase={selectPhase}
        />
      </div>

      {/* View Attack Plan Modal */}
      <Modal
        open={planModalOpen}
        onOpenChange={setPlanModalOpen}
        title={`${analysisResult.recommendation.strategyName} — Attack Blueprint`}
        description="Illustrative mock war plan generated from your configuration. Human review remains required before Live Raid execution."
        className="max-w-2xl"
        footer={
          <>
            <Button variant="purple" onClick={() => setPlanModalOpen(false)}>
              Close
            </Button>
            <Button variant="gold" asChild>
              <Link to="/raid">
                <span>Open Live Raid Mode</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
      >
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#B832D4]/40 bg-[#1B092B]/80 p-3 text-center">
            <div>
              <span className="block text-[#B89FD4]">Goal</span>
              <span className="font-bold text-[#F8F1FF]">{preferences.goal}</span>
            </div>
            <div>
              <span className="block text-[#B89FD4]">Constraint</span>
              <span className="font-bold text-[#F8F1FF]">{preferences.constraints}</span>
            </div>
            <div>
              <span className="block text-[#B89FD4]">Mock Confidence</span>
              <span className="font-bold text-[#FFC247] tabular-nums">
                {analysisResult.recommendation.confidencePct}%
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-[#FFC247]">Army Summary</h4>
            <div className="flex flex-wrap gap-2">
              {troops.map((slot) => (
                <span
                  key={slot.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#B832D4]/35 bg-[#2A0E42] px-2.5 py-1 font-semibold text-[#F8F1FF]"
                >
                  <img src={slot.iconUrl} alt="" className="h-4 w-4 rounded object-cover" />
                  <span>
                    {slot.name}: x{slot.quantity}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-[#FFC247]">Execution Phases</h4>
            <ol className="space-y-1.5">
              {analysisResult.phases.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#F8F1FF]/10 bg-[#1B092B]/70 px-3 py-2"
                >
                  <div>
                    <span className="font-bold text-[#F8F1FF]">
                      Phase {p.phaseNumber}:{' '}
                    </span>
                    <span className="text-[#D3C0E6]">{p.instruction}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#FFC247] shrink-0">
                    {p.timing}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Modal>
    </div>
  );
}
