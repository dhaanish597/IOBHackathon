/**
 * Document Verification Service
 *
 * This service simulates AI-powered document verification for KYC onboarding.
 * In production banking systems, this would integrate with:
 * - OCR engines (Tesseract, Google Vision API, AWS Textract)
 * - Document authenticity detection (security features, watermarks)
 * - Tampering detection (metadata analysis, image forensics)
 * - Database verification (cross-check with government databases)
 */

export interface DocumentData {
  documentType: string;
  documentNumber: string;
  fullName: string;
  dateOfBirth: string;
  address: string;
  issueDate: string;
  expiryDate: string;
}

export interface DocumentVerificationResult {
  authenticityScore: number;
  isTampered: boolean;
  extractedData: DocumentData;
  verificationDetails: {
    hasSecurityFeatures: boolean;
    metadataValid: boolean;
    qualityScore: number;
    typeDetected: string;
  };
  warnings: string[];
}

/**
 * Simulate OCR extraction from ID document
 * In production, this would call actual OCR APIs
 */
function simulateOCR(file: File): Promise<DocumentData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockNames = [
        'Rajesh Kumar Singh',
        'Priya Sharma',
        'Amit Patel',
        'Sneha Reddy',
        'Vikram Malhotra',
      ];

      const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];

      const year = 1985 + Math.floor(Math.random() * 30);
      const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
      const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');

      resolve({
        documentType: file.name.toLowerCase().includes('pan') ? 'PAN' : 'AADHAAR',
        documentNumber:
          file.name.toLowerCase().includes('pan')
            ? `ABCDE${Math.floor(1000 + Math.random() * 9000)}F`
            : `${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: randomName,
        dateOfBirth: `${day}/${month}/${year}`,
        address: '123 MG Road, Bangalore, Karnataka - 560001',
        issueDate: '01/01/2020',
        expiryDate: '01/01/2030',
      });
    }, 1500);
  });
}

/**
 * Detect document tampering using image analysis
 * Checks for:
 * - Image quality inconsistencies
 * - Copy-paste artifacts
 * - Font inconsistencies
 * - Metadata manipulation
 */
function detectTampering(file: File): Promise<{
  isTampered: boolean;
  tamperingIndicators: string[];
}> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const indicators: string[] = [];

      const fileSize = file.size;
      if (fileSize < 10000) {
        indicators.push('Unusually small file size');
      }

      if (file.name.includes('fake') || file.name.includes('test')) {
        indicators.push('Suspicious filename pattern');
      }

      const randomTampering = Math.random();
      if (randomTampering < 0.1) {
        indicators.push('Metadata inconsistencies detected');
      }
      if (randomTampering < 0.15 && randomTampering >= 0.1) {
        indicators.push('Image quality irregularities');
      }

      resolve({
        isTampered: indicators.length > 0,
        tamperingIndicators: indicators,
      });
    }, 1000);
  });
}

/**
 * Check document security features
 * Real documents have holograms, watermarks, microprinting, etc.
 */
function checkSecurityFeatures(file: File): boolean {
  const hasValidExtension = /\.(jpg|jpeg|png|pdf)$/i.test(file.name);
  const hasReasonableSize = file.size > 50000 && file.size < 10000000;

  return hasValidExtension && hasReasonableSize && Math.random() > 0.2;
}

/**
 * Calculate document authenticity score (0-100)
 *
 * Factors:
 * - Security features present: +30 points
 * - No tampering detected: +40 points
 * - Valid metadata: +15 points
 * - Good image quality: +15 points
 */
function calculateAuthenticityScore(params: {
  hasSecurityFeatures: boolean;
  isTampered: boolean;
  metadataValid: boolean;
  qualityScore: number;
}): number {
  let score = 0;

  if (params.hasSecurityFeatures) score += 30;
  if (!params.isTampered) score += 40;
  if (params.metadataValid) score += 15;
  score += (params.qualityScore / 100) * 15;

  return Math.round(Math.min(100, Math.max(0, score)));
}

/**
 * Assess image quality (resolution, clarity, brightness)
 */
function assessImageQuality(file: File): number {
  const baseQuality = 70;
  const sizeBonus = Math.min(20, (file.size / 1000000) * 10);

  return Math.round(Math.min(100, baseQuality + sizeBonus + (Math.random() * 10 - 5)));
}

/**
 * Main document verification function
 * Orchestrates all verification steps
 */
export async function verifyDocument(file: File): Promise<DocumentVerificationResult> {
  const extractedData = await simulateOCR(file);

  const { isTampered, tamperingIndicators } = await detectTampering(file);

  const hasSecurityFeatures = checkSecurityFeatures(file);

  const metadataValid = !file.name.includes('fake') && file.size > 10000;

  const qualityScore = assessImageQuality(file);

  const authenticityScore = calculateAuthenticityScore({
    hasSecurityFeatures,
    isTampered,
    metadataValid,
    qualityScore,
  });

  const warnings: string[] = [];
  if (authenticityScore < 50) warnings.push('Low authenticity score detected');
  if (isTampered) warnings.push('Possible tampering detected');
  if (!hasSecurityFeatures) warnings.push('Security features not clearly visible');
  if (qualityScore < 60) warnings.push('Poor image quality');

  return {
    authenticityScore,
    isTampered,
    extractedData,
    verificationDetails: {
      hasSecurityFeatures,
      metadataValid,
      qualityScore,
      typeDetected: extractedData.documentType,
    },
    warnings,
  };
}

/**
 * Validate document data against business rules
 */
export function validateDocumentData(data: DocumentData): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!data.fullName || data.fullName.length < 3) {
    errors.push('Invalid name format');
  }

  if (data.documentType === 'PAN' && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(data.documentNumber.replace(/\s/g, ''))) {
    errors.push('Invalid PAN format');
  }

  if (data.documentType === 'AADHAAR' && !/^\d{4}\s\d{4}\s\d{4}$/.test(data.documentNumber)) {
    errors.push('Invalid Aadhaar format');
  }

  const dob = new Date(data.dateOfBirth.split('/').reverse().join('-'));
  const age = (new Date().getTime() - dob.getTime()) / (1000 * 60 * 60 * 24 * 365);
  if (age < 18 || age > 100) {
    errors.push('Invalid age (must be 18-100)');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
