# Quick Setup Guide

## Step 1: Configure Supabase

1. Go to [https://supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to initialize (takes 1-2 minutes)
4. Navigate to **Settings** → **API**
5. Copy your:
   - Project URL (looks like: `https://xxxxx.supabase.co`)
   - Anon/Public Key (looks like: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 2: Update Environment Variables

1. Open the `.env` file in the project root
2. Replace the placeholder values:
   ```
   VITE_SUPABASE_URL=your_actual_supabase_url
   VITE_SUPABASE_ANON_KEY=your_actual_anon_key
   ```

## Step 3: Database Setup

The database schema is automatically applied when you first access your Supabase project. The migration includes:
- All necessary tables (users, kyc_sessions, documents, etc.)
- Row Level Security policies
- Indexes for performance

## Step 4: Run the Application

```bash
npm install
npm run dev
```

The application will start at `http://localhost:5173`

## Step 5: Test the System

### Test User Onboarding
1. Go to `http://localhost:5173/`
2. Fill in user details:
   - Name: Test User
   - Email: test@example.com
   - Phone: +91 9876543210
3. Upload any image as "ID document"
4. Upload any image as "selfie"
5. View the risk assessment results

### Test Admin Dashboard
1. Go to `http://localhost:5173/admin`
2. View statistics and recent sessions
3. Check suspicious device alerts

## Testing Different Scenarios

### Low Risk User (Approved)
- Use regular browser (no VPN)
- Upload clear images with reasonable file sizes
- Expected: Risk score 75-90, Status: Approved

### Medium Risk (Manual Review)
- Upload very small files (< 50KB)
- Or use VPN/proxy
- Expected: Risk score 50-74, Status: Manual Review

### High Risk (Rejected)
- Upload files with "fake" or "test" in filename
- Use emulator detection triggers
- Create multiple accounts from same device
- Expected: Risk score < 50, Status: Rejected

## Troubleshooting

### Issue: White screen or errors
**Solution**: Check browser console for errors. Verify Supabase credentials in `.env`

### Issue: Database errors
**Solution**: Ensure migrations ran successfully in Supabase dashboard

### Issue: Images not uploading
**Solution**: Check file size (should be < 10MB) and format (jpg, png, pdf)

## Architecture Overview

```
┌─────────────────────────────────────────────┐
│         User Interface (React)              │
│  ┌─────────────┐      ┌─────────────────┐  │
│  │   KYC Form  │      │ Admin Dashboard │  │
│  └──────┬──────┘      └────────┬────────┘  │
└─────────┼────────────────────── ┼──────────┘
          │                       │
          ▼                       ▼
┌─────────────────────────────────────────────┐
│         Service Layer                       │
│  ┌──────────────┐  ┌──────────────────┐    │
│  │  Document    │  │  Face            │    │
│  │  Verification│  │  Verification    │    │
│  └──────────────┘  └──────────────────┘    │
│  ┌──────────────┐  ┌──────────────────┐    │
│  │  Device      │  │  Risk Scoring    │    │
│  │  Fingerprint │  │  Engine          │    │
│  └──────────────┘  └──────────────────┘    │
└─────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────┐
│         Supabase (PostgreSQL)               │
│  • users                                    │
│  • kyc_sessions                             │
│  • documents                                │
│  • face_verifications                       │
│  • device_fingerprints (IoT layer)          │
│  • risk_scores                              │
│  • audit_logs                               │
└─────────────────────────────────────────────┘
```

## Key Files

- `src/components/KYCOnboarding.tsx` - Main user flow
- `src/components/AdminDashboard.tsx` - Admin panel
- `src/services/deviceFingerprint.ts` - IoT device trust
- `src/services/documentVerification.ts` - Document AI
- `src/services/faceVerification.ts` - Face matching AI
- `src/services/riskScoringEngine.ts` - Core risk engine

## Production Considerations

Before deploying to production:

1. Replace simulated AI services with real APIs
2. Implement proper authentication
3. Add rate limiting
4. Enable SSL/HTTPS
5. Configure CORS properly
6. Add monitoring and logging
7. Implement data encryption at rest
8. Add backup and disaster recovery
9. Comply with KYC/AML regulations
10. Regular security audits

## Support

Refer to `README.md` for detailed documentation on all features and architecture.
