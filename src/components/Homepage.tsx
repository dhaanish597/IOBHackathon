import { Link } from 'react-router-dom';
import {
  Shield,
  FileCheck,
  ScanFace,
  Smartphone,
  Gauge,
  Activity,
  Upload,
  Camera,
  Cpu,
  BarChart3,
  Lock,
  Users,
  Zap,
} from 'lucide-react';

export default function Homepage() {
  const features = [
    {
      icon: FileCheck,
      title: 'AI Document Verification',
      desc: 'OCR extraction, tampering detection, and authenticity scoring for PAN/Aadhaar.',
    },
    {
      icon: ScanFace,
      title: 'Face & Deepfake Detection',
      desc: 'Liveness checks, face matching, and AI-powered deepfake identification.',
    },
    {
      icon: Smartphone,
      title: 'IoT Device Trust Check',
      desc: 'Device fingerprinting, emulator detection, and trust scoring for secure onboarding.',
    },
    {
      icon: Gauge,
      title: 'Risk Scoring Engine',
      desc: 'Real-time risk aggregation across document, face, device, and behavior signals.',
    },
    {
      icon: Activity,
      title: 'Continuous Fraud Monitoring',
      desc: 'Ongoing identity threat detection and anomaly alerts post-onboarding.',
    },
  ];

  const steps = [
    { icon: Upload, title: 'Upload Documents', desc: 'Submit ID proof (PAN/Aadhaar) for AI verification.' },
    { icon: Camera, title: 'Face Verification', desc: 'Selfie capture with liveness and deepfake checks.' },
    { icon: Cpu, title: 'Device Trust Validation', desc: 'IoT-based device fingerprint and trust score.' },
    { icon: BarChart3, title: 'Risk Score Generated', desc: 'Unified risk score and decision in real time.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-slate-800">SecureAI KYC</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/kyc"
              className="text-slate-600 hover:text-blue-600 font-medium transition"
            >
              Start KYC
            </Link>
            <Link
              to="/admin"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-500/25"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-50" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              AI + IoT Powered Identity Trust
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Next-Generation{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Secure Digital KYC
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-xl mb-8 leading-relaxed">
              AI + IoT powered identity verification and fraud detection for modern banking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/kyc"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition shadow-xl shadow-blue-500/30 hover:shadow-blue-500/40"
              >
                Start KYC
                <Zap className="w-5 h-5" />
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 rounded-xl font-semibold border-2 border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition"
              >
                Admin Dashboard
                <BarChart3 className="w-5 h-5" />
              </Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-slate-100 border border-slate-200/60 shadow-2xl shadow-slate-200/50 overflow-hidden flex items-center justify-center p-8">
                <div className="grid grid-cols-3 gap-3 w-full h-full max-w-[280px]">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/60 shadow-card flex items-center justify-center"
                      style={{
                        opacity: 0.6 + (i % 3) * 0.1,
                        transform: `translateY(${i % 2 === 0 ? 0 : 4}px)`,
                      }}
                    >
                      <Shield className="w-6 h-6 text-blue-500" />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-4 rounded-2xl border-2 border-dashed border-blue-300/40 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Enterprise-Grade Verification
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              SecureAI KYC combines multiple verification layers for banking-grade identity assurance.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:shadow-card transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-500 group-hover:text-white transition">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Simple, secure onboarding in four streamlined steps.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="relative">
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-card hover:shadow-glow hover:border-blue-200 transition">
                  <div className="w-14 h-14 rounded-xl bg-blue-500 text-white flex items-center justify-center mb-4">
                    <s.icon className="w-7 h-7" />
                  </div>
                  <div className="text-sm font-bold text-blue-600 mb-1">Step {i + 1}</div>
                  <h3 className="font-display font-semibold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-slate-600 text-sm">{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-slate-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Matters */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold mb-6">
            <Lock className="w-4 h-4" />
            Why This Matters
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
            Prevents Identity Fraud, Fake Accounts & Deepfake Onboarding
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed max-w-3xl mx-auto">
            Traditional KYC is vulnerable to sophisticated attacks. SecureAI KYC uses AI document
            verification, face and deepfake detection, and IoT device trust scoring to stop identity
            fraud, synthetic identities, and deepfake-based onboarding before they reach your
            systems.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-blue-400" />
            <span className="font-display font-bold text-white">SecureAI KYC</span>
          </div>
          <div className="text-center md:text-right text-sm">
            <p className="font-semibold text-white mb-1">Team SecureAI</p>
            <p>IOB Hackathon 2025 • React, TypeScript, Tailwind, Vite</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
