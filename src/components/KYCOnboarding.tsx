import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { generateDeviceFingerprint, type DeviceFingerprint } from '../services/deviceFingerprint';
import { verifyDocument } from '../services/documentVerification';
import { verifyFace } from '../services/faceVerification';
import RiskProcessingSimulation from './RiskProcessingSimulation';
import ResultDisplay from './ResultDisplay';
import {
  Loader2,
  Shield,
  Upload,
  Camera,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Smartphone,
  FileCheck,
  ScanFace,
  ChevronRight,
  Fingerprint,
} from 'lucide-react';

type Step = 'details' | 'document' | 'face' | 'device' | 'processing' | 'result';

const STEPS: { id: Step; label: string; icon: typeof Shield }[] = [
  { id: 'details', label: 'Basic Details', icon: FileCheck },
  { id: 'document', label: 'Document', icon: Upload },
  { id: 'face', label: 'Face', icon: Camera },
  { id: 'device', label: 'Device Trust', icon: Smartphone },
  { id: 'processing', label: 'Result', icon: Shield },
];

export default function KYCOnboarding() {
  const [step, setStep] = useState<Step>('details');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    consent: false,
  });

  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentPreview, setDocumentPreview] = useState<string | null>(null);
  const [documentResult, setDocumentResult] = useState<Awaited<ReturnType<typeof verifyDocument>> | null>(null);

  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);
  const [faceResult, setFaceResult] = useState<Awaited<ReturnType<typeof verifyFace>> | null>(null);

  const [deviceFingerprint, setDeviceFingerprint] = useState<DeviceFingerprint | null>(null);
  const [riskResult, setRiskResult] = useState<any>(null);

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocumentFile(file);
      const url = URL.createObjectURL(file);
      setDocumentPreview(url);
      setDocumentResult(null);
    }
  };

  const handleSelfieChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelfieFile(file);
      const url = URL.createObjectURL(file);
      setSelfiePreview(url);
      setFaceResult(null);
    }
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;
    setStep('document');
  };

  const handleDocumentVerify = async () => {
    if (!documentFile) return;
    setLoading(true);
    try {
      const result = await verifyDocument(documentFile);
      setDocumentResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentContinue = () => {
    if (documentResult) setStep('face');
  };

  const handleFaceVerify = async () => {
    if (!selfieFile) return;
    setLoading(true);
    try {
      const result = await verifyFace(selfieFile, documentFile || undefined);
      setFaceResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFaceContinue = async () => {
    if (!faceResult) return;
    const fp = await generateDeviceFingerprint();
    setDeviceFingerprint(fp);
    setStep('device');
  };

  const handleDeviceComplete = useCallback(() => {
    if (!deviceFingerprint || !documentResult || !faceResult) return;
    setStep('processing');
  }, [deviceFingerprint, documentResult, faceResult]);

  const handleSimulationComplete = useCallback(
    (data: {
      riskScore: Awaited<ReturnType<typeof import('../services/riskScoringEngine').calculateRiskScore>>;
      fraudAnalysis: Awaited<ReturnType<typeof import('../services/riskScoringEngine').generateFraudAnalysis>>;
      deviceFingerprint: DeviceFingerprint;
    }) => {
      setRiskResult({
        ...data.riskScore,
        fraudAnalysis: data.fraudAnalysis,
        deviceFingerprint: data.deviceFingerprint,
      });
      setStep('result');
    },
    []
  );

  const currentStepIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 font-sans">
      <nav className="bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-slate-800">SecureAI KYC</span>
          </Link>
          <Link to="/admin" className="text-sm text-slate-600 hover:text-blue-600 font-medium">
            Admin Dashboard
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-card border border-slate-200/60 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 text-white">
            <h1 className="font-display text-2xl font-bold">Intelligent Digital Onboarding</h1>
            <p className="text-blue-100 text-sm mt-1">AI + IoT powered identity verification</p>
            <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
              {STEPS.slice(0, -1).map((s, i) => (
                <div
                  key={s.id}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium ${
                    currentStepIndex >= i ? 'bg-white/20' : 'bg-white/5'
                  }`}
                >
                  <s.icon className="w-4 h-4 shrink-0" />
                  {s.label}
                  {i < STEPS.length - 2 && <ChevronRight className="w-4 h-4 opacity-60" />}
                </div>
              ))}
            </div>
          </div>

          <div className="p-8">
            {/* Step 1: Basic Details */}
            {step === 'details' && (
              <form onSubmit={handleDetailsSubmit} className="space-y-6 max-w-xl">
                <h2 className="font-display text-xl font-semibold text-slate-900">Basic Details</h2>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-600">
                    I consent to the collection and verification of my identity information for KYC
                    purposes.
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={!formData.consent}
                  className="w-full py-3 px-6 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                >
                  Continue to Document Upload <ChevronRight className="w-5 h-5" />
                </button>
              </form>
            )}

            {/* Step 2: Document Upload */}
            {step === 'document' && (
              <div className="space-y-6 max-w-xl">
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Upload Identity Document
                </h2>
                <p className="text-slate-600">Upload your PAN Card or Aadhaar Card</p>

                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-blue-300 transition">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleDocumentChange}
                    className="hidden"
                    id="doc-upload"
                  />
                  <label htmlFor="doc-upload" className="cursor-pointer block">
                    <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <span className="text-blue-600 font-medium hover:text-blue-700">
                      Click to upload document
                    </span>
                    {documentFile && (
                      <p className="mt-2 text-sm text-slate-500">{documentFile.name}</p>
                    )}
                  </label>
                </div>

                {documentPreview && (
                  <div className={`rounded-xl overflow-hidden border border-slate-200 relative ${loading ? 'animate-scan animate-pulse-glow' : ''}`}>
                    <img
                      src={documentPreview}
                      alt="Document preview"
                      className="w-full max-h-48 object-contain bg-slate-50"
                    />
                  </div>
                )}

                {documentResult && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                    <div className="flex items-center gap-2 text-emerald-700 font-medium mb-2">
                      <CheckCircle className="w-5 h-5" /> Document Verified
                    </div>
                    <p className="text-sm text-emerald-800">
                      Type: {documentResult.extractedData.documentType} • Authenticity:{' '}
                      {documentResult.authenticityScore}%
                    </p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={handleDocumentVerify}
                    disabled={!documentFile || loading}
                    className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 transition flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Verifying...
                      </>
                    ) : (
                      'Verify Document'
                    )}
                  </button>
                  <button
                    onClick={handleDocumentContinue}
                    disabled={!documentResult}
                    className="py-3 px-6 rounded-xl font-semibold border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition flex items-center gap-2 disabled:opacity-50"
                  >
                    Continue <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Face Verification */}
            {step === 'face' && (
              <div className="space-y-6 max-w-xl">
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Face Verification
                </h2>
                <p className="text-slate-600">Upload a clear selfie for liveness and deepfake checks</p>

                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-blue-300 transition">
                  <input
                    type="file"
                    accept="image/*"
                    capture="user"
                    onChange={handleSelfieChange}
                    className="hidden"
                    id="selfie-upload"
                  />
                  <label htmlFor="selfie-upload" className="cursor-pointer block">
                    <Camera className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <span className="text-blue-600 font-medium hover:text-blue-700">
                      Capture or upload selfie
                    </span>
                    {selfieFile && <p className="mt-2 text-sm text-slate-500">{selfieFile.name}</p>}
                  </label>
                </div>

                {selfiePreview && (
                  <div className={`rounded-xl overflow-hidden border border-slate-200 w-40 h-40 relative ${loading ? 'animate-scan animate-pulse-glow' : ''}`}>
                    <img
                      src={selfiePreview}
                      alt="Selfie preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {faceResult && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-700 font-medium">
                      <CheckCircle className="w-5 h-5" /> Face Verified
                    </div>
                    <p className="text-sm text-emerald-800">
                      Face match: {faceResult.faceMatchScore}% • Liveness: {faceResult.livenessScore}%
                    </p>
                    {faceResult.isDeepfakeSuspected && (
                      <p className="text-sm text-amber-700 font-medium">
                        ⚠ Deepfake indicators detected
                      </p>
                    )}
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={handleFaceVerify}
                    disabled={!selfieFile || loading}
                    className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 transition flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Verifying...
                      </>
                    ) : (
                      'Verify Face'
                    )}
                  </button>
                  <button
                    onClick={handleFaceContinue}
                    disabled={!faceResult}
                    className="py-3 px-6 rounded-xl font-semibold border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition flex items-center gap-2 disabled:opacity-50"
                  >
                    Continue <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Device & IoT Trust Check */}
            {step === 'device' && deviceFingerprint && (
              <div className="space-y-6 max-w-xl">
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Device & IoT Trust Check
                </h2>
                <div className="rounded-xl bg-blue-50 border border-blue-100 p-4 text-sm text-blue-900">
                  <p>
                    This system uses device intelligence (IoT-based trust) to ensure secure
                    onboarding. Your device fingerprint is analyzed for fraud indicators.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="w-5 h-5 text-slate-600" />
                    <span className="font-medium text-slate-800">Device Fingerprint</span>
                  </div>
                  <p className="font-mono text-sm text-slate-600 break-all">
                    {deviceFingerprint.deviceId}
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <span className="text-xs text-slate-500">Location / IP</span>
                      <p className="font-medium text-slate-800">{deviceFingerprint.ipAddress}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">Platform</span>
                      <p className="font-medium text-slate-800">
                        {deviceFingerprint.browserInfo.platform}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <span className="text-sm font-medium text-slate-700">Device Trust Score</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            deviceFingerprint.deviceTrustScore >= 70
                              ? 'bg-emerald-500'
                              : deviceFingerprint.deviceTrustScore >= 50
                              ? 'bg-amber-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${deviceFingerprint.deviceTrustScore}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-900 w-12">
                        {deviceFingerprint.deviceTrustScore}/100
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleDeviceComplete}
                  disabled={loading}
                  className="w-full py-3 px-6 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 transition flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Generating risk score...
                    </>
                  ) : (
                    <>
                      Complete Verification & Get Risk Score <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Processing - AI Risk Simulation */}
            {step === 'processing' && deviceFingerprint && documentResult && faceResult && (
              <div>
                <div className="text-center mb-6">
                  <h2 className="font-display text-xl font-semibold text-slate-900 mb-1">
                    AI Risk Scoring & Fraud Detection
                  </h2>
                  <p className="text-slate-600 text-sm">
                    Simulating multi-stage verification pipeline
                  </p>
                </div>
                <RiskProcessingSimulation
                  input={{
                    documentScore: documentResult.authenticityScore,
                    faceMatchScore: faceResult.faceMatchScore,
                    livenessScore: faceResult.livenessScore,
                    deviceTrustScore: deviceFingerprint.deviceTrustScore,
                    isDocumentTampered: documentResult.isTampered,
                    isDeepfakeSuspected: faceResult.isDeepfakeSuspected,
                    isEmulator: deviceFingerprint.isEmulator,
                    isVPN: deviceFingerprint.isVPN,
                    multipleAccountsSameDevice: false,
                  }}
                  deviceFingerprint={deviceFingerprint}
                  onComplete={handleSimulationComplete}
                />
              </div>
            )}

            {/* Step 5: Result */}
            {step === 'result' && riskResult && (
              <ResultDisplay riskResult={riskResult} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
