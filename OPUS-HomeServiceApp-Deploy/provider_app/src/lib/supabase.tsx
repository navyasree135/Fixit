import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://tjlhhivrpfmcuehgcigk.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRqbGhoaXZycGZtY3VlaGdjaWdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5NjI5MzUsImV4cCI6MjA3MTUzODkzNX0.W8M-6tlXdwyZ9ZJtP6qp09_r6Ipq3QGDWLZOqs2F73M';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // We handle deep links manually in AuthContext
  },
})

export interface Database {
  public: {
    Tables: {
      providers_profiles: {
        Row: { id: string; email: string; full_name: string | null; avatar_url: string | null; phone: string | null; created_at: string; updated_at: string }
        Insert: { id: string; email: string; full_name?: string | null; avatar_url?: string | null; phone?: string | null; created_at?: string; updated_at?: string }
        Update: { id?: string; email?: string; full_name?: string | null; avatar_url?: string | null; phone?: string | null; created_at?: string; updated_at?: string }
      }
      providers_services: {
        Row: { id: number; user_id: string; service_name: string; service_type: string; description: string | null; status: string; submitted_at: string; updated_at: string }
        Insert: { user_id: string; service_name: string; service_type: string; description?: string | null; status?: string; submitted_at?: string; updated_at?: string }
        Update: { service_name?: string; service_type?: string; description?: string | null; status?: string; updated_at?: string }
      }
      providers_documents: {
        Row: { id: number; user_id: string; service_id: number | null; document_type: string; file_url: string; file_name: string; uploaded_at: string }
        Insert: { user_id: string; service_id?: number | null; document_type: string; file_url: string; file_name: string; uploaded_at?: string }
        Update: { document_type?: string; file_url?: string; file_name?: string }
      }
      providers_bookings: {
        Row: { id: number; provider_id: string; customer_id: string; service_id: number; booking_date: string; status: string; customer_address: string | null; customer_phone: string | null; notes: string | null; created_at: string; updated_at: string }
        Insert: { provider_id: string; customer_id: string; service_id: number; booking_date: string; status?: string; customer_address?: string | null; customer_phone?: string | null; notes?: string | null; created_at?: string; updated_at?: string }
        Update: { status?: string; customer_address?: string | null; customer_phone?: string | null; notes?: string | null; updated_at?: string }
      }
      providers_earnings: {
        Row: { id: number; provider_id: string; booking_id: number; amount: number; commission_rate: number; net_amount: number; status: string; paid_at: string | null; created_at: string }
        Insert: { provider_id: string; booking_id: number; amount: number; commission_rate?: number; net_amount: number; status?: string; paid_at?: string | null; created_at?: string }
        Update: { amount?: number; commission_rate?: number; net_amount?: number; status?: string; paid_at?: string | null }
      }
      providers_company_verification: {
        Row: { 
          id: string; 
          user_id: string; 
          company_name: string; 
          gst_number: string | null; 
          official_email: string; 
          contact_number: string; 
          business_type: string | null; 
          business_address: string | null; 
          verification_status: 'pending' | 'under_review' | 'approved' | 'rejected'; 
          verification_notes: string | null; 
          verified_at: string | null; 
          verified_by: string | null; 
          documents_required: any; 
          documents_submitted: any; 
          created_at: string; 
          updated_at: string 
        }
        Insert: { 
          user_id: string; 
          company_name: string; 
          gst_number?: string | null; 
          official_email: string; 
          contact_number: string; 
          business_type?: string | null; 
          business_address?: string | null; 
          verification_status?: 'pending' | 'under_review' | 'approved' | 'rejected'; 
          verification_notes?: string | null; 
          verified_at?: string | null; 
          verified_by?: string | null; 
          documents_required?: any; 
          documents_submitted?: any; 
          created_at?: string; 
          updated_at?: string 
        }
        Update: { 
          company_name?: string; 
          gst_number?: string | null; 
          official_email?: string; 
          contact_number?: string; 
          business_type?: string | null; 
          business_address?: string | null; 
          verification_status?: 'pending' | 'under_review' | 'approved' | 'rejected'; 
          verification_notes?: string | null; 
          verified_at?: string | null; 
          verified_by?: string | null; 
          documents_required?: any; 
          documents_submitted?: any; 
          updated_at?: string 
        }
      }
      providers_verification_documents: {
        Row: { 
          id: string; 
          verification_id: string; 
          user_id: string; 
          document_type: string; 
          document_name: string; 
          file_url: string; 
          file_size: number | null; 
          mime_type: string | null; 
          document_status: 'pending' | 'approved' | 'rejected'; 
          rejection_reason: string | null; 
          verified_at: string | null; 
          verified_by: string | null; 
          uploaded_at: string; 
          updated_at: string 
        }
        Insert: { 
          verification_id: string; 
          user_id: string; 
          document_type: string; 
          document_name: string; 
          file_url: string; 
          file_size?: number | null; 
          mime_type?: string | null; 
          document_status?: 'pending' | 'approved' | 'rejected'; 
          rejection_reason?: string | null; 
          verified_at?: string | null; 
          verified_by?: string | null; 
          uploaded_at?: string; 
          updated_at?: string 
        }
        Update: { 
          document_type?: string; 
          document_name?: string; 
          file_url?: string; 
          file_size?: number | null; 
          mime_type?: string | null; 
          document_status?: 'pending' | 'approved' | 'rejected'; 
          rejection_reason?: string | null; 
          verified_at?: string | null; 
          verified_by?: string | null; 
          updated_at?: string 
        }
      }
      // providers_verification_workflow table removed - documents auto-verified
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
  }
}

export const auth = {
  signUp: async (email: string, password: string, fullName?: string) => {
    const { data, error } = await supabase.auth.signUp({ 
      email, 
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })
    return { data, error }
  },
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { data, error }
  },
  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  },
  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser()
    return user
  },
  onAuthStateChange: (callback: (event: string, session: any) => void) => {
    return supabase.auth.onAuthStateChange(callback)
  },
  resetPassword: async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email)
    return { data, error }
  }
}

// User profile management functions
export const userProfile = {
  getProfile: async (userId: string) => {
    const { data, error } = await supabase
      .from('providers_profiles')
      .select('*')
      .eq('id', userId)
      .single()
    return { data, error }
  },
  updateProfile: async (userId: string, updates: { full_name?: string; avatar_url?: string; phone?: string }) => {
    const { data, error } = await supabase
      .from('providers_profiles')
      .update(updates)
      .eq('id', userId)
      .select()
    return { data, error }
  },
  createProfile: async (userId: string, email: string, fullName?: string, phone?: string) => {
    try {
      const { data, error } = await supabase
        .from('providers_profiles')
        .insert({
          id: userId,
          email,
          full_name: fullName || null,
          phone: phone || null,
        })
        .select()
      
      if (error) {
        console.error('Profile creation error:', {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
          userId,
          email,
        })
      }
      
      return { data, error }
    } catch (error) {
      console.error('Profile creation exception:', error)
      return { data: null, error: error as any }
    }
  }
}

export default supabase
