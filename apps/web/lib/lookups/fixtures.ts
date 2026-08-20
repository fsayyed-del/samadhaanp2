import type { LookupDatasetResponse } from '@aff/contracts';

/**
 * Standard National Lookup Dataset:
 * States, Districts, and ART Centres across India
 * Version: 2026.1.0
 */
export const DefaultLookupDataset: LookupDatasetResponse = {
  datasetId: 'art-centres-national',
  version: '2026.1.0',
  publishedAt: '2026-08-20T00:00:00.000Z',
  states: [
    { id: 'state_mh', name: 'Maharashtra' },
    { id: 'state_dl', name: 'Delhi' },
    { id: 'state_ka', name: 'Karnataka' },
    { id: 'state_tn', name: 'Tamil Nadu' },
    { id: 'state_ts', name: 'Telangana' },
    { id: 'state_up', name: 'Uttar Pradesh' },
  ],
  districts: [
    // Maharashtra
    { id: 'dist_mumbai', name: 'Mumbai City', stateId: 'state_mh' },
    { id: 'dist_mumbai_sub', name: 'Mumbai Suburban', stateId: 'state_mh' },
    { id: 'dist_pune', name: 'Pune', stateId: 'state_mh' },
    { id: 'dist_nagpur', name: 'Nagpur', stateId: 'state_mh' },
    { id: 'dist_thane', name: 'Thane', stateId: 'state_mh' },

    // Delhi
    { id: 'dist_central_delhi', name: 'Central Delhi', stateId: 'state_dl' },
    { id: 'dist_south_delhi', name: 'South Delhi', stateId: 'state_dl' },
    { id: 'dist_east_delhi', name: 'East Delhi', stateId: 'state_dl' },

    // Karnataka
    { id: 'dist_bengaluru_urban', name: 'Bengaluru Urban', stateId: 'state_ka' },
    { id: 'dist_mysuru', name: 'Mysuru', stateId: 'state_ka' },
    { id: 'dist_belagavi', name: 'Belagavi', stateId: 'state_ka' },

    // Tamil Nadu
    { id: 'dist_chennai', name: 'Chennai', stateId: 'state_tn' },
    { id: 'dist_coimbatore', name: 'Coimbatore', stateId: 'state_tn' },
    { id: 'dist_madurai', name: 'Madurai', stateId: 'state_tn' },

    // Telangana
    { id: 'dist_hyderabad', name: 'Hyderabad', stateId: 'state_ts' },
    { id: 'dist_rangareddy', name: 'Ranga Reddy', stateId: 'state_ts' },

    // Uttar Pradesh
    { id: 'dist_lucknow', name: 'Lucknow', stateId: 'state_up' },
    { id: 'dist_varanasi', name: 'Varanasi', stateId: 'state_up' },
    { id: 'dist_kanpur', name: 'Kanpur Nagar', stateId: 'state_up' },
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
      active: true,
    },
    {
      id: 'artc_jj_mumbai',
      name: 'Grant Medical College & Sir JJ Hospital ART Centre, Byculla',
      code: 'MH-MUM-02',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai',
      districtName: 'Mumbai City',
      active: true,
    },
    {
      id: 'artc_nair_mumbai',
      name: 'BYL Nair Charitable Hospital ART Centre, Mumbai Central',
      code: 'MH-MUM-03',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai',
      districtName: 'Mumbai City',
      active: true,
    },

    // Mumbai Suburban
    {
      id: 'artc_sion_mumbai',
      name: 'Lokmanya Tilak Municipal General Hospital (Sion) ART Centre',
      code: 'MH-MUM-04',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai_sub',
      districtName: 'Mumbai Suburban',
      active: true,
    },
    {
      id: 'artc_cooper_mumbai',
      name: 'RN Cooper Hospital ART Centre, Juhu',
      code: 'MH-MUM-05',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai_sub',
      districtName: 'Mumbai Suburban',
      active: true,
    },

    // Pune
    {
      id: 'artc_sassoon_pune',
      name: 'BJ Government Medical College & Sassoon General Hospital ART Centre, Pune',
      code: 'MH-PUN-01',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_pune',
      districtName: 'Pune',
      active: true,
    },
    {
      id: 'artc_ycm_pune',
      name: 'Yashwantrao Chavan Memorial (YCM) Hospital ART Centre, Pimpri',
      code: 'MH-PUN-02',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_pune',
      districtName: 'Pune',
      active: true,
    },

    // Delhi
    {
      id: 'artc_aiims_delhi',
      name: 'AIIMS New Delhi ART Centre, Ansari Nagar',
      code: 'DL-CEN-01',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_central_delhi',
      districtName: 'Central Delhi',
      active: true,
    },
    {
      id: 'artc_safdarjung_delhi',
      name: 'VMMC & Safdarjung Hospital ART Centre, New Delhi',
      code: 'DL-SOU-01',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_south_delhi',
      districtName: 'South Delhi',
      active: true,
    },
    {
      id: 'artc_r陰_delhi',
      name: 'Dr. Ram Manohar Lohia (RML) Hospital ART Centre',
      code: 'DL-CEN-02',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_central_delhi',
      districtName: 'Central Delhi',
      active: true,
    },

    // Bengaluru Urban
    {
      id: 'artc_bowring_blr',
      name: 'Bowring & Lady Curzon Hospital ART Centre, Bengaluru',
      code: 'KA-BLR-01',
      stateId: 'state_ka',
      stateName: 'Karnataka',
      districtId: 'dist_bengaluru_urban',
      districtName: 'Bengaluru Urban',
      active: true,
    },
    {
      id: 'artc_victoria_blr',
      name: 'Victoria Hospital (BMCRI) ART Centre, Bengaluru',
      code: 'KA-BLR-02',
      stateId: 'state_ka',
      stateName: 'Karnataka',
      districtId: 'dist_bengaluru_urban',
      districtName: 'Bengaluru Urban',
      active: true,
    },

    // Chennai
    {
      id: 'artc_gh_chennai',
      name: 'Rajiv Gandhi Government General Hospital ART Centre, Chennai',
      code: 'TN-CHE-01',
      stateId: 'state_tn',
      stateName: 'Tamil Nadu',
      districtId: 'dist_chennai',
      districtName: 'Chennai',
      active: true,
    },
    {
      id: 'artc_stanley_chennai',
      name: 'Government Stanley Medical College Hospital ART Centre, Chennai',
      code: 'TN-CHE-02',
      stateId: 'state_tn',
      stateName: 'Tamil Nadu',
      districtId: 'dist_chennai',
      districtName: 'Chennai',
      active: true,
    },

    // Hyderabad
    {
      id: 'artc_osmania_hyd',
      name: 'Osmania General Hospital ART Centre, Afzalgunj, Hyderabad',
      code: 'TS-HYD-01',
      stateId: 'state_ts',
      stateName: 'Telangana',
      districtId: 'dist_hyderabad',
      districtName: 'Hyderabad',
      active: true,
    },
    {
      id: 'artc_gandhi_hyd',
      name: 'Gandhi Hospital ART Centre, Musheerabad, Secunderabad',
      code: 'TS-HYD-02',
      stateId: 'state_ts',
      stateName: 'Telangana',
      districtId: 'dist_hyderabad',
      districtName: 'Hyderabad',
      active: true,
    },

    // Lucknow
    {
      id: 'artc_kgmu_lko',
      name: "King George's Medical University (KGMU) ART Centre, Lucknow",
      code: 'UP-LKO-01',
      stateId: 'state_up',
      stateName: 'Uttar Pradesh',
      districtId: 'dist_lucknow',
      districtName: 'Lucknow',
      active: true,
    },
    {
      id: 'artc_r陰_lko',
      name: 'Dr. Ram Manohar Lohia Institute of Medical Sciences ART Centre, Lucknow',
      code: 'UP-LKO-02',
      stateId: 'state_up',
      stateName: 'Uttar Pradesh',
      districtId: 'dist_lucknow',
      districtName: 'Lucknow',
      active: true,
    },
  ],
};
