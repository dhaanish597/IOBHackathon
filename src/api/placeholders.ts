/**
 * API Placeholder Endpoints
 * Ready for backend integration:
 *
 * - POST /api/verify-document  -> document verification
 * - POST /api/face-match       -> face verification
 * - POST /api/risk-score       -> risk calculation
 * - POST /api/device-check     -> device trust validation
 */

export const API_ENDPOINTS = {
  VERIFY_DOCUMENT: '/api/verify-document',
  FACE_MATCH: '/api/face-match',
  RISK_SCORE: '/api/risk-score',
  DEVICE_CHECK: '/api/device-check',
} as const;
