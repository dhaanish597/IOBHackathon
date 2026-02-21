import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          phone: string | null;
          full_name: string;
          status: 'pending' | 'approved' | 'rejected' | 'under_review';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['users']['Insert']>;
      };
      kyc_sessions: {
        Row: {
          id: string;
          user_id: string;
          session_status: 'started' | 'document_uploaded' | 'face_captured' | 'completed';
          final_risk_score: number | null;
          final_decision: 'approved' | 'rejected' | 'manual_review' | null;
          started_at: string;
          completed_at: string | null;
        };
        Insert: Omit<Database['public']['Tables']['kyc_sessions']['Row'], 'id' | 'started_at'>;
        Update: Partial<Database['public']['Tables']['kyc_sessions']['Insert']>;
      };
    };
  };
};
