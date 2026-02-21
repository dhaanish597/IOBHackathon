/**
 * AI Risk Scoring Simulation
 *
 * Simulates staged risk calculation for realistic UI feedback.
 * Yields analysis steps with delays for animation.
 */

import type { RiskInput, RiskScore } from './riskScoringEngine';
import { calculateRiskScore, generateFraudAnalysis } from './riskScoringEngine';
import type { DeviceFingerprint } from './deviceFingerprint';

export type SimulationStage =
  | { type: 'document'; progress: number; message: string; score?: number }
  | { type: 'face'; progress: number; message: string; score?: number }
  | { type: 'device'; progress: number; message: string; score?: number }
  | { type: 'behavior'; progress: number; message: string; score?: number }
  | { type: 'aggregate'; progress: number; message: string; finalScore?: number }
  | { type: 'fraud_check'; progress: number; message: string; alerts?: string[] }
  | { type: 'complete'; result: RiskScore; fraudAnalysis: ReturnType<typeof generateFraudAnalysis> };

const STAGE_DURATION = 600;

export async function* runRiskSimulation(
  input: RiskInput,
  deviceFingerprint: DeviceFingerprint
): AsyncGenerator<SimulationStage, void, unknown> {
  const result = calculateRiskScore(input);
  const fraudAnalysis = generateFraudAnalysis(result);

  // Stage 1: Document analysis
  yield { type: 'document', progress: 0, message: 'Analyzing document authenticity...' };
  await delay(STAGE_DURATION);
  yield { type: 'document', progress: 50, message: 'Checking security features & tampering...' };
  await delay(STAGE_DURATION);
  yield { type: 'document', progress: 100, message: 'Document verified', score: result.documentScore };

  // Stage 2: Face verification
  yield { type: 'face', progress: 0, message: 'Running face match algorithm...' };
  await delay(STAGE_DURATION);
  yield { type: 'face', progress: 50, message: 'Deepfake & liveness detection...' };
  await delay(STAGE_DURATION);
  yield { type: 'face', progress: 100, message: 'Face verified', score: result.faceScore };

  // Stage 3: Device trust
  yield { type: 'device', progress: 0, message: 'Fingerprinting device...' };
  await delay(STAGE_DURATION);
  yield {
    type: 'device',
    progress: 50,
    message: input.isEmulator
      ? '⚠ Emulator detected'
      : input.isVPN
      ? '⚠ VPN/Proxy flagged'
      : 'Validating device reputation...',
  };
  await delay(STAGE_DURATION);
  yield { type: 'device', progress: 100, message: 'Device trust scored', score: result.deviceScore };

  // Stage 4: Behavioral analysis
  yield { type: 'behavior', progress: 0, message: 'Analyzing behavioral patterns...' };
  await delay(STAGE_DURATION);
  const hasAnomalies = result.riskFactors.some(
    (f) =>
      f.includes('fraud') ||
      f.includes('CRITICAL') ||
      f.includes('tampering') ||
      f.includes('deepfake')
  );
  yield {
    type: 'behavior',
    progress: 50,
    message: hasAnomalies ? '⚠ Anomalies detected' : 'Normal patterns confirmed',
  };
  await delay(STAGE_DURATION);
  yield { type: 'behavior', progress: 100, message: 'Behavior scored', score: result.behaviorScore };

  // Stage 5: Risk aggregation
  yield { type: 'aggregate', progress: 0, message: 'Aggregating weighted risk factors...' };
  await delay(STAGE_DURATION);
  yield {
    type: 'aggregate',
    progress: 50,
    message: `Document×30% + Face×25% + Device×25% + Behavior×20%`,
  };
  await delay(STAGE_DURATION);
  yield {
    type: 'aggregate',
    progress: 100,
    message: 'Risk score calculated',
    finalScore: result.finalScore,
  };

  // Stage 6: Fraud detection
  yield { type: 'fraud_check', progress: 0, message: 'Running fraud detection models...' };
  await delay(STAGE_DURATION);
  yield {
    type: 'fraud_check',
    progress: 100,
    message: result.riskFactors.length > 0 ? 'Fraud indicators found' : 'No fraud indicators',
    alerts: result.riskFactors,
  };

  yield { type: 'complete', result, fraudAnalysis };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
