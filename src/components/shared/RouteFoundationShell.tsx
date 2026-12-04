import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Shield, Swords } from 'lucide-react';
import { CharacterArtwork, type CharacterKey } from '@/components/shared/CharacterArtwork';
import { PageHeader } from '@/components/shared/PageHeader';
import { ResourceDisplay } from '@/components/shared/ResourceDisplay';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { ConfirmModal } from '@/components/ui/Modal';
import { useAppStore } from '@/store/appStore';
import { usePlayerStore } from '@/store/playerStore';
import { getRouteMetaByPath, type AppRoutePath } from '@/utils/workflow';

export interface RouteFoundationShellProps {
  routePath: AppRoutePath;
  eyebrow: string;
  placeholderSummary: string;
  character?: CharacterKey;
  nextSuggestedPath?: AppRoutePath;
  nextSuggestedLabel?: string;
}

export function RouteFoundationShell({
  routePath,
  eyebrow,
  placeholderSummary,
  character = 'archerQueen',
  nextSuggestedPath,
  nextSuggestedLabel,
}: RouteFoundationShellProps) {
  const meta = getRouteMetaByPath(routePath);
  const selectedMode = useAppStore((s) => s.selectedMode);
  const setSelectedMode = useAppStore((s) => s.setSelectedMode);
  const useMockData = useAppStore((s) => s.useMockData);
  const setUseMockData = useAppStore((s) => s.setUseMockData);
  const profile = usePlayerStore((s) => s.profile);

  const [confirmOpen, setConfirmOpen] = React.useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={eyebrow}
        title={meta.title}
        subtitle={meta.subtitle}
        iconName={meta.iconName}
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant={selectedMode === 'battle' ? 'glow' : 'purple'}
              size="sm"
              onClick={() => setSelectedMode('battle')}
            >
              <Swords className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
              Battle Mode
            </Button>
            <Button
              variant={selectedMode === 'village' ? 'glow' : 'purple'}
              size="sm"
              onClick={() => setSelectedMode('village')}
            >
              <Shield className="h-4 w-4 text-[#43C7D9]" aria-hidden="true" />
              Village Mode
            </Button>
          </div>
        }
      />

      <Card variant="gold" padding="lg">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <CharacterArtwork character={character} size="lg" />
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="gold">Foundation Route Placeholder</Badge>
                <StatusIndicator
                  state={useMockData ? 'ready' : 'idle'}
                  labelOverride={useMockData ? 'Mock Data Mode' : 'API Mode'}
                />
              </div>
              <CardHeader className="pt-1">
                <CardTitle>{meta.title} Shell Configured</CardTitle>
                <CardDescription>{placeholderSummary}</CardDescription>
              </CardHeader>
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#D3C0E6]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Layers className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
                  Route: <code className="font-mono text-[#F8F1FF]">{meta.path}</code>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Active Mode:{' '}
                  <strong className="text-[#FFC247]">
                    {selectedMode === 'battle' ? 'Battle Mode' : 'Village Mode'}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>Level 2 Human-in-the-Loop</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-stretch sm:items-end gap-3 shrink-0">
            <div className="flex flex-wrap gap-2">
              <ResourceDisplay kind="gold" amount={profile.resources.gold} />
              <ResourceDisplay kind="elixir" amount={profile.resources.elixir} />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="purple"
                size="sm"
                onClick={() => setConfirmOpen(true)}
              >
                <CheckCircle2 className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
                {useMockData ? 'Switch to Live API Mode' : 'Switch to Mock Mode'}
              </Button>

              {nextSuggestedPath && nextSuggestedLabel ? (
                <Button variant="gold" size="sm" asChild>
                  <Link to={nextSuggestedPath}>
                    <span>{nextSuggestedLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Card>

      <Card variant="royal" padding="md">
        <CardContent className="pt-0 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#F8F1FF]">
              Awaiting Dedicated Page Implementation
            </p>
            <p className="text-xs leading-relaxed text-[#D3C0E6]">
              Page-specific widgets and interactive canvases for {meta.navLabel} will be built in the dedicated page prompt phase using the approved reference design.
            </p>
          </div>
          <span className="text-xs font-medium text-[#FFC247] whitespace-nowrap shrink-0">
            Foundation Phase · PS-AI-03
          </span>
        </CardContent>
      </Card>

      <ConfirmModal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={useMockData ? 'Switch to Live Backend API Mode?' : 'Enable Development Mock Mode?'}
        description={
          useMockData
            ? 'Live API mode routes service requests to VITE_API_BASE_URL. If no backend URL is configured, services safely fall back to isolated mock responses.'
            : 'Development mock mode serves isolated placeholder records without contacting an external server.'
        }
        confirmLabel={useMockData ? 'Enable Live Mode' : 'Enable Mock Mode'}
        onConfirm={() => setUseMockData(!useMockData)}
      />
    </div>
  );
}
