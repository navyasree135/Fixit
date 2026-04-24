import 'react-native-url-polyfill/auto';
import * as SecureStore from 'expo-secure-store';
import { createClient } from '@supabase/supabase-js';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    return SecureStore.getItemAsync(key);
  },
  setItem: (key: string, value: string) => {
    SecureStore.setItemAsync(key, value);
  },
  removeItem: (key: string) => {
    SecureStore.deleteItemAsync(key);
  },
};

const supabaseUrl = 'https://tjlhhivrpfmcuehgcigk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRqbGhoaXZycGZtY3VlaGdjaWdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5NjI5MzUsImV4cCI6MjA3MTUzODkzNX0.W8M-6tlXdwyZ9ZJtP6qp09_r6Ipq3QGDWLZOqs2F73M';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter as any,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    // Add error handling for refresh token issues
    flowType: 'pkce',
  },
});