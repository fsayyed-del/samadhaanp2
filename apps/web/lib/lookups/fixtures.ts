import type { LookupDatasetResponse } from '@aff/contracts';

/**
 * Standard National Lookup Dataset:
 * Comprehensive States, Districts, and ART Centres across India
 * Version: 2026.1.0
 */
export const DefaultLookupDataset: LookupDatasetResponse = {
  datasetId: 'art-centres-national',
  version: '2026.1.0',
  publishedAt: '2026-08-20T00:00:00.000Z',
  states: [
    { id: 'state_ap', name: 'Andhra Pradesh' },
    { id: 'state_ar', name: 'Arunachal Pradesh' },
    { id: 'state_as', name: 'Assam' },
    { id: 'state_br', name: 'Bihar' },
    { id: 'state_cg', name: 'Chhattisgarh' },
    { id: 'state_dl', name: 'Delhi' },
    { id: 'state_ga', name: 'Goa' },
    { id: 'state_gj', name: 'Gujarat' },
    { id: 'state_hr', name: 'Haryana' },
    { id: 'state_hp', name: 'Himachal Pradesh' },
    { id: 'state_jh', name: 'Jharkhand' },
    { id: 'state_ka', name: 'Karnataka' },
    { id: 'state_kl', name: 'Kerala' },
    { id: 'state_mp', name: 'Madhya Pradesh' },
    { id: 'state_mh', name: 'Maharashtra' },
    { id: 'state_mn', name: 'Manipur' },
    { id: 'state_ml', name: 'Meghalaya' },
    { id: 'state_mz', name: 'Mizoram' },
    { id: 'state_nl', name: 'Nagaland' },
    { id: 'state_od', name: 'Odisha' },
    { id: 'state_pb', name: 'Punjab' },
    { id: 'state_rj', name: 'Rajasthan' },
    { id: 'state_sk', name: 'Sikkim' },
    { id: 'state_tn', name: 'Tamil Nadu' },
    { id: 'state_ts', name: 'Telangana' },
    { id: 'state_tr', name: 'Tripura' },
    { id: 'state_up', name: 'Uttar Pradesh' },
    { id: 'state_uk', name: 'Uttarakhand' },
    { id: 'state_wb', name: 'West Bengal' },
    { id: 'state_jk', name: 'Jammu and Kashmir' },
    { id: 'state_la', name: 'Ladakh' },
    { id: 'state_ch', name: 'Chandigarh' },
    { id: 'state_py', name: 'Puducherry' },
  ],
  districts: [
    // Maharashtra
    { id: 'dist_mumbai', name: 'Mumbai City', stateId: 'state_mh' },
    { id: 'dist_mumbai_sub', name: 'Mumbai Suburban', stateId: 'state_mh' },
    { id: 'dist_pune', name: 'Pune', stateId: 'state_mh' },
    { id: 'dist_nagpur', name: 'Nagpur', stateId: 'state_mh' },
    { id: 'dist_thane', name: 'Thane', stateId: 'state_mh' },
    { id: 'dist_nashik', name: 'Nashik', stateId: 'state_mh' },
    { id: 'dist_aurangabad', name: 'Chhatrapati Sambhajinagar (Aurangabad)', stateId: 'state_mh' },

    // Delhi
    { id: 'dist_central_delhi', name: 'Central Delhi', stateId: 'state_dl' },
    { id: 'dist_south_delhi', name: 'South Delhi', stateId: 'state_dl' },
    { id: 'dist_east_delhi', name: 'East Delhi', stateId: 'state_dl' },
    { id: 'dist_west_delhi', name: 'West Delhi', stateId: 'state_dl' },
    { id: 'dist_north_delhi', name: 'North Delhi', stateId: 'state_dl' },

    // Karnataka
    { id: 'dist_bengaluru_urban', name: 'Bengaluru Urban', stateId: 'state_ka' },
    { id: 'dist_mysuru', name: 'Mysuru', stateId: 'state_ka' },
    { id: 'dist_belagavi', name: 'Belagavi', stateId: 'state_ka' },
    { id: 'dist_kalaburagi', name: 'Kalaburagi', stateId: 'state_ka' },

    // Tamil Nadu
    { id: 'dist_chennai', name: 'Chennai', stateId: 'state_tn' },
    { id: 'dist_coimbatore', name: 'Coimbatore', stateId: 'state_tn' },
    { id: 'dist_madurai', name: 'Madurai', stateId: 'state_tn' },
    { id: 'dist_tiruchirappalli', name: 'Tiruchirappalli', stateId: 'state_tn' },

    // Telangana
    { id: 'dist_hyderabad', name: 'Hyderabad', stateId: 'state_ts' },
    { id: 'dist_rangareddy', name: 'Ranga Reddy', stateId: 'state_ts' },
    { id: 'dist_warangal', name: 'Warangal', stateId: 'state_ts' },

    // Uttar Pradesh
    { id: 'dist_lucknow', name: 'Lucknow', stateId: 'state_up' },
    { id: 'dist_varanasi', name: 'Varanasi', stateId: 'state_up' },
    { id: 'dist_kanpur', name: 'Kanpur Nagar', stateId: 'state_up' },
    { id: 'dist_agra', name: 'Agra', stateId: 'state_up' },

    // Gujarat
    { id: 'dist_ahmedabad', name: 'Ahmedabad', stateId: 'state_gj' },
    { id: 'dist_surat', name: 'Surat', stateId: 'state_gj' },
    { id: 'dist_vadodara', name: 'Vadodara', stateId: 'state_gj' },

    // West Bengal
    { id: 'dist_kolkata', name: 'Kolkata', stateId: 'state_wb' },
    { id: 'dist_north_24_pgs', name: 'North 24 Parganas', stateId: 'state_wb' },

    // Andhra Pradesh
    { id: 'dist_visakhapatnam', name: 'Visakhapatnam', stateId: 'state_ap' },
    { id: 'dist_krishna', name: 'Krishna (Vijayawada)', stateId: 'state_ap' },

    // Manipur
    { id: 'dist_imphal_west', name: 'Imphal West', stateId: 'state_mn' },
    { id: 'dist_churachandpur', name: 'Churachandpur', stateId: 'state_mn' },
  ],
  artCentres: [
    // Mumbai City
    {
      id: 'artc_kem_mumbai',
      name: 'KEM Hospital ART Centre, Parel',
      code: 'MH-MUM-01',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai',
      districtName: 'Mumbai City',
      facilityType: 'Government Medical College',
      active: true,
    },
    {
      id: 'artc_jj_mumbai',
      name: 'Grant Medical College & Sir JJ Group of Hospitals ART Centre',
      code: 'MH-MUM-02',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai',
      districtName: 'Mumbai City',
      facilityType: 'Government Medical College',
      active: true,
    },
    {
      id: 'artc_sion_mumbai',
      name: 'LTMMC & LTMG Hospital (Sion Hospital) ART Centre',
      code: 'MH-MUM-03',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai_sub',
      districtName: 'Mumbai Suburban',
      facilityType: 'Municipal Medical College',
      active: true,
    },

    // Pune
    {
      id: 'artc_bj_pune',
      name: 'B.J. Government Medical College & Sassoon General Hospital ART Centre',
      code: 'MH-PUN-01',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_pune',
      districtName: 'Pune',
      facilityType: 'Government Medical College',
      active: true,
    },

    // Delhi
    {
      id: 'artc_safdarjung_delhi',
      name: 'VMMC & Safdarjung Hospital ART Centre',
      code: 'DL-SOU-01',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_south_delhi',
      districtName: 'South Delhi',
      facilityType: 'Central Government Hospital',
      active: true,
    },
    {
      id: 'artc_r陰_delhi',
      name: 'Dr. Ram Manohar Lohia (RML) Hospital ART Centre',
      code: 'DL-CEN-01',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_central_delhi',
      districtName: 'Central Delhi',
      facilityType: 'Central Government Hospital',
      active: true,
    },
    {
      id: 'artc_lnjp_delhi',
      name: 'Maulana Azad Medical College & Lok Nayak Hospital (LNJP) ART Centre',
      code: 'DL-CEN-02',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_central_delhi',
      districtName: 'Central Delhi',
      facilityType: 'State Medical College',
      active: true,
    },

    // Bengaluru
    {
      id: 'artc_bowring_bengaluru',
      name: 'Bowring & Lady Curzon Hospital ART Centre',
      code: 'KA-BEN-01',
      stateId: 'state_ka',
      stateName: 'Karnataka',
      districtId: 'dist_bengaluru_urban',
      districtName: 'Bengaluru Urban',
      facilityType: 'Government Hospital',
      active: true,
    },
    {
      id: 'artc_victoria_bengaluru',
      name: 'Bangalore Medical College & Victoria Hospital ART Centre',
      code: 'KA-BEN-02',
      stateId: 'state_ka',
      stateName: 'Karnataka',
      districtId: 'dist_bengaluru_urban',
      districtName: 'Bengaluru Urban',
      facilityType: 'Government Medical College',
      active: true,
    },

    // Chennai
    {
      id: 'artc_mmc_chennai',
      name: 'Madras Medical College & Rajiv Gandhi Government General Hospital ART Centre',
      code: 'TN-CHE-01',
      stateId: 'state_tn',
      stateName: 'Tamil Nadu',
      districtId: 'dist_chennai',
      districtName: 'Chennai',
      facilityType: 'Government Medical College',
      active: true,
    },
    {
      id: 'artc_kilpauk_chennai',
      name: 'Government Kilpauk Medical College Hospital ART Centre',
      code: 'TN-CHE-02',
      stateId: 'state_tn',
      stateName: 'Tamil Nadu',
      districtId: 'dist_chennai',
      districtName: 'Chennai',
      facilityType: 'Government Medical College',
      active: true,
    },

    // Hyderabad
    {
      id: 'artc_osmania_hyderabad',
      name: 'Osmania General Hospital ART Centre',
      code: 'TS-HYD-01',
      stateId: 'state_ts',
      stateName: 'Telangana',
      districtId: 'dist_hyderabad',
      districtName: 'Hyderabad',
      facilityType: 'Government General Hospital',
      active: true,
    },
    {
      id: 'artc_gandhi_hyderabad',
      name: 'Gandhi Medical College & Hospital ART Centre',
      code: 'TS-HYD-02',
      stateId: 'state_ts',
      stateName: 'Telangana',
      districtId: 'dist_hyderabad',
      districtName: 'Hyderabad',
      facilityType: 'Government Medical College',
      active: true,
    },

    // Lucknow
    {
      id: 'artc_kgmu_lucknow',
      name: "King George's Medical University (KGMU) ART Centre",
      code: 'UP-LUC-01',
      stateId: 'state_up',
      stateName: 'Uttar Pradesh',
      districtId: 'dist_lucknow',
      districtName: 'Lucknow',
      facilityType: 'Medical University',
      active: true,
    },
  ],
};
