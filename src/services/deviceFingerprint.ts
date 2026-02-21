/**
 * Device Fingerprinting Module
 *
 * This module implements IoT-based device trust validation for KYC onboarding.
 * In real banking systems, device fingerprinting helps detect:
 * - Multiple accounts from same device (fraud pattern)
 * - Emulator usage (synthetic identity)
 * - VPN/Proxy usage (location spoofing)
 * - Device reputation and trust history
 *
 * The device trust score is a critical component of overall risk assessment.
 */

export interface DeviceFingerprint {
  deviceId: string;
  browserInfo: {
    userAgent: string;
    platform: string;
    language: string;
    screenResolution: string;
    timezone: string;
    cookiesEnabled: boolean;
    doNotTrack: string | null;
  };
  ipAddress: string;
  location: {
    latitude: number | null;
    longitude: number | null;
    accuracy: number | null;
  };
  isEmulator: boolean;
  isVPN: boolean;
  deviceTrustScore: number;
}

/**
 * Generate a unique device fingerprint based on browser characteristics
 * In production, this would use more sophisticated methods like canvas fingerprinting,
 * WebGL fingerprinting, audio context fingerprinting, etc.
 */
export async function generateDeviceFingerprint(): Promise<DeviceFingerprint> {
  const browserInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    screenResolution: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    cookiesEnabled: navigator.cookieEnabled,
    doNotTrack: navigator.doNotTrack,
  };

  const deviceId = await generateDeviceId(browserInfo);

  const ipAddress = await getMockIPAddress();

  const location = await getDeviceLocation();

  const isEmulator = detectEmulator(browserInfo);
  const isVPN = detectVPN(ipAddress);

  const deviceTrustScore = calculateDeviceTrustScore({
    browserInfo,
    isEmulator,
    isVPN,
    hasLocation: location.latitude !== null,
  });

  return {
    deviceId,
    browserInfo,
    ipAddress,
    location,
    isEmulator,
    isVPN,
    deviceTrustScore,
  };
}

/**
 * Generate unique device ID using hash of browser characteristics
 */
async function generateDeviceId(browserInfo: any): Promise<string> {
  const fingerprint = JSON.stringify({
    ua: browserInfo.userAgent,
    pl: browserInfo.platform,
    sr: browserInfo.screenResolution,
    tz: browserInfo.timezone,
    lang: browserInfo.language,
  });

  const msgBuffer = new TextEncoder().encode(fingerprint);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  return hashHex.substring(0, 32);
}

/**
 * Mock IP address detection
 * In production, this would call a server-side API to get the real IP
 */
async function getMockIPAddress(): Promise<string> {
  const mockIPs = [
    '103.21.124.45',
    '192.168.1.100',
    '10.0.0.5',
    '157.240.15.35',
  ];
  return mockIPs[Math.floor(Math.random() * mockIPs.length)];
}

/**
 * Get device geolocation (with user permission)
 */
async function getDeviceLocation(): Promise<{
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
}> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({ latitude: null, longitude: null, accuracy: null });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      () => {
        resolve({ latitude: null, longitude: null, accuracy: null });
      },
      { timeout: 5000 }
    );
  });
}

/**
 * Detect if running on an emulator
 * Real implementation would check for emulator-specific characteristics
 */
function detectEmulator(browserInfo: any): boolean {
  const emulatorIndicators = [
    browserInfo.userAgent.includes('Emulator'),
    browserInfo.platform === 'Win32' && browserInfo.userAgent.includes('Mobile'),
    browserInfo.userAgent.includes('Android') && !('ontouchstart' in window),
  ];

  return emulatorIndicators.some(indicator => indicator);
}

/**
 * Detect VPN usage based on IP characteristics
 * In production, this would use IP reputation APIs
 */
function detectVPN(ipAddress: string): boolean {
  const vpnIndicators = [
    ipAddress.startsWith('10.'),
    ipAddress.startsWith('192.168.'),
    ipAddress.startsWith('172.'),
  ];

  return vpnIndicators.some(indicator => indicator) && Math.random() > 0.7;
}

/**
 * Calculate device trust score (0-100)
 *
 * Scoring factors:
 * - Not using emulator: +40 points
 * - Not using VPN: +30 points
 * - Has valid geolocation: +20 points
 * - Standard browser characteristics: +10 points
 *
 * This is the IoT aspect - treating the device as a trusted hardware endpoint
 * Similar to how IoT devices establish trust before joining a network
 */
function calculateDeviceTrustScore(params: {
  browserInfo: any;
  isEmulator: boolean;
  isVPN: boolean;
  hasLocation: boolean;
}): number {
  let score = 0;

  if (!params.isEmulator) score += 40;
  if (!params.isVPN) score += 30;
  if (params.hasLocation) score += 20;

  if (params.browserInfo.cookiesEnabled) score += 5;
  if (params.browserInfo.doNotTrack === null || params.browserInfo.doNotTrack === '0') score += 5;

  return Math.min(100, Math.max(0, score));
}

/**
 * Check if device has been used for multiple KYC attempts
 * This helps detect fraud rings using same devices
 */
export function analyzeDeviceHistory(deviceId: string, historicalData: any[]): {
  multipleAccounts: boolean;
  accountCount: number;
  suspiciousPattern: boolean;
} {
  const sameDeviceAccounts = historicalData.filter(
    record => record.device_id === deviceId
  );

  return {
    multipleAccounts: sameDeviceAccounts.length > 1,
    accountCount: sameDeviceAccounts.length,
    suspiciousPattern: sameDeviceAccounts.length > 3,
  };
}
