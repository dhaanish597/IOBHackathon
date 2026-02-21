import { useState, useEffect } from 'react';
import { FileCheck, ScanFace, Smartphone, Brain, Shield, AlertTriangle } from 'lucide-react';
import type { SimulationStage } from '../services/riskSimulation';
import { runRiskSimulation } from '../services/riskSimulation';
import type { RiskInput } from '../services/riskScoringEngine';
import type { DeviceFingerprint } from '../services/deviceFingerprint';

interface RiskProcessingSimulationProps {
  input: RiskInput;
  deviceFingerprint: DeviceFingerprint;
  onComplete: (result: {
    riskScore: Awaited<ReturnType<typeof import('../services/riskScoringEngine').calculateRiskScore>>;
    fraudAnalysis: Awaited<ReturnType<typeof import('../services/riskScoringEngine').generateFraudAnalysis>>;
    deviceFingerprint: DeviceFingerprint;
  }) => void;
}

const STAGE_ICONS = {
  document: FileCheck,
  face: ScanFace,
  device: Smartphone,
  behavior: Brain,
  aggregate: Shield,
  fraud_check: AlertTriangle,
};

export default function RiskProcessingSimulation({
  input,
  deviceFingerprint,
  onComplete,
}: RiskProcessingSimulationProps) {
  const [stage, setStage] = useState<SimulationStage | null>(null);
  const [completedStages, setCompletedStages] = useState<Set<string>>(new Set());
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const gen = runRiskSimulation(input, deviceFingerprint);
    let cancelled = false;

    const run = async () => {
      for await (const s of gen) {
        if (cancelled) return;
        setStage(s);

        if (s.type === 'document' && s.score !== undefined) {
          setScores((prev) => ({ ...prev, document: s.score! }));
          setCompletedStages((prev) => new Set(prev).add('document'));
        } else if (s.type === 'face' && s.score !== undefined) {
          setScores((prev) => ({ ...prev, face: s.score! }));
          setCompletedStages((prev) => new Set(prev).add('face'));
        } else if (s.type === 'device' && s.score !== undefined) {
          setScores((prev) => ({ ...prev, device: s.score! }));
          setCompletedStages((prev) => new Set(prev).add('device'));
        } else if (s.type === 'behavior' && s.score !== undefined) {
          setScores((prev) => ({ ...prev, behavior: s.score! }));
          setCompletedStages((prev) => new Set(prev).add('behavior'));
        } else if (s.type === 'aggregate' && s.finalScore !== undefined) {
          setScores((prev) => ({ ...prev, final: s.finalScore! }));
          setCompletedStages((prev) => new Set(prev).add('aggregate'));
        } else if (s.type === 'complete') {
          setCompletedStages((prev) => new Set(prev).add('fraud_check'));
          onComplete({
            riskScore: s.result,
            fraudAnalysis: s.fraudAnalysis,
            deviceFingerprint,
          });
          return;
        }
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [input, deviceFingerprint, onComplete]);

  const stageTypes = ['document', 'face', 'device', 'behavior', 'aggregate', 'fraud_check'] as const;
  const currentType = stage?.type;

  return (
    <div className="py-12 px-4">
      <div className="max-w-lg mx-auto space-y-6">
        {/* Active stage */}
        {stage && (
          <div
            key={stage.type}
            className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 animate-fade-in"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center shrink-0">
                {(() => {
                  const Icon = STAGE_ICONS[stage.type as keyof typeof STAGE_ICONS] ?? Shield;
                  return <Icon className="w-6 h-6" />;
                })()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-900 capitalize">
                  {stage.type.replace('_', ' ')}
                </p>
                <p className="text-sm text-slate-600 mt-1">{stage.message}</p>
                {stage.progress > 0 && stage.progress < 100 && (
                  <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-300"
                      style={{ width: `${stage.progress}%` }}
                    />
                  </div>
                )}
                {'score' in stage && stage.score !== undefined && (
                  <p className="mt-2 text-lg font-bold text-blue-600">{stage.score}/100</p>
                )}
                {'finalScore' in stage && stage.finalScore !== undefined && (
                  <p className="mt-2 text-2xl font-bold text-blue-600">{stage.finalScore}/100</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Stage checklist */}
        <div className="space-y-2">
          {stageTypes.map((t) => {
            const Icon = STAGE_ICONS[t] ?? Shield;
            const done = completedStages.has(t);
            const active = currentType === t;
            const score = scores[t === 'aggregate' ? 'final' : t];

            return (
              <div
                key={t}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                  active
                    ? 'border-blue-300 bg-blue-50'
                    : done
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    done ? 'bg-emerald-500 text-white' : active ? 'bg-blue-500 text-white' : 'bg-slate-200'
                  }`}
                >
                  {done ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>
                <span className="flex-1 font-medium text-slate-700 capitalize">
                  {t.replace('_', ' ')}
                </span>
                {score !== undefined && (
                  <span className="font-bold text-slate-900">{score}</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Fraud alerts if any */}
        {stage?.type === 'fraud_check' && 'alerts' in stage && stage.alerts && stage.alerts.length > 0 && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 animate-fade-in">
            <p className="font-semibold text-amber-800 mb-2">Fraud indicators detected</p>
            <ul className="space-y-1 text-sm text-amber-700">
              {stage.alerts.slice(0, 5).map((a, i) => (
                <li key={i}>• {a}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
