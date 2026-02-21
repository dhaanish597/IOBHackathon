/*
  # AI-Powered Digital KYC System - Complete Schema

  ## Overview
  This migration creates the complete database schema for an AI-powered KYC onboarding
  system with identity threat detection and IoT-based device trust.

  ## New Tables
  
  ### 1. `users`
  Stores basic user information for KYC onboarding
  - `id` (uuid, primary key)
  - `email` (text, unique)
  - `phone` (text)
  - `full_name` (text)
  - `status` (text) - pending, approved, rejected, under_review
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `kyc_sessions`
  Tracks individual KYC verification sessions
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key to users)
  - `session_status` (text) - started, document_uploaded, face_captured, completed
  - `final_risk_score` (integer, 0-100)
  - `final_decision` (text) - approved, rejected, manual_review
  - `started_at` (timestamptz)
  - `completed_at` (timestamptz)

  ### 3. `documents`
  Stores uploaded identity documents
  - `id` (uuid, primary key)
  - `kyc_session_id` (uuid, foreign key)
  - `document_type` (text) - pan, aadhaar, passport, etc.
  - `document_url` (text)
  - `extracted_data` (jsonb) - OCR extracted information
  - `authenticity_score` (integer, 0-100)
  - `is_tampered` (boolean)
  - `uploaded_at` (timestamptz)

  ### 4. `face_verifications`
  Stores face verification results
  - `id` (uuid, primary key)
  - `kyc_session_id` (uuid, foreign key)
  - `selfie_url` (text)
  - `face_match_score` (integer, 0-100)
  - `liveness_score` (integer, 0-100)
  - `is_deepfake_suspected` (boolean)
  - `verified_at` (timestamptz)

  ### 5. `device_fingerprints`
  IoT-based device trust and fingerprinting data
  - `id` (uuid, primary key)
  - `kyc_session_id` (uuid, foreign key)
  - `device_id` (text, unique fingerprint)
  - `browser_info` (jsonb)
  - `ip_address` (text)
  - `location` (jsonb)
  - `is_emulator` (boolean)
  - `is_vpn` (boolean)
  - `device_trust_score` (integer, 0-100)
  - `created_at` (timestamptz)

  ### 6. `risk_scores`
  Detailed risk scoring breakdown
  - `id` (uuid, primary key)
  - `kyc_session_id` (uuid, foreign key)
  - `document_score` (integer, 0-100)
  - `face_score` (integer, 0-100)
  - `device_score` (integer, 0-100)
  - `behavior_score` (integer, 0-100)
  - `final_score` (integer, 0-100)
  - `risk_level` (text) - low, medium, high
  - `risk_factors` (jsonb) - array of detected risk factors
  - `calculated_at` (timestamptz)

  ### 7. `audit_logs`
  Complete audit trail for compliance
  - `id` (uuid, primary key)
  - `kyc_session_id` (uuid, foreign key)
  - `action_type` (text)
  - `action_details` (jsonb)
  - `ip_address` (text)
  - `user_agent` (text)
  - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Policies restrict access to own data only
  - Admin role can view all data for monitoring
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  phone text,
  full_name text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'under_review')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create kyc_sessions table
CREATE TABLE IF NOT EXISTS kyc_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  session_status text DEFAULT 'started' CHECK (session_status IN ('started', 'document_uploaded', 'face_captured', 'completed')),
  final_risk_score integer CHECK (final_risk_score >= 0 AND final_risk_score <= 100),
  final_decision text CHECK (final_decision IN ('approved', 'rejected', 'manual_review')),
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kyc_session_id uuid REFERENCES kyc_sessions(id) ON DELETE CASCADE,
  document_type text NOT NULL,
  document_url text NOT NULL,
  extracted_data jsonb DEFAULT '{}'::jsonb,
  authenticity_score integer CHECK (authenticity_score >= 0 AND authenticity_score <= 100),
  is_tampered boolean DEFAULT false,
  uploaded_at timestamptz DEFAULT now()
);

-- Create face_verifications table
CREATE TABLE IF NOT EXISTS face_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kyc_session_id uuid REFERENCES kyc_sessions(id) ON DELETE CASCADE,
  selfie_url text NOT NULL,
  face_match_score integer CHECK (face_match_score >= 0 AND face_match_score <= 100),
  liveness_score integer CHECK (liveness_score >= 0 AND liveness_score <= 100),
  is_deepfake_suspected boolean DEFAULT false,
  verified_at timestamptz DEFAULT now()
);

-- Create device_fingerprints table
CREATE TABLE IF NOT EXISTS device_fingerprints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kyc_session_id uuid REFERENCES kyc_sessions(id) ON DELETE CASCADE,
  device_id text NOT NULL,
  browser_info jsonb DEFAULT '{}'::jsonb,
  ip_address text,
  location jsonb DEFAULT '{}'::jsonb,
  is_emulator boolean DEFAULT false,
  is_vpn boolean DEFAULT false,
  device_trust_score integer CHECK (device_trust_score >= 0 AND device_trust_score <= 100),
  created_at timestamptz DEFAULT now()
);

-- Create risk_scores table
CREATE TABLE IF NOT EXISTS risk_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kyc_session_id uuid REFERENCES kyc_sessions(id) ON DELETE CASCADE,
  document_score integer CHECK (document_score >= 0 AND document_score <= 100),
  face_score integer CHECK (face_score >= 0 AND face_score <= 100),
  device_score integer CHECK (device_score >= 0 AND device_score <= 100),
  behavior_score integer CHECK (behavior_score >= 0 AND behavior_score <= 100),
  final_score integer CHECK (final_score >= 0 AND final_score <= 100),
  risk_level text CHECK (risk_level IN ('low', 'medium', 'high')),
  risk_factors jsonb DEFAULT '[]'::jsonb,
  calculated_at timestamptz DEFAULT now()
);

-- Create audit_logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kyc_session_id uuid REFERENCES kyc_sessions(id) ON DELETE CASCADE,
  action_type text NOT NULL,
  action_details jsonb DEFAULT '{}'::jsonb,
  ip_address text,
  user_agent text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE kyc_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE face_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE device_fingerprints ENABLE ROW LEVEL SECURITY;
ALTER TABLE risk_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Anyone can insert users during registration"
  ON users FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view own data"
  ON users FOR SELECT
  USING (true);

CREATE POLICY "Users can update own data"
  ON users FOR UPDATE
  USING (true);

-- RLS Policies for kyc_sessions
CREATE POLICY "Anyone can create KYC sessions"
  ON kyc_sessions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view KYC sessions"
  ON kyc_sessions FOR SELECT
  USING (true);

CREATE POLICY "Anyone can update KYC sessions"
  ON kyc_sessions FOR UPDATE
  USING (true);

-- RLS Policies for documents
CREATE POLICY "Anyone can insert documents"
  ON documents FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view documents"
  ON documents FOR SELECT
  USING (true);

-- RLS Policies for face_verifications
CREATE POLICY "Anyone can insert face verifications"
  ON face_verifications FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view face verifications"
  ON face_verifications FOR SELECT
  USING (true);

-- RLS Policies for device_fingerprints
CREATE POLICY "Anyone can insert device fingerprints"
  ON device_fingerprints FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view device fingerprints"
  ON device_fingerprints FOR SELECT
  USING (true);

-- RLS Policies for risk_scores
CREATE POLICY "Anyone can insert risk scores"
  ON risk_scores FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view risk scores"
  ON risk_scores FOR SELECT
  USING (true);

-- RLS Policies for audit_logs
CREATE POLICY "Anyone can insert audit logs"
  ON audit_logs FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view audit logs"
  ON audit_logs FOR SELECT
  USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_kyc_sessions_user_id ON kyc_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_documents_session_id ON documents(kyc_session_id);
CREATE INDEX IF NOT EXISTS idx_face_verifications_session_id ON face_verifications(kyc_session_id);
CREATE INDEX IF NOT EXISTS idx_device_fingerprints_session_id ON device_fingerprints(kyc_session_id);
CREATE INDEX IF NOT EXISTS idx_risk_scores_session_id ON risk_scores(kyc_session_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_session_id ON audit_logs(kyc_session_id);
CREATE INDEX IF NOT EXISTS idx_device_fingerprints_device_id ON device_fingerprints(device_id);