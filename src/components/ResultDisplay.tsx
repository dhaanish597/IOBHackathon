import { Link } from 'react-router-dom';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

interface RiskResult {
  finalScore: number;
  documentScore: number;
  faceScore: number;
  deviceScore: number;
  behaviorScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  riskFactors: string[];
  recommendation: 'approve' | 'reject' | 'manual_review';
  fraudAnalysis?: {
    fraudProbability: number;
    fraudType: string;
    investigationPriority: string;
    suggestedActions: string[];
  };
}

interface ResultDisplayProps {
  riskResult: RiskResult;
}

export default function ResultDisplay({ riskResult }: ResultDisplayProps) {
  const animFinal = useAnimatedCounter(riskResult.finalScore, 1000, 0, true);
  const animDoc = useAnimatedCounter(riskResult.documentScore, 800, 0, true);
  const animFace = useAnimatedCounter(riskResult.faceScore, 800, 0, true);
  const animDevice = useAnimatedCounter(riskResult.deviceScore, 800, 0, true);
  const animBehavior = useAnimatedCounter(riskResult.behaviorScore, 800, 0, true);

  const barColor =
    riskResult.riskLevel === 'low'
      ? 'bg-emerald-500'
      : riskResult.riskLevel === 'medium'
      ? 'bg-amber-500'
      : 'bg-red-500';

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        {riskResult.recommendation === 'approve' && (
          <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto mb-4 animate-score-reveal" />
        )}
        {riskResult.recommendation === 'manual_review' && (
          <AlertTriangle className="w-20 h-20 text-amber-500 mx-auto mb-4 animate-score-reveal" />
        )}
        {riskResult.recommendation === 'reject' && (
          <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4 animate-score-reveal" />
        )}
        <h2 className="font-display text-2xl font-bold text-slate-900 mb-2 animate-score-reveal">
          {riskResult.recommendation === 'approve' && 'KYC Approved'}
          {riskResult.recommendation === 'manual_review' && 'Manual Review Required'}
          {riskResult.recommendation === 'reject' && 'Fraud Alert'}
        </h2>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 animate-score-reveal">
        <div className="flex items-center justify-between mb-4">
          <span className="font-medium text-slate-700">Risk Score</span>
          <span className="text-3xl font-bold text-slate-900 tabular-nums">{animFinal}/100</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
            style={{ width: `${animFinal}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>High Risk</span>
          <span>Low Risk</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Document', value: animDoc },
          { label: 'Face', value: animFace },
          { label: 'Device Trust', value: animDevice },
          { label: 'Behavior', value: animBehavior },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl bg-blue-50 p-4 border border-blue-100 animate-score-reveal"
          >
            <div className="text-xs text-slate-600 mb-1">{label} Score</div>
            <div className="text-xl font-bold text-slate-900 tabular-nums">{value}</div>
          </div>
        ))}
      </div>

      {riskResult.riskFactors.length > 0 && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 animate-fade-in">
          <h3 className="font-semibold text-slate-800 mb-2">Fraud Detection Alerts</h3>
          <ul className="space-y-1 text-sm text-slate-700">
            {riskResult.riskFactors.map((f: string, i: number) => (
              <li key={i}>• {f}</li>
            ))}
          </ul>
        </div>
      )}

      {riskResult.fraudAnalysis && riskResult.fraudAnalysis.fraudProbability > 20 && (
        <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 animate-fade-in">
          <h3 className="font-semibold text-slate-800 mb-2">AI Fraud Analysis</h3>
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-slate-600">Fraud probability:</span>{' '}
              <span className="font-semibold text-slate-900">{riskResult.fraudAnalysis.fraudProbability}%</span>
            </p>
            <p>
              <span className="text-slate-600">Type:</span>{' '}
              <span className="font-medium">{riskResult.fraudAnalysis.fraudType}</span>
            </p>
            <p>
              <span className="text-slate-600">Priority:</span>{' '}
              <span className="font-medium capitalize">{riskResult.fraudAnalysis.investigationPriority}</span>
            </p>
            {riskResult.fraudAnalysis.suggestedActions.length > 0 && (
              <div>
                <span className="text-slate-600">Suggested actions:</span>
                <ul className="mt-1 space-y-0.5 text-slate-700">
                  {riskResult.fraudAnalysis.suggestedActions.map((a, i) => (
                    <li key={i}>• {a}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Link
          to="/kyc"
          className="flex-1 py-3 px-6 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition text-center"
        >
          New KYC
        </Link>
        <Link
          to="/admin"
          className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition text-center"
        >
          Admin Dashboard
        </Link>
      </div>
    </div>
  );
}
