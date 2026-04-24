import { supabase } from './supabase';

// Debug function to check what's in your provider_service_mapping table
export const debugProviderMappings = async () => {
  try {
    console.log('🔍 Debugging Provider Mappings...');
    
    // Get all mappings
    const { data: allMappings, error: allError } = await supabase
      .from('provider_service_mapping')
      .select('service_name, service_type, linked_subservices')
      .limit(10);
    
    console.log('📊 All mappings (first 10):', allMappings);
    
    // Get mappings for salon-related services
    const { data: salonMappings, error: salonError } = await supabase
      .from('provider_service_mapping')
      .select('*')
      .ilike('service_name', '%salon%');
    
    console.log('💄 Salon mappings:', salonMappings);
    
    // Get mappings for beauty-related services
    const { data: beautyMappings, error: beautyError } = await supabase
      .from('provider_service_mapping')
      .select('*')
      .ilike('service_name', '%beauty%');
    
    console.log('✨ Beauty mappings:', beautyMappings);
    
    // Get mappings for women-related services
    const { data: womenMappings, error: womenError } = await supabase
      .from('provider_service_mapping')
      .select('*')
      .ilike('service_name', '%women%');
    
    console.log('👩 Women mappings:', womenMappings);
    
    // Get all unique service names
    const { data: serviceNames, error: namesError } = await supabase
      .from('provider_service_mapping')
      .select('service_name, service_type, linked_subservices')
      .order('service_name');
    
    console.log('📝 All service names and subservices:', serviceNames);
    
    // Test search for a specific cart item title
    const testCartTitle = "Women's Salon Service"; // Replace with your actual cart item title
    const { data: testMappings, error: testError } = await supabase
      .from('provider_service_mapping')
      .select('*')
      .or(`service_name.eq.${testCartTitle},linked_subservices.cs.{${testCartTitle}}`);
    
    console.log(`🔍 Test search for "${testCartTitle}":`, testMappings);
    
    // Test the new approach - get mapping with company_verification directly
    const { data: mappingWithCompany, error: mappingError } = await supabase
      .from('provider_service_mapping')
      .select(`
        *,
        company_verification:providers_company_verification!company_id (
          company_name,
          verification_status
        )
      `)
      .eq('id', '00232ad9-84c3-409d-a9de-91f8c8265a19'); // The salon mapping ID
    
    console.log(`🔍 Salon Mapping with Company:`, mappingWithCompany);
    console.log(`❌ Salon Mapping Error:`, mappingError);
    
    // Check what company_verification records exist
    const { data: allCompanies, error: companiesError } = await supabase
      .from('providers_company_verification')
      .select('id, company_name, user_id')
      .limit(10);
    
    console.log(`🏢 All Company Verifications (first 10):`, allCompanies);
    console.log(`❌ Company Verifications Error:`, companiesError);
    
    // Test with the first available company ID
    if (allCompanies && allCompanies.length > 0) {
      const firstCompanyId = allCompanies[0].id;
      console.log(`🔧 Testing with company ID: ${firstCompanyId}`);
      
      // Update the salon mapping to use this company ID
      const { data: updateResult, error: updateError } = await supabase
        .from('provider_service_mapping')
        .update({ company_id: firstCompanyId })
        .eq('id', '00232ad9-84c3-409d-a9de-91f8c8265a19')
        .select();
      
      console.log(`✅ Updated salon mapping:`, updateResult);
      console.log(`❌ Update error:`, updateError);
    }
    
  } catch (error) {
    console.error('❌ Debug error:', error);
  }
};

// Call this function to debug
// debugProviderMappings();
