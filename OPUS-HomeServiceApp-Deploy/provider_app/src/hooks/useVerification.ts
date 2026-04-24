import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { getKyc } from '../utils/appState';

export interface VerificationStatus {
  isVerified: boolean;
  status: 'not_started' | 'pending' | 'under_review' | 'approved' | 'rejected';
  loading: boolean;
  error: string | null;
  verification: any | null;
  refreshVerification: () => Promise<void>;
}

export const useVerification = (): VerificationStatus => {
  const { user } = useAuth();
  const [verification, setVerification] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const lastFetchTime = useRef<number>(0);
  const CACHE_DURATION = 30000; // 30 seconds cache

  const loadVerification = useCallback(async (forceRefresh = false) => {
    if (!user) return;

    const now = Date.now();
    // Use cache if not forcing refresh and data is recent
    if (!forceRefresh && verification && (now - lastFetchTime.current) < CACHE_DURATION) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Check company verification, doctor details and acting driver details
      const [
        companyVerificationResult,
        doctorDetailsResult,
        actingDriverResult,
      ] = await Promise.all([
        api.companyVerification.getCompanyVerification(user.id),
        api.doctorDetails.getDoctorDetails(user.id),
        api.actingDrivers.getActingDriverDetails(user.id),
      ]);
      
      // If doctor details exist, treat as verified doctor consultation user
      if (doctorDetailsResult.data && !doctorDetailsResult.error) {
        const doctorData = Array.isArray(doctorDetailsResult.data) 
          ? doctorDetailsResult.data[0] 
          : doctorDetailsResult.data;
        
        // Create a verification-like object for doctor users
        setVerification({
          id: doctorData.id,
          user_id: user.id,
          selected_sector: 'Doctor Consultation',
          verification_status: 'approved', // Doctor details exist means KYC is complete
          company_name: doctorData.doctor_name,
          // Map doctor fields to verification structure for compatibility
          ...doctorData
        });
      } else if (actingDriverResult.data && !actingDriverResult.error) {
        // Treat acting drivers as a verified sector user when record exists
        const driverData = Array.isArray(actingDriverResult.data)
          ? actingDriverResult.data[0]
          : actingDriverResult.data;

        setVerification({
          id: driverData.id,
          user_id: user.id,
          selected_sector: driverData.selected_sector || 'Acting Drivers',
          verification_status: driverData.verification_status || 'approved',
          company_name: driverData.name,
          // Spread original data for compatibility with existing usages
          ...driverData,
        });
      } else if (companyVerificationResult.data && !companyVerificationResult.error) {
        // Use company verification data
        setVerification(companyVerificationResult.data);
      } else {
        // No verification found
        if (companyVerificationResult.error && companyVerificationResult.error.code === 'PGRST116') {
          setVerification(null);
        } else if (companyVerificationResult.error) {
          setError(companyVerificationResult.error.message);
        } else {
          setVerification(null);
        }
      }
      lastFetchTime.current = now;
    } catch (err) {
      setError('Failed to load verification status');
      console.error('Error loading verification:', err);
    } finally {
      setLoading(false);
    }
  }, [user, verification]);

  const refreshVerification = useCallback(async () => {
    await loadVerification(true);
  }, [loadVerification]);

  useEffect(() => {
    if (user) {
      loadVerification();
    } else {
      setVerification(null);
      setLoading(false);
      setError(null);
    }
  }, [user, loadVerification]);

  const getStatus = (): VerificationStatus['status'] => {
    // If local KYC flow has been completed (covers doctor flow), treat as approved
    const localKyc = getKyc();
    if (localKyc?.uploaded) return 'approved';
    if (!verification) return 'not_started';
    
    // If verification has selected_sector as 'Doctor Consultation', it means doctor details exist
    // and KYC is complete, so treat as approved
    if (verification.selected_sector === 'Doctor Consultation') {
      return 'approved';
    }
    
    return verification.verification_status || 'pending';
  };

  const isVerified = getStatus() === 'approved';

  return {
    isVerified,
    status: getStatus(),
    loading,
    error,
    verification,
    refreshVerification,
  };
};

export default useVerification;
