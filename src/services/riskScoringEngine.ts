/**
 * AI Risk Scoring Engine
 *
 * This is the core intelligence module that aggregates all verification results
 * and generates a comprehensive risk score for KYC onboarding.
 *
 * In production banking systems, this would be powered by:
 * - Machine learning models trained on historical fraud data
 * - Real-time anomaly detection
 * - Behavioral biometrics
 * - Network analysis (connecting related fraud cases)
 * - External data sources (credit bureaus, sanctions lists)
 *
 * Risk Score Formula:
 * Final Score = (Document Score × 30%) + (Face Score × 25%) +
 *               (Device Score × 25%) + (Behavior Score × 20%)
 */

export interface RiskInput {
  documentScore: number;
  faceMatchScore: number;
  livenessScore: number;
  deviceTrustScore: number;
  isDocumentTampered: boolean;
  isDeepfakeSuspected: boolean;
  isEmulator: boolean;
  isVPN: boolean;
  multipleAccountsSameDevice: boolean;
}

export interface RiskScore {
  documentScore: number;
  faceScore: number;
  deviceScore: number;
  behaviorScore: number;
  finalScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  riskFactors: string[];
  recommendation: 'approve' | 'reject' | 'manual_review';
  confidence: number;
}

/**
 * Calculate weighted document risk score
 * Considers authenticity, tampering, and quality
 */
function calculateDocumentRiskScore(input: RiskInput): {
  score: number;
  factors: string[];
} {
  const factors: string[] = [];
  let score = input.documentScore;

  if (input.isDocumentTampered) {
    score *= 0.3;
    factors.push('Document tampering detected');
  }

  if (score < 50) {
    factors.push('Low document authenticity');
  } else if (score >= 85) {
    factors.push('High document confidence');
  }

  return { score: Math.round(score), factors };
}

/**
 * Calculate weighted face verification risk score
 * Combines face matching, liveness, and deepfake detection
 */
function calculateFaceRiskScore(input: RiskInput): {
  score: number;
  factors: string[];
} {
  const factors: string[] = [];

  let combinedScore = (input.faceMatchScore * 0.5 + input.livenessScore * 0.5);

  if (input.isDeepfakeSuspected) {
    combinedScore *= 0.2;
    factors.push('CRITICAL: Deepfake suspected');
  }

  if (input.faceMatchScore < 70) {
    factors.push('Face match below threshold');
  }

  if (input.livenessScore < 60) {
    factors.push('Liveness check failed');
  }

  if (combinedScore >= 85) {
    factors.push('High face verification confidence');
  }

  return { score: Math.round(combinedScore), factors };
}

/**
 * Calculate device trust risk score
 * IoT-based device intelligence assessment
 */
function calculateDeviceRiskScore(input: RiskInput): {
  score: number;
  factors: string[];
} {
  const factors: string[] = [];
  let score = input.deviceTrustScore;

  if (input.isEmulator) {
    score *= 0.4;
    factors.push('Emulator detected - high fraud risk');
  }

  if (input.isVPN) {
    score *= 0.7;
    factors.push('VPN/Proxy usage detected');
  }

  if (input.multipleAccountsSameDevice) {
    score *= 0.5;
    factors.push('CRITICAL: Multiple accounts from same device');
  }

  if (score >= 80) {
    factors.push('Trusted device profile');
  } else if (score < 50) {
    factors.push('Untrusted device characteristics');
  }

  return { score: Math.round(score), factors };
}

/**
 * Calculate behavioral risk score
 * Analyzes patterns and anomalies in the onboarding process
 */
function calculateBehaviorRiskScore(input: RiskInput): {
  score: number;
  factors: string[];
} {
  const factors: string[] = [];
  let score = 85;

  if (input.isDocumentTampered || input.isDeepfakeSuspected) {
    score -= 40;
    factors.push('Sophisticated fraud attempt detected');
  }

  if (input.isEmulator && input.isVPN) {
    score -= 30;
    factors.push('Multiple suspicious indicators');
  }

  if (input.multipleAccountsSameDevice) {
    score -= 25;
    factors.push('Repeated device usage pattern');
  }

  const criticalCount = [
    input.isDocumentTampered,
    input.isDeepfakeSuspected,
    input.isEmulator,
    input.multipleAccountsSameDevice,
  ].filter(Boolean).length;

  if (criticalCount >= 2) {
    score -= 20;
    factors.push('Multiple fraud indicators - organized fraud suspected');
  }

  if (score >= 80) {
    factors.push('Normal behavioral patterns');
  }

  return { score: Math.max(0, Math.round(score)), factors };
}

/**
 * Determine risk level based on final score
 */
function determineRiskLevel(score: number): 'low' | 'medium' | 'high' {
  if (score >= 75) return 'low';
  if (score >= 50) return 'medium';
  return 'high';
}

/**
 * Generate recommendation based on risk assessment
 */
function generateRecommendation(
  riskLevel: string,
  criticalFactorsPresent: boolean
): 'approve' | 'reject' | 'manual_review' {
  if (criticalFactorsPresent) return 'reject';
  if (riskLevel === 'low') return 'approve';
  if (riskLevel === 'medium') return 'manual_review';
  return 'reject';
}

/**
 * Calculate confidence in the risk assessment
 * Based on data quality and consistency across checks
 */
function calculateConfidence(input: RiskInput): number {
  let confidence = 100;

  const scores = [
    input.documentScore,
    input.faceMatchScore,
    input.livenessScore,
    input.deviceTrustScore,
  ];

  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  const variance =
    scores.reduce((sum, score) => sum + Math.pow(score - avgScore, 2), 0) / scores.length;
  const stdDev = Math.sqrt(variance);

  if (stdDev > 20) {
    confidence -= 15;
  }

  if (input.documentScore < 60) confidence -= 10;
  if (input.faceMatchScore < 70) confidence -= 10;
  if (input.deviceTrustScore < 60) confidence -= 10;

  return Math.max(50, Math.round(confidence));
}

/**
 * Main risk scoring function
 * Aggregates all inputs and generates comprehensive risk assessment
 */
export function calculateRiskScore(input: RiskInput): RiskScore {
  const { score: documentScore, factors: documentFactors } = calculateDocumentRiskScore(input);
  const { score: faceScore, factors: faceFactors } = calculateFaceRiskScore(input);
  const { score: deviceScore, factors: deviceFactors } = calculateDeviceRiskScore(input);
  const { score: behaviorScore, factors: behaviorFactors } = calculateBehaviorRiskScore(input);

  const finalScore = Math.round(
    documentScore * 0.3 +
    faceScore * 0.25 +
    deviceScore * 0.25 +
    behaviorScore * 0.2
  );

  // Cross-validation: flag when document and face scores diverge significantly (possible identity mismatch)
  const crossValidationFactors: string[] = [];
  const scoreDiff = Math.abs(documentScore - faceScore);
  if (scoreDiff > 30) {
    crossValidationFactors.push('Document-face score divergence - possible identity mismatch');
  }

  const riskFactors = [
    ...documentFactors,
    ...faceFactors,
    ...deviceFactors,
    ...behaviorFactors,
    ...crossValidationFactors,
  ];

  const riskLevel = determineRiskLevel(finalScore);

  const criticalFactorsPresent =
    input.isDocumentTampered ||
    input.isDeepfakeSuspected ||
    input.multipleAccountsSameDevice;

  const recommendation = generateRecommendation(riskLevel, criticalFactorsPresent);

  const confidence = calculateConfidence(input);

  return {
    documentScore,
    faceScore,
    deviceScore,
    behaviorScore,
    finalScore,
    riskLevel,
    riskFactors,
    recommendation,
    confidence,
  };
}

/**
 * Generate detailed fraud analysis report
 */
export function generateFraudAnalysis(riskScore: RiskScore): {
  fraudProbability: number;
  fraudType: string;
  investigationPriority: 'low' | 'medium' | 'high' | 'critical';
  suggestedActions: string[];
} {
  let fraudProbability = 100 - riskScore.finalScore;

  const criticalKeywords = ['CRITICAL', 'deepfake', 'tampering', 'Multiple accounts'];
  const hasCritical = riskScore.riskFactors.some(factor =>
    criticalKeywords.some(keyword => factor.includes(keyword))
  );

  let fraudType = 'Unknown';
  if (riskScore.riskFactors.some(f => f.includes('deepfake'))) {
    fraudType = 'Synthetic Identity / Deepfake';
  } else if (riskScore.riskFactors.some(f => f.includes('tampering'))) {
    fraudType = 'Document Forgery';
  } else if (riskScore.riskFactors.some(f => f.includes('Multiple accounts'))) {
    fraudType = 'Account Farming / Fraud Ring';
  } else if (riskScore.riskFactors.some(f => f.includes('Emulator'))) {
    fraudType = 'Automated Bot / Scripted Attack';
  } else {
    fraudType = 'General Identity Fraud';
  }

  let investigationPriority: 'low' | 'medium' | 'high' | 'critical' = 'low';
  if (hasCritical) investigationPriority = 'critical';
  else if (riskScore.riskLevel === 'high') investigationPriority = 'high';
  else if (riskScore.riskLevel === 'medium') investigationPriority = 'medium';

  const suggestedActions: string[] = [];
  if (riskScore.recommendation === 'reject') {
    suggestedActions.push('Block account creation');
    suggestedActions.push('Flag device ID for monitoring');
    suggestedActions.push('Add to fraud database');
  } else if (riskScore.recommendation === 'manual_review') {
    suggestedActions.push('Escalate to compliance team');
    suggestedActions.push('Request additional documentation');
    suggestedActions.push('Conduct video KYC verification');
  } else {
    suggestedActions.push('Approve with standard monitoring');
    suggestedActions.push('Set transaction limits');
  }

  return {
    fraudProbability: Math.round(fraudProbability),
    fraudType,
    investigationPriority,
    suggestedActions,
  };
}
