# AI-Powered Digital KYC Onboarding & Identity Threat Detection System

A banking-grade MVP for digital KYC (Know Your Customer) onboarding with AI-powered identity verification, fraud detection, and IoT-based device trust scoring.

## Overview

This system simulates a real-world digital KYC onboarding platform used by modern banks and fintech companies. It combines multiple AI services to verify user identity, detect fraud, and assess risk in real-time.

## Key Features

### 1. User Onboarding Flow
- Multi-step KYC onboarding process
- Intuitive UI with progress tracking
- Real-time validation and feedback

### 2. Document Verification Service
- OCR extraction simulation (extracts data from ID documents)
- Document authenticity scoring (0-100)
- Tampering detection (checks for edited/fake documents)
- Security features validation
- Support for PAN, Aadhaar, and other ID types

### 3. Face Verification Service
- Selfie to ID photo matching
- Liveness detection (anti-spoofing)
- Deepfake detection
- Quality assessment
- Age estimation and cross-validation

### 4. IoT-Based Device Intelligence Module
This is the innovation layer that treats devices as trusted IoT endpoints:
- **Device Fingerprinting**: Generates unique device IDs based on browser characteristics
- **Device Trust Scoring**: Evaluates device reputation (0-100)
- **Emulator Detection**: Identifies fake/virtual devices
- **VPN/Proxy Detection**: Flags location spoofing attempts
- **Multi-Account Detection**: Identifies devices used for multiple registrations (fraud pattern)

### 5. AI Risk Scoring Engine
The core intelligence that aggregates all signals:

**Risk Score Formula:**
```
Final Score = (Document Score × 30%) +
              (Face Score × 25%) +
              (Device Score × 25%) +
              (Behavior Score × 20%)
```

**Risk Levels:**
- **Low (75-100)**: Automatically approved
- **Medium (50-74)**: Manual review required
- **High (0-49)**: Automatically rejected

**Detection Capabilities:**
- Document forgery
- Synthetic identity fraud
- Deepfake attempts
- Account farming patterns
- Automated bot attacks

### 6. Admin Dashboard
Comprehensive monitoring and analytics:
- Total users and approval statistics
- Risk metrics and fraud alerts
- Suspicious device tracking
- Recent KYC sessions table
- Real-time fraud detection alerts

## System Architecture

### Microservices Structure

```
src/
├── services/
│   ├── deviceFingerprint.ts       # IoT device intelligence
│   ├── documentVerification.ts    # Document OCR & validation
│   ├── faceVerification.ts        # Face matching & liveness
│   └── riskScoringEngine.ts       # AI risk scoring
├── components/
│   ├── KYCOnboarding.tsx          # User-facing KYC flow
│   └── AdminDashboard.tsx         # Admin monitoring panel
└── lib/
    └── supabase.ts                # Database client
```

### Database Schema

**Tables:**
1. `users` - Basic user information
2. `kyc_sessions` - KYC verification sessions
3. `documents` - Uploaded ID documents
4. `face_verifications` - Face verification results
5. `device_fingerprints` - Device trust data (IoT layer)
6. `risk_scores` - Comprehensive risk assessments
7. `audit_logs` - Complete audit trail

## User Flow

1. **Enter Details** → User provides name, email, phone
2. **Upload Document** → Upload PAN/Aadhaar card
3. **Document Verification** → AI validates authenticity
4. **Capture Selfie** → Face verification with liveness check
5. **Device Fingerprinting** → Generate device trust score
6. **Risk Scoring** → AI calculates final risk score
7. **Result Display** → Show approval/rejection/manual review

## Technology Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend/Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **AI Simulation**: Rule-based logic (production would use ML models)

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- Supabase account and project

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Supabase:
   - Create a new Supabase project
   - Copy your Supabase URL and anon key
   - Update `.env` file:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_anon_key
     ```

4. Database is automatically set up with migrations

5. Start development server:
   ```bash
   npm run dev
   ```

6. Build for production:
   ```bash
   npm run build
   ```

## Usage

### For Users (KYC Onboarding)
1. Navigate to `/` (home page)
2. Fill in personal details
3. Upload ID document (any image file)
4. Capture/upload selfie
5. View verification result

### For Admins (Monitoring Dashboard)
1. Navigate to `/admin`
2. View real-time statistics
3. Monitor fraud alerts
4. Check suspicious devices
5. Review recent KYC sessions

## Security Features

- Row Level Security (RLS) on all database tables
- Encrypted data storage
- Comprehensive audit logging
- Session-based tracking
- Device fingerprinting for fraud prevention

## Risk Factors Detected

The system can identify:
- ✓ Document tampering/forgery
- ✓ Deepfake/synthetic faces
- ✓ Emulator usage
- ✓ VPN/proxy usage
- ✓ Multiple accounts from same device
- ✓ Poor quality images
- ✓ Liveness check failures
- ✓ Age mismatches

## IoT Device Trust Layer

The device intelligence module treats each device as an IoT endpoint that must prove its trustworthiness before being allowed to complete KYC:

**Trust Factors:**
- Device authenticity (real device vs emulator)
- Network integrity (direct connection vs VPN)
- Device reputation (history of usage)
- Browser characteristics consistency
- Location validation

This is similar to how IoT devices must establish trust before joining a network, applied to the KYC context.

## Fraud Prevention Capabilities

1. **Synthetic Identity Detection**: Catches fake identities created by combining real and fake information
2. **Account Farming Detection**: Identifies fraud rings using same devices for multiple accounts
3. **Deepfake Detection**: Prevents AI-generated face spoofing
4. **Document Forgery Detection**: Validates document authenticity
5. **Behavioral Analysis**: Detects suspicious patterns during onboarding

## Future Enhancements

For production deployment, consider:
- Integration with real OCR APIs (AWS Textract, Google Vision)
- Machine learning models for fraud detection
- Blockchain for document verification
- Video KYC with real-time analysis
- Integration with government databases
- Advanced biometric authentication
- Real-time sanctions list screening

## Demo Scenarios

### Scenario 1: Legitimate User (Low Risk)
- Upload clear ID document
- Upload clear selfie
- Device: Regular browser, no VPN
- Result: Score 85/100 → Approved

### Scenario 2: Suspicious Activity (Medium Risk)
- Document quality issues
- Face match score 65/100
- Device: Using VPN
- Result: Score 60/100 → Manual Review

### Scenario 3: Fraud Attempt (High Risk)
- Document tampering detected
- Deepfake suspected
- Emulator detected
- Multiple accounts same device
- Result: Score 25/100 → Rejected

## License

This is a demonstration/educational project. For production use, ensure compliance with:
- KYC/AML regulations
- Data privacy laws (GDPR, etc.)
- Banking security standards
- Identity verification requirements

## Support

For questions or issues, please refer to the code comments which explain the architecture and implementation details.

---

**Built with ❤️ for demonstrating AI-powered KYC and fraud prevention**
