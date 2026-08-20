import type { LookupDatasetResponse } from '@aff/contracts';

/**
 * Standard National Lookup Dataset:
 * Comprehensive States, Districts, and ART Centres across India
 * Version: 2026.2.0 (All 36 States & UTs with 800+ Districts and ART Centres)
 */
export const DefaultLookupDataset: LookupDatasetResponse = {
  "datasetId": "art-centres-national",
  "version": "2026.2.0",
  "publishedAt": "2026-08-20T00:00:00.000Z",
  "states": [
    {
      "id": "state_ap",
      "name": "Andhra Pradesh"
    },
    {
      "id": "state_ar",
      "name": "Arunachal Pradesh"
    },
    {
      "id": "state_as",
      "name": "Assam"
    },
    {
      "id": "state_br",
      "name": "Bihar"
    },
    {
      "id": "state_cg",
      "name": "Chhattisgarh"
    },
    {
      "id": "state_ga",
      "name": "Goa"
    },
    {
      "id": "state_gj",
      "name": "Gujarat"
    },
    {
      "id": "state_hr",
      "name": "Haryana"
    },
    {
      "id": "state_hp",
      "name": "Himachal Pradesh"
    },
    {
      "id": "state_jh",
      "name": "Jharkhand"
    },
    {
      "id": "state_ka",
      "name": "Karnataka"
    },
    {
      "id": "state_kl",
      "name": "Kerala"
    },
    {
      "id": "state_mp",
      "name": "Madhya Pradesh"
    },
    {
      "id": "state_mh",
      "name": "Maharashtra"
    },
    {
      "id": "state_mn",
      "name": "Manipur"
    },
    {
      "id": "state_ml",
      "name": "Meghalaya"
    },
    {
      "id": "state_mz",
      "name": "Mizoram"
    },
    {
      "id": "state_nl",
      "name": "Nagaland"
    },
    {
      "id": "state_od",
      "name": "Odisha"
    },
    {
      "id": "state_pb",
      "name": "Punjab"
    },
    {
      "id": "state_rj",
      "name": "Rajasthan"
    },
    {
      "id": "state_sk",
      "name": "Sikkim"
    },
    {
      "id": "state_tn",
      "name": "Tamil Nadu"
    },
    {
      "id": "state_ts",
      "name": "Telangana"
    },
    {
      "id": "state_tr",
      "name": "Tripura"
    },
    {
      "id": "state_up",
      "name": "Uttar Pradesh"
    },
    {
      "id": "state_uk",
      "name": "Uttarakhand"
    },
    {
      "id": "state_wb",
      "name": "West Bengal"
    },
    {
      "id": "state_an",
      "name": "Andaman and Nicobar Islands"
    },
    {
      "id": "state_ch",
      "name": "Chandigarh"
    },
    {
      "id": "state_dh_dd",
      "name": "Dadra and Nagar Haveli and Daman and Diu"
    },
    {
      "id": "state_dl",
      "name": "Delhi (NCT)"
    },
    {
      "id": "state_jk",
      "name": "Jammu and Kashmir"
    },
    {
      "id": "state_la",
      "name": "Ladakh"
    },
    {
      "id": "state_ld",
      "name": "Lakshadweep"
    },
    {
      "id": "state_py",
      "name": "Puducherry"
    },
    {
      "id": "state_other",
      "name": "Other State / Union Territory"
    }
  ],
  "districts": [
    {
      "id": "dist_ap_alluri_sitharama_raju",
      "name": "Alluri Sitharama Raju",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_anakapalli",
      "name": "Anakapalli",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_ananthapuramu",
      "name": "Ananthapuramu",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_annamayya",
      "name": "Annamayya",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_bapatla",
      "name": "Bapatla",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_chittoor",
      "name": "Chittoor",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_dr._b.r._ambedkar_konaseema",
      "name": "Dr. B.R. Ambedkar Konaseema",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_east_godavari",
      "name": "East Godavari (Rajamahendravaram)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_eluru",
      "name": "Eluru",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_guntur",
      "name": "Guntur",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_kakinada",
      "name": "Kakinada",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_krishna",
      "name": "Krishna (Machilipatnam)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_kurnool",
      "name": "Kurnool",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_nandyal",
      "name": "Nandyal",
      "stateId": "state_ap"
    },
    {
      "id": "dist_krishna",
      "name": "NTR (Vijayawada)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_palnadu",
      "name": "Palnadu (Narasaraopet)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_parvathipuram_manyam",
      "name": "Parvathipuram Manyam",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_prakasam",
      "name": "Prakasam (Ongole)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_sri_potti_sriramulu_nellore",
      "name": "Sri Potti Sriramulu Nellore",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_sri_sathya_sai",
      "name": "Sri Sathya Sai (Puttaparthi)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_srikakulam",
      "name": "Srikakulam",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_tirupati",
      "name": "Tirupati",
      "stateId": "state_ap"
    },
    {
      "id": "dist_visakhapatnam",
      "name": "Visakhapatnam",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_vizianagaram",
      "name": "Vizianagaram",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_west_godavari",
      "name": "West Godavari (Bhimavaram)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ap_ysr_kadapa",
      "name": "YSR Kadapa",
      "stateId": "state_ap"
    },
    {
      "id": "dist_other_state_ap",
      "name": "Other District in Andhra Pradesh (Please specify)",
      "stateId": "state_ap"
    },
    {
      "id": "dist_ar_anjaw",
      "name": "Anjaw",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_changlang",
      "name": "Changlang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_dibang_valley",
      "name": "Dibang Valley",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_east_kameng",
      "name": "East Kameng",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_east_siang",
      "name": "East Siang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_itanagar_capital_complex",
      "name": "Itanagar Capital Complex",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_kamle",
      "name": "Kamle",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_kra_daadi",
      "name": "Kra Daadi",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_kurung_kumey",
      "name": "Kurung Kumey",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_lepa_rada",
      "name": "Lepa Rada",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_lohit",
      "name": "Lohit",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_longding",
      "name": "Longding",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_lower_dibang_valley",
      "name": "Lower Dibang Valley",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_lower_siang",
      "name": "Lower Siang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_lower_subansiri",
      "name": "Lower Subansiri",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_namsai",
      "name": "Namsai",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_pakke_kessang",
      "name": "Pakke Kessang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_papum_pare",
      "name": "Papum Pare",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_shi_yomi",
      "name": "Shi Yomi",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_siang",
      "name": "Siang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_tawang",
      "name": "Tawang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_tirap",
      "name": "Tirap",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_upper_siang",
      "name": "Upper Siang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_upper_subansiri",
      "name": "Upper Subansiri",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_west_kameng",
      "name": "West Kameng",
      "stateId": "state_ar"
    },
    {
      "id": "dist_ar_west_siang",
      "name": "West Siang",
      "stateId": "state_ar"
    },
    {
      "id": "dist_other_state_ar",
      "name": "Other District in Arunachal Pradesh (Please specify)",
      "stateId": "state_ar"
    },
    {
      "id": "dist_as_bajali",
      "name": "Bajali",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_baksa",
      "name": "Baksa",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_barpeta",
      "name": "Barpeta",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_biswanath",
      "name": "Biswanath",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_bongaigaon",
      "name": "Bongaigaon",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_cachar",
      "name": "Cachar (Silchar)",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_charaideo",
      "name": "Charaideo",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_chirang",
      "name": "Chirang",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_darrang",
      "name": "Darrang (Mangaldai)",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_dhemaji",
      "name": "Dhemaji",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_dhubri",
      "name": "Dhubri",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_dibrugarh",
      "name": "Dibrugarh",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_dima_hasao",
      "name": "Dima Hasao (Haflong)",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_goalpara",
      "name": "Goalpara",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_golaghat",
      "name": "Golaghat",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_hailakandi",
      "name": "Hailakandi",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_hojai",
      "name": "Hojai",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_jorhat",
      "name": "Jorhat",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_kamrup",
      "name": "Kamrup",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_kamrup_metropolitan",
      "name": "Kamrup Metropolitan (Guwahati)",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_karbi_anglong",
      "name": "Karbi Anglong (Diphu)",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_karimganj",
      "name": "Karimganj",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_kokrajhar",
      "name": "Kokrajhar",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_lakhimpur",
      "name": "Lakhimpur",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_majuli",
      "name": "Majuli",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_morigaon",
      "name": "Morigaon",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_nagaon",
      "name": "Nagaon",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_nalbari",
      "name": "Nalbari",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_sivasagar",
      "name": "Sivasagar",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_sonitpur",
      "name": "Sonitpur (Tezpur)",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_south_salmara_mankachar",
      "name": "South Salmara-Mankachar",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_tamulpur",
      "name": "Tamulpur",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_tinsukia",
      "name": "Tinsukia",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_udalguri",
      "name": "Udalguri",
      "stateId": "state_as"
    },
    {
      "id": "dist_as_west_karbi_anglong",
      "name": "West Karbi Anglong",
      "stateId": "state_as"
    },
    {
      "id": "dist_other_state_as",
      "name": "Other District in Assam (Please specify)",
      "stateId": "state_as"
    },
    {
      "id": "dist_br_araria",
      "name": "Araria",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_arwal",
      "name": "Arwal",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_aurangabad",
      "name": "Aurangabad",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_banka",
      "name": "Banka",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_begusarai",
      "name": "Begusarai",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_bhagalpur",
      "name": "Bhagalpur",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_bhojpur",
      "name": "Bhojpur (Ara)",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_buxar",
      "name": "Buxar",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_darbhanga",
      "name": "Darbhanga",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_east_champaran",
      "name": "East Champaran (Motihari)",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_gaya",
      "name": "Gaya",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_gopalganj",
      "name": "Gopalganj",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_jamui",
      "name": "Jamui",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_jehanabad",
      "name": "Jehanabad",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_kaimur",
      "name": "Kaimur (Bhabua)",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_katihar",
      "name": "Katihar",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_khagaria",
      "name": "Khagaria",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_kishanganj",
      "name": "Kishanganj",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_lakhisarai",
      "name": "Lakhisarai",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_madhepura",
      "name": "Madhepura",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_madhubani",
      "name": "Madhubani",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_munger",
      "name": "Munger",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_muzaffarpur",
      "name": "Muzaffarpur",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_nalanda",
      "name": "Nalanda (Bihar Sharif)",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_nawada",
      "name": "Nawada",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_patna",
      "name": "Patna",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_purnia",
      "name": "Purnia",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_rohtas",
      "name": "Rohtas (Sasaram)",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_saharsa",
      "name": "Saharsa",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_samastipur",
      "name": "Samastipur",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_saran",
      "name": "Saran (Chhapra)",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_sheikhpura",
      "name": "Sheikhpura",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_sheohar",
      "name": "Sheohar",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_sitamarhi",
      "name": "Sitamarhi",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_siwan",
      "name": "Siwan",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_supaul",
      "name": "Supaul",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_vaishali",
      "name": "Vaishali (Hajipur)",
      "stateId": "state_br"
    },
    {
      "id": "dist_br_west_champaran",
      "name": "West Champaran (Bettiah)",
      "stateId": "state_br"
    },
    {
      "id": "dist_other_state_br",
      "name": "Other District in Bihar (Please specify)",
      "stateId": "state_br"
    },
    {
      "id": "dist_cg_balod",
      "name": "Balod",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_baloda_bazar_bhatapara",
      "name": "Baloda Bazar-Bhatapara",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_balrampur_ramanujganj",
      "name": "Balrampur-Ramanujganj",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_bastar",
      "name": "Bastar (Jagdalpur)",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_bemetara",
      "name": "Bemetara",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_bijapur",
      "name": "Bijapur",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_bilaspur",
      "name": "Bilaspur",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_dantewada",
      "name": "Dantewada (South Bastar)",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_dhamtari",
      "name": "Dhamtari",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_durg",
      "name": "Durg",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_gariaband",
      "name": "Gariaband",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_gaurela_pendra_marwahi",
      "name": "Gaurela-Pendra-Marwahi",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_janjgir_champa",
      "name": "Janjgir-Champa",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_jashpur",
      "name": "Jashpur",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_kabirdham",
      "name": "Kabirdham (Kawardha)",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_kanker",
      "name": "Kanker (North Bastar)",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_khairagarh_chhuikhadan_gandai",
      "name": "Khairagarh-Chhuikhadan-Gandai",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_kondagaon",
      "name": "Kondagaon",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_korba",
      "name": "Korba",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_koriya",
      "name": "Koriya (Baikunthpur)",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_mahasamund",
      "name": "Mahasamund",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_manendragarh_chirmiri_bharatpur",
      "name": "Manendragarh-Chirmiri-Bharatpur",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_mohla_manpur_ambagarh_chowki",
      "name": "Mohla-Manpur-Ambagarh Chowki",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_mungeli",
      "name": "Mungeli",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_narayanpur",
      "name": "Narayanpur",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_raigarh",
      "name": "Raigarh",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_raipur",
      "name": "Raipur",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_rajnandgaon",
      "name": "Rajnandgaon",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_sarangarh_bilaigarh",
      "name": "Sarangarh-Bilaigarh",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_sakti",
      "name": "Sakti",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_sukma",
      "name": "Sukma",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_surajpur",
      "name": "Surajpur",
      "stateId": "state_cg"
    },
    {
      "id": "dist_cg_surguja",
      "name": "Surguja (Ambikapur)",
      "stateId": "state_cg"
    },
    {
      "id": "dist_other_state_cg",
      "name": "Other District in Chhattisgarh (Please specify)",
      "stateId": "state_cg"
    },
    {
      "id": "dist_ga_north_goa",
      "name": "North Goa (Panaji)",
      "stateId": "state_ga"
    },
    {
      "id": "dist_ga_south_goa",
      "name": "South Goa (Margao)",
      "stateId": "state_ga"
    },
    {
      "id": "dist_other_state_ga",
      "name": "Other District in Goa (Please specify)",
      "stateId": "state_ga"
    },
    {
      "id": "dist_ahmedabad",
      "name": "Ahmedabad",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_amreli",
      "name": "Amreli",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_anand",
      "name": "Anand",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_aravalli",
      "name": "Aravalli (Modasa)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_banaskantha",
      "name": "Banaskantha (Palanpur)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_bharuch",
      "name": "Bharuch",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_bhavnagar",
      "name": "Bhavnagar",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_botad",
      "name": "Botad",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_chhota_udaipur",
      "name": "Chhota Udaipur",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_dahod",
      "name": "Dahod",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_dang",
      "name": "Dang (Ahwa)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_devbhumi_dwarka",
      "name": "Devbhumi Dwarka (Khambhalia)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_gandhinagar",
      "name": "Gandhinagar",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_gir_somnath",
      "name": "Gir Somnath (Veraval)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_jamnagar",
      "name": "Jamnagar",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_junagadh",
      "name": "Junagadh",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_kheda",
      "name": "Kheda (Nadiad)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_kutch",
      "name": "Kutch (Bhuj)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_mahisagar",
      "name": "Mahisagar (Lunawada)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_mehsana",
      "name": "Mehsana",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_morbi",
      "name": "Morbi",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_narmada",
      "name": "Narmada (Rajpipla)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_navsari",
      "name": "Navsari",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_panchmahal",
      "name": "Panchmahal (Godhra)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_patan",
      "name": "Patan",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_porbandar",
      "name": "Porbandar",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_rajkot",
      "name": "Rajkot",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_sabarkantha",
      "name": "Sabarkantha (Himmatnagar)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_surat",
      "name": "Surat",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_surendranagar",
      "name": "Surendranagar",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_tapi",
      "name": "Tapi (Vyara)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_vadodara",
      "name": "Vadodara",
      "stateId": "state_gj"
    },
    {
      "id": "dist_gj_valsad",
      "name": "Valsad",
      "stateId": "state_gj"
    },
    {
      "id": "dist_other_state_gj",
      "name": "Other District in Gujarat (Please specify)",
      "stateId": "state_gj"
    },
    {
      "id": "dist_hr_ambala",
      "name": "Ambala",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_bhiwani",
      "name": "Bhiwani",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_charkhi_dadri",
      "name": "Charkhi Dadri",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_faridabad",
      "name": "Faridabad",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_fatehabad",
      "name": "Fatehabad",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_gurugram",
      "name": "Gurugram",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_hisar",
      "name": "Hisar",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_jhajjar",
      "name": "Jhajjar",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_jind",
      "name": "Jind",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_kaithal",
      "name": "Kaithal",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_karnal",
      "name": "Karnal",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_kurukshetra",
      "name": "Kurukshetra",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_mahendragarh",
      "name": "Mahendragarh (Narnaul)",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_nuh",
      "name": "Nuh",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_palwal",
      "name": "Palwal",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_panchkula",
      "name": "Panchkula",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_panipat",
      "name": "Panipat",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_rewari",
      "name": "Rewari",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_rohtak",
      "name": "Rohtak",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_sirsa",
      "name": "Sirsa",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_sonipat",
      "name": "Sonipat",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hr_yamunanagar",
      "name": "Yamunanagar",
      "stateId": "state_hr"
    },
    {
      "id": "dist_other_state_hr",
      "name": "Other District in Haryana (Please specify)",
      "stateId": "state_hr"
    },
    {
      "id": "dist_hp_bilaspur",
      "name": "Bilaspur",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_chamba",
      "name": "Chamba",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_hamirpur",
      "name": "Hamirpur",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_kangra",
      "name": "Kangra (Dharamshala)",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_kinnaur",
      "name": "Kinnaur (Reckong Peo)",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_kullu",
      "name": "Kullu",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_lahaul_and_spiti",
      "name": "Lahaul and Spiti (Keylong)",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_mandi",
      "name": "Mandi",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_shimla",
      "name": "Shimla",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_sirmaur",
      "name": "Sirmaur (Nahan)",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_solan",
      "name": "Solan",
      "stateId": "state_hp"
    },
    {
      "id": "dist_hp_una",
      "name": "Una",
      "stateId": "state_hp"
    },
    {
      "id": "dist_other_state_hp",
      "name": "Other District in Himachal Pradesh (Please specify)",
      "stateId": "state_hp"
    },
    {
      "id": "dist_jh_bokaro",
      "name": "Bokaro",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_chatra",
      "name": "Chatra",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_deoghar",
      "name": "Deoghar",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_dhanbad",
      "name": "Dhanbad",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_dumka",
      "name": "Dumka",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_east_singhbhum",
      "name": "East Singhbhum (Jamshedpur)",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_garhwa",
      "name": "Garhwa",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_giridih",
      "name": "Giridih",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_godda",
      "name": "Godda",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_gumla",
      "name": "Gumla",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_hazaribagh",
      "name": "Hazaribagh",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_jamtara",
      "name": "Jamtara",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_khunti",
      "name": "Khunti",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_koderma",
      "name": "Koderma",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_latehar",
      "name": "Latehar",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_lohardaga",
      "name": "Lohardaga",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_pakur",
      "name": "Pakur",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_palamu",
      "name": "Palamu (Medininagar)",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_ramgarh",
      "name": "Ramgarh",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_ranchi",
      "name": "Ranchi",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_sahebganj",
      "name": "Sahebganj",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_saraikela_kharsawan",
      "name": "Saraikela Kharsawan",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_simdega",
      "name": "Simdega",
      "stateId": "state_jh"
    },
    {
      "id": "dist_jh_west_singhbhum",
      "name": "West Singhbhum (Chaibasa)",
      "stateId": "state_jh"
    },
    {
      "id": "dist_other_state_jh",
      "name": "Other District in Jharkhand (Please specify)",
      "stateId": "state_jh"
    },
    {
      "id": "dist_ka_bagalkote",
      "name": "Bagalkote",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_ballari",
      "name": "Ballari",
      "stateId": "state_ka"
    },
    {
      "id": "dist_belagavi",
      "name": "Belagavi",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_bengaluru_rural",
      "name": "Bengaluru Rural",
      "stateId": "state_ka"
    },
    {
      "id": "dist_bengaluru_urban",
      "name": "Bengaluru Urban",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_bidar",
      "name": "Bidar",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_chamarajanagara",
      "name": "Chamarajanagara",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_chikkaballapura",
      "name": "Chikkaballapura",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_chikkamagaluru",
      "name": "Chikkamagaluru",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_chitradurga",
      "name": "Chitradurga",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_dakshina_kannada",
      "name": "Dakshina Kannada (Mangaluru)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_davanagere",
      "name": "Davanagere",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_dharwad",
      "name": "Dharwad (Hubballi)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_gadag",
      "name": "Gadag",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_hassan",
      "name": "Hassan",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_haveri",
      "name": "Haveri",
      "stateId": "state_ka"
    },
    {
      "id": "dist_kalaburagi",
      "name": "Kalaburagi (Gulbarga)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_kodagu",
      "name": "Kodagu (Madikeri)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_kolar",
      "name": "Kolar",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_koppal",
      "name": "Koppal",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_mandya",
      "name": "Mandya",
      "stateId": "state_ka"
    },
    {
      "id": "dist_mysuru",
      "name": "Mysuru",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_raichur",
      "name": "Raichur",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_ramanagara",
      "name": "Ramanagara",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_shivamogga",
      "name": "Shivamogga",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_tumakuru",
      "name": "Tumakuru",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_udupi",
      "name": "Udupi",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_uttara_kannada",
      "name": "Uttara Kannada (Karwar)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_vijayanagara",
      "name": "Vijayanagara (Hosapete)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_vijayapura",
      "name": "Vijayapura (Bijapur)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_ka_yadgir",
      "name": "Yadgir",
      "stateId": "state_ka"
    },
    {
      "id": "dist_other_state_ka",
      "name": "Other District in Karnataka (Please specify)",
      "stateId": "state_ka"
    },
    {
      "id": "dist_kl_alappuzha",
      "name": "Alappuzha",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_ernakulam",
      "name": "Ernakulam (Kochi)",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_idukki",
      "name": "Idukki (Painavu)",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_kannur",
      "name": "Kannur",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_kasaragod",
      "name": "Kasaragod",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_kollam",
      "name": "Kollam",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_kottayam",
      "name": "Kottayam",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_kozhikode",
      "name": "Kozhikode",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_malappuram",
      "name": "Malappuram",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_palakkad",
      "name": "Palakkad",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_pathanamthitta",
      "name": "Pathanamthitta",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_thiruvananthapuram",
      "name": "Thiruvananthapuram",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_thrissur",
      "name": "Thrissur",
      "stateId": "state_kl"
    },
    {
      "id": "dist_kl_wayanad",
      "name": "Wayanad (Kalpetta)",
      "stateId": "state_kl"
    },
    {
      "id": "dist_other_state_kl",
      "name": "Other District in Kerala (Please specify)",
      "stateId": "state_kl"
    },
    {
      "id": "dist_mp_agar_malwa",
      "name": "Agar Malwa",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_alirajpur",
      "name": "Alirajpur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_anuppur",
      "name": "Anuppur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_ashoknagar",
      "name": "Ashoknagar",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_balaghat",
      "name": "Balaghat",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_barwani",
      "name": "Barwani",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_betul",
      "name": "Betul",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_bhind",
      "name": "Bhind",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_bhopal",
      "name": "Bhopal",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_burhanpur",
      "name": "Burhanpur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_chhatarpur",
      "name": "Chhatarpur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_chhindwara",
      "name": "Chhindwara",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_damoh",
      "name": "Damoh",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_datia",
      "name": "Datia",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_dewas",
      "name": "Dewas",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_dhar",
      "name": "Dhar",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_dindori",
      "name": "Dindori",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_guna",
      "name": "Guna",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_gwalior",
      "name": "Gwalior",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_harda",
      "name": "Harda",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_hoshangabad",
      "name": "Hoshangabad (Narmadapuram)",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_indore",
      "name": "Indore",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_jabalpur",
      "name": "Jabalpur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_jhabua",
      "name": "Jhabua",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_katni",
      "name": "Katni",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_khandwa",
      "name": "Khandwa",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_khargone",
      "name": "Khargone",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_maihar",
      "name": "Maihar",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_mandla",
      "name": "Mandla",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_mandsaur",
      "name": "Mandsaur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_mauganj",
      "name": "Mauganj",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_morena",
      "name": "Morena",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_narsinghpur",
      "name": "Narsinghpur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_neemuch",
      "name": "Neemuch",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_niwari",
      "name": "Niwari",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_panna",
      "name": "Panna",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_pandhurna",
      "name": "Pandhurna",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_raisen",
      "name": "Raisen",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_rajgarh",
      "name": "Rajgarh",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_ratlam",
      "name": "Ratlam",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_rewa",
      "name": "Rewa",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_sagar",
      "name": "Sagar",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_satna",
      "name": "Satna",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_sehore",
      "name": "Sehore",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_seoni",
      "name": "Seoni",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_shahdol",
      "name": "Shahdol",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_shajapur",
      "name": "Shajapur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_sheopur",
      "name": "Sheopur",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_shivpuri",
      "name": "Shivpuri",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_sidhi",
      "name": "Sidhi",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_singrauli",
      "name": "Singrauli",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_tikamgarh",
      "name": "Tikamgarh",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_ujjain",
      "name": "Ujjain",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_umaria",
      "name": "Umaria",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mp_vidisha",
      "name": "Vidisha",
      "stateId": "state_mp"
    },
    {
      "id": "dist_other_state_mp",
      "name": "Other District in Madhya Pradesh (Please specify)",
      "stateId": "state_mp"
    },
    {
      "id": "dist_mh_ahmednagar",
      "name": "Ahmednagar (Ahilyanagar)",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_akola",
      "name": "Akola",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_amravati",
      "name": "Amravati",
      "stateId": "state_mh"
    },
    {
      "id": "dist_aurangabad",
      "name": "Chhatrapati Sambhajinagar (Aurangabad)",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_beed",
      "name": "Beed",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_bhandara",
      "name": "Bhandara",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_buldhana",
      "name": "Buldhana",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_chandrapur",
      "name": "Chandrapur",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_dhule",
      "name": "Dhule",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_gadchiroli",
      "name": "Gadchiroli",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_gondia",
      "name": "Gondia",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_hingoli",
      "name": "Hingoli",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_jalgaon",
      "name": "Jalgaon",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_jalna",
      "name": "Jalna",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_kolhapur",
      "name": "Kolhapur",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_latur",
      "name": "Latur",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mumbai",
      "name": "Mumbai City",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mumbai_sub",
      "name": "Mumbai Suburban",
      "stateId": "state_mh"
    },
    {
      "id": "dist_nagpur",
      "name": "Nagpur",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_nanded",
      "name": "Nanded",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_nandurbar",
      "name": "Nandurbar",
      "stateId": "state_mh"
    },
    {
      "id": "dist_nashik",
      "name": "Nashik",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_dharashiv",
      "name": "Dharashiv (Osmanabad)",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_palghar",
      "name": "Palghar",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_parbhani",
      "name": "Parbhani",
      "stateId": "state_mh"
    },
    {
      "id": "dist_pune",
      "name": "Pune",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_raigad",
      "name": "Raigad (Alibag)",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_ratnagiri",
      "name": "Ratnagiri",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_sangli",
      "name": "Sangli",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_satara",
      "name": "Satara",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_sindhudurg",
      "name": "Sindhudurg (Oros)",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_solapur",
      "name": "Solapur",
      "stateId": "state_mh"
    },
    {
      "id": "dist_thane",
      "name": "Thane",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_wardha",
      "name": "Wardha",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_washim",
      "name": "Washim",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mh_yavatmal",
      "name": "Yavatmal",
      "stateId": "state_mh"
    },
    {
      "id": "dist_other_state_mh",
      "name": "Other District in Maharashtra (Please specify)",
      "stateId": "state_mh"
    },
    {
      "id": "dist_mn_bishnupur",
      "name": "Bishnupur",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_chandel",
      "name": "Chandel",
      "stateId": "state_mn"
    },
    {
      "id": "dist_churachandpur",
      "name": "Churachandpur",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_imphal_east",
      "name": "Imphal East",
      "stateId": "state_mn"
    },
    {
      "id": "dist_imphal_west",
      "name": "Imphal West",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_jiribam",
      "name": "Jiribam",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_kakching",
      "name": "Kakching",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_kamjong",
      "name": "Kamjong",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_kangpokpi",
      "name": "Kangpokpi",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_noney",
      "name": "Noney",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_pherzawl",
      "name": "Pherzawl",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_senapati",
      "name": "Senapati",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_tamenglong",
      "name": "Tamenglong",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_tengnoupal",
      "name": "Tengnoupal",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_thoubal",
      "name": "Thoubal",
      "stateId": "state_mn"
    },
    {
      "id": "dist_mn_ukhrul",
      "name": "Ukhrul",
      "stateId": "state_mn"
    },
    {
      "id": "dist_other_state_mn",
      "name": "Other District in Manipur (Please specify)",
      "stateId": "state_mn"
    },
    {
      "id": "dist_ml_eastern_west_khasi_hills",
      "name": "Eastern West Khasi Hills (Mairang)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_east_garo_hills",
      "name": "East Garo Hills (Williamnagar)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_east_jaintia_hills",
      "name": "East Jaintia Hills (Khliehriat)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_east_khasi_hills",
      "name": "East Khasi Hills (Shillong)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_north_garo_hills",
      "name": "North Garo Hills (Resubelpara)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_ri_bhoi",
      "name": "Ri Bhoi (Nongpoh)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_south_garo_hills",
      "name": "South Garo Hills (Baghmara)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_south_west_garo_hills",
      "name": "South West Garo Hills (Ampati)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_south_west_khasi_hills",
      "name": "South West Khasi Hills (Mawkyrwat)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_west_garo_hills",
      "name": "West Garo Hills (Tura)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_west_jaintia_hills",
      "name": "West Jaintia Hills (Jowai)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_ml_west_khasi_hills",
      "name": "West Khasi Hills (Nongstoin)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_other_state_ml",
      "name": "Other District in Meghalaya (Please specify)",
      "stateId": "state_ml"
    },
    {
      "id": "dist_mz_aizawl",
      "name": "Aizawl",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_champhai",
      "name": "Champhai",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_hnahthial",
      "name": "Hnahthial",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_khawzawl",
      "name": "Khawzawl",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_kolasib",
      "name": "Kolasib",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_lawngtlai",
      "name": "Lawngtlai",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_lunglei",
      "name": "Lunglei",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_mamit",
      "name": "Mamit",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_saiha",
      "name": "Saiha",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_saitual",
      "name": "Saitual",
      "stateId": "state_mz"
    },
    {
      "id": "dist_mz_serchhip",
      "name": "Serchhip",
      "stateId": "state_mz"
    },
    {
      "id": "dist_other_state_mz",
      "name": "Other District in Mizoram (Please specify)",
      "stateId": "state_mz"
    },
    {
      "id": "dist_nl_ch\u00fcmoukedima",
      "name": "Ch\u00fcmoukedima",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_dimapur",
      "name": "Dimapur",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_kiphire",
      "name": "Kiphire",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_kohima",
      "name": "Kohima",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_longleng",
      "name": "Longleng",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_mokokchung",
      "name": "Mokokchung",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_mon",
      "name": "Mon",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_niuland",
      "name": "Niuland",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_noklak",
      "name": "Noklak",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_peren",
      "name": "Peren",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_phek",
      "name": "Phek",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_shamator",
      "name": "Shamator",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_tseminyu",
      "name": "Tseminyu",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_tuensang",
      "name": "Tuensang",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_wokha",
      "name": "Wokha",
      "stateId": "state_nl"
    },
    {
      "id": "dist_nl_zunheboto",
      "name": "Zunheboto",
      "stateId": "state_nl"
    },
    {
      "id": "dist_other_state_nl",
      "name": "Other District in Nagaland (Please specify)",
      "stateId": "state_nl"
    },
    {
      "id": "dist_od_angul",
      "name": "Angul",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_balangir",
      "name": "Balangir",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_balasore",
      "name": "Balasore",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_bargarh",
      "name": "Bargarh",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_bhadrak",
      "name": "Bhadrak",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_boudh",
      "name": "Boudh",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_cuttack",
      "name": "Cuttack",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_deogarh",
      "name": "Deogarh",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_dhenkanal",
      "name": "Dhenkanal",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_gajapati",
      "name": "Gajapati (Paralakhemundi)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_ganjam",
      "name": "Ganjam (Chhatrapur / Berhampur)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_jagatsinghpur",
      "name": "Jagatsinghpur",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_jajpur",
      "name": "Jajpur",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_jharsuguda",
      "name": "Jharsuguda",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_kalahandi",
      "name": "Kalahandi (Bhawanipatna)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_kandhamal",
      "name": "Kandhamal (Phulbani)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_kendrapara",
      "name": "Kendrapara",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_kendujhar",
      "name": "Kendujhar (Keonjhar)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_khordha",
      "name": "Khordha (Bhubaneswar)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_koraput",
      "name": "Koraput",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_malkangiri",
      "name": "Malkangiri",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_mayurbhanj",
      "name": "Mayurbhanj (Baripada)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_nabarangpur",
      "name": "Nabarangpur",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_nayagarh",
      "name": "Nayagarh",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_nuapada",
      "name": "Nuapada",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_puri",
      "name": "Puri",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_rayagada",
      "name": "Rayagada",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_sambalpur",
      "name": "Sambalpur",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_subarnapur",
      "name": "Subarnapur (Sonepur)",
      "stateId": "state_od"
    },
    {
      "id": "dist_od_sundargarh",
      "name": "Sundargarh (Rourkela)",
      "stateId": "state_od"
    },
    {
      "id": "dist_other_state_od",
      "name": "Other District in Odisha (Please specify)",
      "stateId": "state_od"
    },
    {
      "id": "dist_pb_amritsar",
      "name": "Amritsar",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_barnala",
      "name": "Barnala",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_bathinda",
      "name": "Bathinda",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_faridkot",
      "name": "Faridkot",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_fatehgarh_sahib",
      "name": "Fatehgarh Sahib",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_fazilka",
      "name": "Fazilka",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_ferozepur",
      "name": "Ferozepur",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_gurdaspur",
      "name": "Gurdaspur",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_hoshiarpur",
      "name": "Hoshiarpur",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_jalandhar",
      "name": "Jalandhar",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_kapurthala",
      "name": "Kapurthala",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_ludhiana",
      "name": "Ludhiana",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_malerkotla",
      "name": "Malerkotla",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_mansa",
      "name": "Mansa",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_moga",
      "name": "Moga",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_muktsar",
      "name": "Muktsar (Sri Muktsar Sahib)",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_pathankot",
      "name": "Pathankot",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_patiala",
      "name": "Patiala",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_rupnagar",
      "name": "Rupnagar (Ropar)",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_sahibzada_ajit_singh_nagar",
      "name": "Sahibzada Ajit Singh Nagar (Mohali)",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_sangrur",
      "name": "Sangrur",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_shahid_bhagat_singh_nagar",
      "name": "Shahid Bhagat Singh Nagar (Nawanshahr)",
      "stateId": "state_pb"
    },
    {
      "id": "dist_pb_tarn_taran",
      "name": "Tarn Taran",
      "stateId": "state_pb"
    },
    {
      "id": "dist_other_state_pb",
      "name": "Other District in Punjab (Please specify)",
      "stateId": "state_pb"
    },
    {
      "id": "dist_rj_ajmer",
      "name": "Ajmer",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_alwar",
      "name": "Alwar",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_anupgarh",
      "name": "Anupgarh",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_balotra",
      "name": "Balotra",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_banswara",
      "name": "Banswara",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_baran",
      "name": "Baran",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_barmer",
      "name": "Barmer",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_beawar",
      "name": "Beawar",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_bharatpur",
      "name": "Bharatpur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_bhilwara",
      "name": "Bhilwara",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_bikaner",
      "name": "Bikaner",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_bundi",
      "name": "Bundi",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_chittorgarh",
      "name": "Chittorgarh",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_churu",
      "name": "Churu",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_dausa",
      "name": "Dausa",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_deeg",
      "name": "Deeg",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_dholpur",
      "name": "Dholpur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_didwana_kuchaman",
      "name": "Didwana-Kuchaman",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_dudu",
      "name": "Dudu",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_dungarpur",
      "name": "Dungarpur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_ganganagar",
      "name": "Ganganagar (Sri Ganganagar)",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_gangapur_city",
      "name": "Gangapur City",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_hanumangarh",
      "name": "Hanumangarh",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_hindaun",
      "name": "Hindaun",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jaipur",
      "name": "Jaipur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jaipur_rural",
      "name": "Jaipur Rural",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jaisalmer",
      "name": "Jaisalmer",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jalore",
      "name": "Jalore",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jhalawar",
      "name": "Jhalawar",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jhunjhunu",
      "name": "Jhunjhunu",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jodhpur",
      "name": "Jodhpur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_jodhpur_rural",
      "name": "Jodhpur Rural",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_karauli",
      "name": "Karauli",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_kekri",
      "name": "Kekri",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_khairthal_tijara",
      "name": "Khairthal-Tijara",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_kota",
      "name": "Kota",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_kotputli_behror",
      "name": "Kotputli-Behror",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_nagaur",
      "name": "Nagaur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_neem_ka_thana",
      "name": "Neem Ka Thana",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_pali",
      "name": "Pali",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_phalodi",
      "name": "Phalodi",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_pratapgarh",
      "name": "Pratapgarh",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_rajsamand",
      "name": "Rajsamand",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_salumbar",
      "name": "Salumbar",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_sanchore",
      "name": "Sanchore",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_sawai_madhopur",
      "name": "Sawai Madhopur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_shahpura",
      "name": "Shahpura",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_sikar",
      "name": "Sikar",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_sirohi",
      "name": "Sirohi",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_tonk",
      "name": "Tonk",
      "stateId": "state_rj"
    },
    {
      "id": "dist_rj_udaipur",
      "name": "Udaipur",
      "stateId": "state_rj"
    },
    {
      "id": "dist_other_state_rj",
      "name": "Other District in Rajasthan (Please specify)",
      "stateId": "state_rj"
    },
    {
      "id": "dist_sk_gangtok",
      "name": "Gangtok",
      "stateId": "state_sk"
    },
    {
      "id": "dist_sk_gyalshing",
      "name": "Gyalshing",
      "stateId": "state_sk"
    },
    {
      "id": "dist_sk_mangan",
      "name": "Mangan",
      "stateId": "state_sk"
    },
    {
      "id": "dist_sk_namchi",
      "name": "Namchi",
      "stateId": "state_sk"
    },
    {
      "id": "dist_sk_pakyong",
      "name": "Pakyong",
      "stateId": "state_sk"
    },
    {
      "id": "dist_sk_soreng",
      "name": "Soreng",
      "stateId": "state_sk"
    },
    {
      "id": "dist_other_state_sk",
      "name": "Other District in Sikkim (Please specify)",
      "stateId": "state_sk"
    },
    {
      "id": "dist_tn_ariyalur",
      "name": "Ariyalur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_chengalpattu",
      "name": "Chengalpattu",
      "stateId": "state_tn"
    },
    {
      "id": "dist_chennai",
      "name": "Chennai",
      "stateId": "state_tn"
    },
    {
      "id": "dist_coimbatore",
      "name": "Coimbatore",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_cuddalore",
      "name": "Cuddalore",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_dharmapuri",
      "name": "Dharmapuri",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_dindigul",
      "name": "Dindigul",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_erode",
      "name": "Erode",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_kallakurichi",
      "name": "Kallakurichi",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_kanchipuram",
      "name": "Kanchipuram",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_kanyakumari",
      "name": "Kanyakumari (Nagercoil)",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_karur",
      "name": "Karur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_krishnagiri",
      "name": "Krishnagiri",
      "stateId": "state_tn"
    },
    {
      "id": "dist_madurai",
      "name": "Madurai",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_mayiladuthurai",
      "name": "Mayiladuthurai",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_nagapattinam",
      "name": "Nagapattinam",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_namakkal",
      "name": "Namakkal",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_nilgiris",
      "name": "Nilgiris (Udhagamandalam)",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_perambalur",
      "name": "Perambalur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_pudukkottai",
      "name": "Pudukkottai",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_ramanathapuram",
      "name": "Ramanathapuram",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_ranipet",
      "name": "Ranipet",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_salem",
      "name": "Salem",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_sivaganga",
      "name": "Sivaganga",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_tenkasi",
      "name": "Tenkasi",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_thanjavur",
      "name": "Thanjavur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_theni",
      "name": "Theni",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_thoothukudi",
      "name": "Thoothukudi",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tiruchirappalli",
      "name": "Tiruchirappalli",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_tirunelveli",
      "name": "Tirunelveli",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_tirupathur",
      "name": "Tirupathur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_tiruppur",
      "name": "Tiruppur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_tiruvallur",
      "name": "Tiruvallur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_tiruvannamalai",
      "name": "Tiruvannamalai",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_tiruvarur",
      "name": "Tiruvarur",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_vellore",
      "name": "Vellore",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_viluppuram",
      "name": "Viluppuram",
      "stateId": "state_tn"
    },
    {
      "id": "dist_tn_virudhunagar",
      "name": "Virudhunagar",
      "stateId": "state_tn"
    },
    {
      "id": "dist_other_state_tn",
      "name": "Other District in Tamil Nadu (Please specify)",
      "stateId": "state_tn"
    },
    {
      "id": "dist_ts_adilabad",
      "name": "Adilabad",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_bhadradri_kothagudem",
      "name": "Bhadradri Kothagudem",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_hanumakonda",
      "name": "Hanumakonda",
      "stateId": "state_ts"
    },
    {
      "id": "dist_hyderabad",
      "name": "Hyderabad",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_jagtial",
      "name": "Jagtial",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_jangaon",
      "name": "Jangaon",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_jayashankar_bhupalpally",
      "name": "Jayashankar Bhupalpally",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_jogulamba_gadwal",
      "name": "Jogulamba Gadwal",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_kamareddy",
      "name": "Kamareddy",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_karimnagar",
      "name": "Karimnagar",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_khammam",
      "name": "Khammam",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_kumuram_bheem_asifabad",
      "name": "Kumuram Bheem Asifabad",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_mahabubabad",
      "name": "Mahabubabad",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_mahabubnagar",
      "name": "Mahabubnagar",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_mancherial",
      "name": "Mancherial",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_medak",
      "name": "Medak",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_medchal_malkajgiri",
      "name": "Medchal-Malkajgiri",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_mulugu",
      "name": "Mulugu",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_nagarkurnool",
      "name": "Nagarkurnool",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_nalgonda",
      "name": "Nalgonda",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_narayanpet",
      "name": "Narayanpet",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_nirmal",
      "name": "Nirmal",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_nizamabad",
      "name": "Nizamabad",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_peddapalli",
      "name": "Peddapalli",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_rajanna_sircilla",
      "name": "Rajanna Sircilla",
      "stateId": "state_ts"
    },
    {
      "id": "dist_rangareddy",
      "name": "Ranga Reddy",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_sangareddy",
      "name": "Sangareddy",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_siddipet",
      "name": "Siddipet",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_suryapet",
      "name": "Suryapet",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_vikarabad",
      "name": "Vikarabad",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_wanaparthy",
      "name": "Wanaparthy",
      "stateId": "state_ts"
    },
    {
      "id": "dist_warangal",
      "name": "Warangal",
      "stateId": "state_ts"
    },
    {
      "id": "dist_ts_yadadri_bhuvanagiri",
      "name": "Yadadri Bhuvanagiri",
      "stateId": "state_ts"
    },
    {
      "id": "dist_other_state_ts",
      "name": "Other District in Telangana (Please specify)",
      "stateId": "state_ts"
    },
    {
      "id": "dist_tr_dhalai",
      "name": "Dhalai (Ambassa)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_tr_gomati",
      "name": "Gomati (Udaipur)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_tr_khowai",
      "name": "Khowai",
      "stateId": "state_tr"
    },
    {
      "id": "dist_tr_north_tripura",
      "name": "North Tripura (Dharmanagar)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_tr_sepahijala",
      "name": "Sepahijala (Bishramganj)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_tr_south_tripura",
      "name": "South Tripura (Belonia)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_tr_unakoti",
      "name": "Unakoti (Kailashahar)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_tr_west_tripura",
      "name": "West Tripura (Agartala)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_other_state_tr",
      "name": "Other District in Tripura (Please specify)",
      "stateId": "state_tr"
    },
    {
      "id": "dist_agra",
      "name": "Agra",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_aligarh",
      "name": "Aligarh",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_ambedkar_nagar",
      "name": "Ambedkar Nagar",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_amethi",
      "name": "Amethi",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_amroha",
      "name": "Amroha",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_auraiya",
      "name": "Auraiya",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_ayodhya",
      "name": "Ayodhya (Faizabad)",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_azamgarh",
      "name": "Azamgarh",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_baghpat",
      "name": "Baghpat",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_bahraich",
      "name": "Bahraich",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_ballia",
      "name": "Ballia",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_balrampur",
      "name": "Balrampur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_banda",
      "name": "Banda",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_barabanki",
      "name": "Barabanki",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_bareilly",
      "name": "Bareilly",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_basti",
      "name": "Basti",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_bhadohi",
      "name": "Bhadohi",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_bijnor",
      "name": "Bijnor",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_budaun",
      "name": "Budaun",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_bulandshahr",
      "name": "Bulandshahr",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_chandauli",
      "name": "Chandauli",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_chitrakoot",
      "name": "Chitrakoot",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_deoria",
      "name": "Deoria",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_etah",
      "name": "Etah",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_etawah",
      "name": "Etawah",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_farrukhabad",
      "name": "Farrukhabad",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_fatehpur",
      "name": "Fatehpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_firozabad",
      "name": "Firozabad",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_gautam_buddha_nagar",
      "name": "Gautam Buddha Nagar (Noida)",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_ghaziabad",
      "name": "Ghaziabad",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_ghazipur",
      "name": "Ghazipur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_gonda",
      "name": "Gonda",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_gorakhpur",
      "name": "Gorakhpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_hamirpur",
      "name": "Hamirpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_hapur",
      "name": "Hapur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_hardoi",
      "name": "Hardoi",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_hathras",
      "name": "Hathras",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_jalaun",
      "name": "Jalaun (Orai)",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_jaunpur",
      "name": "Jaunpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_jhansi",
      "name": "Jhansi",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_kannauj",
      "name": "Kannauj",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_kanpur_dehat",
      "name": "Kanpur Dehat",
      "stateId": "state_up"
    },
    {
      "id": "dist_kanpur",
      "name": "Kanpur Nagar",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_kasganj",
      "name": "Kasganj",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_kaushambi",
      "name": "Kaushambi",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_kheri",
      "name": "Kheri (Lakhimpur)",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_kushinagar",
      "name": "Kushinagar",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_lalitpur",
      "name": "Lalitpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_lucknow",
      "name": "Lucknow",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_maharajganj",
      "name": "Maharajganj",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_mahoba",
      "name": "Mahoba",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_mainpuri",
      "name": "Mainpuri",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_mathura",
      "name": "Mathura",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_mau",
      "name": "Mau",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_meerut",
      "name": "Meerut",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_mirzapur",
      "name": "Mirzapur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_moradabad",
      "name": "Moradabad",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_muzaffarnagar",
      "name": "Muzaffarnagar",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_pilibhit",
      "name": "Pilibhit",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_pratapgarh",
      "name": "Pratapgarh",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_prayagraj",
      "name": "Prayagraj (Allahabad)",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_raebareli",
      "name": "Raebareli",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_rampur",
      "name": "Rampur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_saharanpur",
      "name": "Saharanpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_sambhal",
      "name": "Sambhal",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_sant_kabir_nagar",
      "name": "Sant Kabir Nagar (Khalilabad)",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_shahjahanpur",
      "name": "Shahjahanpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_shamli",
      "name": "Shamli",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_shravasti",
      "name": "Shravasti",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_siddharthnagar",
      "name": "Siddharthnagar",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_sitapur",
      "name": "Sitapur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_sonbhadra",
      "name": "Sonbhadra (Robertsganj)",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_sultanpur",
      "name": "Sultanpur",
      "stateId": "state_up"
    },
    {
      "id": "dist_up_unnao",
      "name": "Unnao",
      "stateId": "state_up"
    },
    {
      "id": "dist_varanasi",
      "name": "Varanasi",
      "stateId": "state_up"
    },
    {
      "id": "dist_other_state_up",
      "name": "Other District in Uttar Pradesh (Please specify)",
      "stateId": "state_up"
    },
    {
      "id": "dist_uk_almora",
      "name": "Almora",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_bageshwar",
      "name": "Bageshwar",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_chamoli",
      "name": "Chamoli (Gopeshwar)",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_champawat",
      "name": "Champawat",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_dehradun",
      "name": "Dehradun",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_haridwar",
      "name": "Haridwar",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_nainital",
      "name": "Nainital",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_pauri_garhwal",
      "name": "Pauri Garhwal",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_pithoragarh",
      "name": "Pithoragarh",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_rudraprayag",
      "name": "Rudraprayag",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_tehri_garhwal",
      "name": "Tehri Garhwal",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_udham_singh_nagar",
      "name": "Udham Singh Nagar (Rudrapur)",
      "stateId": "state_uk"
    },
    {
      "id": "dist_uk_uttarkashi",
      "name": "Uttarkashi",
      "stateId": "state_uk"
    },
    {
      "id": "dist_other_state_uk",
      "name": "Other District in Uttarakhand (Please specify)",
      "stateId": "state_uk"
    },
    {
      "id": "dist_wb_alipurduar",
      "name": "Alipurduar",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_bankura",
      "name": "Bankura",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_birbhum",
      "name": "Birbhum (Suri)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_cooch_behar",
      "name": "Cooch Behar",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_dakshin_dinajpur",
      "name": "Dakshin Dinajpur (Balurghat)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_darjeeling",
      "name": "Darjeeling",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_hooghly",
      "name": "Hooghly (Chinsurah)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_howrah",
      "name": "Howrah",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_jalpaiguri",
      "name": "Jalpaiguri",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_jhargram",
      "name": "Jhargram",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_kalimpong",
      "name": "Kalimpong",
      "stateId": "state_wb"
    },
    {
      "id": "dist_kolkata",
      "name": "Kolkata",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_malda",
      "name": "Malda",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_murshidabad",
      "name": "Murshidabad (Baharampur)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_nadia",
      "name": "Nadia (Krishnanagar)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_north_24_pgs",
      "name": "North 24 Parganas (Barasat)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_paschim_bardhaman",
      "name": "Paschim Bardhaman (Asansol)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_paschim_medinipur",
      "name": "Paschim Medinipur (Midnapore)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_purba_bardhaman",
      "name": "Purba Bardhaman (Bardhaman)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_purba_medinipur",
      "name": "Purba Medinipur (Tamluk)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_purulia",
      "name": "Purulia",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_south_24_parganas",
      "name": "South 24 Parganas (Alipore)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_wb_uttar_dinajpur",
      "name": "Uttar Dinajpur (Raiganj)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_other_state_wb",
      "name": "Other District in West Bengal (Please specify)",
      "stateId": "state_wb"
    },
    {
      "id": "dist_an_nicobar",
      "name": "Nicobar",
      "stateId": "state_an"
    },
    {
      "id": "dist_an_north_and_middle_andaman",
      "name": "North and Middle Andaman (Mayabunder)",
      "stateId": "state_an"
    },
    {
      "id": "dist_an_south_andaman",
      "name": "South Andaman (Port Blair)",
      "stateId": "state_an"
    },
    {
      "id": "dist_other_state_an",
      "name": "Other District in Andaman and Nicobar Islands (Please specify)",
      "stateId": "state_an"
    },
    {
      "id": "dist_ch_chandigarh",
      "name": "Chandigarh",
      "stateId": "state_ch"
    },
    {
      "id": "dist_other_state_ch",
      "name": "Other District in Chandigarh (Please specify)",
      "stateId": "state_ch"
    },
    {
      "id": "dist_dh_dd_dadra_and_nagar_haveli",
      "name": "Dadra and Nagar Haveli (Silvassa)",
      "stateId": "state_dh_dd"
    },
    {
      "id": "dist_dh_dd_daman",
      "name": "Daman",
      "stateId": "state_dh_dd"
    },
    {
      "id": "dist_dh_dd_diu",
      "name": "Diu",
      "stateId": "state_dh_dd"
    },
    {
      "id": "dist_other_state_dh_dd",
      "name": "Other District in Dadra and Nagar Haveli and Daman and Diu (Please specify)",
      "stateId": "state_dh_dd"
    },
    {
      "id": "dist_central_delhi",
      "name": "Central Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_east_delhi",
      "name": "East Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_dl_new_delhi",
      "name": "New Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_north_delhi",
      "name": "North Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_dl_north_east_delhi",
      "name": "North East Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_dl_north_west_delhi",
      "name": "North West Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_dl_shahdara",
      "name": "Shahdara",
      "stateId": "state_dl"
    },
    {
      "id": "dist_south_delhi",
      "name": "South Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_dl_south_east_delhi",
      "name": "South East Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_dl_south_west_delhi",
      "name": "South West Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_west_delhi",
      "name": "West Delhi",
      "stateId": "state_dl"
    },
    {
      "id": "dist_other_state_dl",
      "name": "Other District in Delhi (NCT) (Please specify)",
      "stateId": "state_dl"
    },
    {
      "id": "dist_jk_anantnag",
      "name": "Anantnag",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_bandipora",
      "name": "Bandipora",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_baramulla",
      "name": "Baramulla",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_budgam",
      "name": "Budgam",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_doda",
      "name": "Doda",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_ganderbal",
      "name": "Ganderbal",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_jammu",
      "name": "Jammu",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_kathua",
      "name": "Kathua",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_kishtwar",
      "name": "Kishtwar",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_kulgam",
      "name": "Kulgam",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_kupwara",
      "name": "Kupwara",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_poonch",
      "name": "Poonch",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_pulwama",
      "name": "Pulwama",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_rajouri",
      "name": "Rajouri",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_ramban",
      "name": "Ramban",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_reasi",
      "name": "Reasi",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_samba",
      "name": "Samba",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_shopian",
      "name": "Shopian",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_srinagar",
      "name": "Srinagar",
      "stateId": "state_jk"
    },
    {
      "id": "dist_jk_udhampur",
      "name": "Udhampur",
      "stateId": "state_jk"
    },
    {
      "id": "dist_other_state_jk",
      "name": "Other District in Jammu and Kashmir (Please specify)",
      "stateId": "state_jk"
    },
    {
      "id": "dist_la_leh",
      "name": "Leh",
      "stateId": "state_la"
    },
    {
      "id": "dist_la_kargil",
      "name": "Kargil",
      "stateId": "state_la"
    },
    {
      "id": "dist_other_state_la",
      "name": "Other District in Ladakh (Please specify)",
      "stateId": "state_la"
    },
    {
      "id": "dist_ld_lakshadweep",
      "name": "Lakshadweep (Kavaratti)",
      "stateId": "state_ld"
    },
    {
      "id": "dist_other_state_ld",
      "name": "Other District in Lakshadweep (Please specify)",
      "stateId": "state_ld"
    },
    {
      "id": "dist_py_karaikal",
      "name": "Karaikal",
      "stateId": "state_py"
    },
    {
      "id": "dist_py_mahe",
      "name": "Mahe",
      "stateId": "state_py"
    },
    {
      "id": "dist_py_puducherry",
      "name": "Puducherry",
      "stateId": "state_py"
    },
    {
      "id": "dist_py_yanam",
      "name": "Yanam",
      "stateId": "state_py"
    },
    {
      "id": "dist_other_state_py",
      "name": "Other District in Puducherry (Please specify)",
      "stateId": "state_py"
    },
    {
      "id": "dist_other",
      "name": "Other District",
      "stateId": "state_other"
    },
    {
      "id": "dist_other",
      "name": "Other District (Please specify)",
      "stateId": "state_other"
    }
  ],
  "artCentres": [
    {
      "id": "artc_kem_mumbai",
      "name": "KEM Hospital ART Centre, Parel",
      "code": "MH-MUM-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mumbai",
      "districtName": "Mumbai City",
      "facilityType": "Government Medical College",
      "active": true
    },
    {
      "id": "artc_jj_mumbai",
      "name": "Grant Medical College & Sir JJ Group of Hospitals ART Centre",
      "code": "MH-MUM-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mumbai",
      "districtName": "Mumbai City",
      "facilityType": "Government Medical College",
      "active": true
    },
    {
      "id": "artc_sion_mumbai",
      "name": "LTMMC & LTMG Hospital (Sion Hospital) ART Centre",
      "code": "MH-MUM-03",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mumbai_sub",
      "districtName": "Mumbai Suburban",
      "facilityType": "Municipal Medical College",
      "active": true
    },
    {
      "id": "artc_bj_pune",
      "name": "B.J. Government Medical College & Sassoon General Hospital ART Centre",
      "code": "MH-PUN-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_pune",
      "districtName": "Pune",
      "facilityType": "Government Medical College",
      "active": true
    },
    {
      "id": "artc_safdarjung_delhi",
      "name": "VMMC & Safdarjung Hospital ART Centre",
      "code": "DL-SOU-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_south_delhi",
      "districtName": "South Delhi",
      "facilityType": "Central Government Hospital",
      "active": true
    },
    {
      "id": "artc_aiims_delhi",
      "name": "AIIMS New Delhi ART Centre, Ansari Nagar",
      "code": "DL-SOU-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_south_delhi",
      "districtName": "South Delhi",
      "facilityType": "Autonomous Institute",
      "active": true
    },
    {
      "id": "artc_rml_delhi",
      "name": "Dr. Ram Manohar Lohia (RML) Hospital ART Centre",
      "code": "DL-CEN-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_central_delhi",
      "districtName": "Central Delhi",
      "facilityType": "Central Government Hospital",
      "active": true
    },
    {
      "id": "artc_lnjp_delhi",
      "name": "Maulana Azad Medical College & Lok Nayak Hospital (LNJP) ART Centre",
      "code": "DL-CEN-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_central_delhi",
      "districtName": "Central Delhi",
      "facilityType": "State Medical College",
      "active": true
    },
    {
      "id": "artc_bowring_bengaluru",
      "name": "Bowring & Lady Curzon Hospital ART Centre",
      "code": "KA-BEN-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_bengaluru_urban",
      "districtName": "Bengaluru Urban",
      "facilityType": "Government Hospital",
      "active": true
    },
    {
      "id": "artc_victoria_bengaluru",
      "name": "Bangalore Medical College & Victoria Hospital ART Centre",
      "code": "KA-BEN-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_bengaluru_urban",
      "districtName": "Bengaluru Urban",
      "facilityType": "Government Medical College",
      "active": true
    },
    {
      "id": "artc_mmc_chennai",
      "name": "Madras Medical College & Rajiv Gandhi Government General Hospital ART Centre",
      "code": "TN-CHE-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_chennai",
      "districtName": "Chennai",
      "facilityType": "Government Medical College",
      "active": true
    },
    {
      "id": "artc_kilpauk_chennai",
      "name": "Government Kilpauk Medical College Hospital ART Centre",
      "code": "TN-CHE-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_chennai",
      "districtName": "Chennai",
      "facilityType": "Government Medical College",
      "active": true
    },
    {
      "id": "artc_osmania_hyderabad",
      "name": "Osmania General Hospital ART Centre",
      "code": "TS-HYD-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_hyderabad",
      "districtName": "Hyderabad",
      "facilityType": "Government General Hospital",
      "active": true
    },
    {
      "id": "artc_gandhi_hyderabad",
      "name": "Gandhi Medical College & Hospital ART Centre",
      "code": "TS-HYD-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_hyderabad",
      "districtName": "Hyderabad",
      "facilityType": "Government Medical College",
      "active": true
    },
    {
      "id": "artc_kgmu_lucknow",
      "name": "King George's Medical University (KGMU) ART Centre",
      "code": "UP-LUC-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_lucknow",
      "districtName": "Lucknow",
      "facilityType": "Medical University",
      "active": true
    },
    {
      "id": "artc_dist_ap_alluri_sitharama_raju_dh",
      "name": "District Hospital Alluri Sitharama Raju ART Centre",
      "code": "AP-ALL-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_alluri_sitharama_raju",
      "districtName": "Alluri Sitharama Raju",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_alluri_sitharama_raju_sdh",
      "name": "Sub-District / Civil Hospital Alluri Sitharama Raju ART Centre",
      "code": "AP-ALL-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_alluri_sitharama_raju",
      "districtName": "Alluri Sitharama Raju",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_alluri_sitharama_raju",
      "name": "Other ART Centre in Alluri Sitharama Raju (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_alluri_sitharama_raju",
      "districtName": "Alluri Sitharama Raju",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_anakapalli_dh",
      "name": "District Hospital Anakapalli ART Centre",
      "code": "AP-ANA-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_anakapalli",
      "districtName": "Anakapalli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_anakapalli_sdh",
      "name": "Sub-District / Civil Hospital Anakapalli ART Centre",
      "code": "AP-ANA-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_anakapalli",
      "districtName": "Anakapalli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_anakapalli",
      "name": "Other ART Centre in Anakapalli (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_anakapalli",
      "districtName": "Anakapalli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_ananthapuramu_dh",
      "name": "District Hospital Ananthapuramu ART Centre",
      "code": "AP-ANA-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_ananthapuramu",
      "districtName": "Ananthapuramu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_ananthapuramu_sdh",
      "name": "Sub-District / Civil Hospital Ananthapuramu ART Centre",
      "code": "AP-ANA-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_ananthapuramu",
      "districtName": "Ananthapuramu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_ananthapuramu",
      "name": "Other ART Centre in Ananthapuramu (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_ananthapuramu",
      "districtName": "Ananthapuramu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_annamayya_dh",
      "name": "District Hospital Annamayya ART Centre",
      "code": "AP-ANN-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_annamayya",
      "districtName": "Annamayya",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_annamayya_sdh",
      "name": "Sub-District / Civil Hospital Annamayya ART Centre",
      "code": "AP-ANN-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_annamayya",
      "districtName": "Annamayya",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_annamayya",
      "name": "Other ART Centre in Annamayya (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_annamayya",
      "districtName": "Annamayya",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_bapatla_dh",
      "name": "District Hospital Bapatla ART Centre",
      "code": "AP-BAP-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_bapatla",
      "districtName": "Bapatla",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_bapatla_sdh",
      "name": "Sub-District / Civil Hospital Bapatla ART Centre",
      "code": "AP-BAP-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_bapatla",
      "districtName": "Bapatla",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_bapatla",
      "name": "Other ART Centre in Bapatla (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_bapatla",
      "districtName": "Bapatla",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_chittoor_dh",
      "name": "District Hospital Chittoor ART Centre",
      "code": "AP-CHI-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_chittoor",
      "districtName": "Chittoor",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_chittoor_sdh",
      "name": "Sub-District / Civil Hospital Chittoor ART Centre",
      "code": "AP-CHI-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_chittoor",
      "districtName": "Chittoor",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_chittoor",
      "name": "Other ART Centre in Chittoor (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_chittoor",
      "districtName": "Chittoor",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_dr._b.r._ambedkar_konaseema_dh",
      "name": "District Hospital Dr. B.R. Ambedkar Konaseema ART Centre",
      "code": "AP-DR.-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_dr._b.r._ambedkar_konaseema",
      "districtName": "Dr. B.R. Ambedkar Konaseema",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_dr._b.r._ambedkar_konaseema_sdh",
      "name": "Sub-District / Civil Hospital Dr. B.R. Ambedkar Konaseema ART Centre",
      "code": "AP-DR.-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_dr._b.r._ambedkar_konaseema",
      "districtName": "Dr. B.R. Ambedkar Konaseema",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_dr._b.r._ambedkar_konaseema",
      "name": "Other ART Centre in Dr. B.R. Ambedkar Konaseema (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_dr._b.r._ambedkar_konaseema",
      "districtName": "Dr. B.R. Ambedkar Konaseema",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_east_godavari_dh",
      "name": "District Hospital East Godavari ART Centre",
      "code": "AP-EAS-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_east_godavari",
      "districtName": "East Godavari (Rajamahendravaram)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_east_godavari_sdh",
      "name": "Sub-District / Civil Hospital East Godavari ART Centre",
      "code": "AP-EAS-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_east_godavari",
      "districtName": "East Godavari (Rajamahendravaram)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_east_godavari",
      "name": "Other ART Centre in East Godavari (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_east_godavari",
      "districtName": "East Godavari (Rajamahendravaram)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_eluru_dh",
      "name": "District Hospital Eluru ART Centre",
      "code": "AP-ELU-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_eluru",
      "districtName": "Eluru",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_eluru_sdh",
      "name": "Sub-District / Civil Hospital Eluru ART Centre",
      "code": "AP-ELU-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_eluru",
      "districtName": "Eluru",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_eluru",
      "name": "Other ART Centre in Eluru (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_eluru",
      "districtName": "Eluru",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_guntur_dh",
      "name": "District Hospital Guntur ART Centre",
      "code": "AP-GUN-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_guntur",
      "districtName": "Guntur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_guntur_sdh",
      "name": "Sub-District / Civil Hospital Guntur ART Centre",
      "code": "AP-GUN-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_guntur",
      "districtName": "Guntur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_guntur",
      "name": "Other ART Centre in Guntur (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_guntur",
      "districtName": "Guntur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_kakinada_dh",
      "name": "District Hospital Kakinada ART Centre",
      "code": "AP-KAK-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_kakinada",
      "districtName": "Kakinada",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_kakinada_sdh",
      "name": "Sub-District / Civil Hospital Kakinada ART Centre",
      "code": "AP-KAK-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_kakinada",
      "districtName": "Kakinada",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_kakinada",
      "name": "Other ART Centre in Kakinada (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_kakinada",
      "districtName": "Kakinada",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_krishna_dh",
      "name": "District Hospital Krishna ART Centre",
      "code": "AP-KRI-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_krishna",
      "districtName": "Krishna (Machilipatnam)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_krishna_sdh",
      "name": "Sub-District / Civil Hospital Krishna ART Centre",
      "code": "AP-KRI-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_krishna",
      "districtName": "Krishna (Machilipatnam)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_krishna",
      "name": "Other ART Centre in Krishna (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_krishna",
      "districtName": "Krishna (Machilipatnam)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_kurnool_dh",
      "name": "District Hospital Kurnool ART Centre",
      "code": "AP-KUR-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_kurnool",
      "districtName": "Kurnool",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_kurnool_sdh",
      "name": "Sub-District / Civil Hospital Kurnool ART Centre",
      "code": "AP-KUR-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_kurnool",
      "districtName": "Kurnool",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_kurnool",
      "name": "Other ART Centre in Kurnool (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_kurnool",
      "districtName": "Kurnool",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_nandyal_dh",
      "name": "District Hospital Nandyal ART Centre",
      "code": "AP-NAN-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_nandyal",
      "districtName": "Nandyal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_nandyal_sdh",
      "name": "Sub-District / Civil Hospital Nandyal ART Centre",
      "code": "AP-NAN-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_nandyal",
      "districtName": "Nandyal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_nandyal",
      "name": "Other ART Centre in Nandyal (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_nandyal",
      "districtName": "Nandyal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_krishna_dh",
      "name": "District Hospital NTR ART Centre",
      "code": "AP-NTR-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_krishna",
      "districtName": "NTR (Vijayawada)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_krishna_sdh",
      "name": "Sub-District / Civil Hospital NTR ART Centre",
      "code": "AP-NTR-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_krishna",
      "districtName": "NTR (Vijayawada)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_krishna",
      "name": "Other ART Centre in NTR (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_krishna",
      "districtName": "NTR (Vijayawada)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_palnadu_dh",
      "name": "District Hospital Palnadu ART Centre",
      "code": "AP-PAL-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_palnadu",
      "districtName": "Palnadu (Narasaraopet)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_palnadu_sdh",
      "name": "Sub-District / Civil Hospital Palnadu ART Centre",
      "code": "AP-PAL-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_palnadu",
      "districtName": "Palnadu (Narasaraopet)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_palnadu",
      "name": "Other ART Centre in Palnadu (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_palnadu",
      "districtName": "Palnadu (Narasaraopet)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_parvathipuram_manyam_dh",
      "name": "District Hospital Parvathipuram Manyam ART Centre",
      "code": "AP-PAR-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_parvathipuram_manyam",
      "districtName": "Parvathipuram Manyam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_parvathipuram_manyam_sdh",
      "name": "Sub-District / Civil Hospital Parvathipuram Manyam ART Centre",
      "code": "AP-PAR-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_parvathipuram_manyam",
      "districtName": "Parvathipuram Manyam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_parvathipuram_manyam",
      "name": "Other ART Centre in Parvathipuram Manyam (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_parvathipuram_manyam",
      "districtName": "Parvathipuram Manyam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_prakasam_dh",
      "name": "District Hospital Prakasam ART Centre",
      "code": "AP-PRA-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_prakasam",
      "districtName": "Prakasam (Ongole)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_prakasam_sdh",
      "name": "Sub-District / Civil Hospital Prakasam ART Centre",
      "code": "AP-PRA-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_prakasam",
      "districtName": "Prakasam (Ongole)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_prakasam",
      "name": "Other ART Centre in Prakasam (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_prakasam",
      "districtName": "Prakasam (Ongole)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_sri_potti_sriramulu_nellore_dh",
      "name": "District Hospital Sri Potti Sriramulu Nellore ART Centre",
      "code": "AP-SRI-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_sri_potti_sriramulu_nellore",
      "districtName": "Sri Potti Sriramulu Nellore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_sri_potti_sriramulu_nellore_sdh",
      "name": "Sub-District / Civil Hospital Sri Potti Sriramulu Nellore ART Centre",
      "code": "AP-SRI-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_sri_potti_sriramulu_nellore",
      "districtName": "Sri Potti Sriramulu Nellore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_sri_potti_sriramulu_nellore",
      "name": "Other ART Centre in Sri Potti Sriramulu Nellore (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_sri_potti_sriramulu_nellore",
      "districtName": "Sri Potti Sriramulu Nellore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_sri_sathya_sai_dh",
      "name": "District Hospital Sri Sathya Sai ART Centre",
      "code": "AP-SRI-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_sri_sathya_sai",
      "districtName": "Sri Sathya Sai (Puttaparthi)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_sri_sathya_sai_sdh",
      "name": "Sub-District / Civil Hospital Sri Sathya Sai ART Centre",
      "code": "AP-SRI-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_sri_sathya_sai",
      "districtName": "Sri Sathya Sai (Puttaparthi)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_sri_sathya_sai",
      "name": "Other ART Centre in Sri Sathya Sai (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_sri_sathya_sai",
      "districtName": "Sri Sathya Sai (Puttaparthi)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_srikakulam_dh",
      "name": "District Hospital Srikakulam ART Centre",
      "code": "AP-SRI-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_srikakulam",
      "districtName": "Srikakulam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_srikakulam_sdh",
      "name": "Sub-District / Civil Hospital Srikakulam ART Centre",
      "code": "AP-SRI-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_srikakulam",
      "districtName": "Srikakulam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_srikakulam",
      "name": "Other ART Centre in Srikakulam (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_srikakulam",
      "districtName": "Srikakulam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_tirupati_dh",
      "name": "District Hospital Tirupati ART Centre",
      "code": "AP-TIR-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_tirupati",
      "districtName": "Tirupati",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_tirupati_sdh",
      "name": "Sub-District / Civil Hospital Tirupati ART Centre",
      "code": "AP-TIR-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_tirupati",
      "districtName": "Tirupati",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_tirupati",
      "name": "Other ART Centre in Tirupati (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_tirupati",
      "districtName": "Tirupati",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_visakhapatnam_dh",
      "name": "District Hospital Visakhapatnam ART Centre",
      "code": "AP-VIS-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_visakhapatnam",
      "districtName": "Visakhapatnam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_visakhapatnam_sdh",
      "name": "Sub-District / Civil Hospital Visakhapatnam ART Centre",
      "code": "AP-VIS-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_visakhapatnam",
      "districtName": "Visakhapatnam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_visakhapatnam",
      "name": "Other ART Centre in Visakhapatnam (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_visakhapatnam",
      "districtName": "Visakhapatnam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_vizianagaram_dh",
      "name": "District Hospital Vizianagaram ART Centre",
      "code": "AP-VIZ-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_vizianagaram",
      "districtName": "Vizianagaram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_vizianagaram_sdh",
      "name": "Sub-District / Civil Hospital Vizianagaram ART Centre",
      "code": "AP-VIZ-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_vizianagaram",
      "districtName": "Vizianagaram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_vizianagaram",
      "name": "Other ART Centre in Vizianagaram (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_vizianagaram",
      "districtName": "Vizianagaram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_west_godavari_dh",
      "name": "District Hospital West Godavari ART Centre",
      "code": "AP-WES-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_west_godavari",
      "districtName": "West Godavari (Bhimavaram)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_west_godavari_sdh",
      "name": "Sub-District / Civil Hospital West Godavari ART Centre",
      "code": "AP-WES-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_west_godavari",
      "districtName": "West Godavari (Bhimavaram)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_west_godavari",
      "name": "Other ART Centre in West Godavari (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_west_godavari",
      "districtName": "West Godavari (Bhimavaram)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ap_ysr_kadapa_dh",
      "name": "District Hospital YSR Kadapa ART Centre",
      "code": "AP-YSR-01",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_ysr_kadapa",
      "districtName": "YSR Kadapa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ap_ysr_kadapa_sdh",
      "name": "Sub-District / Civil Hospital YSR Kadapa ART Centre",
      "code": "AP-YSR-02",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_ysr_kadapa",
      "districtName": "YSR Kadapa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ap_ysr_kadapa",
      "name": "Other ART Centre in YSR Kadapa (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_ap_ysr_kadapa",
      "districtName": "YSR Kadapa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ap",
      "name": "Other ART Centre in Andhra Pradesh (Please specify)",
      "stateId": "state_ap",
      "stateName": "Andhra Pradesh",
      "districtId": "dist_other_state_ap",
      "districtName": "Other District in Andhra Pradesh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ar_anjaw_dh",
      "name": "District Hospital Anjaw ART Centre",
      "code": "AR-ANJ-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_anjaw",
      "districtName": "Anjaw",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_anjaw_sdh",
      "name": "Sub-District / Civil Hospital Anjaw ART Centre",
      "code": "AR-ANJ-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_anjaw",
      "districtName": "Anjaw",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_anjaw",
      "name": "Other ART Centre in Anjaw (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_anjaw",
      "districtName": "Anjaw",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_changlang_dh",
      "name": "District Hospital Changlang ART Centre",
      "code": "AR-CHA-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_changlang",
      "districtName": "Changlang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_changlang_sdh",
      "name": "Sub-District / Civil Hospital Changlang ART Centre",
      "code": "AR-CHA-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_changlang",
      "districtName": "Changlang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_changlang",
      "name": "Other ART Centre in Changlang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_changlang",
      "districtName": "Changlang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_dibang_valley_dh",
      "name": "District Hospital Dibang Valley ART Centre",
      "code": "AR-DIB-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_dibang_valley",
      "districtName": "Dibang Valley",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_dibang_valley_sdh",
      "name": "Sub-District / Civil Hospital Dibang Valley ART Centre",
      "code": "AR-DIB-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_dibang_valley",
      "districtName": "Dibang Valley",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_dibang_valley",
      "name": "Other ART Centre in Dibang Valley (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_dibang_valley",
      "districtName": "Dibang Valley",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_east_kameng_dh",
      "name": "District Hospital East Kameng ART Centre",
      "code": "AR-EAS-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_east_kameng",
      "districtName": "East Kameng",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_east_kameng_sdh",
      "name": "Sub-District / Civil Hospital East Kameng ART Centre",
      "code": "AR-EAS-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_east_kameng",
      "districtName": "East Kameng",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_east_kameng",
      "name": "Other ART Centre in East Kameng (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_east_kameng",
      "districtName": "East Kameng",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_east_siang_dh",
      "name": "District Hospital East Siang ART Centre",
      "code": "AR-EAS-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_east_siang",
      "districtName": "East Siang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_east_siang_sdh",
      "name": "Sub-District / Civil Hospital East Siang ART Centre",
      "code": "AR-EAS-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_east_siang",
      "districtName": "East Siang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_east_siang",
      "name": "Other ART Centre in East Siang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_east_siang",
      "districtName": "East Siang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_itanagar_capital_complex_dh",
      "name": "District Hospital Itanagar Capital Complex ART Centre",
      "code": "AR-ITA-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_itanagar_capital_complex",
      "districtName": "Itanagar Capital Complex",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_itanagar_capital_complex_sdh",
      "name": "Sub-District / Civil Hospital Itanagar Capital Complex ART Centre",
      "code": "AR-ITA-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_itanagar_capital_complex",
      "districtName": "Itanagar Capital Complex",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_itanagar_capital_complex",
      "name": "Other ART Centre in Itanagar Capital Complex (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_itanagar_capital_complex",
      "districtName": "Itanagar Capital Complex",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_kamle_dh",
      "name": "District Hospital Kamle ART Centre",
      "code": "AR-KAM-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kamle",
      "districtName": "Kamle",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_kamle_sdh",
      "name": "Sub-District / Civil Hospital Kamle ART Centre",
      "code": "AR-KAM-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kamle",
      "districtName": "Kamle",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_kamle",
      "name": "Other ART Centre in Kamle (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kamle",
      "districtName": "Kamle",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_kra_daadi_dh",
      "name": "District Hospital Kra Daadi ART Centre",
      "code": "AR-KRA-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kra_daadi",
      "districtName": "Kra Daadi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_kra_daadi_sdh",
      "name": "Sub-District / Civil Hospital Kra Daadi ART Centre",
      "code": "AR-KRA-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kra_daadi",
      "districtName": "Kra Daadi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_kra_daadi",
      "name": "Other ART Centre in Kra Daadi (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kra_daadi",
      "districtName": "Kra Daadi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_kurung_kumey_dh",
      "name": "District Hospital Kurung Kumey ART Centre",
      "code": "AR-KUR-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kurung_kumey",
      "districtName": "Kurung Kumey",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_kurung_kumey_sdh",
      "name": "Sub-District / Civil Hospital Kurung Kumey ART Centre",
      "code": "AR-KUR-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kurung_kumey",
      "districtName": "Kurung Kumey",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_kurung_kumey",
      "name": "Other ART Centre in Kurung Kumey (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_kurung_kumey",
      "districtName": "Kurung Kumey",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_lepa_rada_dh",
      "name": "District Hospital Lepa Rada ART Centre",
      "code": "AR-LEP-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lepa_rada",
      "districtName": "Lepa Rada",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_lepa_rada_sdh",
      "name": "Sub-District / Civil Hospital Lepa Rada ART Centre",
      "code": "AR-LEP-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lepa_rada",
      "districtName": "Lepa Rada",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_lepa_rada",
      "name": "Other ART Centre in Lepa Rada (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lepa_rada",
      "districtName": "Lepa Rada",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_lohit_dh",
      "name": "District Hospital Lohit ART Centre",
      "code": "AR-LOH-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lohit",
      "districtName": "Lohit",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_lohit_sdh",
      "name": "Sub-District / Civil Hospital Lohit ART Centre",
      "code": "AR-LOH-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lohit",
      "districtName": "Lohit",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_lohit",
      "name": "Other ART Centre in Lohit (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lohit",
      "districtName": "Lohit",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_longding_dh",
      "name": "District Hospital Longding ART Centre",
      "code": "AR-LON-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_longding",
      "districtName": "Longding",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_longding_sdh",
      "name": "Sub-District / Civil Hospital Longding ART Centre",
      "code": "AR-LON-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_longding",
      "districtName": "Longding",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_longding",
      "name": "Other ART Centre in Longding (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_longding",
      "districtName": "Longding",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_lower_dibang_valley_dh",
      "name": "District Hospital Lower Dibang Valley ART Centre",
      "code": "AR-LOW-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_dibang_valley",
      "districtName": "Lower Dibang Valley",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_lower_dibang_valley_sdh",
      "name": "Sub-District / Civil Hospital Lower Dibang Valley ART Centre",
      "code": "AR-LOW-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_dibang_valley",
      "districtName": "Lower Dibang Valley",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_lower_dibang_valley",
      "name": "Other ART Centre in Lower Dibang Valley (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_dibang_valley",
      "districtName": "Lower Dibang Valley",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_lower_siang_dh",
      "name": "District Hospital Lower Siang ART Centre",
      "code": "AR-LOW-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_siang",
      "districtName": "Lower Siang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_lower_siang_sdh",
      "name": "Sub-District / Civil Hospital Lower Siang ART Centre",
      "code": "AR-LOW-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_siang",
      "districtName": "Lower Siang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_lower_siang",
      "name": "Other ART Centre in Lower Siang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_siang",
      "districtName": "Lower Siang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_lower_subansiri_dh",
      "name": "District Hospital Lower Subansiri ART Centre",
      "code": "AR-LOW-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_subansiri",
      "districtName": "Lower Subansiri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_lower_subansiri_sdh",
      "name": "Sub-District / Civil Hospital Lower Subansiri ART Centre",
      "code": "AR-LOW-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_subansiri",
      "districtName": "Lower Subansiri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_lower_subansiri",
      "name": "Other ART Centre in Lower Subansiri (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_lower_subansiri",
      "districtName": "Lower Subansiri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_namsai_dh",
      "name": "District Hospital Namsai ART Centre",
      "code": "AR-NAM-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_namsai",
      "districtName": "Namsai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_namsai_sdh",
      "name": "Sub-District / Civil Hospital Namsai ART Centre",
      "code": "AR-NAM-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_namsai",
      "districtName": "Namsai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_namsai",
      "name": "Other ART Centre in Namsai (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_namsai",
      "districtName": "Namsai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_pakke_kessang_dh",
      "name": "District Hospital Pakke Kessang ART Centre",
      "code": "AR-PAK-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_pakke_kessang",
      "districtName": "Pakke Kessang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_pakke_kessang_sdh",
      "name": "Sub-District / Civil Hospital Pakke Kessang ART Centre",
      "code": "AR-PAK-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_pakke_kessang",
      "districtName": "Pakke Kessang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_pakke_kessang",
      "name": "Other ART Centre in Pakke Kessang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_pakke_kessang",
      "districtName": "Pakke Kessang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_papum_pare_dh",
      "name": "District Hospital Papum Pare ART Centre",
      "code": "AR-PAP-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_papum_pare",
      "districtName": "Papum Pare",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_papum_pare_sdh",
      "name": "Sub-District / Civil Hospital Papum Pare ART Centre",
      "code": "AR-PAP-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_papum_pare",
      "districtName": "Papum Pare",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_papum_pare",
      "name": "Other ART Centre in Papum Pare (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_papum_pare",
      "districtName": "Papum Pare",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_shi_yomi_dh",
      "name": "District Hospital Shi Yomi ART Centre",
      "code": "AR-SHI-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_shi_yomi",
      "districtName": "Shi Yomi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_shi_yomi_sdh",
      "name": "Sub-District / Civil Hospital Shi Yomi ART Centre",
      "code": "AR-SHI-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_shi_yomi",
      "districtName": "Shi Yomi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_shi_yomi",
      "name": "Other ART Centre in Shi Yomi (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_shi_yomi",
      "districtName": "Shi Yomi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_siang_dh",
      "name": "District Hospital Siang ART Centre",
      "code": "AR-SIA-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_siang",
      "districtName": "Siang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_siang_sdh",
      "name": "Sub-District / Civil Hospital Siang ART Centre",
      "code": "AR-SIA-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_siang",
      "districtName": "Siang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_siang",
      "name": "Other ART Centre in Siang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_siang",
      "districtName": "Siang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_tawang_dh",
      "name": "District Hospital Tawang ART Centre",
      "code": "AR-TAW-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_tawang",
      "districtName": "Tawang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_tawang_sdh",
      "name": "Sub-District / Civil Hospital Tawang ART Centre",
      "code": "AR-TAW-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_tawang",
      "districtName": "Tawang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_tawang",
      "name": "Other ART Centre in Tawang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_tawang",
      "districtName": "Tawang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_tirap_dh",
      "name": "District Hospital Tirap ART Centre",
      "code": "AR-TIR-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_tirap",
      "districtName": "Tirap",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_tirap_sdh",
      "name": "Sub-District / Civil Hospital Tirap ART Centre",
      "code": "AR-TIR-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_tirap",
      "districtName": "Tirap",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_tirap",
      "name": "Other ART Centre in Tirap (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_tirap",
      "districtName": "Tirap",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_upper_siang_dh",
      "name": "District Hospital Upper Siang ART Centre",
      "code": "AR-UPP-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_upper_siang",
      "districtName": "Upper Siang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_upper_siang_sdh",
      "name": "Sub-District / Civil Hospital Upper Siang ART Centre",
      "code": "AR-UPP-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_upper_siang",
      "districtName": "Upper Siang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_upper_siang",
      "name": "Other ART Centre in Upper Siang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_upper_siang",
      "districtName": "Upper Siang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_upper_subansiri_dh",
      "name": "District Hospital Upper Subansiri ART Centre",
      "code": "AR-UPP-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_upper_subansiri",
      "districtName": "Upper Subansiri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_upper_subansiri_sdh",
      "name": "Sub-District / Civil Hospital Upper Subansiri ART Centre",
      "code": "AR-UPP-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_upper_subansiri",
      "districtName": "Upper Subansiri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_upper_subansiri",
      "name": "Other ART Centre in Upper Subansiri (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_upper_subansiri",
      "districtName": "Upper Subansiri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_west_kameng_dh",
      "name": "District Hospital West Kameng ART Centre",
      "code": "AR-WES-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_west_kameng",
      "districtName": "West Kameng",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_west_kameng_sdh",
      "name": "Sub-District / Civil Hospital West Kameng ART Centre",
      "code": "AR-WES-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_west_kameng",
      "districtName": "West Kameng",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_west_kameng",
      "name": "Other ART Centre in West Kameng (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_west_kameng",
      "districtName": "West Kameng",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ar_west_siang_dh",
      "name": "District Hospital West Siang ART Centre",
      "code": "AR-WES-01",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_west_siang",
      "districtName": "West Siang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ar_west_siang_sdh",
      "name": "Sub-District / Civil Hospital West Siang ART Centre",
      "code": "AR-WES-02",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_west_siang",
      "districtName": "West Siang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ar_west_siang",
      "name": "Other ART Centre in West Siang (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_ar_west_siang",
      "districtName": "West Siang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ar",
      "name": "Other ART Centre in Arunachal Pradesh (Please specify)",
      "stateId": "state_ar",
      "stateName": "Arunachal Pradesh",
      "districtId": "dist_other_state_ar",
      "districtName": "Other District in Arunachal Pradesh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_as_bajali_dh",
      "name": "District Hospital Bajali ART Centre",
      "code": "AS-BAJ-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_bajali",
      "districtName": "Bajali",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_bajali_sdh",
      "name": "Sub-District / Civil Hospital Bajali ART Centre",
      "code": "AS-BAJ-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_bajali",
      "districtName": "Bajali",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_bajali",
      "name": "Other ART Centre in Bajali (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_bajali",
      "districtName": "Bajali",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_baksa_dh",
      "name": "District Hospital Baksa ART Centre",
      "code": "AS-BAK-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_baksa",
      "districtName": "Baksa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_baksa_sdh",
      "name": "Sub-District / Civil Hospital Baksa ART Centre",
      "code": "AS-BAK-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_baksa",
      "districtName": "Baksa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_baksa",
      "name": "Other ART Centre in Baksa (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_baksa",
      "districtName": "Baksa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_barpeta_dh",
      "name": "District Hospital Barpeta ART Centre",
      "code": "AS-BAR-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_barpeta",
      "districtName": "Barpeta",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_barpeta_sdh",
      "name": "Sub-District / Civil Hospital Barpeta ART Centre",
      "code": "AS-BAR-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_barpeta",
      "districtName": "Barpeta",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_barpeta",
      "name": "Other ART Centre in Barpeta (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_barpeta",
      "districtName": "Barpeta",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_biswanath_dh",
      "name": "District Hospital Biswanath ART Centre",
      "code": "AS-BIS-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_biswanath",
      "districtName": "Biswanath",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_biswanath_sdh",
      "name": "Sub-District / Civil Hospital Biswanath ART Centre",
      "code": "AS-BIS-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_biswanath",
      "districtName": "Biswanath",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_biswanath",
      "name": "Other ART Centre in Biswanath (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_biswanath",
      "districtName": "Biswanath",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_bongaigaon_dh",
      "name": "District Hospital Bongaigaon ART Centre",
      "code": "AS-BON-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_bongaigaon",
      "districtName": "Bongaigaon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_bongaigaon_sdh",
      "name": "Sub-District / Civil Hospital Bongaigaon ART Centre",
      "code": "AS-BON-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_bongaigaon",
      "districtName": "Bongaigaon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_bongaigaon",
      "name": "Other ART Centre in Bongaigaon (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_bongaigaon",
      "districtName": "Bongaigaon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_cachar_dh",
      "name": "District Hospital Cachar ART Centre",
      "code": "AS-CAC-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_cachar",
      "districtName": "Cachar (Silchar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_cachar_sdh",
      "name": "Sub-District / Civil Hospital Cachar ART Centre",
      "code": "AS-CAC-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_cachar",
      "districtName": "Cachar (Silchar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_cachar",
      "name": "Other ART Centre in Cachar (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_cachar",
      "districtName": "Cachar (Silchar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_charaideo_dh",
      "name": "District Hospital Charaideo ART Centre",
      "code": "AS-CHA-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_charaideo",
      "districtName": "Charaideo",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_charaideo_sdh",
      "name": "Sub-District / Civil Hospital Charaideo ART Centre",
      "code": "AS-CHA-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_charaideo",
      "districtName": "Charaideo",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_charaideo",
      "name": "Other ART Centre in Charaideo (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_charaideo",
      "districtName": "Charaideo",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_chirang_dh",
      "name": "District Hospital Chirang ART Centre",
      "code": "AS-CHI-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_chirang",
      "districtName": "Chirang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_chirang_sdh",
      "name": "Sub-District / Civil Hospital Chirang ART Centre",
      "code": "AS-CHI-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_chirang",
      "districtName": "Chirang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_chirang",
      "name": "Other ART Centre in Chirang (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_chirang",
      "districtName": "Chirang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_darrang_dh",
      "name": "District Hospital Darrang ART Centre",
      "code": "AS-DAR-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_darrang",
      "districtName": "Darrang (Mangaldai)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_darrang_sdh",
      "name": "Sub-District / Civil Hospital Darrang ART Centre",
      "code": "AS-DAR-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_darrang",
      "districtName": "Darrang (Mangaldai)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_darrang",
      "name": "Other ART Centre in Darrang (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_darrang",
      "districtName": "Darrang (Mangaldai)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_dhemaji_dh",
      "name": "District Hospital Dhemaji ART Centre",
      "code": "AS-DHE-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dhemaji",
      "districtName": "Dhemaji",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_dhemaji_sdh",
      "name": "Sub-District / Civil Hospital Dhemaji ART Centre",
      "code": "AS-DHE-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dhemaji",
      "districtName": "Dhemaji",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_dhemaji",
      "name": "Other ART Centre in Dhemaji (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dhemaji",
      "districtName": "Dhemaji",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_dhubri_dh",
      "name": "District Hospital Dhubri ART Centre",
      "code": "AS-DHU-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dhubri",
      "districtName": "Dhubri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_dhubri_sdh",
      "name": "Sub-District / Civil Hospital Dhubri ART Centre",
      "code": "AS-DHU-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dhubri",
      "districtName": "Dhubri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_dhubri",
      "name": "Other ART Centre in Dhubri (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dhubri",
      "districtName": "Dhubri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_dibrugarh_dh",
      "name": "District Hospital Dibrugarh ART Centre",
      "code": "AS-DIB-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dibrugarh",
      "districtName": "Dibrugarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_dibrugarh_sdh",
      "name": "Sub-District / Civil Hospital Dibrugarh ART Centre",
      "code": "AS-DIB-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dibrugarh",
      "districtName": "Dibrugarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_dibrugarh",
      "name": "Other ART Centre in Dibrugarh (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dibrugarh",
      "districtName": "Dibrugarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_dima_hasao_dh",
      "name": "District Hospital Dima Hasao ART Centre",
      "code": "AS-DIM-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dima_hasao",
      "districtName": "Dima Hasao (Haflong)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_dima_hasao_sdh",
      "name": "Sub-District / Civil Hospital Dima Hasao ART Centre",
      "code": "AS-DIM-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dima_hasao",
      "districtName": "Dima Hasao (Haflong)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_dima_hasao",
      "name": "Other ART Centre in Dima Hasao (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_dima_hasao",
      "districtName": "Dima Hasao (Haflong)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_goalpara_dh",
      "name": "District Hospital Goalpara ART Centre",
      "code": "AS-GOA-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_goalpara",
      "districtName": "Goalpara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_goalpara_sdh",
      "name": "Sub-District / Civil Hospital Goalpara ART Centre",
      "code": "AS-GOA-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_goalpara",
      "districtName": "Goalpara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_goalpara",
      "name": "Other ART Centre in Goalpara (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_goalpara",
      "districtName": "Goalpara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_golaghat_dh",
      "name": "District Hospital Golaghat ART Centre",
      "code": "AS-GOL-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_golaghat",
      "districtName": "Golaghat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_golaghat_sdh",
      "name": "Sub-District / Civil Hospital Golaghat ART Centre",
      "code": "AS-GOL-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_golaghat",
      "districtName": "Golaghat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_golaghat",
      "name": "Other ART Centre in Golaghat (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_golaghat",
      "districtName": "Golaghat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_hailakandi_dh",
      "name": "District Hospital Hailakandi ART Centre",
      "code": "AS-HAI-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_hailakandi",
      "districtName": "Hailakandi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_hailakandi_sdh",
      "name": "Sub-District / Civil Hospital Hailakandi ART Centre",
      "code": "AS-HAI-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_hailakandi",
      "districtName": "Hailakandi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_hailakandi",
      "name": "Other ART Centre in Hailakandi (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_hailakandi",
      "districtName": "Hailakandi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_hojai_dh",
      "name": "District Hospital Hojai ART Centre",
      "code": "AS-HOJ-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_hojai",
      "districtName": "Hojai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_hojai_sdh",
      "name": "Sub-District / Civil Hospital Hojai ART Centre",
      "code": "AS-HOJ-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_hojai",
      "districtName": "Hojai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_hojai",
      "name": "Other ART Centre in Hojai (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_hojai",
      "districtName": "Hojai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_jorhat_dh",
      "name": "District Hospital Jorhat ART Centre",
      "code": "AS-JOR-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_jorhat",
      "districtName": "Jorhat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_jorhat_sdh",
      "name": "Sub-District / Civil Hospital Jorhat ART Centre",
      "code": "AS-JOR-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_jorhat",
      "districtName": "Jorhat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_jorhat",
      "name": "Other ART Centre in Jorhat (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_jorhat",
      "districtName": "Jorhat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_kamrup_dh",
      "name": "District Hospital Kamrup ART Centre",
      "code": "AS-KAM-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kamrup",
      "districtName": "Kamrup",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_kamrup_sdh",
      "name": "Sub-District / Civil Hospital Kamrup ART Centre",
      "code": "AS-KAM-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kamrup",
      "districtName": "Kamrup",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_kamrup",
      "name": "Other ART Centre in Kamrup (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kamrup",
      "districtName": "Kamrup",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_kamrup_metropolitan_dh",
      "name": "District Hospital Kamrup Metropolitan ART Centre",
      "code": "AS-KAM-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kamrup_metropolitan",
      "districtName": "Kamrup Metropolitan (Guwahati)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_kamrup_metropolitan_sdh",
      "name": "Sub-District / Civil Hospital Kamrup Metropolitan ART Centre",
      "code": "AS-KAM-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kamrup_metropolitan",
      "districtName": "Kamrup Metropolitan (Guwahati)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_kamrup_metropolitan",
      "name": "Other ART Centre in Kamrup Metropolitan (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kamrup_metropolitan",
      "districtName": "Kamrup Metropolitan (Guwahati)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_karbi_anglong_dh",
      "name": "District Hospital Karbi Anglong ART Centre",
      "code": "AS-KAR-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_karbi_anglong",
      "districtName": "Karbi Anglong (Diphu)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_karbi_anglong_sdh",
      "name": "Sub-District / Civil Hospital Karbi Anglong ART Centre",
      "code": "AS-KAR-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_karbi_anglong",
      "districtName": "Karbi Anglong (Diphu)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_karbi_anglong",
      "name": "Other ART Centre in Karbi Anglong (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_karbi_anglong",
      "districtName": "Karbi Anglong (Diphu)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_karimganj_dh",
      "name": "District Hospital Karimganj ART Centre",
      "code": "AS-KAR-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_karimganj",
      "districtName": "Karimganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_karimganj_sdh",
      "name": "Sub-District / Civil Hospital Karimganj ART Centre",
      "code": "AS-KAR-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_karimganj",
      "districtName": "Karimganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_karimganj",
      "name": "Other ART Centre in Karimganj (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_karimganj",
      "districtName": "Karimganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_kokrajhar_dh",
      "name": "District Hospital Kokrajhar ART Centre",
      "code": "AS-KOK-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kokrajhar",
      "districtName": "Kokrajhar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_kokrajhar_sdh",
      "name": "Sub-District / Civil Hospital Kokrajhar ART Centre",
      "code": "AS-KOK-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kokrajhar",
      "districtName": "Kokrajhar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_kokrajhar",
      "name": "Other ART Centre in Kokrajhar (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_kokrajhar",
      "districtName": "Kokrajhar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_lakhimpur_dh",
      "name": "District Hospital Lakhimpur ART Centre",
      "code": "AS-LAK-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_lakhimpur",
      "districtName": "Lakhimpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_lakhimpur_sdh",
      "name": "Sub-District / Civil Hospital Lakhimpur ART Centre",
      "code": "AS-LAK-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_lakhimpur",
      "districtName": "Lakhimpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_lakhimpur",
      "name": "Other ART Centre in Lakhimpur (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_lakhimpur",
      "districtName": "Lakhimpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_majuli_dh",
      "name": "District Hospital Majuli ART Centre",
      "code": "AS-MAJ-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_majuli",
      "districtName": "Majuli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_majuli_sdh",
      "name": "Sub-District / Civil Hospital Majuli ART Centre",
      "code": "AS-MAJ-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_majuli",
      "districtName": "Majuli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_majuli",
      "name": "Other ART Centre in Majuli (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_majuli",
      "districtName": "Majuli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_morigaon_dh",
      "name": "District Hospital Morigaon ART Centre",
      "code": "AS-MOR-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_morigaon",
      "districtName": "Morigaon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_morigaon_sdh",
      "name": "Sub-District / Civil Hospital Morigaon ART Centre",
      "code": "AS-MOR-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_morigaon",
      "districtName": "Morigaon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_morigaon",
      "name": "Other ART Centre in Morigaon (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_morigaon",
      "districtName": "Morigaon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_nagaon_dh",
      "name": "District Hospital Nagaon ART Centre",
      "code": "AS-NAG-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_nagaon",
      "districtName": "Nagaon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_nagaon_sdh",
      "name": "Sub-District / Civil Hospital Nagaon ART Centre",
      "code": "AS-NAG-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_nagaon",
      "districtName": "Nagaon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_nagaon",
      "name": "Other ART Centre in Nagaon (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_nagaon",
      "districtName": "Nagaon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_nalbari_dh",
      "name": "District Hospital Nalbari ART Centre",
      "code": "AS-NAL-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_nalbari",
      "districtName": "Nalbari",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_nalbari_sdh",
      "name": "Sub-District / Civil Hospital Nalbari ART Centre",
      "code": "AS-NAL-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_nalbari",
      "districtName": "Nalbari",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_nalbari",
      "name": "Other ART Centre in Nalbari (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_nalbari",
      "districtName": "Nalbari",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_sivasagar_dh",
      "name": "District Hospital Sivasagar ART Centre",
      "code": "AS-SIV-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_sivasagar",
      "districtName": "Sivasagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_sivasagar_sdh",
      "name": "Sub-District / Civil Hospital Sivasagar ART Centre",
      "code": "AS-SIV-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_sivasagar",
      "districtName": "Sivasagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_sivasagar",
      "name": "Other ART Centre in Sivasagar (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_sivasagar",
      "districtName": "Sivasagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_sonitpur_dh",
      "name": "District Hospital Sonitpur ART Centre",
      "code": "AS-SON-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_sonitpur",
      "districtName": "Sonitpur (Tezpur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_sonitpur_sdh",
      "name": "Sub-District / Civil Hospital Sonitpur ART Centre",
      "code": "AS-SON-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_sonitpur",
      "districtName": "Sonitpur (Tezpur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_sonitpur",
      "name": "Other ART Centre in Sonitpur (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_sonitpur",
      "districtName": "Sonitpur (Tezpur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_south_salmara_mankachar_dh",
      "name": "District Hospital South Salmara-Mankachar ART Centre",
      "code": "AS-SOU-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_south_salmara_mankachar",
      "districtName": "South Salmara-Mankachar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_south_salmara_mankachar_sdh",
      "name": "Sub-District / Civil Hospital South Salmara-Mankachar ART Centre",
      "code": "AS-SOU-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_south_salmara_mankachar",
      "districtName": "South Salmara-Mankachar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_south_salmara_mankachar",
      "name": "Other ART Centre in South Salmara-Mankachar (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_south_salmara_mankachar",
      "districtName": "South Salmara-Mankachar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_tamulpur_dh",
      "name": "District Hospital Tamulpur ART Centre",
      "code": "AS-TAM-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_tamulpur",
      "districtName": "Tamulpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_tamulpur_sdh",
      "name": "Sub-District / Civil Hospital Tamulpur ART Centre",
      "code": "AS-TAM-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_tamulpur",
      "districtName": "Tamulpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_tamulpur",
      "name": "Other ART Centre in Tamulpur (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_tamulpur",
      "districtName": "Tamulpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_tinsukia_dh",
      "name": "District Hospital Tinsukia ART Centre",
      "code": "AS-TIN-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_tinsukia",
      "districtName": "Tinsukia",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_tinsukia_sdh",
      "name": "Sub-District / Civil Hospital Tinsukia ART Centre",
      "code": "AS-TIN-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_tinsukia",
      "districtName": "Tinsukia",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_tinsukia",
      "name": "Other ART Centre in Tinsukia (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_tinsukia",
      "districtName": "Tinsukia",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_udalguri_dh",
      "name": "District Hospital Udalguri ART Centre",
      "code": "AS-UDA-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_udalguri",
      "districtName": "Udalguri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_udalguri_sdh",
      "name": "Sub-District / Civil Hospital Udalguri ART Centre",
      "code": "AS-UDA-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_udalguri",
      "districtName": "Udalguri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_udalguri",
      "name": "Other ART Centre in Udalguri (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_udalguri",
      "districtName": "Udalguri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_as_west_karbi_anglong_dh",
      "name": "District Hospital West Karbi Anglong ART Centre",
      "code": "AS-WES-01",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_west_karbi_anglong",
      "districtName": "West Karbi Anglong",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_as_west_karbi_anglong_sdh",
      "name": "Sub-District / Civil Hospital West Karbi Anglong ART Centre",
      "code": "AS-WES-02",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_west_karbi_anglong",
      "districtName": "West Karbi Anglong",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_as_west_karbi_anglong",
      "name": "Other ART Centre in West Karbi Anglong (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_as_west_karbi_anglong",
      "districtName": "West Karbi Anglong",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_as",
      "name": "Other ART Centre in Assam (Please specify)",
      "stateId": "state_as",
      "stateName": "Assam",
      "districtId": "dist_other_state_as",
      "districtName": "Other District in Assam",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_br_araria_dh",
      "name": "District Hospital Araria ART Centre",
      "code": "BR-ARA-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_araria",
      "districtName": "Araria",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_araria_sdh",
      "name": "Sub-District / Civil Hospital Araria ART Centre",
      "code": "BR-ARA-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_araria",
      "districtName": "Araria",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_araria",
      "name": "Other ART Centre in Araria (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_araria",
      "districtName": "Araria",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_arwal_dh",
      "name": "District Hospital Arwal ART Centre",
      "code": "BR-ARW-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_arwal",
      "districtName": "Arwal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_arwal_sdh",
      "name": "Sub-District / Civil Hospital Arwal ART Centre",
      "code": "BR-ARW-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_arwal",
      "districtName": "Arwal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_arwal",
      "name": "Other ART Centre in Arwal (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_arwal",
      "districtName": "Arwal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_aurangabad_dh",
      "name": "District Hospital Aurangabad ART Centre",
      "code": "BR-AUR-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_aurangabad",
      "districtName": "Aurangabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_aurangabad_sdh",
      "name": "Sub-District / Civil Hospital Aurangabad ART Centre",
      "code": "BR-AUR-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_aurangabad",
      "districtName": "Aurangabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_aurangabad",
      "name": "Other ART Centre in Aurangabad (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_aurangabad",
      "districtName": "Aurangabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_banka_dh",
      "name": "District Hospital Banka ART Centre",
      "code": "BR-BAN-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_banka",
      "districtName": "Banka",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_banka_sdh",
      "name": "Sub-District / Civil Hospital Banka ART Centre",
      "code": "BR-BAN-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_banka",
      "districtName": "Banka",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_banka",
      "name": "Other ART Centre in Banka (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_banka",
      "districtName": "Banka",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_begusarai_dh",
      "name": "District Hospital Begusarai ART Centre",
      "code": "BR-BEG-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_begusarai",
      "districtName": "Begusarai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_begusarai_sdh",
      "name": "Sub-District / Civil Hospital Begusarai ART Centre",
      "code": "BR-BEG-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_begusarai",
      "districtName": "Begusarai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_begusarai",
      "name": "Other ART Centre in Begusarai (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_begusarai",
      "districtName": "Begusarai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_bhagalpur_dh",
      "name": "District Hospital Bhagalpur ART Centre",
      "code": "BR-BHA-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_bhagalpur",
      "districtName": "Bhagalpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_bhagalpur_sdh",
      "name": "Sub-District / Civil Hospital Bhagalpur ART Centre",
      "code": "BR-BHA-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_bhagalpur",
      "districtName": "Bhagalpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_bhagalpur",
      "name": "Other ART Centre in Bhagalpur (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_bhagalpur",
      "districtName": "Bhagalpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_bhojpur_dh",
      "name": "District Hospital Bhojpur ART Centre",
      "code": "BR-BHO-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_bhojpur",
      "districtName": "Bhojpur (Ara)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_bhojpur_sdh",
      "name": "Sub-District / Civil Hospital Bhojpur ART Centre",
      "code": "BR-BHO-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_bhojpur",
      "districtName": "Bhojpur (Ara)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_bhojpur",
      "name": "Other ART Centre in Bhojpur (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_bhojpur",
      "districtName": "Bhojpur (Ara)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_buxar_dh",
      "name": "District Hospital Buxar ART Centre",
      "code": "BR-BUX-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_buxar",
      "districtName": "Buxar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_buxar_sdh",
      "name": "Sub-District / Civil Hospital Buxar ART Centre",
      "code": "BR-BUX-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_buxar",
      "districtName": "Buxar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_buxar",
      "name": "Other ART Centre in Buxar (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_buxar",
      "districtName": "Buxar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_darbhanga_dh",
      "name": "District Hospital Darbhanga ART Centre",
      "code": "BR-DAR-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_darbhanga",
      "districtName": "Darbhanga",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_darbhanga_sdh",
      "name": "Sub-District / Civil Hospital Darbhanga ART Centre",
      "code": "BR-DAR-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_darbhanga",
      "districtName": "Darbhanga",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_darbhanga",
      "name": "Other ART Centre in Darbhanga (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_darbhanga",
      "districtName": "Darbhanga",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_east_champaran_dh",
      "name": "District Hospital East Champaran ART Centre",
      "code": "BR-EAS-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_east_champaran",
      "districtName": "East Champaran (Motihari)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_east_champaran_sdh",
      "name": "Sub-District / Civil Hospital East Champaran ART Centre",
      "code": "BR-EAS-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_east_champaran",
      "districtName": "East Champaran (Motihari)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_east_champaran",
      "name": "Other ART Centre in East Champaran (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_east_champaran",
      "districtName": "East Champaran (Motihari)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_gaya_dh",
      "name": "District Hospital Gaya ART Centre",
      "code": "BR-GAY-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_gaya",
      "districtName": "Gaya",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_gaya_sdh",
      "name": "Sub-District / Civil Hospital Gaya ART Centre",
      "code": "BR-GAY-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_gaya",
      "districtName": "Gaya",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_gaya",
      "name": "Other ART Centre in Gaya (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_gaya",
      "districtName": "Gaya",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_gopalganj_dh",
      "name": "District Hospital Gopalganj ART Centre",
      "code": "BR-GOP-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_gopalganj",
      "districtName": "Gopalganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_gopalganj_sdh",
      "name": "Sub-District / Civil Hospital Gopalganj ART Centre",
      "code": "BR-GOP-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_gopalganj",
      "districtName": "Gopalganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_gopalganj",
      "name": "Other ART Centre in Gopalganj (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_gopalganj",
      "districtName": "Gopalganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_jamui_dh",
      "name": "District Hospital Jamui ART Centre",
      "code": "BR-JAM-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_jamui",
      "districtName": "Jamui",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_jamui_sdh",
      "name": "Sub-District / Civil Hospital Jamui ART Centre",
      "code": "BR-JAM-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_jamui",
      "districtName": "Jamui",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_jamui",
      "name": "Other ART Centre in Jamui (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_jamui",
      "districtName": "Jamui",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_jehanabad_dh",
      "name": "District Hospital Jehanabad ART Centre",
      "code": "BR-JEH-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_jehanabad",
      "districtName": "Jehanabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_jehanabad_sdh",
      "name": "Sub-District / Civil Hospital Jehanabad ART Centre",
      "code": "BR-JEH-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_jehanabad",
      "districtName": "Jehanabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_jehanabad",
      "name": "Other ART Centre in Jehanabad (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_jehanabad",
      "districtName": "Jehanabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_kaimur_dh",
      "name": "District Hospital Kaimur ART Centre",
      "code": "BR-KAI-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_kaimur",
      "districtName": "Kaimur (Bhabua)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_kaimur_sdh",
      "name": "Sub-District / Civil Hospital Kaimur ART Centre",
      "code": "BR-KAI-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_kaimur",
      "districtName": "Kaimur (Bhabua)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_kaimur",
      "name": "Other ART Centre in Kaimur (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_kaimur",
      "districtName": "Kaimur (Bhabua)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_katihar_dh",
      "name": "District Hospital Katihar ART Centre",
      "code": "BR-KAT-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_katihar",
      "districtName": "Katihar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_katihar_sdh",
      "name": "Sub-District / Civil Hospital Katihar ART Centre",
      "code": "BR-KAT-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_katihar",
      "districtName": "Katihar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_katihar",
      "name": "Other ART Centre in Katihar (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_katihar",
      "districtName": "Katihar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_khagaria_dh",
      "name": "District Hospital Khagaria ART Centre",
      "code": "BR-KHA-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_khagaria",
      "districtName": "Khagaria",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_khagaria_sdh",
      "name": "Sub-District / Civil Hospital Khagaria ART Centre",
      "code": "BR-KHA-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_khagaria",
      "districtName": "Khagaria",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_khagaria",
      "name": "Other ART Centre in Khagaria (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_khagaria",
      "districtName": "Khagaria",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_kishanganj_dh",
      "name": "District Hospital Kishanganj ART Centre",
      "code": "BR-KIS-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_kishanganj",
      "districtName": "Kishanganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_kishanganj_sdh",
      "name": "Sub-District / Civil Hospital Kishanganj ART Centre",
      "code": "BR-KIS-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_kishanganj",
      "districtName": "Kishanganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_kishanganj",
      "name": "Other ART Centre in Kishanganj (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_kishanganj",
      "districtName": "Kishanganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_lakhisarai_dh",
      "name": "District Hospital Lakhisarai ART Centre",
      "code": "BR-LAK-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_lakhisarai",
      "districtName": "Lakhisarai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_lakhisarai_sdh",
      "name": "Sub-District / Civil Hospital Lakhisarai ART Centre",
      "code": "BR-LAK-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_lakhisarai",
      "districtName": "Lakhisarai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_lakhisarai",
      "name": "Other ART Centre in Lakhisarai (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_lakhisarai",
      "districtName": "Lakhisarai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_madhepura_dh",
      "name": "District Hospital Madhepura ART Centre",
      "code": "BR-MAD-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_madhepura",
      "districtName": "Madhepura",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_madhepura_sdh",
      "name": "Sub-District / Civil Hospital Madhepura ART Centre",
      "code": "BR-MAD-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_madhepura",
      "districtName": "Madhepura",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_madhepura",
      "name": "Other ART Centre in Madhepura (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_madhepura",
      "districtName": "Madhepura",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_madhubani_dh",
      "name": "District Hospital Madhubani ART Centre",
      "code": "BR-MAD-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_madhubani",
      "districtName": "Madhubani",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_madhubani_sdh",
      "name": "Sub-District / Civil Hospital Madhubani ART Centre",
      "code": "BR-MAD-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_madhubani",
      "districtName": "Madhubani",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_madhubani",
      "name": "Other ART Centre in Madhubani (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_madhubani",
      "districtName": "Madhubani",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_munger_dh",
      "name": "District Hospital Munger ART Centre",
      "code": "BR-MUN-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_munger",
      "districtName": "Munger",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_munger_sdh",
      "name": "Sub-District / Civil Hospital Munger ART Centre",
      "code": "BR-MUN-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_munger",
      "districtName": "Munger",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_munger",
      "name": "Other ART Centre in Munger (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_munger",
      "districtName": "Munger",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_muzaffarpur_dh",
      "name": "District Hospital Muzaffarpur ART Centre",
      "code": "BR-MUZ-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_muzaffarpur",
      "districtName": "Muzaffarpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_muzaffarpur_sdh",
      "name": "Sub-District / Civil Hospital Muzaffarpur ART Centre",
      "code": "BR-MUZ-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_muzaffarpur",
      "districtName": "Muzaffarpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_muzaffarpur",
      "name": "Other ART Centre in Muzaffarpur (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_muzaffarpur",
      "districtName": "Muzaffarpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_nalanda_dh",
      "name": "District Hospital Nalanda ART Centre",
      "code": "BR-NAL-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_nalanda",
      "districtName": "Nalanda (Bihar Sharif)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_nalanda_sdh",
      "name": "Sub-District / Civil Hospital Nalanda ART Centre",
      "code": "BR-NAL-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_nalanda",
      "districtName": "Nalanda (Bihar Sharif)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_nalanda",
      "name": "Other ART Centre in Nalanda (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_nalanda",
      "districtName": "Nalanda (Bihar Sharif)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_nawada_dh",
      "name": "District Hospital Nawada ART Centre",
      "code": "BR-NAW-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_nawada",
      "districtName": "Nawada",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_nawada_sdh",
      "name": "Sub-District / Civil Hospital Nawada ART Centre",
      "code": "BR-NAW-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_nawada",
      "districtName": "Nawada",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_nawada",
      "name": "Other ART Centre in Nawada (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_nawada",
      "districtName": "Nawada",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_patna_dh",
      "name": "District Hospital Patna ART Centre",
      "code": "BR-PAT-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_patna",
      "districtName": "Patna",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_patna_sdh",
      "name": "Sub-District / Civil Hospital Patna ART Centre",
      "code": "BR-PAT-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_patna",
      "districtName": "Patna",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_patna",
      "name": "Other ART Centre in Patna (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_patna",
      "districtName": "Patna",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_purnia_dh",
      "name": "District Hospital Purnia ART Centre",
      "code": "BR-PUR-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_purnia",
      "districtName": "Purnia",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_purnia_sdh",
      "name": "Sub-District / Civil Hospital Purnia ART Centre",
      "code": "BR-PUR-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_purnia",
      "districtName": "Purnia",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_purnia",
      "name": "Other ART Centre in Purnia (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_purnia",
      "districtName": "Purnia",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_rohtas_dh",
      "name": "District Hospital Rohtas ART Centre",
      "code": "BR-ROH-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_rohtas",
      "districtName": "Rohtas (Sasaram)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_rohtas_sdh",
      "name": "Sub-District / Civil Hospital Rohtas ART Centre",
      "code": "BR-ROH-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_rohtas",
      "districtName": "Rohtas (Sasaram)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_rohtas",
      "name": "Other ART Centre in Rohtas (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_rohtas",
      "districtName": "Rohtas (Sasaram)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_saharsa_dh",
      "name": "District Hospital Saharsa ART Centre",
      "code": "BR-SAH-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_saharsa",
      "districtName": "Saharsa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_saharsa_sdh",
      "name": "Sub-District / Civil Hospital Saharsa ART Centre",
      "code": "BR-SAH-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_saharsa",
      "districtName": "Saharsa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_saharsa",
      "name": "Other ART Centre in Saharsa (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_saharsa",
      "districtName": "Saharsa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_samastipur_dh",
      "name": "District Hospital Samastipur ART Centre",
      "code": "BR-SAM-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_samastipur",
      "districtName": "Samastipur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_samastipur_sdh",
      "name": "Sub-District / Civil Hospital Samastipur ART Centre",
      "code": "BR-SAM-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_samastipur",
      "districtName": "Samastipur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_samastipur",
      "name": "Other ART Centre in Samastipur (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_samastipur",
      "districtName": "Samastipur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_saran_dh",
      "name": "District Hospital Saran ART Centre",
      "code": "BR-SAR-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_saran",
      "districtName": "Saran (Chhapra)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_saran_sdh",
      "name": "Sub-District / Civil Hospital Saran ART Centre",
      "code": "BR-SAR-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_saran",
      "districtName": "Saran (Chhapra)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_saran",
      "name": "Other ART Centre in Saran (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_saran",
      "districtName": "Saran (Chhapra)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_sheikhpura_dh",
      "name": "District Hospital Sheikhpura ART Centre",
      "code": "BR-SHE-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sheikhpura",
      "districtName": "Sheikhpura",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_sheikhpura_sdh",
      "name": "Sub-District / Civil Hospital Sheikhpura ART Centre",
      "code": "BR-SHE-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sheikhpura",
      "districtName": "Sheikhpura",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_sheikhpura",
      "name": "Other ART Centre in Sheikhpura (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sheikhpura",
      "districtName": "Sheikhpura",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_sheohar_dh",
      "name": "District Hospital Sheohar ART Centre",
      "code": "BR-SHE-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sheohar",
      "districtName": "Sheohar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_sheohar_sdh",
      "name": "Sub-District / Civil Hospital Sheohar ART Centre",
      "code": "BR-SHE-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sheohar",
      "districtName": "Sheohar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_sheohar",
      "name": "Other ART Centre in Sheohar (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sheohar",
      "districtName": "Sheohar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_sitamarhi_dh",
      "name": "District Hospital Sitamarhi ART Centre",
      "code": "BR-SIT-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sitamarhi",
      "districtName": "Sitamarhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_sitamarhi_sdh",
      "name": "Sub-District / Civil Hospital Sitamarhi ART Centre",
      "code": "BR-SIT-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sitamarhi",
      "districtName": "Sitamarhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_sitamarhi",
      "name": "Other ART Centre in Sitamarhi (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_sitamarhi",
      "districtName": "Sitamarhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_siwan_dh",
      "name": "District Hospital Siwan ART Centre",
      "code": "BR-SIW-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_siwan",
      "districtName": "Siwan",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_siwan_sdh",
      "name": "Sub-District / Civil Hospital Siwan ART Centre",
      "code": "BR-SIW-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_siwan",
      "districtName": "Siwan",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_siwan",
      "name": "Other ART Centre in Siwan (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_siwan",
      "districtName": "Siwan",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_supaul_dh",
      "name": "District Hospital Supaul ART Centre",
      "code": "BR-SUP-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_supaul",
      "districtName": "Supaul",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_supaul_sdh",
      "name": "Sub-District / Civil Hospital Supaul ART Centre",
      "code": "BR-SUP-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_supaul",
      "districtName": "Supaul",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_supaul",
      "name": "Other ART Centre in Supaul (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_supaul",
      "districtName": "Supaul",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_vaishali_dh",
      "name": "District Hospital Vaishali ART Centre",
      "code": "BR-VAI-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_vaishali",
      "districtName": "Vaishali (Hajipur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_vaishali_sdh",
      "name": "Sub-District / Civil Hospital Vaishali ART Centre",
      "code": "BR-VAI-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_vaishali",
      "districtName": "Vaishali (Hajipur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_vaishali",
      "name": "Other ART Centre in Vaishali (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_vaishali",
      "districtName": "Vaishali (Hajipur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_br_west_champaran_dh",
      "name": "District Hospital West Champaran ART Centre",
      "code": "BR-WES-01",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_west_champaran",
      "districtName": "West Champaran (Bettiah)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_br_west_champaran_sdh",
      "name": "Sub-District / Civil Hospital West Champaran ART Centre",
      "code": "BR-WES-02",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_west_champaran",
      "districtName": "West Champaran (Bettiah)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_br_west_champaran",
      "name": "Other ART Centre in West Champaran (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_br_west_champaran",
      "districtName": "West Champaran (Bettiah)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_br",
      "name": "Other ART Centre in Bihar (Please specify)",
      "stateId": "state_br",
      "stateName": "Bihar",
      "districtId": "dist_other_state_br",
      "districtName": "Other District in Bihar",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_cg_balod_dh",
      "name": "District Hospital Balod ART Centre",
      "code": "CG-BAL-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_balod",
      "districtName": "Balod",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_balod_sdh",
      "name": "Sub-District / Civil Hospital Balod ART Centre",
      "code": "CG-BAL-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_balod",
      "districtName": "Balod",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_balod",
      "name": "Other ART Centre in Balod (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_balod",
      "districtName": "Balod",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_baloda_bazar_bhatapara_dh",
      "name": "District Hospital Baloda Bazar-Bhatapara ART Centre",
      "code": "CG-BAL-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_baloda_bazar_bhatapara",
      "districtName": "Baloda Bazar-Bhatapara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_baloda_bazar_bhatapara_sdh",
      "name": "Sub-District / Civil Hospital Baloda Bazar-Bhatapara ART Centre",
      "code": "CG-BAL-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_baloda_bazar_bhatapara",
      "districtName": "Baloda Bazar-Bhatapara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_baloda_bazar_bhatapara",
      "name": "Other ART Centre in Baloda Bazar-Bhatapara (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_baloda_bazar_bhatapara",
      "districtName": "Baloda Bazar-Bhatapara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_balrampur_ramanujganj_dh",
      "name": "District Hospital Balrampur-Ramanujganj ART Centre",
      "code": "CG-BAL-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_balrampur_ramanujganj",
      "districtName": "Balrampur-Ramanujganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_balrampur_ramanujganj_sdh",
      "name": "Sub-District / Civil Hospital Balrampur-Ramanujganj ART Centre",
      "code": "CG-BAL-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_balrampur_ramanujganj",
      "districtName": "Balrampur-Ramanujganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_balrampur_ramanujganj",
      "name": "Other ART Centre in Balrampur-Ramanujganj (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_balrampur_ramanujganj",
      "districtName": "Balrampur-Ramanujganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_bastar_dh",
      "name": "District Hospital Bastar ART Centre",
      "code": "CG-BAS-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bastar",
      "districtName": "Bastar (Jagdalpur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_bastar_sdh",
      "name": "Sub-District / Civil Hospital Bastar ART Centre",
      "code": "CG-BAS-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bastar",
      "districtName": "Bastar (Jagdalpur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_bastar",
      "name": "Other ART Centre in Bastar (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bastar",
      "districtName": "Bastar (Jagdalpur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_bemetara_dh",
      "name": "District Hospital Bemetara ART Centre",
      "code": "CG-BEM-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bemetara",
      "districtName": "Bemetara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_bemetara_sdh",
      "name": "Sub-District / Civil Hospital Bemetara ART Centre",
      "code": "CG-BEM-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bemetara",
      "districtName": "Bemetara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_bemetara",
      "name": "Other ART Centre in Bemetara (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bemetara",
      "districtName": "Bemetara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_bijapur_dh",
      "name": "District Hospital Bijapur ART Centre",
      "code": "CG-BIJ-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bijapur",
      "districtName": "Bijapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_bijapur_sdh",
      "name": "Sub-District / Civil Hospital Bijapur ART Centre",
      "code": "CG-BIJ-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bijapur",
      "districtName": "Bijapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_bijapur",
      "name": "Other ART Centre in Bijapur (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bijapur",
      "districtName": "Bijapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_bilaspur_dh",
      "name": "District Hospital Bilaspur ART Centre",
      "code": "CG-BIL-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bilaspur",
      "districtName": "Bilaspur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_bilaspur_sdh",
      "name": "Sub-District / Civil Hospital Bilaspur ART Centre",
      "code": "CG-BIL-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bilaspur",
      "districtName": "Bilaspur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_bilaspur",
      "name": "Other ART Centre in Bilaspur (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_bilaspur",
      "districtName": "Bilaspur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_dantewada_dh",
      "name": "District Hospital Dantewada ART Centre",
      "code": "CG-DAN-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_dantewada",
      "districtName": "Dantewada (South Bastar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_dantewada_sdh",
      "name": "Sub-District / Civil Hospital Dantewada ART Centre",
      "code": "CG-DAN-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_dantewada",
      "districtName": "Dantewada (South Bastar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_dantewada",
      "name": "Other ART Centre in Dantewada (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_dantewada",
      "districtName": "Dantewada (South Bastar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_dhamtari_dh",
      "name": "District Hospital Dhamtari ART Centre",
      "code": "CG-DHA-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_dhamtari",
      "districtName": "Dhamtari",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_dhamtari_sdh",
      "name": "Sub-District / Civil Hospital Dhamtari ART Centre",
      "code": "CG-DHA-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_dhamtari",
      "districtName": "Dhamtari",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_dhamtari",
      "name": "Other ART Centre in Dhamtari (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_dhamtari",
      "districtName": "Dhamtari",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_durg_dh",
      "name": "District Hospital Durg ART Centre",
      "code": "CG-DUR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_durg",
      "districtName": "Durg",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_durg_sdh",
      "name": "Sub-District / Civil Hospital Durg ART Centre",
      "code": "CG-DUR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_durg",
      "districtName": "Durg",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_durg",
      "name": "Other ART Centre in Durg (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_durg",
      "districtName": "Durg",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_gariaband_dh",
      "name": "District Hospital Gariaband ART Centre",
      "code": "CG-GAR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_gariaband",
      "districtName": "Gariaband",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_gariaband_sdh",
      "name": "Sub-District / Civil Hospital Gariaband ART Centre",
      "code": "CG-GAR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_gariaband",
      "districtName": "Gariaband",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_gariaband",
      "name": "Other ART Centre in Gariaband (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_gariaband",
      "districtName": "Gariaband",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_gaurela_pendra_marwahi_dh",
      "name": "District Hospital Gaurela-Pendra-Marwahi ART Centre",
      "code": "CG-GAU-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_gaurela_pendra_marwahi",
      "districtName": "Gaurela-Pendra-Marwahi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_gaurela_pendra_marwahi_sdh",
      "name": "Sub-District / Civil Hospital Gaurela-Pendra-Marwahi ART Centre",
      "code": "CG-GAU-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_gaurela_pendra_marwahi",
      "districtName": "Gaurela-Pendra-Marwahi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_gaurela_pendra_marwahi",
      "name": "Other ART Centre in Gaurela-Pendra-Marwahi (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_gaurela_pendra_marwahi",
      "districtName": "Gaurela-Pendra-Marwahi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_janjgir_champa_dh",
      "name": "District Hospital Janjgir-Champa ART Centre",
      "code": "CG-JAN-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_janjgir_champa",
      "districtName": "Janjgir-Champa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_janjgir_champa_sdh",
      "name": "Sub-District / Civil Hospital Janjgir-Champa ART Centre",
      "code": "CG-JAN-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_janjgir_champa",
      "districtName": "Janjgir-Champa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_janjgir_champa",
      "name": "Other ART Centre in Janjgir-Champa (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_janjgir_champa",
      "districtName": "Janjgir-Champa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_jashpur_dh",
      "name": "District Hospital Jashpur ART Centre",
      "code": "CG-JAS-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_jashpur",
      "districtName": "Jashpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_jashpur_sdh",
      "name": "Sub-District / Civil Hospital Jashpur ART Centre",
      "code": "CG-JAS-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_jashpur",
      "districtName": "Jashpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_jashpur",
      "name": "Other ART Centre in Jashpur (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_jashpur",
      "districtName": "Jashpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_kabirdham_dh",
      "name": "District Hospital Kabirdham ART Centre",
      "code": "CG-KAB-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kabirdham",
      "districtName": "Kabirdham (Kawardha)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_kabirdham_sdh",
      "name": "Sub-District / Civil Hospital Kabirdham ART Centre",
      "code": "CG-KAB-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kabirdham",
      "districtName": "Kabirdham (Kawardha)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_kabirdham",
      "name": "Other ART Centre in Kabirdham (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kabirdham",
      "districtName": "Kabirdham (Kawardha)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_kanker_dh",
      "name": "District Hospital Kanker ART Centre",
      "code": "CG-KAN-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kanker",
      "districtName": "Kanker (North Bastar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_kanker_sdh",
      "name": "Sub-District / Civil Hospital Kanker ART Centre",
      "code": "CG-KAN-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kanker",
      "districtName": "Kanker (North Bastar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_kanker",
      "name": "Other ART Centre in Kanker (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kanker",
      "districtName": "Kanker (North Bastar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_khairagarh_chhuikhadan_gandai_dh",
      "name": "District Hospital Khairagarh-Chhuikhadan-Gandai ART Centre",
      "code": "CG-KHA-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_khairagarh_chhuikhadan_gandai",
      "districtName": "Khairagarh-Chhuikhadan-Gandai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_khairagarh_chhuikhadan_gandai_sdh",
      "name": "Sub-District / Civil Hospital Khairagarh-Chhuikhadan-Gandai ART Centre",
      "code": "CG-KHA-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_khairagarh_chhuikhadan_gandai",
      "districtName": "Khairagarh-Chhuikhadan-Gandai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_khairagarh_chhuikhadan_gandai",
      "name": "Other ART Centre in Khairagarh-Chhuikhadan-Gandai (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_khairagarh_chhuikhadan_gandai",
      "districtName": "Khairagarh-Chhuikhadan-Gandai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_kondagaon_dh",
      "name": "District Hospital Kondagaon ART Centre",
      "code": "CG-KON-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kondagaon",
      "districtName": "Kondagaon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_kondagaon_sdh",
      "name": "Sub-District / Civil Hospital Kondagaon ART Centre",
      "code": "CG-KON-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kondagaon",
      "districtName": "Kondagaon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_kondagaon",
      "name": "Other ART Centre in Kondagaon (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_kondagaon",
      "districtName": "Kondagaon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_korba_dh",
      "name": "District Hospital Korba ART Centre",
      "code": "CG-KOR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_korba",
      "districtName": "Korba",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_korba_sdh",
      "name": "Sub-District / Civil Hospital Korba ART Centre",
      "code": "CG-KOR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_korba",
      "districtName": "Korba",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_korba",
      "name": "Other ART Centre in Korba (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_korba",
      "districtName": "Korba",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_koriya_dh",
      "name": "District Hospital Koriya ART Centre",
      "code": "CG-KOR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_koriya",
      "districtName": "Koriya (Baikunthpur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_koriya_sdh",
      "name": "Sub-District / Civil Hospital Koriya ART Centre",
      "code": "CG-KOR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_koriya",
      "districtName": "Koriya (Baikunthpur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_koriya",
      "name": "Other ART Centre in Koriya (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_koriya",
      "districtName": "Koriya (Baikunthpur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_mahasamund_dh",
      "name": "District Hospital Mahasamund ART Centre",
      "code": "CG-MAH-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mahasamund",
      "districtName": "Mahasamund",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_mahasamund_sdh",
      "name": "Sub-District / Civil Hospital Mahasamund ART Centre",
      "code": "CG-MAH-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mahasamund",
      "districtName": "Mahasamund",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_mahasamund",
      "name": "Other ART Centre in Mahasamund (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mahasamund",
      "districtName": "Mahasamund",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_manendragarh_chirmiri_bharatpur_dh",
      "name": "District Hospital Manendragarh-Chirmiri-Bharatpur ART Centre",
      "code": "CG-MAN-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_manendragarh_chirmiri_bharatpur",
      "districtName": "Manendragarh-Chirmiri-Bharatpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_manendragarh_chirmiri_bharatpur_sdh",
      "name": "Sub-District / Civil Hospital Manendragarh-Chirmiri-Bharatpur ART Centre",
      "code": "CG-MAN-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_manendragarh_chirmiri_bharatpur",
      "districtName": "Manendragarh-Chirmiri-Bharatpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_manendragarh_chirmiri_bharatpur",
      "name": "Other ART Centre in Manendragarh-Chirmiri-Bharatpur (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_manendragarh_chirmiri_bharatpur",
      "districtName": "Manendragarh-Chirmiri-Bharatpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_mohla_manpur_ambagarh_chowki_dh",
      "name": "District Hospital Mohla-Manpur-Ambagarh Chowki ART Centre",
      "code": "CG-MOH-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mohla_manpur_ambagarh_chowki",
      "districtName": "Mohla-Manpur-Ambagarh Chowki",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_mohla_manpur_ambagarh_chowki_sdh",
      "name": "Sub-District / Civil Hospital Mohla-Manpur-Ambagarh Chowki ART Centre",
      "code": "CG-MOH-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mohla_manpur_ambagarh_chowki",
      "districtName": "Mohla-Manpur-Ambagarh Chowki",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_mohla_manpur_ambagarh_chowki",
      "name": "Other ART Centre in Mohla-Manpur-Ambagarh Chowki (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mohla_manpur_ambagarh_chowki",
      "districtName": "Mohla-Manpur-Ambagarh Chowki",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_mungeli_dh",
      "name": "District Hospital Mungeli ART Centre",
      "code": "CG-MUN-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mungeli",
      "districtName": "Mungeli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_mungeli_sdh",
      "name": "Sub-District / Civil Hospital Mungeli ART Centre",
      "code": "CG-MUN-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mungeli",
      "districtName": "Mungeli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_mungeli",
      "name": "Other ART Centre in Mungeli (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_mungeli",
      "districtName": "Mungeli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_narayanpur_dh",
      "name": "District Hospital Narayanpur ART Centre",
      "code": "CG-NAR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_narayanpur",
      "districtName": "Narayanpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_narayanpur_sdh",
      "name": "Sub-District / Civil Hospital Narayanpur ART Centre",
      "code": "CG-NAR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_narayanpur",
      "districtName": "Narayanpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_narayanpur",
      "name": "Other ART Centre in Narayanpur (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_narayanpur",
      "districtName": "Narayanpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_raigarh_dh",
      "name": "District Hospital Raigarh ART Centre",
      "code": "CG-RAI-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_raigarh",
      "districtName": "Raigarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_raigarh_sdh",
      "name": "Sub-District / Civil Hospital Raigarh ART Centre",
      "code": "CG-RAI-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_raigarh",
      "districtName": "Raigarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_raigarh",
      "name": "Other ART Centre in Raigarh (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_raigarh",
      "districtName": "Raigarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_raipur_dh",
      "name": "District Hospital Raipur ART Centre",
      "code": "CG-RAI-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_raipur",
      "districtName": "Raipur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_raipur_sdh",
      "name": "Sub-District / Civil Hospital Raipur ART Centre",
      "code": "CG-RAI-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_raipur",
      "districtName": "Raipur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_raipur",
      "name": "Other ART Centre in Raipur (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_raipur",
      "districtName": "Raipur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_rajnandgaon_dh",
      "name": "District Hospital Rajnandgaon ART Centre",
      "code": "CG-RAJ-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_rajnandgaon",
      "districtName": "Rajnandgaon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_rajnandgaon_sdh",
      "name": "Sub-District / Civil Hospital Rajnandgaon ART Centre",
      "code": "CG-RAJ-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_rajnandgaon",
      "districtName": "Rajnandgaon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_rajnandgaon",
      "name": "Other ART Centre in Rajnandgaon (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_rajnandgaon",
      "districtName": "Rajnandgaon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_sarangarh_bilaigarh_dh",
      "name": "District Hospital Sarangarh-Bilaigarh ART Centre",
      "code": "CG-SAR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sarangarh_bilaigarh",
      "districtName": "Sarangarh-Bilaigarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_sarangarh_bilaigarh_sdh",
      "name": "Sub-District / Civil Hospital Sarangarh-Bilaigarh ART Centre",
      "code": "CG-SAR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sarangarh_bilaigarh",
      "districtName": "Sarangarh-Bilaigarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_sarangarh_bilaigarh",
      "name": "Other ART Centre in Sarangarh-Bilaigarh (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sarangarh_bilaigarh",
      "districtName": "Sarangarh-Bilaigarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_sakti_dh",
      "name": "District Hospital Sakti ART Centre",
      "code": "CG-SAK-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sakti",
      "districtName": "Sakti",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_sakti_sdh",
      "name": "Sub-District / Civil Hospital Sakti ART Centre",
      "code": "CG-SAK-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sakti",
      "districtName": "Sakti",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_sakti",
      "name": "Other ART Centre in Sakti (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sakti",
      "districtName": "Sakti",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_sukma_dh",
      "name": "District Hospital Sukma ART Centre",
      "code": "CG-SUK-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sukma",
      "districtName": "Sukma",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_sukma_sdh",
      "name": "Sub-District / Civil Hospital Sukma ART Centre",
      "code": "CG-SUK-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sukma",
      "districtName": "Sukma",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_sukma",
      "name": "Other ART Centre in Sukma (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_sukma",
      "districtName": "Sukma",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_surajpur_dh",
      "name": "District Hospital Surajpur ART Centre",
      "code": "CG-SUR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_surajpur",
      "districtName": "Surajpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_surajpur_sdh",
      "name": "Sub-District / Civil Hospital Surajpur ART Centre",
      "code": "CG-SUR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_surajpur",
      "districtName": "Surajpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_surajpur",
      "name": "Other ART Centre in Surajpur (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_surajpur",
      "districtName": "Surajpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_cg_surguja_dh",
      "name": "District Hospital Surguja ART Centre",
      "code": "CG-SUR-01",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_surguja",
      "districtName": "Surguja (Ambikapur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_cg_surguja_sdh",
      "name": "Sub-District / Civil Hospital Surguja ART Centre",
      "code": "CG-SUR-02",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_surguja",
      "districtName": "Surguja (Ambikapur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_cg_surguja",
      "name": "Other ART Centre in Surguja (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_cg_surguja",
      "districtName": "Surguja (Ambikapur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_cg",
      "name": "Other ART Centre in Chhattisgarh (Please specify)",
      "stateId": "state_cg",
      "stateName": "Chhattisgarh",
      "districtId": "dist_other_state_cg",
      "districtName": "Other District in Chhattisgarh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ga_north_goa_dh",
      "name": "District Hospital North Goa ART Centre",
      "code": "GA-NOR-01",
      "stateId": "state_ga",
      "stateName": "Goa",
      "districtId": "dist_ga_north_goa",
      "districtName": "North Goa (Panaji)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ga_north_goa_sdh",
      "name": "Sub-District / Civil Hospital North Goa ART Centre",
      "code": "GA-NOR-02",
      "stateId": "state_ga",
      "stateName": "Goa",
      "districtId": "dist_ga_north_goa",
      "districtName": "North Goa (Panaji)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ga_north_goa",
      "name": "Other ART Centre in North Goa (Please specify)",
      "stateId": "state_ga",
      "stateName": "Goa",
      "districtId": "dist_ga_north_goa",
      "districtName": "North Goa (Panaji)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ga_south_goa_dh",
      "name": "District Hospital South Goa ART Centre",
      "code": "GA-SOU-01",
      "stateId": "state_ga",
      "stateName": "Goa",
      "districtId": "dist_ga_south_goa",
      "districtName": "South Goa (Margao)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ga_south_goa_sdh",
      "name": "Sub-District / Civil Hospital South Goa ART Centre",
      "code": "GA-SOU-02",
      "stateId": "state_ga",
      "stateName": "Goa",
      "districtId": "dist_ga_south_goa",
      "districtName": "South Goa (Margao)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ga_south_goa",
      "name": "Other ART Centre in South Goa (Please specify)",
      "stateId": "state_ga",
      "stateName": "Goa",
      "districtId": "dist_ga_south_goa",
      "districtName": "South Goa (Margao)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ga",
      "name": "Other ART Centre in Goa (Please specify)",
      "stateId": "state_ga",
      "stateName": "Goa",
      "districtId": "dist_other_state_ga",
      "districtName": "Other District in Goa",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ahmedabad_dh",
      "name": "District Hospital Ahmedabad ART Centre",
      "code": "GJ-AHM-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_ahmedabad",
      "districtName": "Ahmedabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ahmedabad_sdh",
      "name": "Sub-District / Civil Hospital Ahmedabad ART Centre",
      "code": "GJ-AHM-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_ahmedabad",
      "districtName": "Ahmedabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ahmedabad",
      "name": "Other ART Centre in Ahmedabad (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_ahmedabad",
      "districtName": "Ahmedabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_amreli_dh",
      "name": "District Hospital Amreli ART Centre",
      "code": "GJ-AMR-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_amreli",
      "districtName": "Amreli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_amreli_sdh",
      "name": "Sub-District / Civil Hospital Amreli ART Centre",
      "code": "GJ-AMR-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_amreli",
      "districtName": "Amreli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_amreli",
      "name": "Other ART Centre in Amreli (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_amreli",
      "districtName": "Amreli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_anand_dh",
      "name": "District Hospital Anand ART Centre",
      "code": "GJ-ANA-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_anand",
      "districtName": "Anand",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_anand_sdh",
      "name": "Sub-District / Civil Hospital Anand ART Centre",
      "code": "GJ-ANA-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_anand",
      "districtName": "Anand",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_anand",
      "name": "Other ART Centre in Anand (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_anand",
      "districtName": "Anand",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_aravalli_dh",
      "name": "District Hospital Aravalli ART Centre",
      "code": "GJ-ARA-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_aravalli",
      "districtName": "Aravalli (Modasa)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_aravalli_sdh",
      "name": "Sub-District / Civil Hospital Aravalli ART Centre",
      "code": "GJ-ARA-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_aravalli",
      "districtName": "Aravalli (Modasa)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_aravalli",
      "name": "Other ART Centre in Aravalli (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_aravalli",
      "districtName": "Aravalli (Modasa)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_banaskantha_dh",
      "name": "District Hospital Banaskantha ART Centre",
      "code": "GJ-BAN-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_banaskantha",
      "districtName": "Banaskantha (Palanpur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_banaskantha_sdh",
      "name": "Sub-District / Civil Hospital Banaskantha ART Centre",
      "code": "GJ-BAN-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_banaskantha",
      "districtName": "Banaskantha (Palanpur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_banaskantha",
      "name": "Other ART Centre in Banaskantha (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_banaskantha",
      "districtName": "Banaskantha (Palanpur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_bharuch_dh",
      "name": "District Hospital Bharuch ART Centre",
      "code": "GJ-BHA-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_bharuch",
      "districtName": "Bharuch",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_bharuch_sdh",
      "name": "Sub-District / Civil Hospital Bharuch ART Centre",
      "code": "GJ-BHA-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_bharuch",
      "districtName": "Bharuch",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_bharuch",
      "name": "Other ART Centre in Bharuch (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_bharuch",
      "districtName": "Bharuch",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_bhavnagar_dh",
      "name": "District Hospital Bhavnagar ART Centre",
      "code": "GJ-BHA-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_bhavnagar",
      "districtName": "Bhavnagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_bhavnagar_sdh",
      "name": "Sub-District / Civil Hospital Bhavnagar ART Centre",
      "code": "GJ-BHA-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_bhavnagar",
      "districtName": "Bhavnagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_bhavnagar",
      "name": "Other ART Centre in Bhavnagar (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_bhavnagar",
      "districtName": "Bhavnagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_botad_dh",
      "name": "District Hospital Botad ART Centre",
      "code": "GJ-BOT-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_botad",
      "districtName": "Botad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_botad_sdh",
      "name": "Sub-District / Civil Hospital Botad ART Centre",
      "code": "GJ-BOT-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_botad",
      "districtName": "Botad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_botad",
      "name": "Other ART Centre in Botad (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_botad",
      "districtName": "Botad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_chhota_udaipur_dh",
      "name": "District Hospital Chhota Udaipur ART Centre",
      "code": "GJ-CHH-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_chhota_udaipur",
      "districtName": "Chhota Udaipur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_chhota_udaipur_sdh",
      "name": "Sub-District / Civil Hospital Chhota Udaipur ART Centre",
      "code": "GJ-CHH-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_chhota_udaipur",
      "districtName": "Chhota Udaipur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_chhota_udaipur",
      "name": "Other ART Centre in Chhota Udaipur (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_chhota_udaipur",
      "districtName": "Chhota Udaipur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_dahod_dh",
      "name": "District Hospital Dahod ART Centre",
      "code": "GJ-DAH-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_dahod",
      "districtName": "Dahod",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_dahod_sdh",
      "name": "Sub-District / Civil Hospital Dahod ART Centre",
      "code": "GJ-DAH-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_dahod",
      "districtName": "Dahod",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_dahod",
      "name": "Other ART Centre in Dahod (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_dahod",
      "districtName": "Dahod",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_dang_dh",
      "name": "District Hospital Dang ART Centre",
      "code": "GJ-DAN-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_dang",
      "districtName": "Dang (Ahwa)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_dang_sdh",
      "name": "Sub-District / Civil Hospital Dang ART Centre",
      "code": "GJ-DAN-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_dang",
      "districtName": "Dang (Ahwa)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_dang",
      "name": "Other ART Centre in Dang (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_dang",
      "districtName": "Dang (Ahwa)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_devbhumi_dwarka_dh",
      "name": "District Hospital Devbhumi Dwarka ART Centre",
      "code": "GJ-DEV-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_devbhumi_dwarka",
      "districtName": "Devbhumi Dwarka (Khambhalia)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_devbhumi_dwarka_sdh",
      "name": "Sub-District / Civil Hospital Devbhumi Dwarka ART Centre",
      "code": "GJ-DEV-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_devbhumi_dwarka",
      "districtName": "Devbhumi Dwarka (Khambhalia)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_devbhumi_dwarka",
      "name": "Other ART Centre in Devbhumi Dwarka (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_devbhumi_dwarka",
      "districtName": "Devbhumi Dwarka (Khambhalia)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_gandhinagar_dh",
      "name": "District Hospital Gandhinagar ART Centre",
      "code": "GJ-GAN-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_gandhinagar",
      "districtName": "Gandhinagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_gandhinagar_sdh",
      "name": "Sub-District / Civil Hospital Gandhinagar ART Centre",
      "code": "GJ-GAN-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_gandhinagar",
      "districtName": "Gandhinagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_gandhinagar",
      "name": "Other ART Centre in Gandhinagar (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_gandhinagar",
      "districtName": "Gandhinagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_gir_somnath_dh",
      "name": "District Hospital Gir Somnath ART Centre",
      "code": "GJ-GIR-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_gir_somnath",
      "districtName": "Gir Somnath (Veraval)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_gir_somnath_sdh",
      "name": "Sub-District / Civil Hospital Gir Somnath ART Centre",
      "code": "GJ-GIR-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_gir_somnath",
      "districtName": "Gir Somnath (Veraval)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_gir_somnath",
      "name": "Other ART Centre in Gir Somnath (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_gir_somnath",
      "districtName": "Gir Somnath (Veraval)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_jamnagar_dh",
      "name": "District Hospital Jamnagar ART Centre",
      "code": "GJ-JAM-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_jamnagar",
      "districtName": "Jamnagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_jamnagar_sdh",
      "name": "Sub-District / Civil Hospital Jamnagar ART Centre",
      "code": "GJ-JAM-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_jamnagar",
      "districtName": "Jamnagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_jamnagar",
      "name": "Other ART Centre in Jamnagar (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_jamnagar",
      "districtName": "Jamnagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_junagadh_dh",
      "name": "District Hospital Junagadh ART Centre",
      "code": "GJ-JUN-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_junagadh",
      "districtName": "Junagadh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_junagadh_sdh",
      "name": "Sub-District / Civil Hospital Junagadh ART Centre",
      "code": "GJ-JUN-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_junagadh",
      "districtName": "Junagadh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_junagadh",
      "name": "Other ART Centre in Junagadh (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_junagadh",
      "districtName": "Junagadh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_kheda_dh",
      "name": "District Hospital Kheda ART Centre",
      "code": "GJ-KHE-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_kheda",
      "districtName": "Kheda (Nadiad)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_kheda_sdh",
      "name": "Sub-District / Civil Hospital Kheda ART Centre",
      "code": "GJ-KHE-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_kheda",
      "districtName": "Kheda (Nadiad)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_kheda",
      "name": "Other ART Centre in Kheda (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_kheda",
      "districtName": "Kheda (Nadiad)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_kutch_dh",
      "name": "District Hospital Kutch ART Centre",
      "code": "GJ-KUT-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_kutch",
      "districtName": "Kutch (Bhuj)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_kutch_sdh",
      "name": "Sub-District / Civil Hospital Kutch ART Centre",
      "code": "GJ-KUT-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_kutch",
      "districtName": "Kutch (Bhuj)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_kutch",
      "name": "Other ART Centre in Kutch (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_kutch",
      "districtName": "Kutch (Bhuj)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_mahisagar_dh",
      "name": "District Hospital Mahisagar ART Centre",
      "code": "GJ-MAH-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_mahisagar",
      "districtName": "Mahisagar (Lunawada)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_mahisagar_sdh",
      "name": "Sub-District / Civil Hospital Mahisagar ART Centre",
      "code": "GJ-MAH-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_mahisagar",
      "districtName": "Mahisagar (Lunawada)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_mahisagar",
      "name": "Other ART Centre in Mahisagar (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_mahisagar",
      "districtName": "Mahisagar (Lunawada)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_mehsana_dh",
      "name": "District Hospital Mehsana ART Centre",
      "code": "GJ-MEH-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_mehsana",
      "districtName": "Mehsana",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_mehsana_sdh",
      "name": "Sub-District / Civil Hospital Mehsana ART Centre",
      "code": "GJ-MEH-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_mehsana",
      "districtName": "Mehsana",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_mehsana",
      "name": "Other ART Centre in Mehsana (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_mehsana",
      "districtName": "Mehsana",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_morbi_dh",
      "name": "District Hospital Morbi ART Centre",
      "code": "GJ-MOR-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_morbi",
      "districtName": "Morbi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_morbi_sdh",
      "name": "Sub-District / Civil Hospital Morbi ART Centre",
      "code": "GJ-MOR-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_morbi",
      "districtName": "Morbi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_morbi",
      "name": "Other ART Centre in Morbi (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_morbi",
      "districtName": "Morbi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_narmada_dh",
      "name": "District Hospital Narmada ART Centre",
      "code": "GJ-NAR-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_narmada",
      "districtName": "Narmada (Rajpipla)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_narmada_sdh",
      "name": "Sub-District / Civil Hospital Narmada ART Centre",
      "code": "GJ-NAR-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_narmada",
      "districtName": "Narmada (Rajpipla)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_narmada",
      "name": "Other ART Centre in Narmada (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_narmada",
      "districtName": "Narmada (Rajpipla)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_navsari_dh",
      "name": "District Hospital Navsari ART Centre",
      "code": "GJ-NAV-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_navsari",
      "districtName": "Navsari",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_navsari_sdh",
      "name": "Sub-District / Civil Hospital Navsari ART Centre",
      "code": "GJ-NAV-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_navsari",
      "districtName": "Navsari",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_navsari",
      "name": "Other ART Centre in Navsari (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_navsari",
      "districtName": "Navsari",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_panchmahal_dh",
      "name": "District Hospital Panchmahal ART Centre",
      "code": "GJ-PAN-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_panchmahal",
      "districtName": "Panchmahal (Godhra)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_panchmahal_sdh",
      "name": "Sub-District / Civil Hospital Panchmahal ART Centre",
      "code": "GJ-PAN-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_panchmahal",
      "districtName": "Panchmahal (Godhra)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_panchmahal",
      "name": "Other ART Centre in Panchmahal (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_panchmahal",
      "districtName": "Panchmahal (Godhra)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_patan_dh",
      "name": "District Hospital Patan ART Centre",
      "code": "GJ-PAT-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_patan",
      "districtName": "Patan",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_patan_sdh",
      "name": "Sub-District / Civil Hospital Patan ART Centre",
      "code": "GJ-PAT-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_patan",
      "districtName": "Patan",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_patan",
      "name": "Other ART Centre in Patan (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_patan",
      "districtName": "Patan",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_porbandar_dh",
      "name": "District Hospital Porbandar ART Centre",
      "code": "GJ-POR-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_porbandar",
      "districtName": "Porbandar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_porbandar_sdh",
      "name": "Sub-District / Civil Hospital Porbandar ART Centre",
      "code": "GJ-POR-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_porbandar",
      "districtName": "Porbandar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_porbandar",
      "name": "Other ART Centre in Porbandar (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_porbandar",
      "districtName": "Porbandar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_rajkot_dh",
      "name": "District Hospital Rajkot ART Centre",
      "code": "GJ-RAJ-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_rajkot",
      "districtName": "Rajkot",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_rajkot_sdh",
      "name": "Sub-District / Civil Hospital Rajkot ART Centre",
      "code": "GJ-RAJ-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_rajkot",
      "districtName": "Rajkot",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_rajkot",
      "name": "Other ART Centre in Rajkot (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_rajkot",
      "districtName": "Rajkot",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_sabarkantha_dh",
      "name": "District Hospital Sabarkantha ART Centre",
      "code": "GJ-SAB-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_sabarkantha",
      "districtName": "Sabarkantha (Himmatnagar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_sabarkantha_sdh",
      "name": "Sub-District / Civil Hospital Sabarkantha ART Centre",
      "code": "GJ-SAB-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_sabarkantha",
      "districtName": "Sabarkantha (Himmatnagar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_sabarkantha",
      "name": "Other ART Centre in Sabarkantha (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_sabarkantha",
      "districtName": "Sabarkantha (Himmatnagar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_surat_dh",
      "name": "District Hospital Surat ART Centre",
      "code": "GJ-SUR-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_surat",
      "districtName": "Surat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_surat_sdh",
      "name": "Sub-District / Civil Hospital Surat ART Centre",
      "code": "GJ-SUR-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_surat",
      "districtName": "Surat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_surat",
      "name": "Other ART Centre in Surat (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_surat",
      "districtName": "Surat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_surendranagar_dh",
      "name": "District Hospital Surendranagar ART Centre",
      "code": "GJ-SUR-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_surendranagar",
      "districtName": "Surendranagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_surendranagar_sdh",
      "name": "Sub-District / Civil Hospital Surendranagar ART Centre",
      "code": "GJ-SUR-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_surendranagar",
      "districtName": "Surendranagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_surendranagar",
      "name": "Other ART Centre in Surendranagar (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_surendranagar",
      "districtName": "Surendranagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_tapi_dh",
      "name": "District Hospital Tapi ART Centre",
      "code": "GJ-TAP-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_tapi",
      "districtName": "Tapi (Vyara)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_tapi_sdh",
      "name": "Sub-District / Civil Hospital Tapi ART Centre",
      "code": "GJ-TAP-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_tapi",
      "districtName": "Tapi (Vyara)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_tapi",
      "name": "Other ART Centre in Tapi (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_tapi",
      "districtName": "Tapi (Vyara)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_vadodara_dh",
      "name": "District Hospital Vadodara ART Centre",
      "code": "GJ-VAD-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_vadodara",
      "districtName": "Vadodara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_vadodara_sdh",
      "name": "Sub-District / Civil Hospital Vadodara ART Centre",
      "code": "GJ-VAD-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_vadodara",
      "districtName": "Vadodara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_vadodara",
      "name": "Other ART Centre in Vadodara (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_vadodara",
      "districtName": "Vadodara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_gj_valsad_dh",
      "name": "District Hospital Valsad ART Centre",
      "code": "GJ-VAL-01",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_valsad",
      "districtName": "Valsad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_gj_valsad_sdh",
      "name": "Sub-District / Civil Hospital Valsad ART Centre",
      "code": "GJ-VAL-02",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_valsad",
      "districtName": "Valsad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_gj_valsad",
      "name": "Other ART Centre in Valsad (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_gj_valsad",
      "districtName": "Valsad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_gj",
      "name": "Other ART Centre in Gujarat (Please specify)",
      "stateId": "state_gj",
      "stateName": "Gujarat",
      "districtId": "dist_other_state_gj",
      "districtName": "Other District in Gujarat",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_hr_ambala_dh",
      "name": "District Hospital Ambala ART Centre",
      "code": "HR-AMB-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_ambala",
      "districtName": "Ambala",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_ambala_sdh",
      "name": "Sub-District / Civil Hospital Ambala ART Centre",
      "code": "HR-AMB-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_ambala",
      "districtName": "Ambala",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_ambala",
      "name": "Other ART Centre in Ambala (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_ambala",
      "districtName": "Ambala",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_bhiwani_dh",
      "name": "District Hospital Bhiwani ART Centre",
      "code": "HR-BHI-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_bhiwani",
      "districtName": "Bhiwani",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_bhiwani_sdh",
      "name": "Sub-District / Civil Hospital Bhiwani ART Centre",
      "code": "HR-BHI-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_bhiwani",
      "districtName": "Bhiwani",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_bhiwani",
      "name": "Other ART Centre in Bhiwani (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_bhiwani",
      "districtName": "Bhiwani",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_charkhi_dadri_dh",
      "name": "District Hospital Charkhi Dadri ART Centre",
      "code": "HR-CHA-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_charkhi_dadri",
      "districtName": "Charkhi Dadri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_charkhi_dadri_sdh",
      "name": "Sub-District / Civil Hospital Charkhi Dadri ART Centre",
      "code": "HR-CHA-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_charkhi_dadri",
      "districtName": "Charkhi Dadri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_charkhi_dadri",
      "name": "Other ART Centre in Charkhi Dadri (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_charkhi_dadri",
      "districtName": "Charkhi Dadri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_faridabad_dh",
      "name": "District Hospital Faridabad ART Centre",
      "code": "HR-FAR-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_faridabad",
      "districtName": "Faridabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_faridabad_sdh",
      "name": "Sub-District / Civil Hospital Faridabad ART Centre",
      "code": "HR-FAR-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_faridabad",
      "districtName": "Faridabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_faridabad",
      "name": "Other ART Centre in Faridabad (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_faridabad",
      "districtName": "Faridabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_fatehabad_dh",
      "name": "District Hospital Fatehabad ART Centre",
      "code": "HR-FAT-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_fatehabad",
      "districtName": "Fatehabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_fatehabad_sdh",
      "name": "Sub-District / Civil Hospital Fatehabad ART Centre",
      "code": "HR-FAT-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_fatehabad",
      "districtName": "Fatehabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_fatehabad",
      "name": "Other ART Centre in Fatehabad (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_fatehabad",
      "districtName": "Fatehabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_gurugram_dh",
      "name": "District Hospital Gurugram ART Centre",
      "code": "HR-GUR-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_gurugram",
      "districtName": "Gurugram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_gurugram_sdh",
      "name": "Sub-District / Civil Hospital Gurugram ART Centre",
      "code": "HR-GUR-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_gurugram",
      "districtName": "Gurugram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_gurugram",
      "name": "Other ART Centre in Gurugram (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_gurugram",
      "districtName": "Gurugram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_hisar_dh",
      "name": "District Hospital Hisar ART Centre",
      "code": "HR-HIS-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_hisar",
      "districtName": "Hisar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_hisar_sdh",
      "name": "Sub-District / Civil Hospital Hisar ART Centre",
      "code": "HR-HIS-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_hisar",
      "districtName": "Hisar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_hisar",
      "name": "Other ART Centre in Hisar (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_hisar",
      "districtName": "Hisar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_jhajjar_dh",
      "name": "District Hospital Jhajjar ART Centre",
      "code": "HR-JHA-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_jhajjar",
      "districtName": "Jhajjar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_jhajjar_sdh",
      "name": "Sub-District / Civil Hospital Jhajjar ART Centre",
      "code": "HR-JHA-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_jhajjar",
      "districtName": "Jhajjar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_jhajjar",
      "name": "Other ART Centre in Jhajjar (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_jhajjar",
      "districtName": "Jhajjar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_jind_dh",
      "name": "District Hospital Jind ART Centre",
      "code": "HR-JIN-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_jind",
      "districtName": "Jind",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_jind_sdh",
      "name": "Sub-District / Civil Hospital Jind ART Centre",
      "code": "HR-JIN-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_jind",
      "districtName": "Jind",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_jind",
      "name": "Other ART Centre in Jind (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_jind",
      "districtName": "Jind",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_kaithal_dh",
      "name": "District Hospital Kaithal ART Centre",
      "code": "HR-KAI-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_kaithal",
      "districtName": "Kaithal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_kaithal_sdh",
      "name": "Sub-District / Civil Hospital Kaithal ART Centre",
      "code": "HR-KAI-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_kaithal",
      "districtName": "Kaithal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_kaithal",
      "name": "Other ART Centre in Kaithal (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_kaithal",
      "districtName": "Kaithal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_karnal_dh",
      "name": "District Hospital Karnal ART Centre",
      "code": "HR-KAR-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_karnal",
      "districtName": "Karnal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_karnal_sdh",
      "name": "Sub-District / Civil Hospital Karnal ART Centre",
      "code": "HR-KAR-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_karnal",
      "districtName": "Karnal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_karnal",
      "name": "Other ART Centre in Karnal (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_karnal",
      "districtName": "Karnal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_kurukshetra_dh",
      "name": "District Hospital Kurukshetra ART Centre",
      "code": "HR-KUR-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_kurukshetra",
      "districtName": "Kurukshetra",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_kurukshetra_sdh",
      "name": "Sub-District / Civil Hospital Kurukshetra ART Centre",
      "code": "HR-KUR-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_kurukshetra",
      "districtName": "Kurukshetra",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_kurukshetra",
      "name": "Other ART Centre in Kurukshetra (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_kurukshetra",
      "districtName": "Kurukshetra",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_mahendragarh_dh",
      "name": "District Hospital Mahendragarh ART Centre",
      "code": "HR-MAH-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_mahendragarh",
      "districtName": "Mahendragarh (Narnaul)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_mahendragarh_sdh",
      "name": "Sub-District / Civil Hospital Mahendragarh ART Centre",
      "code": "HR-MAH-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_mahendragarh",
      "districtName": "Mahendragarh (Narnaul)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_mahendragarh",
      "name": "Other ART Centre in Mahendragarh (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_mahendragarh",
      "districtName": "Mahendragarh (Narnaul)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_nuh_dh",
      "name": "District Hospital Nuh ART Centre",
      "code": "HR-NUH-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_nuh",
      "districtName": "Nuh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_nuh_sdh",
      "name": "Sub-District / Civil Hospital Nuh ART Centre",
      "code": "HR-NUH-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_nuh",
      "districtName": "Nuh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_nuh",
      "name": "Other ART Centre in Nuh (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_nuh",
      "districtName": "Nuh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_palwal_dh",
      "name": "District Hospital Palwal ART Centre",
      "code": "HR-PAL-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_palwal",
      "districtName": "Palwal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_palwal_sdh",
      "name": "Sub-District / Civil Hospital Palwal ART Centre",
      "code": "HR-PAL-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_palwal",
      "districtName": "Palwal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_palwal",
      "name": "Other ART Centre in Palwal (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_palwal",
      "districtName": "Palwal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_panchkula_dh",
      "name": "District Hospital Panchkula ART Centre",
      "code": "HR-PAN-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_panchkula",
      "districtName": "Panchkula",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_panchkula_sdh",
      "name": "Sub-District / Civil Hospital Panchkula ART Centre",
      "code": "HR-PAN-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_panchkula",
      "districtName": "Panchkula",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_panchkula",
      "name": "Other ART Centre in Panchkula (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_panchkula",
      "districtName": "Panchkula",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_panipat_dh",
      "name": "District Hospital Panipat ART Centre",
      "code": "HR-PAN-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_panipat",
      "districtName": "Panipat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_panipat_sdh",
      "name": "Sub-District / Civil Hospital Panipat ART Centre",
      "code": "HR-PAN-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_panipat",
      "districtName": "Panipat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_panipat",
      "name": "Other ART Centre in Panipat (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_panipat",
      "districtName": "Panipat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_rewari_dh",
      "name": "District Hospital Rewari ART Centre",
      "code": "HR-REW-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_rewari",
      "districtName": "Rewari",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_rewari_sdh",
      "name": "Sub-District / Civil Hospital Rewari ART Centre",
      "code": "HR-REW-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_rewari",
      "districtName": "Rewari",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_rewari",
      "name": "Other ART Centre in Rewari (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_rewari",
      "districtName": "Rewari",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_rohtak_dh",
      "name": "District Hospital Rohtak ART Centre",
      "code": "HR-ROH-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_rohtak",
      "districtName": "Rohtak",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_rohtak_sdh",
      "name": "Sub-District / Civil Hospital Rohtak ART Centre",
      "code": "HR-ROH-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_rohtak",
      "districtName": "Rohtak",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_rohtak",
      "name": "Other ART Centre in Rohtak (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_rohtak",
      "districtName": "Rohtak",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_sirsa_dh",
      "name": "District Hospital Sirsa ART Centre",
      "code": "HR-SIR-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_sirsa",
      "districtName": "Sirsa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_sirsa_sdh",
      "name": "Sub-District / Civil Hospital Sirsa ART Centre",
      "code": "HR-SIR-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_sirsa",
      "districtName": "Sirsa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_sirsa",
      "name": "Other ART Centre in Sirsa (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_sirsa",
      "districtName": "Sirsa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_sonipat_dh",
      "name": "District Hospital Sonipat ART Centre",
      "code": "HR-SON-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_sonipat",
      "districtName": "Sonipat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_sonipat_sdh",
      "name": "Sub-District / Civil Hospital Sonipat ART Centre",
      "code": "HR-SON-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_sonipat",
      "districtName": "Sonipat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_sonipat",
      "name": "Other ART Centre in Sonipat (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_sonipat",
      "districtName": "Sonipat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hr_yamunanagar_dh",
      "name": "District Hospital Yamunanagar ART Centre",
      "code": "HR-YAM-01",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_yamunanagar",
      "districtName": "Yamunanagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hr_yamunanagar_sdh",
      "name": "Sub-District / Civil Hospital Yamunanagar ART Centre",
      "code": "HR-YAM-02",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_yamunanagar",
      "districtName": "Yamunanagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hr_yamunanagar",
      "name": "Other ART Centre in Yamunanagar (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_hr_yamunanagar",
      "districtName": "Yamunanagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_hr",
      "name": "Other ART Centre in Haryana (Please specify)",
      "stateId": "state_hr",
      "stateName": "Haryana",
      "districtId": "dist_other_state_hr",
      "districtName": "Other District in Haryana",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_hp_bilaspur_dh",
      "name": "District Hospital Bilaspur ART Centre",
      "code": "HP-BIL-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_bilaspur",
      "districtName": "Bilaspur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_bilaspur_sdh",
      "name": "Sub-District / Civil Hospital Bilaspur ART Centre",
      "code": "HP-BIL-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_bilaspur",
      "districtName": "Bilaspur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_bilaspur",
      "name": "Other ART Centre in Bilaspur (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_bilaspur",
      "districtName": "Bilaspur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_chamba_dh",
      "name": "District Hospital Chamba ART Centre",
      "code": "HP-CHA-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_chamba",
      "districtName": "Chamba",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_chamba_sdh",
      "name": "Sub-District / Civil Hospital Chamba ART Centre",
      "code": "HP-CHA-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_chamba",
      "districtName": "Chamba",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_chamba",
      "name": "Other ART Centre in Chamba (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_chamba",
      "districtName": "Chamba",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_hamirpur_dh",
      "name": "District Hospital Hamirpur ART Centre",
      "code": "HP-HAM-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_hamirpur",
      "districtName": "Hamirpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_hamirpur_sdh",
      "name": "Sub-District / Civil Hospital Hamirpur ART Centre",
      "code": "HP-HAM-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_hamirpur",
      "districtName": "Hamirpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_hamirpur",
      "name": "Other ART Centre in Hamirpur (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_hamirpur",
      "districtName": "Hamirpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_kangra_dh",
      "name": "District Hospital Kangra ART Centre",
      "code": "HP-KAN-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kangra",
      "districtName": "Kangra (Dharamshala)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_kangra_sdh",
      "name": "Sub-District / Civil Hospital Kangra ART Centre",
      "code": "HP-KAN-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kangra",
      "districtName": "Kangra (Dharamshala)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_kangra",
      "name": "Other ART Centre in Kangra (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kangra",
      "districtName": "Kangra (Dharamshala)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_kinnaur_dh",
      "name": "District Hospital Kinnaur ART Centre",
      "code": "HP-KIN-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kinnaur",
      "districtName": "Kinnaur (Reckong Peo)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_kinnaur_sdh",
      "name": "Sub-District / Civil Hospital Kinnaur ART Centre",
      "code": "HP-KIN-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kinnaur",
      "districtName": "Kinnaur (Reckong Peo)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_kinnaur",
      "name": "Other ART Centre in Kinnaur (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kinnaur",
      "districtName": "Kinnaur (Reckong Peo)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_kullu_dh",
      "name": "District Hospital Kullu ART Centre",
      "code": "HP-KUL-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kullu",
      "districtName": "Kullu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_kullu_sdh",
      "name": "Sub-District / Civil Hospital Kullu ART Centre",
      "code": "HP-KUL-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kullu",
      "districtName": "Kullu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_kullu",
      "name": "Other ART Centre in Kullu (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_kullu",
      "districtName": "Kullu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_lahaul_and_spiti_dh",
      "name": "District Hospital Lahaul and Spiti ART Centre",
      "code": "HP-LAH-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_lahaul_and_spiti",
      "districtName": "Lahaul and Spiti (Keylong)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_lahaul_and_spiti_sdh",
      "name": "Sub-District / Civil Hospital Lahaul and Spiti ART Centre",
      "code": "HP-LAH-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_lahaul_and_spiti",
      "districtName": "Lahaul and Spiti (Keylong)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_lahaul_and_spiti",
      "name": "Other ART Centre in Lahaul and Spiti (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_lahaul_and_spiti",
      "districtName": "Lahaul and Spiti (Keylong)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_mandi_dh",
      "name": "District Hospital Mandi ART Centre",
      "code": "HP-MAN-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_mandi",
      "districtName": "Mandi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_mandi_sdh",
      "name": "Sub-District / Civil Hospital Mandi ART Centre",
      "code": "HP-MAN-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_mandi",
      "districtName": "Mandi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_mandi",
      "name": "Other ART Centre in Mandi (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_mandi",
      "districtName": "Mandi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_shimla_dh",
      "name": "District Hospital Shimla ART Centre",
      "code": "HP-SHI-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_shimla",
      "districtName": "Shimla",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_shimla_sdh",
      "name": "Sub-District / Civil Hospital Shimla ART Centre",
      "code": "HP-SHI-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_shimla",
      "districtName": "Shimla",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_shimla",
      "name": "Other ART Centre in Shimla (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_shimla",
      "districtName": "Shimla",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_sirmaur_dh",
      "name": "District Hospital Sirmaur ART Centre",
      "code": "HP-SIR-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_sirmaur",
      "districtName": "Sirmaur (Nahan)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_sirmaur_sdh",
      "name": "Sub-District / Civil Hospital Sirmaur ART Centre",
      "code": "HP-SIR-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_sirmaur",
      "districtName": "Sirmaur (Nahan)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_sirmaur",
      "name": "Other ART Centre in Sirmaur (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_sirmaur",
      "districtName": "Sirmaur (Nahan)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_solan_dh",
      "name": "District Hospital Solan ART Centre",
      "code": "HP-SOL-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_solan",
      "districtName": "Solan",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_solan_sdh",
      "name": "Sub-District / Civil Hospital Solan ART Centre",
      "code": "HP-SOL-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_solan",
      "districtName": "Solan",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_solan",
      "name": "Other ART Centre in Solan (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_solan",
      "districtName": "Solan",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_hp_una_dh",
      "name": "District Hospital Una ART Centre",
      "code": "HP-UNA-01",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_una",
      "districtName": "Una",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_hp_una_sdh",
      "name": "Sub-District / Civil Hospital Una ART Centre",
      "code": "HP-UNA-02",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_una",
      "districtName": "Una",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_hp_una",
      "name": "Other ART Centre in Una (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_hp_una",
      "districtName": "Una",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_hp",
      "name": "Other ART Centre in Himachal Pradesh (Please specify)",
      "stateId": "state_hp",
      "stateName": "Himachal Pradesh",
      "districtId": "dist_other_state_hp",
      "districtName": "Other District in Himachal Pradesh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_jh_bokaro_dh",
      "name": "District Hospital Bokaro ART Centre",
      "code": "JH-BOK-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_bokaro",
      "districtName": "Bokaro",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_bokaro_sdh",
      "name": "Sub-District / Civil Hospital Bokaro ART Centre",
      "code": "JH-BOK-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_bokaro",
      "districtName": "Bokaro",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_bokaro",
      "name": "Other ART Centre in Bokaro (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_bokaro",
      "districtName": "Bokaro",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_chatra_dh",
      "name": "District Hospital Chatra ART Centre",
      "code": "JH-CHA-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_chatra",
      "districtName": "Chatra",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_chatra_sdh",
      "name": "Sub-District / Civil Hospital Chatra ART Centre",
      "code": "JH-CHA-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_chatra",
      "districtName": "Chatra",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_chatra",
      "name": "Other ART Centre in Chatra (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_chatra",
      "districtName": "Chatra",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_deoghar_dh",
      "name": "District Hospital Deoghar ART Centre",
      "code": "JH-DEO-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_deoghar",
      "districtName": "Deoghar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_deoghar_sdh",
      "name": "Sub-District / Civil Hospital Deoghar ART Centre",
      "code": "JH-DEO-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_deoghar",
      "districtName": "Deoghar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_deoghar",
      "name": "Other ART Centre in Deoghar (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_deoghar",
      "districtName": "Deoghar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_dhanbad_dh",
      "name": "District Hospital Dhanbad ART Centre",
      "code": "JH-DHA-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_dhanbad",
      "districtName": "Dhanbad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_dhanbad_sdh",
      "name": "Sub-District / Civil Hospital Dhanbad ART Centre",
      "code": "JH-DHA-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_dhanbad",
      "districtName": "Dhanbad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_dhanbad",
      "name": "Other ART Centre in Dhanbad (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_dhanbad",
      "districtName": "Dhanbad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_dumka_dh",
      "name": "District Hospital Dumka ART Centre",
      "code": "JH-DUM-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_dumka",
      "districtName": "Dumka",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_dumka_sdh",
      "name": "Sub-District / Civil Hospital Dumka ART Centre",
      "code": "JH-DUM-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_dumka",
      "districtName": "Dumka",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_dumka",
      "name": "Other ART Centre in Dumka (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_dumka",
      "districtName": "Dumka",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_east_singhbhum_dh",
      "name": "District Hospital East Singhbhum ART Centre",
      "code": "JH-EAS-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_east_singhbhum",
      "districtName": "East Singhbhum (Jamshedpur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_east_singhbhum_sdh",
      "name": "Sub-District / Civil Hospital East Singhbhum ART Centre",
      "code": "JH-EAS-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_east_singhbhum",
      "districtName": "East Singhbhum (Jamshedpur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_east_singhbhum",
      "name": "Other ART Centre in East Singhbhum (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_east_singhbhum",
      "districtName": "East Singhbhum (Jamshedpur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_garhwa_dh",
      "name": "District Hospital Garhwa ART Centre",
      "code": "JH-GAR-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_garhwa",
      "districtName": "Garhwa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_garhwa_sdh",
      "name": "Sub-District / Civil Hospital Garhwa ART Centre",
      "code": "JH-GAR-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_garhwa",
      "districtName": "Garhwa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_garhwa",
      "name": "Other ART Centre in Garhwa (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_garhwa",
      "districtName": "Garhwa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_giridih_dh",
      "name": "District Hospital Giridih ART Centre",
      "code": "JH-GIR-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_giridih",
      "districtName": "Giridih",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_giridih_sdh",
      "name": "Sub-District / Civil Hospital Giridih ART Centre",
      "code": "JH-GIR-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_giridih",
      "districtName": "Giridih",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_giridih",
      "name": "Other ART Centre in Giridih (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_giridih",
      "districtName": "Giridih",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_godda_dh",
      "name": "District Hospital Godda ART Centre",
      "code": "JH-GOD-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_godda",
      "districtName": "Godda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_godda_sdh",
      "name": "Sub-District / Civil Hospital Godda ART Centre",
      "code": "JH-GOD-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_godda",
      "districtName": "Godda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_godda",
      "name": "Other ART Centre in Godda (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_godda",
      "districtName": "Godda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_gumla_dh",
      "name": "District Hospital Gumla ART Centre",
      "code": "JH-GUM-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_gumla",
      "districtName": "Gumla",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_gumla_sdh",
      "name": "Sub-District / Civil Hospital Gumla ART Centre",
      "code": "JH-GUM-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_gumla",
      "districtName": "Gumla",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_gumla",
      "name": "Other ART Centre in Gumla (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_gumla",
      "districtName": "Gumla",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_hazaribagh_dh",
      "name": "District Hospital Hazaribagh ART Centre",
      "code": "JH-HAZ-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_hazaribagh",
      "districtName": "Hazaribagh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_hazaribagh_sdh",
      "name": "Sub-District / Civil Hospital Hazaribagh ART Centre",
      "code": "JH-HAZ-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_hazaribagh",
      "districtName": "Hazaribagh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_hazaribagh",
      "name": "Other ART Centre in Hazaribagh (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_hazaribagh",
      "districtName": "Hazaribagh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_jamtara_dh",
      "name": "District Hospital Jamtara ART Centre",
      "code": "JH-JAM-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_jamtara",
      "districtName": "Jamtara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_jamtara_sdh",
      "name": "Sub-District / Civil Hospital Jamtara ART Centre",
      "code": "JH-JAM-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_jamtara",
      "districtName": "Jamtara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_jamtara",
      "name": "Other ART Centre in Jamtara (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_jamtara",
      "districtName": "Jamtara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_khunti_dh",
      "name": "District Hospital Khunti ART Centre",
      "code": "JH-KHU-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_khunti",
      "districtName": "Khunti",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_khunti_sdh",
      "name": "Sub-District / Civil Hospital Khunti ART Centre",
      "code": "JH-KHU-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_khunti",
      "districtName": "Khunti",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_khunti",
      "name": "Other ART Centre in Khunti (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_khunti",
      "districtName": "Khunti",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_koderma_dh",
      "name": "District Hospital Koderma ART Centre",
      "code": "JH-KOD-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_koderma",
      "districtName": "Koderma",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_koderma_sdh",
      "name": "Sub-District / Civil Hospital Koderma ART Centre",
      "code": "JH-KOD-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_koderma",
      "districtName": "Koderma",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_koderma",
      "name": "Other ART Centre in Koderma (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_koderma",
      "districtName": "Koderma",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_latehar_dh",
      "name": "District Hospital Latehar ART Centre",
      "code": "JH-LAT-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_latehar",
      "districtName": "Latehar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_latehar_sdh",
      "name": "Sub-District / Civil Hospital Latehar ART Centre",
      "code": "JH-LAT-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_latehar",
      "districtName": "Latehar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_latehar",
      "name": "Other ART Centre in Latehar (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_latehar",
      "districtName": "Latehar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_lohardaga_dh",
      "name": "District Hospital Lohardaga ART Centre",
      "code": "JH-LOH-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_lohardaga",
      "districtName": "Lohardaga",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_lohardaga_sdh",
      "name": "Sub-District / Civil Hospital Lohardaga ART Centre",
      "code": "JH-LOH-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_lohardaga",
      "districtName": "Lohardaga",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_lohardaga",
      "name": "Other ART Centre in Lohardaga (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_lohardaga",
      "districtName": "Lohardaga",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_pakur_dh",
      "name": "District Hospital Pakur ART Centre",
      "code": "JH-PAK-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_pakur",
      "districtName": "Pakur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_pakur_sdh",
      "name": "Sub-District / Civil Hospital Pakur ART Centre",
      "code": "JH-PAK-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_pakur",
      "districtName": "Pakur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_pakur",
      "name": "Other ART Centre in Pakur (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_pakur",
      "districtName": "Pakur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_palamu_dh",
      "name": "District Hospital Palamu ART Centre",
      "code": "JH-PAL-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_palamu",
      "districtName": "Palamu (Medininagar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_palamu_sdh",
      "name": "Sub-District / Civil Hospital Palamu ART Centre",
      "code": "JH-PAL-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_palamu",
      "districtName": "Palamu (Medininagar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_palamu",
      "name": "Other ART Centre in Palamu (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_palamu",
      "districtName": "Palamu (Medininagar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_ramgarh_dh",
      "name": "District Hospital Ramgarh ART Centre",
      "code": "JH-RAM-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_ramgarh",
      "districtName": "Ramgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_ramgarh_sdh",
      "name": "Sub-District / Civil Hospital Ramgarh ART Centre",
      "code": "JH-RAM-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_ramgarh",
      "districtName": "Ramgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_ramgarh",
      "name": "Other ART Centre in Ramgarh (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_ramgarh",
      "districtName": "Ramgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_ranchi_dh",
      "name": "District Hospital Ranchi ART Centre",
      "code": "JH-RAN-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_ranchi",
      "districtName": "Ranchi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_ranchi_sdh",
      "name": "Sub-District / Civil Hospital Ranchi ART Centre",
      "code": "JH-RAN-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_ranchi",
      "districtName": "Ranchi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_ranchi",
      "name": "Other ART Centre in Ranchi (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_ranchi",
      "districtName": "Ranchi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_sahebganj_dh",
      "name": "District Hospital Sahebganj ART Centre",
      "code": "JH-SAH-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_sahebganj",
      "districtName": "Sahebganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_sahebganj_sdh",
      "name": "Sub-District / Civil Hospital Sahebganj ART Centre",
      "code": "JH-SAH-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_sahebganj",
      "districtName": "Sahebganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_sahebganj",
      "name": "Other ART Centre in Sahebganj (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_sahebganj",
      "districtName": "Sahebganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_saraikela_kharsawan_dh",
      "name": "District Hospital Saraikela Kharsawan ART Centre",
      "code": "JH-SAR-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_saraikela_kharsawan",
      "districtName": "Saraikela Kharsawan",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_saraikela_kharsawan_sdh",
      "name": "Sub-District / Civil Hospital Saraikela Kharsawan ART Centre",
      "code": "JH-SAR-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_saraikela_kharsawan",
      "districtName": "Saraikela Kharsawan",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_saraikela_kharsawan",
      "name": "Other ART Centre in Saraikela Kharsawan (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_saraikela_kharsawan",
      "districtName": "Saraikela Kharsawan",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_simdega_dh",
      "name": "District Hospital Simdega ART Centre",
      "code": "JH-SIM-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_simdega",
      "districtName": "Simdega",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_simdega_sdh",
      "name": "Sub-District / Civil Hospital Simdega ART Centre",
      "code": "JH-SIM-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_simdega",
      "districtName": "Simdega",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_simdega",
      "name": "Other ART Centre in Simdega (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_simdega",
      "districtName": "Simdega",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jh_west_singhbhum_dh",
      "name": "District Hospital West Singhbhum ART Centre",
      "code": "JH-WES-01",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_west_singhbhum",
      "districtName": "West Singhbhum (Chaibasa)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jh_west_singhbhum_sdh",
      "name": "Sub-District / Civil Hospital West Singhbhum ART Centre",
      "code": "JH-WES-02",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_west_singhbhum",
      "districtName": "West Singhbhum (Chaibasa)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jh_west_singhbhum",
      "name": "Other ART Centre in West Singhbhum (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_jh_west_singhbhum",
      "districtName": "West Singhbhum (Chaibasa)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_jh",
      "name": "Other ART Centre in Jharkhand (Please specify)",
      "stateId": "state_jh",
      "stateName": "Jharkhand",
      "districtId": "dist_other_state_jh",
      "districtName": "Other District in Jharkhand",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ka_bagalkote_dh",
      "name": "District Hospital Bagalkote ART Centre",
      "code": "KA-BAG-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bagalkote",
      "districtName": "Bagalkote",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_bagalkote_sdh",
      "name": "Sub-District / Civil Hospital Bagalkote ART Centre",
      "code": "KA-BAG-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bagalkote",
      "districtName": "Bagalkote",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_bagalkote",
      "name": "Other ART Centre in Bagalkote (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bagalkote",
      "districtName": "Bagalkote",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_ballari_dh",
      "name": "District Hospital Ballari ART Centre",
      "code": "KA-BAL-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_ballari",
      "districtName": "Ballari",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_ballari_sdh",
      "name": "Sub-District / Civil Hospital Ballari ART Centre",
      "code": "KA-BAL-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_ballari",
      "districtName": "Ballari",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_ballari",
      "name": "Other ART Centre in Ballari (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_ballari",
      "districtName": "Ballari",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_belagavi_dh",
      "name": "District Hospital Belagavi ART Centre",
      "code": "KA-BEL-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_belagavi",
      "districtName": "Belagavi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_belagavi_sdh",
      "name": "Sub-District / Civil Hospital Belagavi ART Centre",
      "code": "KA-BEL-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_belagavi",
      "districtName": "Belagavi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_belagavi",
      "name": "Other ART Centre in Belagavi (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_belagavi",
      "districtName": "Belagavi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_bengaluru_rural_dh",
      "name": "District Hospital Bengaluru Rural ART Centre",
      "code": "KA-BEN-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bengaluru_rural",
      "districtName": "Bengaluru Rural",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_bengaluru_rural_sdh",
      "name": "Sub-District / Civil Hospital Bengaluru Rural ART Centre",
      "code": "KA-BEN-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bengaluru_rural",
      "districtName": "Bengaluru Rural",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_bengaluru_rural",
      "name": "Other ART Centre in Bengaluru Rural (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bengaluru_rural",
      "districtName": "Bengaluru Rural",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_bengaluru_urban",
      "name": "Other ART Centre in Bengaluru Urban (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_bengaluru_urban",
      "districtName": "Bengaluru Urban",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_bidar_dh",
      "name": "District Hospital Bidar ART Centre",
      "code": "KA-BID-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bidar",
      "districtName": "Bidar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_bidar_sdh",
      "name": "Sub-District / Civil Hospital Bidar ART Centre",
      "code": "KA-BID-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bidar",
      "districtName": "Bidar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_bidar",
      "name": "Other ART Centre in Bidar (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_bidar",
      "districtName": "Bidar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_chamarajanagara_dh",
      "name": "District Hospital Chamarajanagara ART Centre",
      "code": "KA-CHA-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chamarajanagara",
      "districtName": "Chamarajanagara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_chamarajanagara_sdh",
      "name": "Sub-District / Civil Hospital Chamarajanagara ART Centre",
      "code": "KA-CHA-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chamarajanagara",
      "districtName": "Chamarajanagara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_chamarajanagara",
      "name": "Other ART Centre in Chamarajanagara (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chamarajanagara",
      "districtName": "Chamarajanagara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_chikkaballapura_dh",
      "name": "District Hospital Chikkaballapura ART Centre",
      "code": "KA-CHI-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chikkaballapura",
      "districtName": "Chikkaballapura",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_chikkaballapura_sdh",
      "name": "Sub-District / Civil Hospital Chikkaballapura ART Centre",
      "code": "KA-CHI-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chikkaballapura",
      "districtName": "Chikkaballapura",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_chikkaballapura",
      "name": "Other ART Centre in Chikkaballapura (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chikkaballapura",
      "districtName": "Chikkaballapura",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_chikkamagaluru_dh",
      "name": "District Hospital Chikkamagaluru ART Centre",
      "code": "KA-CHI-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chikkamagaluru",
      "districtName": "Chikkamagaluru",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_chikkamagaluru_sdh",
      "name": "Sub-District / Civil Hospital Chikkamagaluru ART Centre",
      "code": "KA-CHI-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chikkamagaluru",
      "districtName": "Chikkamagaluru",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_chikkamagaluru",
      "name": "Other ART Centre in Chikkamagaluru (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chikkamagaluru",
      "districtName": "Chikkamagaluru",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_chitradurga_dh",
      "name": "District Hospital Chitradurga ART Centre",
      "code": "KA-CHI-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chitradurga",
      "districtName": "Chitradurga",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_chitradurga_sdh",
      "name": "Sub-District / Civil Hospital Chitradurga ART Centre",
      "code": "KA-CHI-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chitradurga",
      "districtName": "Chitradurga",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_chitradurga",
      "name": "Other ART Centre in Chitradurga (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_chitradurga",
      "districtName": "Chitradurga",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_dakshina_kannada_dh",
      "name": "District Hospital Dakshina Kannada ART Centre",
      "code": "KA-DAK-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_dakshina_kannada",
      "districtName": "Dakshina Kannada (Mangaluru)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_dakshina_kannada_sdh",
      "name": "Sub-District / Civil Hospital Dakshina Kannada ART Centre",
      "code": "KA-DAK-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_dakshina_kannada",
      "districtName": "Dakshina Kannada (Mangaluru)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_dakshina_kannada",
      "name": "Other ART Centre in Dakshina Kannada (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_dakshina_kannada",
      "districtName": "Dakshina Kannada (Mangaluru)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_davanagere_dh",
      "name": "District Hospital Davanagere ART Centre",
      "code": "KA-DAV-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_davanagere",
      "districtName": "Davanagere",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_davanagere_sdh",
      "name": "Sub-District / Civil Hospital Davanagere ART Centre",
      "code": "KA-DAV-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_davanagere",
      "districtName": "Davanagere",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_davanagere",
      "name": "Other ART Centre in Davanagere (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_davanagere",
      "districtName": "Davanagere",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_dharwad_dh",
      "name": "District Hospital Dharwad ART Centre",
      "code": "KA-DHA-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_dharwad",
      "districtName": "Dharwad (Hubballi)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_dharwad_sdh",
      "name": "Sub-District / Civil Hospital Dharwad ART Centre",
      "code": "KA-DHA-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_dharwad",
      "districtName": "Dharwad (Hubballi)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_dharwad",
      "name": "Other ART Centre in Dharwad (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_dharwad",
      "districtName": "Dharwad (Hubballi)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_gadag_dh",
      "name": "District Hospital Gadag ART Centre",
      "code": "KA-GAD-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_gadag",
      "districtName": "Gadag",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_gadag_sdh",
      "name": "Sub-District / Civil Hospital Gadag ART Centre",
      "code": "KA-GAD-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_gadag",
      "districtName": "Gadag",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_gadag",
      "name": "Other ART Centre in Gadag (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_gadag",
      "districtName": "Gadag",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_hassan_dh",
      "name": "District Hospital Hassan ART Centre",
      "code": "KA-HAS-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_hassan",
      "districtName": "Hassan",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_hassan_sdh",
      "name": "Sub-District / Civil Hospital Hassan ART Centre",
      "code": "KA-HAS-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_hassan",
      "districtName": "Hassan",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_hassan",
      "name": "Other ART Centre in Hassan (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_hassan",
      "districtName": "Hassan",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_haveri_dh",
      "name": "District Hospital Haveri ART Centre",
      "code": "KA-HAV-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_haveri",
      "districtName": "Haveri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_haveri_sdh",
      "name": "Sub-District / Civil Hospital Haveri ART Centre",
      "code": "KA-HAV-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_haveri",
      "districtName": "Haveri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_haveri",
      "name": "Other ART Centre in Haveri (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_haveri",
      "districtName": "Haveri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kalaburagi_dh",
      "name": "District Hospital Kalaburagi ART Centre",
      "code": "KA-KAL-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_kalaburagi",
      "districtName": "Kalaburagi (Gulbarga)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kalaburagi_sdh",
      "name": "Sub-District / Civil Hospital Kalaburagi ART Centre",
      "code": "KA-KAL-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_kalaburagi",
      "districtName": "Kalaburagi (Gulbarga)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kalaburagi",
      "name": "Other ART Centre in Kalaburagi (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_kalaburagi",
      "districtName": "Kalaburagi (Gulbarga)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_kodagu_dh",
      "name": "District Hospital Kodagu ART Centre",
      "code": "KA-KOD-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_kodagu",
      "districtName": "Kodagu (Madikeri)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_kodagu_sdh",
      "name": "Sub-District / Civil Hospital Kodagu ART Centre",
      "code": "KA-KOD-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_kodagu",
      "districtName": "Kodagu (Madikeri)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_kodagu",
      "name": "Other ART Centre in Kodagu (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_kodagu",
      "districtName": "Kodagu (Madikeri)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_kolar_dh",
      "name": "District Hospital Kolar ART Centre",
      "code": "KA-KOL-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_kolar",
      "districtName": "Kolar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_kolar_sdh",
      "name": "Sub-District / Civil Hospital Kolar ART Centre",
      "code": "KA-KOL-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_kolar",
      "districtName": "Kolar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_kolar",
      "name": "Other ART Centre in Kolar (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_kolar",
      "districtName": "Kolar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_koppal_dh",
      "name": "District Hospital Koppal ART Centre",
      "code": "KA-KOP-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_koppal",
      "districtName": "Koppal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_koppal_sdh",
      "name": "Sub-District / Civil Hospital Koppal ART Centre",
      "code": "KA-KOP-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_koppal",
      "districtName": "Koppal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_koppal",
      "name": "Other ART Centre in Koppal (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_koppal",
      "districtName": "Koppal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_mandya_dh",
      "name": "District Hospital Mandya ART Centre",
      "code": "KA-MAN-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_mandya",
      "districtName": "Mandya",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_mandya_sdh",
      "name": "Sub-District / Civil Hospital Mandya ART Centre",
      "code": "KA-MAN-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_mandya",
      "districtName": "Mandya",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_mandya",
      "name": "Other ART Centre in Mandya (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_mandya",
      "districtName": "Mandya",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mysuru_dh",
      "name": "District Hospital Mysuru ART Centre",
      "code": "KA-MYS-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_mysuru",
      "districtName": "Mysuru",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mysuru_sdh",
      "name": "Sub-District / Civil Hospital Mysuru ART Centre",
      "code": "KA-MYS-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_mysuru",
      "districtName": "Mysuru",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mysuru",
      "name": "Other ART Centre in Mysuru (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_mysuru",
      "districtName": "Mysuru",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_raichur_dh",
      "name": "District Hospital Raichur ART Centre",
      "code": "KA-RAI-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_raichur",
      "districtName": "Raichur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_raichur_sdh",
      "name": "Sub-District / Civil Hospital Raichur ART Centre",
      "code": "KA-RAI-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_raichur",
      "districtName": "Raichur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_raichur",
      "name": "Other ART Centre in Raichur (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_raichur",
      "districtName": "Raichur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_ramanagara_dh",
      "name": "District Hospital Ramanagara ART Centre",
      "code": "KA-RAM-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_ramanagara",
      "districtName": "Ramanagara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_ramanagara_sdh",
      "name": "Sub-District / Civil Hospital Ramanagara ART Centre",
      "code": "KA-RAM-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_ramanagara",
      "districtName": "Ramanagara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_ramanagara",
      "name": "Other ART Centre in Ramanagara (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_ramanagara",
      "districtName": "Ramanagara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_shivamogga_dh",
      "name": "District Hospital Shivamogga ART Centre",
      "code": "KA-SHI-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_shivamogga",
      "districtName": "Shivamogga",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_shivamogga_sdh",
      "name": "Sub-District / Civil Hospital Shivamogga ART Centre",
      "code": "KA-SHI-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_shivamogga",
      "districtName": "Shivamogga",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_shivamogga",
      "name": "Other ART Centre in Shivamogga (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_shivamogga",
      "districtName": "Shivamogga",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_tumakuru_dh",
      "name": "District Hospital Tumakuru ART Centre",
      "code": "KA-TUM-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_tumakuru",
      "districtName": "Tumakuru",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_tumakuru_sdh",
      "name": "Sub-District / Civil Hospital Tumakuru ART Centre",
      "code": "KA-TUM-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_tumakuru",
      "districtName": "Tumakuru",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_tumakuru",
      "name": "Other ART Centre in Tumakuru (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_tumakuru",
      "districtName": "Tumakuru",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_udupi_dh",
      "name": "District Hospital Udupi ART Centre",
      "code": "KA-UDU-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_udupi",
      "districtName": "Udupi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_udupi_sdh",
      "name": "Sub-District / Civil Hospital Udupi ART Centre",
      "code": "KA-UDU-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_udupi",
      "districtName": "Udupi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_udupi",
      "name": "Other ART Centre in Udupi (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_udupi",
      "districtName": "Udupi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_uttara_kannada_dh",
      "name": "District Hospital Uttara Kannada ART Centre",
      "code": "KA-UTT-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_uttara_kannada",
      "districtName": "Uttara Kannada (Karwar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_uttara_kannada_sdh",
      "name": "Sub-District / Civil Hospital Uttara Kannada ART Centre",
      "code": "KA-UTT-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_uttara_kannada",
      "districtName": "Uttara Kannada (Karwar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_uttara_kannada",
      "name": "Other ART Centre in Uttara Kannada (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_uttara_kannada",
      "districtName": "Uttara Kannada (Karwar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_vijayanagara_dh",
      "name": "District Hospital Vijayanagara ART Centre",
      "code": "KA-VIJ-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_vijayanagara",
      "districtName": "Vijayanagara (Hosapete)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_vijayanagara_sdh",
      "name": "Sub-District / Civil Hospital Vijayanagara ART Centre",
      "code": "KA-VIJ-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_vijayanagara",
      "districtName": "Vijayanagara (Hosapete)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_vijayanagara",
      "name": "Other ART Centre in Vijayanagara (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_vijayanagara",
      "districtName": "Vijayanagara (Hosapete)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_vijayapura_dh",
      "name": "District Hospital Vijayapura ART Centre",
      "code": "KA-VIJ-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_vijayapura",
      "districtName": "Vijayapura (Bijapur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_vijayapura_sdh",
      "name": "Sub-District / Civil Hospital Vijayapura ART Centre",
      "code": "KA-VIJ-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_vijayapura",
      "districtName": "Vijayapura (Bijapur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_vijayapura",
      "name": "Other ART Centre in Vijayapura (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_vijayapura",
      "districtName": "Vijayapura (Bijapur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ka_yadgir_dh",
      "name": "District Hospital Yadgir ART Centre",
      "code": "KA-YAD-01",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_yadgir",
      "districtName": "Yadgir",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ka_yadgir_sdh",
      "name": "Sub-District / Civil Hospital Yadgir ART Centre",
      "code": "KA-YAD-02",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_yadgir",
      "districtName": "Yadgir",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ka_yadgir",
      "name": "Other ART Centre in Yadgir (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_ka_yadgir",
      "districtName": "Yadgir",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ka",
      "name": "Other ART Centre in Karnataka (Please specify)",
      "stateId": "state_ka",
      "stateName": "Karnataka",
      "districtId": "dist_other_state_ka",
      "districtName": "Other District in Karnataka",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_kl_alappuzha_dh",
      "name": "District Hospital Alappuzha ART Centre",
      "code": "KL-ALA-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_alappuzha",
      "districtName": "Alappuzha",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_alappuzha_sdh",
      "name": "Sub-District / Civil Hospital Alappuzha ART Centre",
      "code": "KL-ALA-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_alappuzha",
      "districtName": "Alappuzha",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_alappuzha",
      "name": "Other ART Centre in Alappuzha (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_alappuzha",
      "districtName": "Alappuzha",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_ernakulam_dh",
      "name": "District Hospital Ernakulam ART Centre",
      "code": "KL-ERN-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_ernakulam",
      "districtName": "Ernakulam (Kochi)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_ernakulam_sdh",
      "name": "Sub-District / Civil Hospital Ernakulam ART Centre",
      "code": "KL-ERN-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_ernakulam",
      "districtName": "Ernakulam (Kochi)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_ernakulam",
      "name": "Other ART Centre in Ernakulam (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_ernakulam",
      "districtName": "Ernakulam (Kochi)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_idukki_dh",
      "name": "District Hospital Idukki ART Centre",
      "code": "KL-IDU-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_idukki",
      "districtName": "Idukki (Painavu)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_idukki_sdh",
      "name": "Sub-District / Civil Hospital Idukki ART Centre",
      "code": "KL-IDU-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_idukki",
      "districtName": "Idukki (Painavu)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_idukki",
      "name": "Other ART Centre in Idukki (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_idukki",
      "districtName": "Idukki (Painavu)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_kannur_dh",
      "name": "District Hospital Kannur ART Centre",
      "code": "KL-KAN-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kannur",
      "districtName": "Kannur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_kannur_sdh",
      "name": "Sub-District / Civil Hospital Kannur ART Centre",
      "code": "KL-KAN-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kannur",
      "districtName": "Kannur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_kannur",
      "name": "Other ART Centre in Kannur (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kannur",
      "districtName": "Kannur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_kasaragod_dh",
      "name": "District Hospital Kasaragod ART Centre",
      "code": "KL-KAS-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kasaragod",
      "districtName": "Kasaragod",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_kasaragod_sdh",
      "name": "Sub-District / Civil Hospital Kasaragod ART Centre",
      "code": "KL-KAS-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kasaragod",
      "districtName": "Kasaragod",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_kasaragod",
      "name": "Other ART Centre in Kasaragod (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kasaragod",
      "districtName": "Kasaragod",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_kollam_dh",
      "name": "District Hospital Kollam ART Centre",
      "code": "KL-KOL-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kollam",
      "districtName": "Kollam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_kollam_sdh",
      "name": "Sub-District / Civil Hospital Kollam ART Centre",
      "code": "KL-KOL-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kollam",
      "districtName": "Kollam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_kollam",
      "name": "Other ART Centre in Kollam (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kollam",
      "districtName": "Kollam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_kottayam_dh",
      "name": "District Hospital Kottayam ART Centre",
      "code": "KL-KOT-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kottayam",
      "districtName": "Kottayam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_kottayam_sdh",
      "name": "Sub-District / Civil Hospital Kottayam ART Centre",
      "code": "KL-KOT-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kottayam",
      "districtName": "Kottayam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_kottayam",
      "name": "Other ART Centre in Kottayam (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kottayam",
      "districtName": "Kottayam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_kozhikode_dh",
      "name": "District Hospital Kozhikode ART Centre",
      "code": "KL-KOZ-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kozhikode",
      "districtName": "Kozhikode",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_kozhikode_sdh",
      "name": "Sub-District / Civil Hospital Kozhikode ART Centre",
      "code": "KL-KOZ-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kozhikode",
      "districtName": "Kozhikode",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_kozhikode",
      "name": "Other ART Centre in Kozhikode (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_kozhikode",
      "districtName": "Kozhikode",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_malappuram_dh",
      "name": "District Hospital Malappuram ART Centre",
      "code": "KL-MAL-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_malappuram",
      "districtName": "Malappuram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_malappuram_sdh",
      "name": "Sub-District / Civil Hospital Malappuram ART Centre",
      "code": "KL-MAL-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_malappuram",
      "districtName": "Malappuram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_malappuram",
      "name": "Other ART Centre in Malappuram (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_malappuram",
      "districtName": "Malappuram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_palakkad_dh",
      "name": "District Hospital Palakkad ART Centre",
      "code": "KL-PAL-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_palakkad",
      "districtName": "Palakkad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_palakkad_sdh",
      "name": "Sub-District / Civil Hospital Palakkad ART Centre",
      "code": "KL-PAL-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_palakkad",
      "districtName": "Palakkad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_palakkad",
      "name": "Other ART Centre in Palakkad (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_palakkad",
      "districtName": "Palakkad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_pathanamthitta_dh",
      "name": "District Hospital Pathanamthitta ART Centre",
      "code": "KL-PAT-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_pathanamthitta",
      "districtName": "Pathanamthitta",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_pathanamthitta_sdh",
      "name": "Sub-District / Civil Hospital Pathanamthitta ART Centre",
      "code": "KL-PAT-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_pathanamthitta",
      "districtName": "Pathanamthitta",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_pathanamthitta",
      "name": "Other ART Centre in Pathanamthitta (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_pathanamthitta",
      "districtName": "Pathanamthitta",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_thiruvananthapuram_dh",
      "name": "District Hospital Thiruvananthapuram ART Centre",
      "code": "KL-THI-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_thiruvananthapuram",
      "districtName": "Thiruvananthapuram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_thiruvananthapuram_sdh",
      "name": "Sub-District / Civil Hospital Thiruvananthapuram ART Centre",
      "code": "KL-THI-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_thiruvananthapuram",
      "districtName": "Thiruvananthapuram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_thiruvananthapuram",
      "name": "Other ART Centre in Thiruvananthapuram (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_thiruvananthapuram",
      "districtName": "Thiruvananthapuram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_thrissur_dh",
      "name": "District Hospital Thrissur ART Centre",
      "code": "KL-THR-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_thrissur",
      "districtName": "Thrissur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_thrissur_sdh",
      "name": "Sub-District / Civil Hospital Thrissur ART Centre",
      "code": "KL-THR-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_thrissur",
      "districtName": "Thrissur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_thrissur",
      "name": "Other ART Centre in Thrissur (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_thrissur",
      "districtName": "Thrissur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kl_wayanad_dh",
      "name": "District Hospital Wayanad ART Centre",
      "code": "KL-WAY-01",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_wayanad",
      "districtName": "Wayanad (Kalpetta)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kl_wayanad_sdh",
      "name": "Sub-District / Civil Hospital Wayanad ART Centre",
      "code": "KL-WAY-02",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_wayanad",
      "districtName": "Wayanad (Kalpetta)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kl_wayanad",
      "name": "Other ART Centre in Wayanad (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_kl_wayanad",
      "districtName": "Wayanad (Kalpetta)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_kl",
      "name": "Other ART Centre in Kerala (Please specify)",
      "stateId": "state_kl",
      "stateName": "Kerala",
      "districtId": "dist_other_state_kl",
      "districtName": "Other District in Kerala",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_mp_agar_malwa_dh",
      "name": "District Hospital Agar Malwa ART Centre",
      "code": "MP-AGA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_agar_malwa",
      "districtName": "Agar Malwa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_agar_malwa_sdh",
      "name": "Sub-District / Civil Hospital Agar Malwa ART Centre",
      "code": "MP-AGA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_agar_malwa",
      "districtName": "Agar Malwa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_agar_malwa",
      "name": "Other ART Centre in Agar Malwa (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_agar_malwa",
      "districtName": "Agar Malwa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_alirajpur_dh",
      "name": "District Hospital Alirajpur ART Centre",
      "code": "MP-ALI-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_alirajpur",
      "districtName": "Alirajpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_alirajpur_sdh",
      "name": "Sub-District / Civil Hospital Alirajpur ART Centre",
      "code": "MP-ALI-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_alirajpur",
      "districtName": "Alirajpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_alirajpur",
      "name": "Other ART Centre in Alirajpur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_alirajpur",
      "districtName": "Alirajpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_anuppur_dh",
      "name": "District Hospital Anuppur ART Centre",
      "code": "MP-ANU-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_anuppur",
      "districtName": "Anuppur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_anuppur_sdh",
      "name": "Sub-District / Civil Hospital Anuppur ART Centre",
      "code": "MP-ANU-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_anuppur",
      "districtName": "Anuppur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_anuppur",
      "name": "Other ART Centre in Anuppur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_anuppur",
      "districtName": "Anuppur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_ashoknagar_dh",
      "name": "District Hospital Ashoknagar ART Centre",
      "code": "MP-ASH-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ashoknagar",
      "districtName": "Ashoknagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_ashoknagar_sdh",
      "name": "Sub-District / Civil Hospital Ashoknagar ART Centre",
      "code": "MP-ASH-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ashoknagar",
      "districtName": "Ashoknagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_ashoknagar",
      "name": "Other ART Centre in Ashoknagar (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ashoknagar",
      "districtName": "Ashoknagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_balaghat_dh",
      "name": "District Hospital Balaghat ART Centre",
      "code": "MP-BAL-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_balaghat",
      "districtName": "Balaghat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_balaghat_sdh",
      "name": "Sub-District / Civil Hospital Balaghat ART Centre",
      "code": "MP-BAL-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_balaghat",
      "districtName": "Balaghat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_balaghat",
      "name": "Other ART Centre in Balaghat (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_balaghat",
      "districtName": "Balaghat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_barwani_dh",
      "name": "District Hospital Barwani ART Centre",
      "code": "MP-BAR-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_barwani",
      "districtName": "Barwani",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_barwani_sdh",
      "name": "Sub-District / Civil Hospital Barwani ART Centre",
      "code": "MP-BAR-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_barwani",
      "districtName": "Barwani",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_barwani",
      "name": "Other ART Centre in Barwani (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_barwani",
      "districtName": "Barwani",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_betul_dh",
      "name": "District Hospital Betul ART Centre",
      "code": "MP-BET-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_betul",
      "districtName": "Betul",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_betul_sdh",
      "name": "Sub-District / Civil Hospital Betul ART Centre",
      "code": "MP-BET-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_betul",
      "districtName": "Betul",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_betul",
      "name": "Other ART Centre in Betul (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_betul",
      "districtName": "Betul",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_bhind_dh",
      "name": "District Hospital Bhind ART Centre",
      "code": "MP-BHI-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_bhind",
      "districtName": "Bhind",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_bhind_sdh",
      "name": "Sub-District / Civil Hospital Bhind ART Centre",
      "code": "MP-BHI-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_bhind",
      "districtName": "Bhind",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_bhind",
      "name": "Other ART Centre in Bhind (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_bhind",
      "districtName": "Bhind",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_bhopal_dh",
      "name": "District Hospital Bhopal ART Centre",
      "code": "MP-BHO-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_bhopal",
      "districtName": "Bhopal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_bhopal_sdh",
      "name": "Sub-District / Civil Hospital Bhopal ART Centre",
      "code": "MP-BHO-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_bhopal",
      "districtName": "Bhopal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_bhopal",
      "name": "Other ART Centre in Bhopal (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_bhopal",
      "districtName": "Bhopal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_burhanpur_dh",
      "name": "District Hospital Burhanpur ART Centre",
      "code": "MP-BUR-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_burhanpur",
      "districtName": "Burhanpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_burhanpur_sdh",
      "name": "Sub-District / Civil Hospital Burhanpur ART Centre",
      "code": "MP-BUR-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_burhanpur",
      "districtName": "Burhanpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_burhanpur",
      "name": "Other ART Centre in Burhanpur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_burhanpur",
      "districtName": "Burhanpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_chhatarpur_dh",
      "name": "District Hospital Chhatarpur ART Centre",
      "code": "MP-CHH-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_chhatarpur",
      "districtName": "Chhatarpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_chhatarpur_sdh",
      "name": "Sub-District / Civil Hospital Chhatarpur ART Centre",
      "code": "MP-CHH-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_chhatarpur",
      "districtName": "Chhatarpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_chhatarpur",
      "name": "Other ART Centre in Chhatarpur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_chhatarpur",
      "districtName": "Chhatarpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_chhindwara_dh",
      "name": "District Hospital Chhindwara ART Centre",
      "code": "MP-CHH-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_chhindwara",
      "districtName": "Chhindwara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_chhindwara_sdh",
      "name": "Sub-District / Civil Hospital Chhindwara ART Centre",
      "code": "MP-CHH-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_chhindwara",
      "districtName": "Chhindwara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_chhindwara",
      "name": "Other ART Centre in Chhindwara (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_chhindwara",
      "districtName": "Chhindwara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_damoh_dh",
      "name": "District Hospital Damoh ART Centre",
      "code": "MP-DAM-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_damoh",
      "districtName": "Damoh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_damoh_sdh",
      "name": "Sub-District / Civil Hospital Damoh ART Centre",
      "code": "MP-DAM-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_damoh",
      "districtName": "Damoh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_damoh",
      "name": "Other ART Centre in Damoh (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_damoh",
      "districtName": "Damoh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_datia_dh",
      "name": "District Hospital Datia ART Centre",
      "code": "MP-DAT-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_datia",
      "districtName": "Datia",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_datia_sdh",
      "name": "Sub-District / Civil Hospital Datia ART Centre",
      "code": "MP-DAT-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_datia",
      "districtName": "Datia",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_datia",
      "name": "Other ART Centre in Datia (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_datia",
      "districtName": "Datia",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_dewas_dh",
      "name": "District Hospital Dewas ART Centre",
      "code": "MP-DEW-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dewas",
      "districtName": "Dewas",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_dewas_sdh",
      "name": "Sub-District / Civil Hospital Dewas ART Centre",
      "code": "MP-DEW-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dewas",
      "districtName": "Dewas",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_dewas",
      "name": "Other ART Centre in Dewas (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dewas",
      "districtName": "Dewas",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_dhar_dh",
      "name": "District Hospital Dhar ART Centre",
      "code": "MP-DHA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dhar",
      "districtName": "Dhar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_dhar_sdh",
      "name": "Sub-District / Civil Hospital Dhar ART Centre",
      "code": "MP-DHA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dhar",
      "districtName": "Dhar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_dhar",
      "name": "Other ART Centre in Dhar (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dhar",
      "districtName": "Dhar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_dindori_dh",
      "name": "District Hospital Dindori ART Centre",
      "code": "MP-DIN-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dindori",
      "districtName": "Dindori",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_dindori_sdh",
      "name": "Sub-District / Civil Hospital Dindori ART Centre",
      "code": "MP-DIN-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dindori",
      "districtName": "Dindori",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_dindori",
      "name": "Other ART Centre in Dindori (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_dindori",
      "districtName": "Dindori",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_guna_dh",
      "name": "District Hospital Guna ART Centre",
      "code": "MP-GUN-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_guna",
      "districtName": "Guna",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_guna_sdh",
      "name": "Sub-District / Civil Hospital Guna ART Centre",
      "code": "MP-GUN-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_guna",
      "districtName": "Guna",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_guna",
      "name": "Other ART Centre in Guna (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_guna",
      "districtName": "Guna",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_gwalior_dh",
      "name": "District Hospital Gwalior ART Centre",
      "code": "MP-GWA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_gwalior",
      "districtName": "Gwalior",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_gwalior_sdh",
      "name": "Sub-District / Civil Hospital Gwalior ART Centre",
      "code": "MP-GWA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_gwalior",
      "districtName": "Gwalior",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_gwalior",
      "name": "Other ART Centre in Gwalior (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_gwalior",
      "districtName": "Gwalior",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_harda_dh",
      "name": "District Hospital Harda ART Centre",
      "code": "MP-HAR-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_harda",
      "districtName": "Harda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_harda_sdh",
      "name": "Sub-District / Civil Hospital Harda ART Centre",
      "code": "MP-HAR-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_harda",
      "districtName": "Harda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_harda",
      "name": "Other ART Centre in Harda (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_harda",
      "districtName": "Harda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_hoshangabad_dh",
      "name": "District Hospital Hoshangabad ART Centre",
      "code": "MP-HOS-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_hoshangabad",
      "districtName": "Hoshangabad (Narmadapuram)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_hoshangabad_sdh",
      "name": "Sub-District / Civil Hospital Hoshangabad ART Centre",
      "code": "MP-HOS-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_hoshangabad",
      "districtName": "Hoshangabad (Narmadapuram)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_hoshangabad",
      "name": "Other ART Centre in Hoshangabad (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_hoshangabad",
      "districtName": "Hoshangabad (Narmadapuram)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_indore_dh",
      "name": "District Hospital Indore ART Centre",
      "code": "MP-IND-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_indore",
      "districtName": "Indore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_indore_sdh",
      "name": "Sub-District / Civil Hospital Indore ART Centre",
      "code": "MP-IND-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_indore",
      "districtName": "Indore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_indore",
      "name": "Other ART Centre in Indore (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_indore",
      "districtName": "Indore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_jabalpur_dh",
      "name": "District Hospital Jabalpur ART Centre",
      "code": "MP-JAB-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_jabalpur",
      "districtName": "Jabalpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_jabalpur_sdh",
      "name": "Sub-District / Civil Hospital Jabalpur ART Centre",
      "code": "MP-JAB-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_jabalpur",
      "districtName": "Jabalpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_jabalpur",
      "name": "Other ART Centre in Jabalpur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_jabalpur",
      "districtName": "Jabalpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_jhabua_dh",
      "name": "District Hospital Jhabua ART Centre",
      "code": "MP-JHA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_jhabua",
      "districtName": "Jhabua",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_jhabua_sdh",
      "name": "Sub-District / Civil Hospital Jhabua ART Centre",
      "code": "MP-JHA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_jhabua",
      "districtName": "Jhabua",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_jhabua",
      "name": "Other ART Centre in Jhabua (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_jhabua",
      "districtName": "Jhabua",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_katni_dh",
      "name": "District Hospital Katni ART Centre",
      "code": "MP-KAT-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_katni",
      "districtName": "Katni",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_katni_sdh",
      "name": "Sub-District / Civil Hospital Katni ART Centre",
      "code": "MP-KAT-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_katni",
      "districtName": "Katni",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_katni",
      "name": "Other ART Centre in Katni (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_katni",
      "districtName": "Katni",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_khandwa_dh",
      "name": "District Hospital Khandwa ART Centre",
      "code": "MP-KHA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_khandwa",
      "districtName": "Khandwa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_khandwa_sdh",
      "name": "Sub-District / Civil Hospital Khandwa ART Centre",
      "code": "MP-KHA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_khandwa",
      "districtName": "Khandwa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_khandwa",
      "name": "Other ART Centre in Khandwa (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_khandwa",
      "districtName": "Khandwa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_khargone_dh",
      "name": "District Hospital Khargone ART Centre",
      "code": "MP-KHA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_khargone",
      "districtName": "Khargone",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_khargone_sdh",
      "name": "Sub-District / Civil Hospital Khargone ART Centre",
      "code": "MP-KHA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_khargone",
      "districtName": "Khargone",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_khargone",
      "name": "Other ART Centre in Khargone (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_khargone",
      "districtName": "Khargone",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_maihar_dh",
      "name": "District Hospital Maihar ART Centre",
      "code": "MP-MAI-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_maihar",
      "districtName": "Maihar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_maihar_sdh",
      "name": "Sub-District / Civil Hospital Maihar ART Centre",
      "code": "MP-MAI-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_maihar",
      "districtName": "Maihar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_maihar",
      "name": "Other ART Centre in Maihar (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_maihar",
      "districtName": "Maihar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_mandla_dh",
      "name": "District Hospital Mandla ART Centre",
      "code": "MP-MAN-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mandla",
      "districtName": "Mandla",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_mandla_sdh",
      "name": "Sub-District / Civil Hospital Mandla ART Centre",
      "code": "MP-MAN-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mandla",
      "districtName": "Mandla",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_mandla",
      "name": "Other ART Centre in Mandla (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mandla",
      "districtName": "Mandla",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_mandsaur_dh",
      "name": "District Hospital Mandsaur ART Centre",
      "code": "MP-MAN-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mandsaur",
      "districtName": "Mandsaur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_mandsaur_sdh",
      "name": "Sub-District / Civil Hospital Mandsaur ART Centre",
      "code": "MP-MAN-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mandsaur",
      "districtName": "Mandsaur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_mandsaur",
      "name": "Other ART Centre in Mandsaur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mandsaur",
      "districtName": "Mandsaur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_mauganj_dh",
      "name": "District Hospital Mauganj ART Centre",
      "code": "MP-MAU-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mauganj",
      "districtName": "Mauganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_mauganj_sdh",
      "name": "Sub-District / Civil Hospital Mauganj ART Centre",
      "code": "MP-MAU-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mauganj",
      "districtName": "Mauganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_mauganj",
      "name": "Other ART Centre in Mauganj (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_mauganj",
      "districtName": "Mauganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_morena_dh",
      "name": "District Hospital Morena ART Centre",
      "code": "MP-MOR-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_morena",
      "districtName": "Morena",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_morena_sdh",
      "name": "Sub-District / Civil Hospital Morena ART Centre",
      "code": "MP-MOR-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_morena",
      "districtName": "Morena",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_morena",
      "name": "Other ART Centre in Morena (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_morena",
      "districtName": "Morena",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_narsinghpur_dh",
      "name": "District Hospital Narsinghpur ART Centre",
      "code": "MP-NAR-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_narsinghpur",
      "districtName": "Narsinghpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_narsinghpur_sdh",
      "name": "Sub-District / Civil Hospital Narsinghpur ART Centre",
      "code": "MP-NAR-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_narsinghpur",
      "districtName": "Narsinghpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_narsinghpur",
      "name": "Other ART Centre in Narsinghpur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_narsinghpur",
      "districtName": "Narsinghpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_neemuch_dh",
      "name": "District Hospital Neemuch ART Centre",
      "code": "MP-NEE-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_neemuch",
      "districtName": "Neemuch",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_neemuch_sdh",
      "name": "Sub-District / Civil Hospital Neemuch ART Centre",
      "code": "MP-NEE-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_neemuch",
      "districtName": "Neemuch",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_neemuch",
      "name": "Other ART Centre in Neemuch (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_neemuch",
      "districtName": "Neemuch",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_niwari_dh",
      "name": "District Hospital Niwari ART Centre",
      "code": "MP-NIW-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_niwari",
      "districtName": "Niwari",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_niwari_sdh",
      "name": "Sub-District / Civil Hospital Niwari ART Centre",
      "code": "MP-NIW-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_niwari",
      "districtName": "Niwari",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_niwari",
      "name": "Other ART Centre in Niwari (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_niwari",
      "districtName": "Niwari",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_panna_dh",
      "name": "District Hospital Panna ART Centre",
      "code": "MP-PAN-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_panna",
      "districtName": "Panna",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_panna_sdh",
      "name": "Sub-District / Civil Hospital Panna ART Centre",
      "code": "MP-PAN-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_panna",
      "districtName": "Panna",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_panna",
      "name": "Other ART Centre in Panna (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_panna",
      "districtName": "Panna",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_pandhurna_dh",
      "name": "District Hospital Pandhurna ART Centre",
      "code": "MP-PAN-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_pandhurna",
      "districtName": "Pandhurna",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_pandhurna_sdh",
      "name": "Sub-District / Civil Hospital Pandhurna ART Centre",
      "code": "MP-PAN-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_pandhurna",
      "districtName": "Pandhurna",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_pandhurna",
      "name": "Other ART Centre in Pandhurna (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_pandhurna",
      "districtName": "Pandhurna",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_raisen_dh",
      "name": "District Hospital Raisen ART Centre",
      "code": "MP-RAI-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_raisen",
      "districtName": "Raisen",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_raisen_sdh",
      "name": "Sub-District / Civil Hospital Raisen ART Centre",
      "code": "MP-RAI-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_raisen",
      "districtName": "Raisen",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_raisen",
      "name": "Other ART Centre in Raisen (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_raisen",
      "districtName": "Raisen",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_rajgarh_dh",
      "name": "District Hospital Rajgarh ART Centre",
      "code": "MP-RAJ-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_rajgarh",
      "districtName": "Rajgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_rajgarh_sdh",
      "name": "Sub-District / Civil Hospital Rajgarh ART Centre",
      "code": "MP-RAJ-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_rajgarh",
      "districtName": "Rajgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_rajgarh",
      "name": "Other ART Centre in Rajgarh (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_rajgarh",
      "districtName": "Rajgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_ratlam_dh",
      "name": "District Hospital Ratlam ART Centre",
      "code": "MP-RAT-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ratlam",
      "districtName": "Ratlam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_ratlam_sdh",
      "name": "Sub-District / Civil Hospital Ratlam ART Centre",
      "code": "MP-RAT-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ratlam",
      "districtName": "Ratlam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_ratlam",
      "name": "Other ART Centre in Ratlam (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ratlam",
      "districtName": "Ratlam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_rewa_dh",
      "name": "District Hospital Rewa ART Centre",
      "code": "MP-REW-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_rewa",
      "districtName": "Rewa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_rewa_sdh",
      "name": "Sub-District / Civil Hospital Rewa ART Centre",
      "code": "MP-REW-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_rewa",
      "districtName": "Rewa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_rewa",
      "name": "Other ART Centre in Rewa (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_rewa",
      "districtName": "Rewa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_sagar_dh",
      "name": "District Hospital Sagar ART Centre",
      "code": "MP-SAG-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sagar",
      "districtName": "Sagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_sagar_sdh",
      "name": "Sub-District / Civil Hospital Sagar ART Centre",
      "code": "MP-SAG-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sagar",
      "districtName": "Sagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_sagar",
      "name": "Other ART Centre in Sagar (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sagar",
      "districtName": "Sagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_satna_dh",
      "name": "District Hospital Satna ART Centre",
      "code": "MP-SAT-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_satna",
      "districtName": "Satna",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_satna_sdh",
      "name": "Sub-District / Civil Hospital Satna ART Centre",
      "code": "MP-SAT-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_satna",
      "districtName": "Satna",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_satna",
      "name": "Other ART Centre in Satna (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_satna",
      "districtName": "Satna",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_sehore_dh",
      "name": "District Hospital Sehore ART Centre",
      "code": "MP-SEH-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sehore",
      "districtName": "Sehore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_sehore_sdh",
      "name": "Sub-District / Civil Hospital Sehore ART Centre",
      "code": "MP-SEH-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sehore",
      "districtName": "Sehore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_sehore",
      "name": "Other ART Centre in Sehore (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sehore",
      "districtName": "Sehore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_seoni_dh",
      "name": "District Hospital Seoni ART Centre",
      "code": "MP-SEO-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_seoni",
      "districtName": "Seoni",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_seoni_sdh",
      "name": "Sub-District / Civil Hospital Seoni ART Centre",
      "code": "MP-SEO-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_seoni",
      "districtName": "Seoni",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_seoni",
      "name": "Other ART Centre in Seoni (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_seoni",
      "districtName": "Seoni",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_shahdol_dh",
      "name": "District Hospital Shahdol ART Centre",
      "code": "MP-SHA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shahdol",
      "districtName": "Shahdol",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_shahdol_sdh",
      "name": "Sub-District / Civil Hospital Shahdol ART Centre",
      "code": "MP-SHA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shahdol",
      "districtName": "Shahdol",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_shahdol",
      "name": "Other ART Centre in Shahdol (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shahdol",
      "districtName": "Shahdol",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_shajapur_dh",
      "name": "District Hospital Shajapur ART Centre",
      "code": "MP-SHA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shajapur",
      "districtName": "Shajapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_shajapur_sdh",
      "name": "Sub-District / Civil Hospital Shajapur ART Centre",
      "code": "MP-SHA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shajapur",
      "districtName": "Shajapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_shajapur",
      "name": "Other ART Centre in Shajapur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shajapur",
      "districtName": "Shajapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_sheopur_dh",
      "name": "District Hospital Sheopur ART Centre",
      "code": "MP-SHE-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sheopur",
      "districtName": "Sheopur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_sheopur_sdh",
      "name": "Sub-District / Civil Hospital Sheopur ART Centre",
      "code": "MP-SHE-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sheopur",
      "districtName": "Sheopur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_sheopur",
      "name": "Other ART Centre in Sheopur (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sheopur",
      "districtName": "Sheopur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_shivpuri_dh",
      "name": "District Hospital Shivpuri ART Centre",
      "code": "MP-SHI-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shivpuri",
      "districtName": "Shivpuri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_shivpuri_sdh",
      "name": "Sub-District / Civil Hospital Shivpuri ART Centre",
      "code": "MP-SHI-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shivpuri",
      "districtName": "Shivpuri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_shivpuri",
      "name": "Other ART Centre in Shivpuri (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_shivpuri",
      "districtName": "Shivpuri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_sidhi_dh",
      "name": "District Hospital Sidhi ART Centre",
      "code": "MP-SID-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sidhi",
      "districtName": "Sidhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_sidhi_sdh",
      "name": "Sub-District / Civil Hospital Sidhi ART Centre",
      "code": "MP-SID-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sidhi",
      "districtName": "Sidhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_sidhi",
      "name": "Other ART Centre in Sidhi (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_sidhi",
      "districtName": "Sidhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_singrauli_dh",
      "name": "District Hospital Singrauli ART Centre",
      "code": "MP-SIN-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_singrauli",
      "districtName": "Singrauli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_singrauli_sdh",
      "name": "Sub-District / Civil Hospital Singrauli ART Centre",
      "code": "MP-SIN-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_singrauli",
      "districtName": "Singrauli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_singrauli",
      "name": "Other ART Centre in Singrauli (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_singrauli",
      "districtName": "Singrauli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_tikamgarh_dh",
      "name": "District Hospital Tikamgarh ART Centre",
      "code": "MP-TIK-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_tikamgarh",
      "districtName": "Tikamgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_tikamgarh_sdh",
      "name": "Sub-District / Civil Hospital Tikamgarh ART Centre",
      "code": "MP-TIK-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_tikamgarh",
      "districtName": "Tikamgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_tikamgarh",
      "name": "Other ART Centre in Tikamgarh (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_tikamgarh",
      "districtName": "Tikamgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_ujjain_dh",
      "name": "District Hospital Ujjain ART Centre",
      "code": "MP-UJJ-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ujjain",
      "districtName": "Ujjain",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_ujjain_sdh",
      "name": "Sub-District / Civil Hospital Ujjain ART Centre",
      "code": "MP-UJJ-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ujjain",
      "districtName": "Ujjain",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_ujjain",
      "name": "Other ART Centre in Ujjain (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_ujjain",
      "districtName": "Ujjain",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_umaria_dh",
      "name": "District Hospital Umaria ART Centre",
      "code": "MP-UMA-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_umaria",
      "districtName": "Umaria",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_umaria_sdh",
      "name": "Sub-District / Civil Hospital Umaria ART Centre",
      "code": "MP-UMA-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_umaria",
      "districtName": "Umaria",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_umaria",
      "name": "Other ART Centre in Umaria (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_umaria",
      "districtName": "Umaria",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mp_vidisha_dh",
      "name": "District Hospital Vidisha ART Centre",
      "code": "MP-VID-01",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_vidisha",
      "districtName": "Vidisha",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mp_vidisha_sdh",
      "name": "Sub-District / Civil Hospital Vidisha ART Centre",
      "code": "MP-VID-02",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_vidisha",
      "districtName": "Vidisha",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mp_vidisha",
      "name": "Other ART Centre in Vidisha (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_mp_vidisha",
      "districtName": "Vidisha",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_mp",
      "name": "Other ART Centre in Madhya Pradesh (Please specify)",
      "stateId": "state_mp",
      "stateName": "Madhya Pradesh",
      "districtId": "dist_other_state_mp",
      "districtName": "Other District in Madhya Pradesh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_mh_ahmednagar_dh",
      "name": "District Hospital Ahmednagar ART Centre",
      "code": "MH-AHM-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_ahmednagar",
      "districtName": "Ahmednagar (Ahilyanagar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_ahmednagar_sdh",
      "name": "Sub-District / Civil Hospital Ahmednagar ART Centre",
      "code": "MH-AHM-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_ahmednagar",
      "districtName": "Ahmednagar (Ahilyanagar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_ahmednagar",
      "name": "Other ART Centre in Ahmednagar (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_ahmednagar",
      "districtName": "Ahmednagar (Ahilyanagar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_akola_dh",
      "name": "District Hospital Akola ART Centre",
      "code": "MH-AKO-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_akola",
      "districtName": "Akola",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_akola_sdh",
      "name": "Sub-District / Civil Hospital Akola ART Centre",
      "code": "MH-AKO-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_akola",
      "districtName": "Akola",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_akola",
      "name": "Other ART Centre in Akola (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_akola",
      "districtName": "Akola",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_amravati_dh",
      "name": "District Hospital Amravati ART Centre",
      "code": "MH-AMR-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_amravati",
      "districtName": "Amravati",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_amravati_sdh",
      "name": "Sub-District / Civil Hospital Amravati ART Centre",
      "code": "MH-AMR-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_amravati",
      "districtName": "Amravati",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_amravati",
      "name": "Other ART Centre in Amravati (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_amravati",
      "districtName": "Amravati",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_aurangabad_dh",
      "name": "District Hospital Chhatrapati Sambhajinagar ART Centre",
      "code": "MH-CHH-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_aurangabad",
      "districtName": "Chhatrapati Sambhajinagar (Aurangabad)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_aurangabad_sdh",
      "name": "Sub-District / Civil Hospital Chhatrapati Sambhajinagar ART Centre",
      "code": "MH-CHH-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_aurangabad",
      "districtName": "Chhatrapati Sambhajinagar (Aurangabad)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_aurangabad",
      "name": "Other ART Centre in Chhatrapati Sambhajinagar (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_aurangabad",
      "districtName": "Chhatrapati Sambhajinagar (Aurangabad)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_beed_dh",
      "name": "District Hospital Beed ART Centre",
      "code": "MH-BEE-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_beed",
      "districtName": "Beed",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_beed_sdh",
      "name": "Sub-District / Civil Hospital Beed ART Centre",
      "code": "MH-BEE-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_beed",
      "districtName": "Beed",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_beed",
      "name": "Other ART Centre in Beed (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_beed",
      "districtName": "Beed",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_bhandara_dh",
      "name": "District Hospital Bhandara ART Centre",
      "code": "MH-BHA-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_bhandara",
      "districtName": "Bhandara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_bhandara_sdh",
      "name": "Sub-District / Civil Hospital Bhandara ART Centre",
      "code": "MH-BHA-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_bhandara",
      "districtName": "Bhandara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_bhandara",
      "name": "Other ART Centre in Bhandara (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_bhandara",
      "districtName": "Bhandara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_buldhana_dh",
      "name": "District Hospital Buldhana ART Centre",
      "code": "MH-BUL-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_buldhana",
      "districtName": "Buldhana",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_buldhana_sdh",
      "name": "Sub-District / Civil Hospital Buldhana ART Centre",
      "code": "MH-BUL-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_buldhana",
      "districtName": "Buldhana",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_buldhana",
      "name": "Other ART Centre in Buldhana (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_buldhana",
      "districtName": "Buldhana",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_chandrapur_dh",
      "name": "District Hospital Chandrapur ART Centre",
      "code": "MH-CHA-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_chandrapur",
      "districtName": "Chandrapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_chandrapur_sdh",
      "name": "Sub-District / Civil Hospital Chandrapur ART Centre",
      "code": "MH-CHA-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_chandrapur",
      "districtName": "Chandrapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_chandrapur",
      "name": "Other ART Centre in Chandrapur (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_chandrapur",
      "districtName": "Chandrapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_dhule_dh",
      "name": "District Hospital Dhule ART Centre",
      "code": "MH-DHU-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_dhule",
      "districtName": "Dhule",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_dhule_sdh",
      "name": "Sub-District / Civil Hospital Dhule ART Centre",
      "code": "MH-DHU-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_dhule",
      "districtName": "Dhule",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_dhule",
      "name": "Other ART Centre in Dhule (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_dhule",
      "districtName": "Dhule",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_gadchiroli_dh",
      "name": "District Hospital Gadchiroli ART Centre",
      "code": "MH-GAD-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_gadchiroli",
      "districtName": "Gadchiroli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_gadchiroli_sdh",
      "name": "Sub-District / Civil Hospital Gadchiroli ART Centre",
      "code": "MH-GAD-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_gadchiroli",
      "districtName": "Gadchiroli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_gadchiroli",
      "name": "Other ART Centre in Gadchiroli (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_gadchiroli",
      "districtName": "Gadchiroli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_gondia_dh",
      "name": "District Hospital Gondia ART Centre",
      "code": "MH-GON-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_gondia",
      "districtName": "Gondia",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_gondia_sdh",
      "name": "Sub-District / Civil Hospital Gondia ART Centre",
      "code": "MH-GON-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_gondia",
      "districtName": "Gondia",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_gondia",
      "name": "Other ART Centre in Gondia (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_gondia",
      "districtName": "Gondia",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_hingoli_dh",
      "name": "District Hospital Hingoli ART Centre",
      "code": "MH-HIN-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_hingoli",
      "districtName": "Hingoli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_hingoli_sdh",
      "name": "Sub-District / Civil Hospital Hingoli ART Centre",
      "code": "MH-HIN-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_hingoli",
      "districtName": "Hingoli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_hingoli",
      "name": "Other ART Centre in Hingoli (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_hingoli",
      "districtName": "Hingoli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_jalgaon_dh",
      "name": "District Hospital Jalgaon ART Centre",
      "code": "MH-JAL-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_jalgaon",
      "districtName": "Jalgaon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_jalgaon_sdh",
      "name": "Sub-District / Civil Hospital Jalgaon ART Centre",
      "code": "MH-JAL-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_jalgaon",
      "districtName": "Jalgaon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_jalgaon",
      "name": "Other ART Centre in Jalgaon (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_jalgaon",
      "districtName": "Jalgaon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_jalna_dh",
      "name": "District Hospital Jalna ART Centre",
      "code": "MH-JAL-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_jalna",
      "districtName": "Jalna",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_jalna_sdh",
      "name": "Sub-District / Civil Hospital Jalna ART Centre",
      "code": "MH-JAL-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_jalna",
      "districtName": "Jalna",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_jalna",
      "name": "Other ART Centre in Jalna (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_jalna",
      "districtName": "Jalna",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_kolhapur_dh",
      "name": "District Hospital Kolhapur ART Centre",
      "code": "MH-KOL-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_kolhapur",
      "districtName": "Kolhapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_kolhapur_sdh",
      "name": "Sub-District / Civil Hospital Kolhapur ART Centre",
      "code": "MH-KOL-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_kolhapur",
      "districtName": "Kolhapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_kolhapur",
      "name": "Other ART Centre in Kolhapur (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_kolhapur",
      "districtName": "Kolhapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_latur_dh",
      "name": "District Hospital Latur ART Centre",
      "code": "MH-LAT-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_latur",
      "districtName": "Latur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_latur_sdh",
      "name": "Sub-District / Civil Hospital Latur ART Centre",
      "code": "MH-LAT-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_latur",
      "districtName": "Latur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_latur",
      "name": "Other ART Centre in Latur (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_latur",
      "districtName": "Latur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_mumbai",
      "name": "Other ART Centre in Mumbai City (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mumbai",
      "districtName": "Mumbai City",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_mumbai_sub",
      "name": "Other ART Centre in Mumbai Suburban (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mumbai_sub",
      "districtName": "Mumbai Suburban",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nagpur_dh",
      "name": "District Hospital Nagpur ART Centre",
      "code": "MH-NAG-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_nagpur",
      "districtName": "Nagpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nagpur_sdh",
      "name": "Sub-District / Civil Hospital Nagpur ART Centre",
      "code": "MH-NAG-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_nagpur",
      "districtName": "Nagpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nagpur",
      "name": "Other ART Centre in Nagpur (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_nagpur",
      "districtName": "Nagpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_nanded_dh",
      "name": "District Hospital Nanded ART Centre",
      "code": "MH-NAN-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_nanded",
      "districtName": "Nanded",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_nanded_sdh",
      "name": "Sub-District / Civil Hospital Nanded ART Centre",
      "code": "MH-NAN-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_nanded",
      "districtName": "Nanded",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_nanded",
      "name": "Other ART Centre in Nanded (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_nanded",
      "districtName": "Nanded",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_nandurbar_dh",
      "name": "District Hospital Nandurbar ART Centre",
      "code": "MH-NAN-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_nandurbar",
      "districtName": "Nandurbar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_nandurbar_sdh",
      "name": "Sub-District / Civil Hospital Nandurbar ART Centre",
      "code": "MH-NAN-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_nandurbar",
      "districtName": "Nandurbar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_nandurbar",
      "name": "Other ART Centre in Nandurbar (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_nandurbar",
      "districtName": "Nandurbar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nashik_dh",
      "name": "District Hospital Nashik ART Centre",
      "code": "MH-NAS-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_nashik",
      "districtName": "Nashik",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nashik_sdh",
      "name": "Sub-District / Civil Hospital Nashik ART Centre",
      "code": "MH-NAS-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_nashik",
      "districtName": "Nashik",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nashik",
      "name": "Other ART Centre in Nashik (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_nashik",
      "districtName": "Nashik",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_dharashiv_dh",
      "name": "District Hospital Dharashiv ART Centre",
      "code": "MH-DHA-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_dharashiv",
      "districtName": "Dharashiv (Osmanabad)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_dharashiv_sdh",
      "name": "Sub-District / Civil Hospital Dharashiv ART Centre",
      "code": "MH-DHA-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_dharashiv",
      "districtName": "Dharashiv (Osmanabad)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_dharashiv",
      "name": "Other ART Centre in Dharashiv (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_dharashiv",
      "districtName": "Dharashiv (Osmanabad)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_palghar_dh",
      "name": "District Hospital Palghar ART Centre",
      "code": "MH-PAL-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_palghar",
      "districtName": "Palghar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_palghar_sdh",
      "name": "Sub-District / Civil Hospital Palghar ART Centre",
      "code": "MH-PAL-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_palghar",
      "districtName": "Palghar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_palghar",
      "name": "Other ART Centre in Palghar (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_palghar",
      "districtName": "Palghar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_parbhani_dh",
      "name": "District Hospital Parbhani ART Centre",
      "code": "MH-PAR-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_parbhani",
      "districtName": "Parbhani",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_parbhani_sdh",
      "name": "Sub-District / Civil Hospital Parbhani ART Centre",
      "code": "MH-PAR-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_parbhani",
      "districtName": "Parbhani",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_parbhani",
      "name": "Other ART Centre in Parbhani (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_parbhani",
      "districtName": "Parbhani",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_pune",
      "name": "Other ART Centre in Pune (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_pune",
      "districtName": "Pune",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_raigad_dh",
      "name": "District Hospital Raigad ART Centre",
      "code": "MH-RAI-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_raigad",
      "districtName": "Raigad (Alibag)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_raigad_sdh",
      "name": "Sub-District / Civil Hospital Raigad ART Centre",
      "code": "MH-RAI-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_raigad",
      "districtName": "Raigad (Alibag)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_raigad",
      "name": "Other ART Centre in Raigad (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_raigad",
      "districtName": "Raigad (Alibag)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_ratnagiri_dh",
      "name": "District Hospital Ratnagiri ART Centre",
      "code": "MH-RAT-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_ratnagiri",
      "districtName": "Ratnagiri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_ratnagiri_sdh",
      "name": "Sub-District / Civil Hospital Ratnagiri ART Centre",
      "code": "MH-RAT-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_ratnagiri",
      "districtName": "Ratnagiri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_ratnagiri",
      "name": "Other ART Centre in Ratnagiri (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_ratnagiri",
      "districtName": "Ratnagiri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_sangli_dh",
      "name": "District Hospital Sangli ART Centre",
      "code": "MH-SAN-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_sangli",
      "districtName": "Sangli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_sangli_sdh",
      "name": "Sub-District / Civil Hospital Sangli ART Centre",
      "code": "MH-SAN-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_sangli",
      "districtName": "Sangli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_sangli",
      "name": "Other ART Centre in Sangli (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_sangli",
      "districtName": "Sangli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_satara_dh",
      "name": "District Hospital Satara ART Centre",
      "code": "MH-SAT-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_satara",
      "districtName": "Satara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_satara_sdh",
      "name": "Sub-District / Civil Hospital Satara ART Centre",
      "code": "MH-SAT-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_satara",
      "districtName": "Satara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_satara",
      "name": "Other ART Centre in Satara (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_satara",
      "districtName": "Satara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_sindhudurg_dh",
      "name": "District Hospital Sindhudurg ART Centre",
      "code": "MH-SIN-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_sindhudurg",
      "districtName": "Sindhudurg (Oros)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_sindhudurg_sdh",
      "name": "Sub-District / Civil Hospital Sindhudurg ART Centre",
      "code": "MH-SIN-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_sindhudurg",
      "districtName": "Sindhudurg (Oros)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_sindhudurg",
      "name": "Other ART Centre in Sindhudurg (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_sindhudurg",
      "districtName": "Sindhudurg (Oros)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_solapur_dh",
      "name": "District Hospital Solapur ART Centre",
      "code": "MH-SOL-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_solapur",
      "districtName": "Solapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_solapur_sdh",
      "name": "Sub-District / Civil Hospital Solapur ART Centre",
      "code": "MH-SOL-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_solapur",
      "districtName": "Solapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_solapur",
      "name": "Other ART Centre in Solapur (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_solapur",
      "districtName": "Solapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_thane_dh",
      "name": "District Hospital Thane ART Centre",
      "code": "MH-THA-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_thane",
      "districtName": "Thane",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_thane_sdh",
      "name": "Sub-District / Civil Hospital Thane ART Centre",
      "code": "MH-THA-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_thane",
      "districtName": "Thane",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_thane",
      "name": "Other ART Centre in Thane (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_thane",
      "districtName": "Thane",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_wardha_dh",
      "name": "District Hospital Wardha ART Centre",
      "code": "MH-WAR-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_wardha",
      "districtName": "Wardha",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_wardha_sdh",
      "name": "Sub-District / Civil Hospital Wardha ART Centre",
      "code": "MH-WAR-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_wardha",
      "districtName": "Wardha",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_wardha",
      "name": "Other ART Centre in Wardha (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_wardha",
      "districtName": "Wardha",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_washim_dh",
      "name": "District Hospital Washim ART Centre",
      "code": "MH-WAS-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_washim",
      "districtName": "Washim",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_washim_sdh",
      "name": "Sub-District / Civil Hospital Washim ART Centre",
      "code": "MH-WAS-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_washim",
      "districtName": "Washim",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_washim",
      "name": "Other ART Centre in Washim (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_washim",
      "districtName": "Washim",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mh_yavatmal_dh",
      "name": "District Hospital Yavatmal ART Centre",
      "code": "MH-YAV-01",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_yavatmal",
      "districtName": "Yavatmal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mh_yavatmal_sdh",
      "name": "Sub-District / Civil Hospital Yavatmal ART Centre",
      "code": "MH-YAV-02",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_yavatmal",
      "districtName": "Yavatmal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mh_yavatmal",
      "name": "Other ART Centre in Yavatmal (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_mh_yavatmal",
      "districtName": "Yavatmal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_mh",
      "name": "Other ART Centre in Maharashtra (Please specify)",
      "stateId": "state_mh",
      "stateName": "Maharashtra",
      "districtId": "dist_other_state_mh",
      "districtName": "Other District in Maharashtra",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_mn_bishnupur_dh",
      "name": "District Hospital Bishnupur ART Centre",
      "code": "MN-BIS-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_bishnupur",
      "districtName": "Bishnupur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_bishnupur_sdh",
      "name": "Sub-District / Civil Hospital Bishnupur ART Centre",
      "code": "MN-BIS-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_bishnupur",
      "districtName": "Bishnupur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_bishnupur",
      "name": "Other ART Centre in Bishnupur (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_bishnupur",
      "districtName": "Bishnupur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_chandel_dh",
      "name": "District Hospital Chandel ART Centre",
      "code": "MN-CHA-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_chandel",
      "districtName": "Chandel",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_chandel_sdh",
      "name": "Sub-District / Civil Hospital Chandel ART Centre",
      "code": "MN-CHA-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_chandel",
      "districtName": "Chandel",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_chandel",
      "name": "Other ART Centre in Chandel (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_chandel",
      "districtName": "Chandel",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_churachandpur_dh",
      "name": "District Hospital Churachandpur ART Centre",
      "code": "MN-CHU-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_churachandpur",
      "districtName": "Churachandpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_churachandpur_sdh",
      "name": "Sub-District / Civil Hospital Churachandpur ART Centre",
      "code": "MN-CHU-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_churachandpur",
      "districtName": "Churachandpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_churachandpur",
      "name": "Other ART Centre in Churachandpur (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_churachandpur",
      "districtName": "Churachandpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_imphal_east_dh",
      "name": "District Hospital Imphal East ART Centre",
      "code": "MN-IMP-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_imphal_east",
      "districtName": "Imphal East",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_imphal_east_sdh",
      "name": "Sub-District / Civil Hospital Imphal East ART Centre",
      "code": "MN-IMP-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_imphal_east",
      "districtName": "Imphal East",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_imphal_east",
      "name": "Other ART Centre in Imphal East (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_imphal_east",
      "districtName": "Imphal East",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_imphal_west_dh",
      "name": "District Hospital Imphal West ART Centre",
      "code": "MN-IMP-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_imphal_west",
      "districtName": "Imphal West",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_imphal_west_sdh",
      "name": "Sub-District / Civil Hospital Imphal West ART Centre",
      "code": "MN-IMP-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_imphal_west",
      "districtName": "Imphal West",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_imphal_west",
      "name": "Other ART Centre in Imphal West (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_imphal_west",
      "districtName": "Imphal West",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_jiribam_dh",
      "name": "District Hospital Jiribam ART Centre",
      "code": "MN-JIR-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_jiribam",
      "districtName": "Jiribam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_jiribam_sdh",
      "name": "Sub-District / Civil Hospital Jiribam ART Centre",
      "code": "MN-JIR-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_jiribam",
      "districtName": "Jiribam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_jiribam",
      "name": "Other ART Centre in Jiribam (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_jiribam",
      "districtName": "Jiribam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_kakching_dh",
      "name": "District Hospital Kakching ART Centre",
      "code": "MN-KAK-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kakching",
      "districtName": "Kakching",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_kakching_sdh",
      "name": "Sub-District / Civil Hospital Kakching ART Centre",
      "code": "MN-KAK-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kakching",
      "districtName": "Kakching",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_kakching",
      "name": "Other ART Centre in Kakching (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kakching",
      "districtName": "Kakching",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_kamjong_dh",
      "name": "District Hospital Kamjong ART Centre",
      "code": "MN-KAM-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kamjong",
      "districtName": "Kamjong",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_kamjong_sdh",
      "name": "Sub-District / Civil Hospital Kamjong ART Centre",
      "code": "MN-KAM-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kamjong",
      "districtName": "Kamjong",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_kamjong",
      "name": "Other ART Centre in Kamjong (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kamjong",
      "districtName": "Kamjong",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_kangpokpi_dh",
      "name": "District Hospital Kangpokpi ART Centre",
      "code": "MN-KAN-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kangpokpi",
      "districtName": "Kangpokpi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_kangpokpi_sdh",
      "name": "Sub-District / Civil Hospital Kangpokpi ART Centre",
      "code": "MN-KAN-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kangpokpi",
      "districtName": "Kangpokpi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_kangpokpi",
      "name": "Other ART Centre in Kangpokpi (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_kangpokpi",
      "districtName": "Kangpokpi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_noney_dh",
      "name": "District Hospital Noney ART Centre",
      "code": "MN-NON-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_noney",
      "districtName": "Noney",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_noney_sdh",
      "name": "Sub-District / Civil Hospital Noney ART Centre",
      "code": "MN-NON-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_noney",
      "districtName": "Noney",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_noney",
      "name": "Other ART Centre in Noney (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_noney",
      "districtName": "Noney",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_pherzawl_dh",
      "name": "District Hospital Pherzawl ART Centre",
      "code": "MN-PHE-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_pherzawl",
      "districtName": "Pherzawl",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_pherzawl_sdh",
      "name": "Sub-District / Civil Hospital Pherzawl ART Centre",
      "code": "MN-PHE-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_pherzawl",
      "districtName": "Pherzawl",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_pherzawl",
      "name": "Other ART Centre in Pherzawl (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_pherzawl",
      "districtName": "Pherzawl",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_senapati_dh",
      "name": "District Hospital Senapati ART Centre",
      "code": "MN-SEN-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_senapati",
      "districtName": "Senapati",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_senapati_sdh",
      "name": "Sub-District / Civil Hospital Senapati ART Centre",
      "code": "MN-SEN-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_senapati",
      "districtName": "Senapati",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_senapati",
      "name": "Other ART Centre in Senapati (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_senapati",
      "districtName": "Senapati",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_tamenglong_dh",
      "name": "District Hospital Tamenglong ART Centre",
      "code": "MN-TAM-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_tamenglong",
      "districtName": "Tamenglong",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_tamenglong_sdh",
      "name": "Sub-District / Civil Hospital Tamenglong ART Centre",
      "code": "MN-TAM-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_tamenglong",
      "districtName": "Tamenglong",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_tamenglong",
      "name": "Other ART Centre in Tamenglong (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_tamenglong",
      "districtName": "Tamenglong",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_tengnoupal_dh",
      "name": "District Hospital Tengnoupal ART Centre",
      "code": "MN-TEN-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_tengnoupal",
      "districtName": "Tengnoupal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_tengnoupal_sdh",
      "name": "Sub-District / Civil Hospital Tengnoupal ART Centre",
      "code": "MN-TEN-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_tengnoupal",
      "districtName": "Tengnoupal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_tengnoupal",
      "name": "Other ART Centre in Tengnoupal (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_tengnoupal",
      "districtName": "Tengnoupal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_thoubal_dh",
      "name": "District Hospital Thoubal ART Centre",
      "code": "MN-THO-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_thoubal",
      "districtName": "Thoubal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_thoubal_sdh",
      "name": "Sub-District / Civil Hospital Thoubal ART Centre",
      "code": "MN-THO-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_thoubal",
      "districtName": "Thoubal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_thoubal",
      "name": "Other ART Centre in Thoubal (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_thoubal",
      "districtName": "Thoubal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mn_ukhrul_dh",
      "name": "District Hospital Ukhrul ART Centre",
      "code": "MN-UKH-01",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_ukhrul",
      "districtName": "Ukhrul",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mn_ukhrul_sdh",
      "name": "Sub-District / Civil Hospital Ukhrul ART Centre",
      "code": "MN-UKH-02",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_ukhrul",
      "districtName": "Ukhrul",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mn_ukhrul",
      "name": "Other ART Centre in Ukhrul (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_mn_ukhrul",
      "districtName": "Ukhrul",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_mn",
      "name": "Other ART Centre in Manipur (Please specify)",
      "stateId": "state_mn",
      "stateName": "Manipur",
      "districtId": "dist_other_state_mn",
      "districtName": "Other District in Manipur",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ml_eastern_west_khasi_hills_dh",
      "name": "District Hospital Eastern West Khasi Hills ART Centre",
      "code": "ML-EAS-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_eastern_west_khasi_hills",
      "districtName": "Eastern West Khasi Hills (Mairang)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_eastern_west_khasi_hills_sdh",
      "name": "Sub-District / Civil Hospital Eastern West Khasi Hills ART Centre",
      "code": "ML-EAS-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_eastern_west_khasi_hills",
      "districtName": "Eastern West Khasi Hills (Mairang)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_eastern_west_khasi_hills",
      "name": "Other ART Centre in Eastern West Khasi Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_eastern_west_khasi_hills",
      "districtName": "Eastern West Khasi Hills (Mairang)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_east_garo_hills_dh",
      "name": "District Hospital East Garo Hills ART Centre",
      "code": "ML-EAS-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_garo_hills",
      "districtName": "East Garo Hills (Williamnagar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_east_garo_hills_sdh",
      "name": "Sub-District / Civil Hospital East Garo Hills ART Centre",
      "code": "ML-EAS-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_garo_hills",
      "districtName": "East Garo Hills (Williamnagar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_east_garo_hills",
      "name": "Other ART Centre in East Garo Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_garo_hills",
      "districtName": "East Garo Hills (Williamnagar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_east_jaintia_hills_dh",
      "name": "District Hospital East Jaintia Hills ART Centre",
      "code": "ML-EAS-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_jaintia_hills",
      "districtName": "East Jaintia Hills (Khliehriat)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_east_jaintia_hills_sdh",
      "name": "Sub-District / Civil Hospital East Jaintia Hills ART Centre",
      "code": "ML-EAS-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_jaintia_hills",
      "districtName": "East Jaintia Hills (Khliehriat)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_east_jaintia_hills",
      "name": "Other ART Centre in East Jaintia Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_jaintia_hills",
      "districtName": "East Jaintia Hills (Khliehriat)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_east_khasi_hills_dh",
      "name": "District Hospital East Khasi Hills ART Centre",
      "code": "ML-EAS-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_khasi_hills",
      "districtName": "East Khasi Hills (Shillong)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_east_khasi_hills_sdh",
      "name": "Sub-District / Civil Hospital East Khasi Hills ART Centre",
      "code": "ML-EAS-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_khasi_hills",
      "districtName": "East Khasi Hills (Shillong)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_east_khasi_hills",
      "name": "Other ART Centre in East Khasi Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_east_khasi_hills",
      "districtName": "East Khasi Hills (Shillong)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_north_garo_hills_dh",
      "name": "District Hospital North Garo Hills ART Centre",
      "code": "ML-NOR-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_north_garo_hills",
      "districtName": "North Garo Hills (Resubelpara)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_north_garo_hills_sdh",
      "name": "Sub-District / Civil Hospital North Garo Hills ART Centre",
      "code": "ML-NOR-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_north_garo_hills",
      "districtName": "North Garo Hills (Resubelpara)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_north_garo_hills",
      "name": "Other ART Centre in North Garo Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_north_garo_hills",
      "districtName": "North Garo Hills (Resubelpara)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_ri_bhoi_dh",
      "name": "District Hospital Ri Bhoi ART Centre",
      "code": "ML-RI_-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_ri_bhoi",
      "districtName": "Ri Bhoi (Nongpoh)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_ri_bhoi_sdh",
      "name": "Sub-District / Civil Hospital Ri Bhoi ART Centre",
      "code": "ML-RI_-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_ri_bhoi",
      "districtName": "Ri Bhoi (Nongpoh)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_ri_bhoi",
      "name": "Other ART Centre in Ri Bhoi (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_ri_bhoi",
      "districtName": "Ri Bhoi (Nongpoh)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_south_garo_hills_dh",
      "name": "District Hospital South Garo Hills ART Centre",
      "code": "ML-SOU-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_garo_hills",
      "districtName": "South Garo Hills (Baghmara)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_south_garo_hills_sdh",
      "name": "Sub-District / Civil Hospital South Garo Hills ART Centre",
      "code": "ML-SOU-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_garo_hills",
      "districtName": "South Garo Hills (Baghmara)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_south_garo_hills",
      "name": "Other ART Centre in South Garo Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_garo_hills",
      "districtName": "South Garo Hills (Baghmara)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_south_west_garo_hills_dh",
      "name": "District Hospital South West Garo Hills ART Centre",
      "code": "ML-SOU-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_west_garo_hills",
      "districtName": "South West Garo Hills (Ampati)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_south_west_garo_hills_sdh",
      "name": "Sub-District / Civil Hospital South West Garo Hills ART Centre",
      "code": "ML-SOU-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_west_garo_hills",
      "districtName": "South West Garo Hills (Ampati)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_south_west_garo_hills",
      "name": "Other ART Centre in South West Garo Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_west_garo_hills",
      "districtName": "South West Garo Hills (Ampati)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_south_west_khasi_hills_dh",
      "name": "District Hospital South West Khasi Hills ART Centre",
      "code": "ML-SOU-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_west_khasi_hills",
      "districtName": "South West Khasi Hills (Mawkyrwat)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_south_west_khasi_hills_sdh",
      "name": "Sub-District / Civil Hospital South West Khasi Hills ART Centre",
      "code": "ML-SOU-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_west_khasi_hills",
      "districtName": "South West Khasi Hills (Mawkyrwat)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_south_west_khasi_hills",
      "name": "Other ART Centre in South West Khasi Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_south_west_khasi_hills",
      "districtName": "South West Khasi Hills (Mawkyrwat)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_west_garo_hills_dh",
      "name": "District Hospital West Garo Hills ART Centre",
      "code": "ML-WES-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_garo_hills",
      "districtName": "West Garo Hills (Tura)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_west_garo_hills_sdh",
      "name": "Sub-District / Civil Hospital West Garo Hills ART Centre",
      "code": "ML-WES-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_garo_hills",
      "districtName": "West Garo Hills (Tura)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_west_garo_hills",
      "name": "Other ART Centre in West Garo Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_garo_hills",
      "districtName": "West Garo Hills (Tura)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_west_jaintia_hills_dh",
      "name": "District Hospital West Jaintia Hills ART Centre",
      "code": "ML-WES-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_jaintia_hills",
      "districtName": "West Jaintia Hills (Jowai)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_west_jaintia_hills_sdh",
      "name": "Sub-District / Civil Hospital West Jaintia Hills ART Centre",
      "code": "ML-WES-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_jaintia_hills",
      "districtName": "West Jaintia Hills (Jowai)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_west_jaintia_hills",
      "name": "Other ART Centre in West Jaintia Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_jaintia_hills",
      "districtName": "West Jaintia Hills (Jowai)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ml_west_khasi_hills_dh",
      "name": "District Hospital West Khasi Hills ART Centre",
      "code": "ML-WES-01",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_khasi_hills",
      "districtName": "West Khasi Hills (Nongstoin)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ml_west_khasi_hills_sdh",
      "name": "Sub-District / Civil Hospital West Khasi Hills ART Centre",
      "code": "ML-WES-02",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_khasi_hills",
      "districtName": "West Khasi Hills (Nongstoin)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ml_west_khasi_hills",
      "name": "Other ART Centre in West Khasi Hills (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_ml_west_khasi_hills",
      "districtName": "West Khasi Hills (Nongstoin)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ml",
      "name": "Other ART Centre in Meghalaya (Please specify)",
      "stateId": "state_ml",
      "stateName": "Meghalaya",
      "districtId": "dist_other_state_ml",
      "districtName": "Other District in Meghalaya",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_mz_aizawl_dh",
      "name": "District Hospital Aizawl ART Centre",
      "code": "MZ-AIZ-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_aizawl",
      "districtName": "Aizawl",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_aizawl_sdh",
      "name": "Sub-District / Civil Hospital Aizawl ART Centre",
      "code": "MZ-AIZ-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_aizawl",
      "districtName": "Aizawl",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_aizawl",
      "name": "Other ART Centre in Aizawl (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_aizawl",
      "districtName": "Aizawl",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_champhai_dh",
      "name": "District Hospital Champhai ART Centre",
      "code": "MZ-CHA-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_champhai",
      "districtName": "Champhai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_champhai_sdh",
      "name": "Sub-District / Civil Hospital Champhai ART Centre",
      "code": "MZ-CHA-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_champhai",
      "districtName": "Champhai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_champhai",
      "name": "Other ART Centre in Champhai (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_champhai",
      "districtName": "Champhai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_hnahthial_dh",
      "name": "District Hospital Hnahthial ART Centre",
      "code": "MZ-HNA-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_hnahthial",
      "districtName": "Hnahthial",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_hnahthial_sdh",
      "name": "Sub-District / Civil Hospital Hnahthial ART Centre",
      "code": "MZ-HNA-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_hnahthial",
      "districtName": "Hnahthial",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_hnahthial",
      "name": "Other ART Centre in Hnahthial (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_hnahthial",
      "districtName": "Hnahthial",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_khawzawl_dh",
      "name": "District Hospital Khawzawl ART Centre",
      "code": "MZ-KHA-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_khawzawl",
      "districtName": "Khawzawl",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_khawzawl_sdh",
      "name": "Sub-District / Civil Hospital Khawzawl ART Centre",
      "code": "MZ-KHA-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_khawzawl",
      "districtName": "Khawzawl",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_khawzawl",
      "name": "Other ART Centre in Khawzawl (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_khawzawl",
      "districtName": "Khawzawl",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_kolasib_dh",
      "name": "District Hospital Kolasib ART Centre",
      "code": "MZ-KOL-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_kolasib",
      "districtName": "Kolasib",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_kolasib_sdh",
      "name": "Sub-District / Civil Hospital Kolasib ART Centre",
      "code": "MZ-KOL-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_kolasib",
      "districtName": "Kolasib",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_kolasib",
      "name": "Other ART Centre in Kolasib (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_kolasib",
      "districtName": "Kolasib",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_lawngtlai_dh",
      "name": "District Hospital Lawngtlai ART Centre",
      "code": "MZ-LAW-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_lawngtlai",
      "districtName": "Lawngtlai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_lawngtlai_sdh",
      "name": "Sub-District / Civil Hospital Lawngtlai ART Centre",
      "code": "MZ-LAW-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_lawngtlai",
      "districtName": "Lawngtlai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_lawngtlai",
      "name": "Other ART Centre in Lawngtlai (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_lawngtlai",
      "districtName": "Lawngtlai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_lunglei_dh",
      "name": "District Hospital Lunglei ART Centre",
      "code": "MZ-LUN-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_lunglei",
      "districtName": "Lunglei",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_lunglei_sdh",
      "name": "Sub-District / Civil Hospital Lunglei ART Centre",
      "code": "MZ-LUN-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_lunglei",
      "districtName": "Lunglei",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_lunglei",
      "name": "Other ART Centre in Lunglei (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_lunglei",
      "districtName": "Lunglei",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_mamit_dh",
      "name": "District Hospital Mamit ART Centre",
      "code": "MZ-MAM-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_mamit",
      "districtName": "Mamit",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_mamit_sdh",
      "name": "Sub-District / Civil Hospital Mamit ART Centre",
      "code": "MZ-MAM-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_mamit",
      "districtName": "Mamit",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_mamit",
      "name": "Other ART Centre in Mamit (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_mamit",
      "districtName": "Mamit",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_saiha_dh",
      "name": "District Hospital Saiha ART Centre",
      "code": "MZ-SAI-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_saiha",
      "districtName": "Saiha",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_saiha_sdh",
      "name": "Sub-District / Civil Hospital Saiha ART Centre",
      "code": "MZ-SAI-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_saiha",
      "districtName": "Saiha",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_saiha",
      "name": "Other ART Centre in Saiha (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_saiha",
      "districtName": "Saiha",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_saitual_dh",
      "name": "District Hospital Saitual ART Centre",
      "code": "MZ-SAI-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_saitual",
      "districtName": "Saitual",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_saitual_sdh",
      "name": "Sub-District / Civil Hospital Saitual ART Centre",
      "code": "MZ-SAI-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_saitual",
      "districtName": "Saitual",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_saitual",
      "name": "Other ART Centre in Saitual (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_saitual",
      "districtName": "Saitual",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_mz_serchhip_dh",
      "name": "District Hospital Serchhip ART Centre",
      "code": "MZ-SER-01",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_serchhip",
      "districtName": "Serchhip",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_mz_serchhip_sdh",
      "name": "Sub-District / Civil Hospital Serchhip ART Centre",
      "code": "MZ-SER-02",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_serchhip",
      "districtName": "Serchhip",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_mz_serchhip",
      "name": "Other ART Centre in Serchhip (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_mz_serchhip",
      "districtName": "Serchhip",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_mz",
      "name": "Other ART Centre in Mizoram (Please specify)",
      "stateId": "state_mz",
      "stateName": "Mizoram",
      "districtId": "dist_other_state_mz",
      "districtName": "Other District in Mizoram",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_nl_ch\u00fcmoukedima_dh",
      "name": "District Hospital Ch\u00fcmoukedima ART Centre",
      "code": "NL-CH\u00dc-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_ch\u00fcmoukedima",
      "districtName": "Ch\u00fcmoukedima",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_ch\u00fcmoukedima_sdh",
      "name": "Sub-District / Civil Hospital Ch\u00fcmoukedima ART Centre",
      "code": "NL-CH\u00dc-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_ch\u00fcmoukedima",
      "districtName": "Ch\u00fcmoukedima",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_ch\u00fcmoukedima",
      "name": "Other ART Centre in Ch\u00fcmoukedima (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_ch\u00fcmoukedima",
      "districtName": "Ch\u00fcmoukedima",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_dimapur_dh",
      "name": "District Hospital Dimapur ART Centre",
      "code": "NL-DIM-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_dimapur",
      "districtName": "Dimapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_dimapur_sdh",
      "name": "Sub-District / Civil Hospital Dimapur ART Centre",
      "code": "NL-DIM-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_dimapur",
      "districtName": "Dimapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_dimapur",
      "name": "Other ART Centre in Dimapur (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_dimapur",
      "districtName": "Dimapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_kiphire_dh",
      "name": "District Hospital Kiphire ART Centre",
      "code": "NL-KIP-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_kiphire",
      "districtName": "Kiphire",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_kiphire_sdh",
      "name": "Sub-District / Civil Hospital Kiphire ART Centre",
      "code": "NL-KIP-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_kiphire",
      "districtName": "Kiphire",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_kiphire",
      "name": "Other ART Centre in Kiphire (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_kiphire",
      "districtName": "Kiphire",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_kohima_dh",
      "name": "District Hospital Kohima ART Centre",
      "code": "NL-KOH-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_kohima",
      "districtName": "Kohima",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_kohima_sdh",
      "name": "Sub-District / Civil Hospital Kohima ART Centre",
      "code": "NL-KOH-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_kohima",
      "districtName": "Kohima",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_kohima",
      "name": "Other ART Centre in Kohima (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_kohima",
      "districtName": "Kohima",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_longleng_dh",
      "name": "District Hospital Longleng ART Centre",
      "code": "NL-LON-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_longleng",
      "districtName": "Longleng",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_longleng_sdh",
      "name": "Sub-District / Civil Hospital Longleng ART Centre",
      "code": "NL-LON-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_longleng",
      "districtName": "Longleng",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_longleng",
      "name": "Other ART Centre in Longleng (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_longleng",
      "districtName": "Longleng",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_mokokchung_dh",
      "name": "District Hospital Mokokchung ART Centre",
      "code": "NL-MOK-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_mokokchung",
      "districtName": "Mokokchung",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_mokokchung_sdh",
      "name": "Sub-District / Civil Hospital Mokokchung ART Centre",
      "code": "NL-MOK-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_mokokchung",
      "districtName": "Mokokchung",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_mokokchung",
      "name": "Other ART Centre in Mokokchung (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_mokokchung",
      "districtName": "Mokokchung",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_mon_dh",
      "name": "District Hospital Mon ART Centre",
      "code": "NL-MON-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_mon",
      "districtName": "Mon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_mon_sdh",
      "name": "Sub-District / Civil Hospital Mon ART Centre",
      "code": "NL-MON-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_mon",
      "districtName": "Mon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_mon",
      "name": "Other ART Centre in Mon (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_mon",
      "districtName": "Mon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_niuland_dh",
      "name": "District Hospital Niuland ART Centre",
      "code": "NL-NIU-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_niuland",
      "districtName": "Niuland",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_niuland_sdh",
      "name": "Sub-District / Civil Hospital Niuland ART Centre",
      "code": "NL-NIU-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_niuland",
      "districtName": "Niuland",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_niuland",
      "name": "Other ART Centre in Niuland (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_niuland",
      "districtName": "Niuland",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_noklak_dh",
      "name": "District Hospital Noklak ART Centre",
      "code": "NL-NOK-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_noklak",
      "districtName": "Noklak",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_noklak_sdh",
      "name": "Sub-District / Civil Hospital Noklak ART Centre",
      "code": "NL-NOK-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_noklak",
      "districtName": "Noklak",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_noklak",
      "name": "Other ART Centre in Noklak (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_noklak",
      "districtName": "Noklak",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_peren_dh",
      "name": "District Hospital Peren ART Centre",
      "code": "NL-PER-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_peren",
      "districtName": "Peren",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_peren_sdh",
      "name": "Sub-District / Civil Hospital Peren ART Centre",
      "code": "NL-PER-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_peren",
      "districtName": "Peren",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_peren",
      "name": "Other ART Centre in Peren (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_peren",
      "districtName": "Peren",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_phek_dh",
      "name": "District Hospital Phek ART Centre",
      "code": "NL-PHE-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_phek",
      "districtName": "Phek",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_phek_sdh",
      "name": "Sub-District / Civil Hospital Phek ART Centre",
      "code": "NL-PHE-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_phek",
      "districtName": "Phek",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_phek",
      "name": "Other ART Centre in Phek (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_phek",
      "districtName": "Phek",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_shamator_dh",
      "name": "District Hospital Shamator ART Centre",
      "code": "NL-SHA-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_shamator",
      "districtName": "Shamator",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_shamator_sdh",
      "name": "Sub-District / Civil Hospital Shamator ART Centre",
      "code": "NL-SHA-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_shamator",
      "districtName": "Shamator",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_shamator",
      "name": "Other ART Centre in Shamator (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_shamator",
      "districtName": "Shamator",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_tseminyu_dh",
      "name": "District Hospital Tseminyu ART Centre",
      "code": "NL-TSE-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_tseminyu",
      "districtName": "Tseminyu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_tseminyu_sdh",
      "name": "Sub-District / Civil Hospital Tseminyu ART Centre",
      "code": "NL-TSE-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_tseminyu",
      "districtName": "Tseminyu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_tseminyu",
      "name": "Other ART Centre in Tseminyu (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_tseminyu",
      "districtName": "Tseminyu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_tuensang_dh",
      "name": "District Hospital Tuensang ART Centre",
      "code": "NL-TUE-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_tuensang",
      "districtName": "Tuensang",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_tuensang_sdh",
      "name": "Sub-District / Civil Hospital Tuensang ART Centre",
      "code": "NL-TUE-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_tuensang",
      "districtName": "Tuensang",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_tuensang",
      "name": "Other ART Centre in Tuensang (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_tuensang",
      "districtName": "Tuensang",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_wokha_dh",
      "name": "District Hospital Wokha ART Centre",
      "code": "NL-WOK-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_wokha",
      "districtName": "Wokha",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_wokha_sdh",
      "name": "Sub-District / Civil Hospital Wokha ART Centre",
      "code": "NL-WOK-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_wokha",
      "districtName": "Wokha",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_wokha",
      "name": "Other ART Centre in Wokha (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_wokha",
      "districtName": "Wokha",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_nl_zunheboto_dh",
      "name": "District Hospital Zunheboto ART Centre",
      "code": "NL-ZUN-01",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_zunheboto",
      "districtName": "Zunheboto",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_nl_zunheboto_sdh",
      "name": "Sub-District / Civil Hospital Zunheboto ART Centre",
      "code": "NL-ZUN-02",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_zunheboto",
      "districtName": "Zunheboto",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_nl_zunheboto",
      "name": "Other ART Centre in Zunheboto (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_nl_zunheboto",
      "districtName": "Zunheboto",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_nl",
      "name": "Other ART Centre in Nagaland (Please specify)",
      "stateId": "state_nl",
      "stateName": "Nagaland",
      "districtId": "dist_other_state_nl",
      "districtName": "Other District in Nagaland",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_od_angul_dh",
      "name": "District Hospital Angul ART Centre",
      "code": "OD-ANG-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_angul",
      "districtName": "Angul",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_angul_sdh",
      "name": "Sub-District / Civil Hospital Angul ART Centre",
      "code": "OD-ANG-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_angul",
      "districtName": "Angul",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_angul",
      "name": "Other ART Centre in Angul (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_angul",
      "districtName": "Angul",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_balangir_dh",
      "name": "District Hospital Balangir ART Centre",
      "code": "OD-BAL-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_balangir",
      "districtName": "Balangir",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_balangir_sdh",
      "name": "Sub-District / Civil Hospital Balangir ART Centre",
      "code": "OD-BAL-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_balangir",
      "districtName": "Balangir",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_balangir",
      "name": "Other ART Centre in Balangir (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_balangir",
      "districtName": "Balangir",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_balasore_dh",
      "name": "District Hospital Balasore ART Centre",
      "code": "OD-BAL-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_balasore",
      "districtName": "Balasore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_balasore_sdh",
      "name": "Sub-District / Civil Hospital Balasore ART Centre",
      "code": "OD-BAL-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_balasore",
      "districtName": "Balasore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_balasore",
      "name": "Other ART Centre in Balasore (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_balasore",
      "districtName": "Balasore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_bargarh_dh",
      "name": "District Hospital Bargarh ART Centre",
      "code": "OD-BAR-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_bargarh",
      "districtName": "Bargarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_bargarh_sdh",
      "name": "Sub-District / Civil Hospital Bargarh ART Centre",
      "code": "OD-BAR-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_bargarh",
      "districtName": "Bargarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_bargarh",
      "name": "Other ART Centre in Bargarh (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_bargarh",
      "districtName": "Bargarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_bhadrak_dh",
      "name": "District Hospital Bhadrak ART Centre",
      "code": "OD-BHA-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_bhadrak",
      "districtName": "Bhadrak",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_bhadrak_sdh",
      "name": "Sub-District / Civil Hospital Bhadrak ART Centre",
      "code": "OD-BHA-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_bhadrak",
      "districtName": "Bhadrak",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_bhadrak",
      "name": "Other ART Centre in Bhadrak (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_bhadrak",
      "districtName": "Bhadrak",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_boudh_dh",
      "name": "District Hospital Boudh ART Centre",
      "code": "OD-BOU-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_boudh",
      "districtName": "Boudh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_boudh_sdh",
      "name": "Sub-District / Civil Hospital Boudh ART Centre",
      "code": "OD-BOU-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_boudh",
      "districtName": "Boudh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_boudh",
      "name": "Other ART Centre in Boudh (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_boudh",
      "districtName": "Boudh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_cuttack_dh",
      "name": "District Hospital Cuttack ART Centre",
      "code": "OD-CUT-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_cuttack",
      "districtName": "Cuttack",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_cuttack_sdh",
      "name": "Sub-District / Civil Hospital Cuttack ART Centre",
      "code": "OD-CUT-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_cuttack",
      "districtName": "Cuttack",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_cuttack",
      "name": "Other ART Centre in Cuttack (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_cuttack",
      "districtName": "Cuttack",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_deogarh_dh",
      "name": "District Hospital Deogarh ART Centre",
      "code": "OD-DEO-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_deogarh",
      "districtName": "Deogarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_deogarh_sdh",
      "name": "Sub-District / Civil Hospital Deogarh ART Centre",
      "code": "OD-DEO-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_deogarh",
      "districtName": "Deogarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_deogarh",
      "name": "Other ART Centre in Deogarh (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_deogarh",
      "districtName": "Deogarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_dhenkanal_dh",
      "name": "District Hospital Dhenkanal ART Centre",
      "code": "OD-DHE-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_dhenkanal",
      "districtName": "Dhenkanal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_dhenkanal_sdh",
      "name": "Sub-District / Civil Hospital Dhenkanal ART Centre",
      "code": "OD-DHE-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_dhenkanal",
      "districtName": "Dhenkanal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_dhenkanal",
      "name": "Other ART Centre in Dhenkanal (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_dhenkanal",
      "districtName": "Dhenkanal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_gajapati_dh",
      "name": "District Hospital Gajapati ART Centre",
      "code": "OD-GAJ-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_gajapati",
      "districtName": "Gajapati (Paralakhemundi)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_gajapati_sdh",
      "name": "Sub-District / Civil Hospital Gajapati ART Centre",
      "code": "OD-GAJ-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_gajapati",
      "districtName": "Gajapati (Paralakhemundi)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_gajapati",
      "name": "Other ART Centre in Gajapati (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_gajapati",
      "districtName": "Gajapati (Paralakhemundi)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_ganjam_dh",
      "name": "District Hospital Ganjam ART Centre",
      "code": "OD-GAN-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_ganjam",
      "districtName": "Ganjam (Chhatrapur / Berhampur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_ganjam_sdh",
      "name": "Sub-District / Civil Hospital Ganjam ART Centre",
      "code": "OD-GAN-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_ganjam",
      "districtName": "Ganjam (Chhatrapur / Berhampur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_ganjam",
      "name": "Other ART Centre in Ganjam (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_ganjam",
      "districtName": "Ganjam (Chhatrapur / Berhampur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_jagatsinghpur_dh",
      "name": "District Hospital Jagatsinghpur ART Centre",
      "code": "OD-JAG-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jagatsinghpur",
      "districtName": "Jagatsinghpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_jagatsinghpur_sdh",
      "name": "Sub-District / Civil Hospital Jagatsinghpur ART Centre",
      "code": "OD-JAG-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jagatsinghpur",
      "districtName": "Jagatsinghpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_jagatsinghpur",
      "name": "Other ART Centre in Jagatsinghpur (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jagatsinghpur",
      "districtName": "Jagatsinghpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_jajpur_dh",
      "name": "District Hospital Jajpur ART Centre",
      "code": "OD-JAJ-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jajpur",
      "districtName": "Jajpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_jajpur_sdh",
      "name": "Sub-District / Civil Hospital Jajpur ART Centre",
      "code": "OD-JAJ-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jajpur",
      "districtName": "Jajpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_jajpur",
      "name": "Other ART Centre in Jajpur (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jajpur",
      "districtName": "Jajpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_jharsuguda_dh",
      "name": "District Hospital Jharsuguda ART Centre",
      "code": "OD-JHA-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jharsuguda",
      "districtName": "Jharsuguda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_jharsuguda_sdh",
      "name": "Sub-District / Civil Hospital Jharsuguda ART Centre",
      "code": "OD-JHA-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jharsuguda",
      "districtName": "Jharsuguda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_jharsuguda",
      "name": "Other ART Centre in Jharsuguda (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_jharsuguda",
      "districtName": "Jharsuguda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_kalahandi_dh",
      "name": "District Hospital Kalahandi ART Centre",
      "code": "OD-KAL-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kalahandi",
      "districtName": "Kalahandi (Bhawanipatna)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_kalahandi_sdh",
      "name": "Sub-District / Civil Hospital Kalahandi ART Centre",
      "code": "OD-KAL-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kalahandi",
      "districtName": "Kalahandi (Bhawanipatna)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_kalahandi",
      "name": "Other ART Centre in Kalahandi (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kalahandi",
      "districtName": "Kalahandi (Bhawanipatna)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_kandhamal_dh",
      "name": "District Hospital Kandhamal ART Centre",
      "code": "OD-KAN-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kandhamal",
      "districtName": "Kandhamal (Phulbani)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_kandhamal_sdh",
      "name": "Sub-District / Civil Hospital Kandhamal ART Centre",
      "code": "OD-KAN-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kandhamal",
      "districtName": "Kandhamal (Phulbani)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_kandhamal",
      "name": "Other ART Centre in Kandhamal (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kandhamal",
      "districtName": "Kandhamal (Phulbani)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_kendrapara_dh",
      "name": "District Hospital Kendrapara ART Centre",
      "code": "OD-KEN-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kendrapara",
      "districtName": "Kendrapara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_kendrapara_sdh",
      "name": "Sub-District / Civil Hospital Kendrapara ART Centre",
      "code": "OD-KEN-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kendrapara",
      "districtName": "Kendrapara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_kendrapara",
      "name": "Other ART Centre in Kendrapara (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kendrapara",
      "districtName": "Kendrapara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_kendujhar_dh",
      "name": "District Hospital Kendujhar ART Centre",
      "code": "OD-KEN-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kendujhar",
      "districtName": "Kendujhar (Keonjhar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_kendujhar_sdh",
      "name": "Sub-District / Civil Hospital Kendujhar ART Centre",
      "code": "OD-KEN-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kendujhar",
      "districtName": "Kendujhar (Keonjhar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_kendujhar",
      "name": "Other ART Centre in Kendujhar (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_kendujhar",
      "districtName": "Kendujhar (Keonjhar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_khordha_dh",
      "name": "District Hospital Khordha ART Centre",
      "code": "OD-KHO-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_khordha",
      "districtName": "Khordha (Bhubaneswar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_khordha_sdh",
      "name": "Sub-District / Civil Hospital Khordha ART Centre",
      "code": "OD-KHO-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_khordha",
      "districtName": "Khordha (Bhubaneswar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_khordha",
      "name": "Other ART Centre in Khordha (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_khordha",
      "districtName": "Khordha (Bhubaneswar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_koraput_dh",
      "name": "District Hospital Koraput ART Centre",
      "code": "OD-KOR-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_koraput",
      "districtName": "Koraput",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_koraput_sdh",
      "name": "Sub-District / Civil Hospital Koraput ART Centre",
      "code": "OD-KOR-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_koraput",
      "districtName": "Koraput",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_koraput",
      "name": "Other ART Centre in Koraput (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_koraput",
      "districtName": "Koraput",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_malkangiri_dh",
      "name": "District Hospital Malkangiri ART Centre",
      "code": "OD-MAL-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_malkangiri",
      "districtName": "Malkangiri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_malkangiri_sdh",
      "name": "Sub-District / Civil Hospital Malkangiri ART Centre",
      "code": "OD-MAL-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_malkangiri",
      "districtName": "Malkangiri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_malkangiri",
      "name": "Other ART Centre in Malkangiri (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_malkangiri",
      "districtName": "Malkangiri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_mayurbhanj_dh",
      "name": "District Hospital Mayurbhanj ART Centre",
      "code": "OD-MAY-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_mayurbhanj",
      "districtName": "Mayurbhanj (Baripada)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_mayurbhanj_sdh",
      "name": "Sub-District / Civil Hospital Mayurbhanj ART Centre",
      "code": "OD-MAY-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_mayurbhanj",
      "districtName": "Mayurbhanj (Baripada)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_mayurbhanj",
      "name": "Other ART Centre in Mayurbhanj (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_mayurbhanj",
      "districtName": "Mayurbhanj (Baripada)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_nabarangpur_dh",
      "name": "District Hospital Nabarangpur ART Centre",
      "code": "OD-NAB-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nabarangpur",
      "districtName": "Nabarangpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_nabarangpur_sdh",
      "name": "Sub-District / Civil Hospital Nabarangpur ART Centre",
      "code": "OD-NAB-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nabarangpur",
      "districtName": "Nabarangpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_nabarangpur",
      "name": "Other ART Centre in Nabarangpur (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nabarangpur",
      "districtName": "Nabarangpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_nayagarh_dh",
      "name": "District Hospital Nayagarh ART Centre",
      "code": "OD-NAY-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nayagarh",
      "districtName": "Nayagarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_nayagarh_sdh",
      "name": "Sub-District / Civil Hospital Nayagarh ART Centre",
      "code": "OD-NAY-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nayagarh",
      "districtName": "Nayagarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_nayagarh",
      "name": "Other ART Centre in Nayagarh (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nayagarh",
      "districtName": "Nayagarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_nuapada_dh",
      "name": "District Hospital Nuapada ART Centre",
      "code": "OD-NUA-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nuapada",
      "districtName": "Nuapada",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_nuapada_sdh",
      "name": "Sub-District / Civil Hospital Nuapada ART Centre",
      "code": "OD-NUA-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nuapada",
      "districtName": "Nuapada",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_nuapada",
      "name": "Other ART Centre in Nuapada (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_nuapada",
      "districtName": "Nuapada",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_puri_dh",
      "name": "District Hospital Puri ART Centre",
      "code": "OD-PUR-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_puri",
      "districtName": "Puri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_puri_sdh",
      "name": "Sub-District / Civil Hospital Puri ART Centre",
      "code": "OD-PUR-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_puri",
      "districtName": "Puri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_puri",
      "name": "Other ART Centre in Puri (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_puri",
      "districtName": "Puri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_rayagada_dh",
      "name": "District Hospital Rayagada ART Centre",
      "code": "OD-RAY-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_rayagada",
      "districtName": "Rayagada",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_rayagada_sdh",
      "name": "Sub-District / Civil Hospital Rayagada ART Centre",
      "code": "OD-RAY-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_rayagada",
      "districtName": "Rayagada",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_rayagada",
      "name": "Other ART Centre in Rayagada (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_rayagada",
      "districtName": "Rayagada",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_sambalpur_dh",
      "name": "District Hospital Sambalpur ART Centre",
      "code": "OD-SAM-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_sambalpur",
      "districtName": "Sambalpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_sambalpur_sdh",
      "name": "Sub-District / Civil Hospital Sambalpur ART Centre",
      "code": "OD-SAM-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_sambalpur",
      "districtName": "Sambalpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_sambalpur",
      "name": "Other ART Centre in Sambalpur (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_sambalpur",
      "districtName": "Sambalpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_subarnapur_dh",
      "name": "District Hospital Subarnapur ART Centre",
      "code": "OD-SUB-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_subarnapur",
      "districtName": "Subarnapur (Sonepur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_subarnapur_sdh",
      "name": "Sub-District / Civil Hospital Subarnapur ART Centre",
      "code": "OD-SUB-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_subarnapur",
      "districtName": "Subarnapur (Sonepur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_subarnapur",
      "name": "Other ART Centre in Subarnapur (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_subarnapur",
      "districtName": "Subarnapur (Sonepur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_od_sundargarh_dh",
      "name": "District Hospital Sundargarh ART Centre",
      "code": "OD-SUN-01",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_sundargarh",
      "districtName": "Sundargarh (Rourkela)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_od_sundargarh_sdh",
      "name": "Sub-District / Civil Hospital Sundargarh ART Centre",
      "code": "OD-SUN-02",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_sundargarh",
      "districtName": "Sundargarh (Rourkela)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_od_sundargarh",
      "name": "Other ART Centre in Sundargarh (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_od_sundargarh",
      "districtName": "Sundargarh (Rourkela)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_od",
      "name": "Other ART Centre in Odisha (Please specify)",
      "stateId": "state_od",
      "stateName": "Odisha",
      "districtId": "dist_other_state_od",
      "districtName": "Other District in Odisha",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_pb_amritsar_dh",
      "name": "District Hospital Amritsar ART Centre",
      "code": "PB-AMR-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_amritsar",
      "districtName": "Amritsar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_amritsar_sdh",
      "name": "Sub-District / Civil Hospital Amritsar ART Centre",
      "code": "PB-AMR-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_amritsar",
      "districtName": "Amritsar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_amritsar",
      "name": "Other ART Centre in Amritsar (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_amritsar",
      "districtName": "Amritsar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_barnala_dh",
      "name": "District Hospital Barnala ART Centre",
      "code": "PB-BAR-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_barnala",
      "districtName": "Barnala",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_barnala_sdh",
      "name": "Sub-District / Civil Hospital Barnala ART Centre",
      "code": "PB-BAR-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_barnala",
      "districtName": "Barnala",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_barnala",
      "name": "Other ART Centre in Barnala (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_barnala",
      "districtName": "Barnala",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_bathinda_dh",
      "name": "District Hospital Bathinda ART Centre",
      "code": "PB-BAT-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_bathinda",
      "districtName": "Bathinda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_bathinda_sdh",
      "name": "Sub-District / Civil Hospital Bathinda ART Centre",
      "code": "PB-BAT-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_bathinda",
      "districtName": "Bathinda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_bathinda",
      "name": "Other ART Centre in Bathinda (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_bathinda",
      "districtName": "Bathinda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_faridkot_dh",
      "name": "District Hospital Faridkot ART Centre",
      "code": "PB-FAR-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_faridkot",
      "districtName": "Faridkot",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_faridkot_sdh",
      "name": "Sub-District / Civil Hospital Faridkot ART Centre",
      "code": "PB-FAR-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_faridkot",
      "districtName": "Faridkot",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_faridkot",
      "name": "Other ART Centre in Faridkot (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_faridkot",
      "districtName": "Faridkot",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_fatehgarh_sahib_dh",
      "name": "District Hospital Fatehgarh Sahib ART Centre",
      "code": "PB-FAT-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_fatehgarh_sahib",
      "districtName": "Fatehgarh Sahib",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_fatehgarh_sahib_sdh",
      "name": "Sub-District / Civil Hospital Fatehgarh Sahib ART Centre",
      "code": "PB-FAT-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_fatehgarh_sahib",
      "districtName": "Fatehgarh Sahib",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_fatehgarh_sahib",
      "name": "Other ART Centre in Fatehgarh Sahib (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_fatehgarh_sahib",
      "districtName": "Fatehgarh Sahib",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_fazilka_dh",
      "name": "District Hospital Fazilka ART Centre",
      "code": "PB-FAZ-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_fazilka",
      "districtName": "Fazilka",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_fazilka_sdh",
      "name": "Sub-District / Civil Hospital Fazilka ART Centre",
      "code": "PB-FAZ-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_fazilka",
      "districtName": "Fazilka",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_fazilka",
      "name": "Other ART Centre in Fazilka (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_fazilka",
      "districtName": "Fazilka",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_ferozepur_dh",
      "name": "District Hospital Ferozepur ART Centre",
      "code": "PB-FER-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_ferozepur",
      "districtName": "Ferozepur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_ferozepur_sdh",
      "name": "Sub-District / Civil Hospital Ferozepur ART Centre",
      "code": "PB-FER-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_ferozepur",
      "districtName": "Ferozepur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_ferozepur",
      "name": "Other ART Centre in Ferozepur (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_ferozepur",
      "districtName": "Ferozepur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_gurdaspur_dh",
      "name": "District Hospital Gurdaspur ART Centre",
      "code": "PB-GUR-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_gurdaspur",
      "districtName": "Gurdaspur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_gurdaspur_sdh",
      "name": "Sub-District / Civil Hospital Gurdaspur ART Centre",
      "code": "PB-GUR-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_gurdaspur",
      "districtName": "Gurdaspur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_gurdaspur",
      "name": "Other ART Centre in Gurdaspur (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_gurdaspur",
      "districtName": "Gurdaspur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_hoshiarpur_dh",
      "name": "District Hospital Hoshiarpur ART Centre",
      "code": "PB-HOS-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_hoshiarpur",
      "districtName": "Hoshiarpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_hoshiarpur_sdh",
      "name": "Sub-District / Civil Hospital Hoshiarpur ART Centre",
      "code": "PB-HOS-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_hoshiarpur",
      "districtName": "Hoshiarpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_hoshiarpur",
      "name": "Other ART Centre in Hoshiarpur (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_hoshiarpur",
      "districtName": "Hoshiarpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_jalandhar_dh",
      "name": "District Hospital Jalandhar ART Centre",
      "code": "PB-JAL-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_jalandhar",
      "districtName": "Jalandhar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_jalandhar_sdh",
      "name": "Sub-District / Civil Hospital Jalandhar ART Centre",
      "code": "PB-JAL-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_jalandhar",
      "districtName": "Jalandhar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_jalandhar",
      "name": "Other ART Centre in Jalandhar (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_jalandhar",
      "districtName": "Jalandhar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_kapurthala_dh",
      "name": "District Hospital Kapurthala ART Centre",
      "code": "PB-KAP-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_kapurthala",
      "districtName": "Kapurthala",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_kapurthala_sdh",
      "name": "Sub-District / Civil Hospital Kapurthala ART Centre",
      "code": "PB-KAP-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_kapurthala",
      "districtName": "Kapurthala",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_kapurthala",
      "name": "Other ART Centre in Kapurthala (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_kapurthala",
      "districtName": "Kapurthala",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_ludhiana_dh",
      "name": "District Hospital Ludhiana ART Centre",
      "code": "PB-LUD-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_ludhiana",
      "districtName": "Ludhiana",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_ludhiana_sdh",
      "name": "Sub-District / Civil Hospital Ludhiana ART Centre",
      "code": "PB-LUD-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_ludhiana",
      "districtName": "Ludhiana",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_ludhiana",
      "name": "Other ART Centre in Ludhiana (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_ludhiana",
      "districtName": "Ludhiana",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_malerkotla_dh",
      "name": "District Hospital Malerkotla ART Centre",
      "code": "PB-MAL-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_malerkotla",
      "districtName": "Malerkotla",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_malerkotla_sdh",
      "name": "Sub-District / Civil Hospital Malerkotla ART Centre",
      "code": "PB-MAL-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_malerkotla",
      "districtName": "Malerkotla",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_malerkotla",
      "name": "Other ART Centre in Malerkotla (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_malerkotla",
      "districtName": "Malerkotla",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_mansa_dh",
      "name": "District Hospital Mansa ART Centre",
      "code": "PB-MAN-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_mansa",
      "districtName": "Mansa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_mansa_sdh",
      "name": "Sub-District / Civil Hospital Mansa ART Centre",
      "code": "PB-MAN-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_mansa",
      "districtName": "Mansa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_mansa",
      "name": "Other ART Centre in Mansa (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_mansa",
      "districtName": "Mansa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_moga_dh",
      "name": "District Hospital Moga ART Centre",
      "code": "PB-MOG-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_moga",
      "districtName": "Moga",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_moga_sdh",
      "name": "Sub-District / Civil Hospital Moga ART Centre",
      "code": "PB-MOG-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_moga",
      "districtName": "Moga",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_moga",
      "name": "Other ART Centre in Moga (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_moga",
      "districtName": "Moga",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_muktsar_dh",
      "name": "District Hospital Muktsar ART Centre",
      "code": "PB-MUK-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_muktsar",
      "districtName": "Muktsar (Sri Muktsar Sahib)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_muktsar_sdh",
      "name": "Sub-District / Civil Hospital Muktsar ART Centre",
      "code": "PB-MUK-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_muktsar",
      "districtName": "Muktsar (Sri Muktsar Sahib)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_muktsar",
      "name": "Other ART Centre in Muktsar (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_muktsar",
      "districtName": "Muktsar (Sri Muktsar Sahib)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_pathankot_dh",
      "name": "District Hospital Pathankot ART Centre",
      "code": "PB-PAT-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_pathankot",
      "districtName": "Pathankot",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_pathankot_sdh",
      "name": "Sub-District / Civil Hospital Pathankot ART Centre",
      "code": "PB-PAT-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_pathankot",
      "districtName": "Pathankot",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_pathankot",
      "name": "Other ART Centre in Pathankot (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_pathankot",
      "districtName": "Pathankot",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_patiala_dh",
      "name": "District Hospital Patiala ART Centre",
      "code": "PB-PAT-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_patiala",
      "districtName": "Patiala",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_patiala_sdh",
      "name": "Sub-District / Civil Hospital Patiala ART Centre",
      "code": "PB-PAT-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_patiala",
      "districtName": "Patiala",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_patiala",
      "name": "Other ART Centre in Patiala (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_patiala",
      "districtName": "Patiala",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_rupnagar_dh",
      "name": "District Hospital Rupnagar ART Centre",
      "code": "PB-RUP-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_rupnagar",
      "districtName": "Rupnagar (Ropar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_rupnagar_sdh",
      "name": "Sub-District / Civil Hospital Rupnagar ART Centre",
      "code": "PB-RUP-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_rupnagar",
      "districtName": "Rupnagar (Ropar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_rupnagar",
      "name": "Other ART Centre in Rupnagar (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_rupnagar",
      "districtName": "Rupnagar (Ropar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_sahibzada_ajit_singh_nagar_dh",
      "name": "District Hospital Sahibzada Ajit Singh Nagar ART Centre",
      "code": "PB-SAH-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_sahibzada_ajit_singh_nagar",
      "districtName": "Sahibzada Ajit Singh Nagar (Mohali)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_sahibzada_ajit_singh_nagar_sdh",
      "name": "Sub-District / Civil Hospital Sahibzada Ajit Singh Nagar ART Centre",
      "code": "PB-SAH-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_sahibzada_ajit_singh_nagar",
      "districtName": "Sahibzada Ajit Singh Nagar (Mohali)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_sahibzada_ajit_singh_nagar",
      "name": "Other ART Centre in Sahibzada Ajit Singh Nagar (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_sahibzada_ajit_singh_nagar",
      "districtName": "Sahibzada Ajit Singh Nagar (Mohali)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_sangrur_dh",
      "name": "District Hospital Sangrur ART Centre",
      "code": "PB-SAN-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_sangrur",
      "districtName": "Sangrur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_sangrur_sdh",
      "name": "Sub-District / Civil Hospital Sangrur ART Centre",
      "code": "PB-SAN-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_sangrur",
      "districtName": "Sangrur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_sangrur",
      "name": "Other ART Centre in Sangrur (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_sangrur",
      "districtName": "Sangrur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_shahid_bhagat_singh_nagar_dh",
      "name": "District Hospital Shahid Bhagat Singh Nagar ART Centre",
      "code": "PB-SHA-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_shahid_bhagat_singh_nagar",
      "districtName": "Shahid Bhagat Singh Nagar (Nawanshahr)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_shahid_bhagat_singh_nagar_sdh",
      "name": "Sub-District / Civil Hospital Shahid Bhagat Singh Nagar ART Centre",
      "code": "PB-SHA-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_shahid_bhagat_singh_nagar",
      "districtName": "Shahid Bhagat Singh Nagar (Nawanshahr)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_shahid_bhagat_singh_nagar",
      "name": "Other ART Centre in Shahid Bhagat Singh Nagar (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_shahid_bhagat_singh_nagar",
      "districtName": "Shahid Bhagat Singh Nagar (Nawanshahr)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_pb_tarn_taran_dh",
      "name": "District Hospital Tarn Taran ART Centre",
      "code": "PB-TAR-01",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_tarn_taran",
      "districtName": "Tarn Taran",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_pb_tarn_taran_sdh",
      "name": "Sub-District / Civil Hospital Tarn Taran ART Centre",
      "code": "PB-TAR-02",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_tarn_taran",
      "districtName": "Tarn Taran",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_pb_tarn_taran",
      "name": "Other ART Centre in Tarn Taran (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_pb_tarn_taran",
      "districtName": "Tarn Taran",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_pb",
      "name": "Other ART Centre in Punjab (Please specify)",
      "stateId": "state_pb",
      "stateName": "Punjab",
      "districtId": "dist_other_state_pb",
      "districtName": "Other District in Punjab",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_rj_ajmer_dh",
      "name": "District Hospital Ajmer ART Centre",
      "code": "RJ-AJM-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_ajmer",
      "districtName": "Ajmer",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_ajmer_sdh",
      "name": "Sub-District / Civil Hospital Ajmer ART Centre",
      "code": "RJ-AJM-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_ajmer",
      "districtName": "Ajmer",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_ajmer",
      "name": "Other ART Centre in Ajmer (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_ajmer",
      "districtName": "Ajmer",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_alwar_dh",
      "name": "District Hospital Alwar ART Centre",
      "code": "RJ-ALW-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_alwar",
      "districtName": "Alwar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_alwar_sdh",
      "name": "Sub-District / Civil Hospital Alwar ART Centre",
      "code": "RJ-ALW-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_alwar",
      "districtName": "Alwar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_alwar",
      "name": "Other ART Centre in Alwar (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_alwar",
      "districtName": "Alwar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_anupgarh_dh",
      "name": "District Hospital Anupgarh ART Centre",
      "code": "RJ-ANU-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_anupgarh",
      "districtName": "Anupgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_anupgarh_sdh",
      "name": "Sub-District / Civil Hospital Anupgarh ART Centre",
      "code": "RJ-ANU-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_anupgarh",
      "districtName": "Anupgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_anupgarh",
      "name": "Other ART Centre in Anupgarh (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_anupgarh",
      "districtName": "Anupgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_balotra_dh",
      "name": "District Hospital Balotra ART Centre",
      "code": "RJ-BAL-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_balotra",
      "districtName": "Balotra",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_balotra_sdh",
      "name": "Sub-District / Civil Hospital Balotra ART Centre",
      "code": "RJ-BAL-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_balotra",
      "districtName": "Balotra",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_balotra",
      "name": "Other ART Centre in Balotra (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_balotra",
      "districtName": "Balotra",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_banswara_dh",
      "name": "District Hospital Banswara ART Centre",
      "code": "RJ-BAN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_banswara",
      "districtName": "Banswara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_banswara_sdh",
      "name": "Sub-District / Civil Hospital Banswara ART Centre",
      "code": "RJ-BAN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_banswara",
      "districtName": "Banswara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_banswara",
      "name": "Other ART Centre in Banswara (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_banswara",
      "districtName": "Banswara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_baran_dh",
      "name": "District Hospital Baran ART Centre",
      "code": "RJ-BAR-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_baran",
      "districtName": "Baran",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_baran_sdh",
      "name": "Sub-District / Civil Hospital Baran ART Centre",
      "code": "RJ-BAR-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_baran",
      "districtName": "Baran",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_baran",
      "name": "Other ART Centre in Baran (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_baran",
      "districtName": "Baran",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_barmer_dh",
      "name": "District Hospital Barmer ART Centre",
      "code": "RJ-BAR-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_barmer",
      "districtName": "Barmer",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_barmer_sdh",
      "name": "Sub-District / Civil Hospital Barmer ART Centre",
      "code": "RJ-BAR-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_barmer",
      "districtName": "Barmer",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_barmer",
      "name": "Other ART Centre in Barmer (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_barmer",
      "districtName": "Barmer",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_beawar_dh",
      "name": "District Hospital Beawar ART Centre",
      "code": "RJ-BEA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_beawar",
      "districtName": "Beawar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_beawar_sdh",
      "name": "Sub-District / Civil Hospital Beawar ART Centre",
      "code": "RJ-BEA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_beawar",
      "districtName": "Beawar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_beawar",
      "name": "Other ART Centre in Beawar (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_beawar",
      "districtName": "Beawar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_bharatpur_dh",
      "name": "District Hospital Bharatpur ART Centre",
      "code": "RJ-BHA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bharatpur",
      "districtName": "Bharatpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_bharatpur_sdh",
      "name": "Sub-District / Civil Hospital Bharatpur ART Centre",
      "code": "RJ-BHA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bharatpur",
      "districtName": "Bharatpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_bharatpur",
      "name": "Other ART Centre in Bharatpur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bharatpur",
      "districtName": "Bharatpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_bhilwara_dh",
      "name": "District Hospital Bhilwara ART Centre",
      "code": "RJ-BHI-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bhilwara",
      "districtName": "Bhilwara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_bhilwara_sdh",
      "name": "Sub-District / Civil Hospital Bhilwara ART Centre",
      "code": "RJ-BHI-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bhilwara",
      "districtName": "Bhilwara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_bhilwara",
      "name": "Other ART Centre in Bhilwara (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bhilwara",
      "districtName": "Bhilwara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_bikaner_dh",
      "name": "District Hospital Bikaner ART Centre",
      "code": "RJ-BIK-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bikaner",
      "districtName": "Bikaner",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_bikaner_sdh",
      "name": "Sub-District / Civil Hospital Bikaner ART Centre",
      "code": "RJ-BIK-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bikaner",
      "districtName": "Bikaner",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_bikaner",
      "name": "Other ART Centre in Bikaner (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bikaner",
      "districtName": "Bikaner",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_bundi_dh",
      "name": "District Hospital Bundi ART Centre",
      "code": "RJ-BUN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bundi",
      "districtName": "Bundi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_bundi_sdh",
      "name": "Sub-District / Civil Hospital Bundi ART Centre",
      "code": "RJ-BUN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bundi",
      "districtName": "Bundi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_bundi",
      "name": "Other ART Centre in Bundi (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_bundi",
      "districtName": "Bundi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_chittorgarh_dh",
      "name": "District Hospital Chittorgarh ART Centre",
      "code": "RJ-CHI-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_chittorgarh",
      "districtName": "Chittorgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_chittorgarh_sdh",
      "name": "Sub-District / Civil Hospital Chittorgarh ART Centre",
      "code": "RJ-CHI-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_chittorgarh",
      "districtName": "Chittorgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_chittorgarh",
      "name": "Other ART Centre in Chittorgarh (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_chittorgarh",
      "districtName": "Chittorgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_churu_dh",
      "name": "District Hospital Churu ART Centre",
      "code": "RJ-CHU-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_churu",
      "districtName": "Churu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_churu_sdh",
      "name": "Sub-District / Civil Hospital Churu ART Centre",
      "code": "RJ-CHU-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_churu",
      "districtName": "Churu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_churu",
      "name": "Other ART Centre in Churu (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_churu",
      "districtName": "Churu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_dausa_dh",
      "name": "District Hospital Dausa ART Centre",
      "code": "RJ-DAU-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dausa",
      "districtName": "Dausa",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_dausa_sdh",
      "name": "Sub-District / Civil Hospital Dausa ART Centre",
      "code": "RJ-DAU-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dausa",
      "districtName": "Dausa",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_dausa",
      "name": "Other ART Centre in Dausa (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dausa",
      "districtName": "Dausa",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_deeg_dh",
      "name": "District Hospital Deeg ART Centre",
      "code": "RJ-DEE-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_deeg",
      "districtName": "Deeg",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_deeg_sdh",
      "name": "Sub-District / Civil Hospital Deeg ART Centre",
      "code": "RJ-DEE-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_deeg",
      "districtName": "Deeg",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_deeg",
      "name": "Other ART Centre in Deeg (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_deeg",
      "districtName": "Deeg",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_dholpur_dh",
      "name": "District Hospital Dholpur ART Centre",
      "code": "RJ-DHO-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dholpur",
      "districtName": "Dholpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_dholpur_sdh",
      "name": "Sub-District / Civil Hospital Dholpur ART Centre",
      "code": "RJ-DHO-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dholpur",
      "districtName": "Dholpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_dholpur",
      "name": "Other ART Centre in Dholpur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dholpur",
      "districtName": "Dholpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_didwana_kuchaman_dh",
      "name": "District Hospital Didwana-Kuchaman ART Centre",
      "code": "RJ-DID-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_didwana_kuchaman",
      "districtName": "Didwana-Kuchaman",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_didwana_kuchaman_sdh",
      "name": "Sub-District / Civil Hospital Didwana-Kuchaman ART Centre",
      "code": "RJ-DID-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_didwana_kuchaman",
      "districtName": "Didwana-Kuchaman",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_didwana_kuchaman",
      "name": "Other ART Centre in Didwana-Kuchaman (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_didwana_kuchaman",
      "districtName": "Didwana-Kuchaman",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_dudu_dh",
      "name": "District Hospital Dudu ART Centre",
      "code": "RJ-DUD-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dudu",
      "districtName": "Dudu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_dudu_sdh",
      "name": "Sub-District / Civil Hospital Dudu ART Centre",
      "code": "RJ-DUD-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dudu",
      "districtName": "Dudu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_dudu",
      "name": "Other ART Centre in Dudu (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dudu",
      "districtName": "Dudu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_dungarpur_dh",
      "name": "District Hospital Dungarpur ART Centre",
      "code": "RJ-DUN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dungarpur",
      "districtName": "Dungarpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_dungarpur_sdh",
      "name": "Sub-District / Civil Hospital Dungarpur ART Centre",
      "code": "RJ-DUN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dungarpur",
      "districtName": "Dungarpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_dungarpur",
      "name": "Other ART Centre in Dungarpur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_dungarpur",
      "districtName": "Dungarpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_ganganagar_dh",
      "name": "District Hospital Ganganagar ART Centre",
      "code": "RJ-GAN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_ganganagar",
      "districtName": "Ganganagar (Sri Ganganagar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_ganganagar_sdh",
      "name": "Sub-District / Civil Hospital Ganganagar ART Centre",
      "code": "RJ-GAN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_ganganagar",
      "districtName": "Ganganagar (Sri Ganganagar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_ganganagar",
      "name": "Other ART Centre in Ganganagar (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_ganganagar",
      "districtName": "Ganganagar (Sri Ganganagar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_gangapur_city_dh",
      "name": "District Hospital Gangapur City ART Centre",
      "code": "RJ-GAN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_gangapur_city",
      "districtName": "Gangapur City",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_gangapur_city_sdh",
      "name": "Sub-District / Civil Hospital Gangapur City ART Centre",
      "code": "RJ-GAN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_gangapur_city",
      "districtName": "Gangapur City",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_gangapur_city",
      "name": "Other ART Centre in Gangapur City (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_gangapur_city",
      "districtName": "Gangapur City",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_hanumangarh_dh",
      "name": "District Hospital Hanumangarh ART Centre",
      "code": "RJ-HAN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_hanumangarh",
      "districtName": "Hanumangarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_hanumangarh_sdh",
      "name": "Sub-District / Civil Hospital Hanumangarh ART Centre",
      "code": "RJ-HAN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_hanumangarh",
      "districtName": "Hanumangarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_hanumangarh",
      "name": "Other ART Centre in Hanumangarh (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_hanumangarh",
      "districtName": "Hanumangarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_hindaun_dh",
      "name": "District Hospital Hindaun ART Centre",
      "code": "RJ-HIN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_hindaun",
      "districtName": "Hindaun",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_hindaun_sdh",
      "name": "Sub-District / Civil Hospital Hindaun ART Centre",
      "code": "RJ-HIN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_hindaun",
      "districtName": "Hindaun",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_hindaun",
      "name": "Other ART Centre in Hindaun (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_hindaun",
      "districtName": "Hindaun",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jaipur_dh",
      "name": "District Hospital Jaipur ART Centre",
      "code": "RJ-JAI-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaipur",
      "districtName": "Jaipur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jaipur_sdh",
      "name": "Sub-District / Civil Hospital Jaipur ART Centre",
      "code": "RJ-JAI-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaipur",
      "districtName": "Jaipur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jaipur",
      "name": "Other ART Centre in Jaipur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaipur",
      "districtName": "Jaipur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jaipur_rural_dh",
      "name": "District Hospital Jaipur Rural ART Centre",
      "code": "RJ-JAI-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaipur_rural",
      "districtName": "Jaipur Rural",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jaipur_rural_sdh",
      "name": "Sub-District / Civil Hospital Jaipur Rural ART Centre",
      "code": "RJ-JAI-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaipur_rural",
      "districtName": "Jaipur Rural",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jaipur_rural",
      "name": "Other ART Centre in Jaipur Rural (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaipur_rural",
      "districtName": "Jaipur Rural",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jaisalmer_dh",
      "name": "District Hospital Jaisalmer ART Centre",
      "code": "RJ-JAI-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaisalmer",
      "districtName": "Jaisalmer",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jaisalmer_sdh",
      "name": "Sub-District / Civil Hospital Jaisalmer ART Centre",
      "code": "RJ-JAI-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaisalmer",
      "districtName": "Jaisalmer",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jaisalmer",
      "name": "Other ART Centre in Jaisalmer (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jaisalmer",
      "districtName": "Jaisalmer",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jalore_dh",
      "name": "District Hospital Jalore ART Centre",
      "code": "RJ-JAL-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jalore",
      "districtName": "Jalore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jalore_sdh",
      "name": "Sub-District / Civil Hospital Jalore ART Centre",
      "code": "RJ-JAL-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jalore",
      "districtName": "Jalore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jalore",
      "name": "Other ART Centre in Jalore (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jalore",
      "districtName": "Jalore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jhalawar_dh",
      "name": "District Hospital Jhalawar ART Centre",
      "code": "RJ-JHA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jhalawar",
      "districtName": "Jhalawar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jhalawar_sdh",
      "name": "Sub-District / Civil Hospital Jhalawar ART Centre",
      "code": "RJ-JHA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jhalawar",
      "districtName": "Jhalawar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jhalawar",
      "name": "Other ART Centre in Jhalawar (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jhalawar",
      "districtName": "Jhalawar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jhunjhunu_dh",
      "name": "District Hospital Jhunjhunu ART Centre",
      "code": "RJ-JHU-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jhunjhunu",
      "districtName": "Jhunjhunu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jhunjhunu_sdh",
      "name": "Sub-District / Civil Hospital Jhunjhunu ART Centre",
      "code": "RJ-JHU-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jhunjhunu",
      "districtName": "Jhunjhunu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jhunjhunu",
      "name": "Other ART Centre in Jhunjhunu (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jhunjhunu",
      "districtName": "Jhunjhunu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jodhpur_dh",
      "name": "District Hospital Jodhpur ART Centre",
      "code": "RJ-JOD-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jodhpur",
      "districtName": "Jodhpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jodhpur_sdh",
      "name": "Sub-District / Civil Hospital Jodhpur ART Centre",
      "code": "RJ-JOD-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jodhpur",
      "districtName": "Jodhpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jodhpur",
      "name": "Other ART Centre in Jodhpur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jodhpur",
      "districtName": "Jodhpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_jodhpur_rural_dh",
      "name": "District Hospital Jodhpur Rural ART Centre",
      "code": "RJ-JOD-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jodhpur_rural",
      "districtName": "Jodhpur Rural",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_jodhpur_rural_sdh",
      "name": "Sub-District / Civil Hospital Jodhpur Rural ART Centre",
      "code": "RJ-JOD-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jodhpur_rural",
      "districtName": "Jodhpur Rural",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_jodhpur_rural",
      "name": "Other ART Centre in Jodhpur Rural (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_jodhpur_rural",
      "districtName": "Jodhpur Rural",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_karauli_dh",
      "name": "District Hospital Karauli ART Centre",
      "code": "RJ-KAR-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_karauli",
      "districtName": "Karauli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_karauli_sdh",
      "name": "Sub-District / Civil Hospital Karauli ART Centre",
      "code": "RJ-KAR-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_karauli",
      "districtName": "Karauli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_karauli",
      "name": "Other ART Centre in Karauli (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_karauli",
      "districtName": "Karauli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_kekri_dh",
      "name": "District Hospital Kekri ART Centre",
      "code": "RJ-KEK-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kekri",
      "districtName": "Kekri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_kekri_sdh",
      "name": "Sub-District / Civil Hospital Kekri ART Centre",
      "code": "RJ-KEK-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kekri",
      "districtName": "Kekri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_kekri",
      "name": "Other ART Centre in Kekri (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kekri",
      "districtName": "Kekri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_khairthal_tijara_dh",
      "name": "District Hospital Khairthal-Tijara ART Centre",
      "code": "RJ-KHA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_khairthal_tijara",
      "districtName": "Khairthal-Tijara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_khairthal_tijara_sdh",
      "name": "Sub-District / Civil Hospital Khairthal-Tijara ART Centre",
      "code": "RJ-KHA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_khairthal_tijara",
      "districtName": "Khairthal-Tijara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_khairthal_tijara",
      "name": "Other ART Centre in Khairthal-Tijara (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_khairthal_tijara",
      "districtName": "Khairthal-Tijara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_kota_dh",
      "name": "District Hospital Kota ART Centre",
      "code": "RJ-KOT-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kota",
      "districtName": "Kota",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_kota_sdh",
      "name": "Sub-District / Civil Hospital Kota ART Centre",
      "code": "RJ-KOT-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kota",
      "districtName": "Kota",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_kota",
      "name": "Other ART Centre in Kota (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kota",
      "districtName": "Kota",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_kotputli_behror_dh",
      "name": "District Hospital Kotputli-Behror ART Centre",
      "code": "RJ-KOT-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kotputli_behror",
      "districtName": "Kotputli-Behror",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_kotputli_behror_sdh",
      "name": "Sub-District / Civil Hospital Kotputli-Behror ART Centre",
      "code": "RJ-KOT-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kotputli_behror",
      "districtName": "Kotputli-Behror",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_kotputli_behror",
      "name": "Other ART Centre in Kotputli-Behror (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_kotputli_behror",
      "districtName": "Kotputli-Behror",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_nagaur_dh",
      "name": "District Hospital Nagaur ART Centre",
      "code": "RJ-NAG-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_nagaur",
      "districtName": "Nagaur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_nagaur_sdh",
      "name": "Sub-District / Civil Hospital Nagaur ART Centre",
      "code": "RJ-NAG-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_nagaur",
      "districtName": "Nagaur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_nagaur",
      "name": "Other ART Centre in Nagaur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_nagaur",
      "districtName": "Nagaur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_neem_ka_thana_dh",
      "name": "District Hospital Neem Ka Thana ART Centre",
      "code": "RJ-NEE-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_neem_ka_thana",
      "districtName": "Neem Ka Thana",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_neem_ka_thana_sdh",
      "name": "Sub-District / Civil Hospital Neem Ka Thana ART Centre",
      "code": "RJ-NEE-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_neem_ka_thana",
      "districtName": "Neem Ka Thana",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_neem_ka_thana",
      "name": "Other ART Centre in Neem Ka Thana (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_neem_ka_thana",
      "districtName": "Neem Ka Thana",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_pali_dh",
      "name": "District Hospital Pali ART Centre",
      "code": "RJ-PAL-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_pali",
      "districtName": "Pali",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_pali_sdh",
      "name": "Sub-District / Civil Hospital Pali ART Centre",
      "code": "RJ-PAL-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_pali",
      "districtName": "Pali",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_pali",
      "name": "Other ART Centre in Pali (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_pali",
      "districtName": "Pali",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_phalodi_dh",
      "name": "District Hospital Phalodi ART Centre",
      "code": "RJ-PHA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_phalodi",
      "districtName": "Phalodi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_phalodi_sdh",
      "name": "Sub-District / Civil Hospital Phalodi ART Centre",
      "code": "RJ-PHA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_phalodi",
      "districtName": "Phalodi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_phalodi",
      "name": "Other ART Centre in Phalodi (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_phalodi",
      "districtName": "Phalodi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_pratapgarh_dh",
      "name": "District Hospital Pratapgarh ART Centre",
      "code": "RJ-PRA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_pratapgarh",
      "districtName": "Pratapgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_pratapgarh_sdh",
      "name": "Sub-District / Civil Hospital Pratapgarh ART Centre",
      "code": "RJ-PRA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_pratapgarh",
      "districtName": "Pratapgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_pratapgarh",
      "name": "Other ART Centre in Pratapgarh (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_pratapgarh",
      "districtName": "Pratapgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_rajsamand_dh",
      "name": "District Hospital Rajsamand ART Centre",
      "code": "RJ-RAJ-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_rajsamand",
      "districtName": "Rajsamand",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_rajsamand_sdh",
      "name": "Sub-District / Civil Hospital Rajsamand ART Centre",
      "code": "RJ-RAJ-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_rajsamand",
      "districtName": "Rajsamand",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_rajsamand",
      "name": "Other ART Centre in Rajsamand (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_rajsamand",
      "districtName": "Rajsamand",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_salumbar_dh",
      "name": "District Hospital Salumbar ART Centre",
      "code": "RJ-SAL-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_salumbar",
      "districtName": "Salumbar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_salumbar_sdh",
      "name": "Sub-District / Civil Hospital Salumbar ART Centre",
      "code": "RJ-SAL-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_salumbar",
      "districtName": "Salumbar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_salumbar",
      "name": "Other ART Centre in Salumbar (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_salumbar",
      "districtName": "Salumbar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_sanchore_dh",
      "name": "District Hospital Sanchore ART Centre",
      "code": "RJ-SAN-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sanchore",
      "districtName": "Sanchore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_sanchore_sdh",
      "name": "Sub-District / Civil Hospital Sanchore ART Centre",
      "code": "RJ-SAN-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sanchore",
      "districtName": "Sanchore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_sanchore",
      "name": "Other ART Centre in Sanchore (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sanchore",
      "districtName": "Sanchore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_sawai_madhopur_dh",
      "name": "District Hospital Sawai Madhopur ART Centre",
      "code": "RJ-SAW-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sawai_madhopur",
      "districtName": "Sawai Madhopur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_sawai_madhopur_sdh",
      "name": "Sub-District / Civil Hospital Sawai Madhopur ART Centre",
      "code": "RJ-SAW-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sawai_madhopur",
      "districtName": "Sawai Madhopur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_sawai_madhopur",
      "name": "Other ART Centre in Sawai Madhopur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sawai_madhopur",
      "districtName": "Sawai Madhopur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_shahpura_dh",
      "name": "District Hospital Shahpura ART Centre",
      "code": "RJ-SHA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_shahpura",
      "districtName": "Shahpura",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_shahpura_sdh",
      "name": "Sub-District / Civil Hospital Shahpura ART Centre",
      "code": "RJ-SHA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_shahpura",
      "districtName": "Shahpura",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_shahpura",
      "name": "Other ART Centre in Shahpura (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_shahpura",
      "districtName": "Shahpura",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_sikar_dh",
      "name": "District Hospital Sikar ART Centre",
      "code": "RJ-SIK-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sikar",
      "districtName": "Sikar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_sikar_sdh",
      "name": "Sub-District / Civil Hospital Sikar ART Centre",
      "code": "RJ-SIK-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sikar",
      "districtName": "Sikar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_sikar",
      "name": "Other ART Centre in Sikar (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sikar",
      "districtName": "Sikar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_sirohi_dh",
      "name": "District Hospital Sirohi ART Centre",
      "code": "RJ-SIR-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sirohi",
      "districtName": "Sirohi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_sirohi_sdh",
      "name": "Sub-District / Civil Hospital Sirohi ART Centre",
      "code": "RJ-SIR-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sirohi",
      "districtName": "Sirohi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_sirohi",
      "name": "Other ART Centre in Sirohi (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_sirohi",
      "districtName": "Sirohi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_tonk_dh",
      "name": "District Hospital Tonk ART Centre",
      "code": "RJ-TON-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_tonk",
      "districtName": "Tonk",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_tonk_sdh",
      "name": "Sub-District / Civil Hospital Tonk ART Centre",
      "code": "RJ-TON-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_tonk",
      "districtName": "Tonk",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_tonk",
      "name": "Other ART Centre in Tonk (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_tonk",
      "districtName": "Tonk",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rj_udaipur_dh",
      "name": "District Hospital Udaipur ART Centre",
      "code": "RJ-UDA-01",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_udaipur",
      "districtName": "Udaipur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rj_udaipur_sdh",
      "name": "Sub-District / Civil Hospital Udaipur ART Centre",
      "code": "RJ-UDA-02",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_udaipur",
      "districtName": "Udaipur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rj_udaipur",
      "name": "Other ART Centre in Udaipur (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_rj_udaipur",
      "districtName": "Udaipur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_rj",
      "name": "Other ART Centre in Rajasthan (Please specify)",
      "stateId": "state_rj",
      "stateName": "Rajasthan",
      "districtId": "dist_other_state_rj",
      "districtName": "Other District in Rajasthan",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_sk_gangtok_dh",
      "name": "District Hospital Gangtok ART Centre",
      "code": "SK-GAN-01",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_gangtok",
      "districtName": "Gangtok",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_sk_gangtok_sdh",
      "name": "Sub-District / Civil Hospital Gangtok ART Centre",
      "code": "SK-GAN-02",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_gangtok",
      "districtName": "Gangtok",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_sk_gangtok",
      "name": "Other ART Centre in Gangtok (Please specify)",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_gangtok",
      "districtName": "Gangtok",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_sk_gyalshing_dh",
      "name": "District Hospital Gyalshing ART Centre",
      "code": "SK-GYA-01",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_gyalshing",
      "districtName": "Gyalshing",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_sk_gyalshing_sdh",
      "name": "Sub-District / Civil Hospital Gyalshing ART Centre",
      "code": "SK-GYA-02",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_gyalshing",
      "districtName": "Gyalshing",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_sk_gyalshing",
      "name": "Other ART Centre in Gyalshing (Please specify)",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_gyalshing",
      "districtName": "Gyalshing",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_sk_mangan_dh",
      "name": "District Hospital Mangan ART Centre",
      "code": "SK-MAN-01",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_mangan",
      "districtName": "Mangan",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_sk_mangan_sdh",
      "name": "Sub-District / Civil Hospital Mangan ART Centre",
      "code": "SK-MAN-02",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_mangan",
      "districtName": "Mangan",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_sk_mangan",
      "name": "Other ART Centre in Mangan (Please specify)",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_mangan",
      "districtName": "Mangan",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_sk_namchi_dh",
      "name": "District Hospital Namchi ART Centre",
      "code": "SK-NAM-01",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_namchi",
      "districtName": "Namchi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_sk_namchi_sdh",
      "name": "Sub-District / Civil Hospital Namchi ART Centre",
      "code": "SK-NAM-02",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_namchi",
      "districtName": "Namchi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_sk_namchi",
      "name": "Other ART Centre in Namchi (Please specify)",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_namchi",
      "districtName": "Namchi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_sk_pakyong_dh",
      "name": "District Hospital Pakyong ART Centre",
      "code": "SK-PAK-01",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_pakyong",
      "districtName": "Pakyong",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_sk_pakyong_sdh",
      "name": "Sub-District / Civil Hospital Pakyong ART Centre",
      "code": "SK-PAK-02",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_pakyong",
      "districtName": "Pakyong",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_sk_pakyong",
      "name": "Other ART Centre in Pakyong (Please specify)",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_pakyong",
      "districtName": "Pakyong",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_sk_soreng_dh",
      "name": "District Hospital Soreng ART Centre",
      "code": "SK-SOR-01",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_soreng",
      "districtName": "Soreng",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_sk_soreng_sdh",
      "name": "Sub-District / Civil Hospital Soreng ART Centre",
      "code": "SK-SOR-02",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_soreng",
      "districtName": "Soreng",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_sk_soreng",
      "name": "Other ART Centre in Soreng (Please specify)",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_sk_soreng",
      "districtName": "Soreng",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_sk",
      "name": "Other ART Centre in Sikkim (Please specify)",
      "stateId": "state_sk",
      "stateName": "Sikkim",
      "districtId": "dist_other_state_sk",
      "districtName": "Other District in Sikkim",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_tn_ariyalur_dh",
      "name": "District Hospital Ariyalur ART Centre",
      "code": "TN-ARI-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ariyalur",
      "districtName": "Ariyalur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_ariyalur_sdh",
      "name": "Sub-District / Civil Hospital Ariyalur ART Centre",
      "code": "TN-ARI-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ariyalur",
      "districtName": "Ariyalur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_ariyalur",
      "name": "Other ART Centre in Ariyalur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ariyalur",
      "districtName": "Ariyalur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_chengalpattu_dh",
      "name": "District Hospital Chengalpattu ART Centre",
      "code": "TN-CHE-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_chengalpattu",
      "districtName": "Chengalpattu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_chengalpattu_sdh",
      "name": "Sub-District / Civil Hospital Chengalpattu ART Centre",
      "code": "TN-CHE-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_chengalpattu",
      "districtName": "Chengalpattu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_chengalpattu",
      "name": "Other ART Centre in Chengalpattu (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_chengalpattu",
      "districtName": "Chengalpattu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_chennai",
      "name": "Other ART Centre in Chennai (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_chennai",
      "districtName": "Chennai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_coimbatore_dh",
      "name": "District Hospital Coimbatore ART Centre",
      "code": "TN-COI-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_coimbatore",
      "districtName": "Coimbatore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_coimbatore_sdh",
      "name": "Sub-District / Civil Hospital Coimbatore ART Centre",
      "code": "TN-COI-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_coimbatore",
      "districtName": "Coimbatore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_coimbatore",
      "name": "Other ART Centre in Coimbatore (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_coimbatore",
      "districtName": "Coimbatore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_cuddalore_dh",
      "name": "District Hospital Cuddalore ART Centre",
      "code": "TN-CUD-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_cuddalore",
      "districtName": "Cuddalore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_cuddalore_sdh",
      "name": "Sub-District / Civil Hospital Cuddalore ART Centre",
      "code": "TN-CUD-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_cuddalore",
      "districtName": "Cuddalore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_cuddalore",
      "name": "Other ART Centre in Cuddalore (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_cuddalore",
      "districtName": "Cuddalore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_dharmapuri_dh",
      "name": "District Hospital Dharmapuri ART Centre",
      "code": "TN-DHA-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_dharmapuri",
      "districtName": "Dharmapuri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_dharmapuri_sdh",
      "name": "Sub-District / Civil Hospital Dharmapuri ART Centre",
      "code": "TN-DHA-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_dharmapuri",
      "districtName": "Dharmapuri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_dharmapuri",
      "name": "Other ART Centre in Dharmapuri (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_dharmapuri",
      "districtName": "Dharmapuri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_dindigul_dh",
      "name": "District Hospital Dindigul ART Centre",
      "code": "TN-DIN-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_dindigul",
      "districtName": "Dindigul",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_dindigul_sdh",
      "name": "Sub-District / Civil Hospital Dindigul ART Centre",
      "code": "TN-DIN-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_dindigul",
      "districtName": "Dindigul",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_dindigul",
      "name": "Other ART Centre in Dindigul (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_dindigul",
      "districtName": "Dindigul",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_erode_dh",
      "name": "District Hospital Erode ART Centre",
      "code": "TN-ERO-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_erode",
      "districtName": "Erode",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_erode_sdh",
      "name": "Sub-District / Civil Hospital Erode ART Centre",
      "code": "TN-ERO-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_erode",
      "districtName": "Erode",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_erode",
      "name": "Other ART Centre in Erode (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_erode",
      "districtName": "Erode",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_kallakurichi_dh",
      "name": "District Hospital Kallakurichi ART Centre",
      "code": "TN-KAL-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kallakurichi",
      "districtName": "Kallakurichi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_kallakurichi_sdh",
      "name": "Sub-District / Civil Hospital Kallakurichi ART Centre",
      "code": "TN-KAL-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kallakurichi",
      "districtName": "Kallakurichi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_kallakurichi",
      "name": "Other ART Centre in Kallakurichi (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kallakurichi",
      "districtName": "Kallakurichi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_kanchipuram_dh",
      "name": "District Hospital Kanchipuram ART Centre",
      "code": "TN-KAN-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kanchipuram",
      "districtName": "Kanchipuram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_kanchipuram_sdh",
      "name": "Sub-District / Civil Hospital Kanchipuram ART Centre",
      "code": "TN-KAN-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kanchipuram",
      "districtName": "Kanchipuram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_kanchipuram",
      "name": "Other ART Centre in Kanchipuram (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kanchipuram",
      "districtName": "Kanchipuram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_kanyakumari_dh",
      "name": "District Hospital Kanyakumari ART Centre",
      "code": "TN-KAN-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kanyakumari",
      "districtName": "Kanyakumari (Nagercoil)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_kanyakumari_sdh",
      "name": "Sub-District / Civil Hospital Kanyakumari ART Centre",
      "code": "TN-KAN-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kanyakumari",
      "districtName": "Kanyakumari (Nagercoil)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_kanyakumari",
      "name": "Other ART Centre in Kanyakumari (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_kanyakumari",
      "districtName": "Kanyakumari (Nagercoil)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_karur_dh",
      "name": "District Hospital Karur ART Centre",
      "code": "TN-KAR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_karur",
      "districtName": "Karur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_karur_sdh",
      "name": "Sub-District / Civil Hospital Karur ART Centre",
      "code": "TN-KAR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_karur",
      "districtName": "Karur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_karur",
      "name": "Other ART Centre in Karur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_karur",
      "districtName": "Karur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_krishnagiri_dh",
      "name": "District Hospital Krishnagiri ART Centre",
      "code": "TN-KRI-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_krishnagiri",
      "districtName": "Krishnagiri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_krishnagiri_sdh",
      "name": "Sub-District / Civil Hospital Krishnagiri ART Centre",
      "code": "TN-KRI-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_krishnagiri",
      "districtName": "Krishnagiri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_krishnagiri",
      "name": "Other ART Centre in Krishnagiri (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_krishnagiri",
      "districtName": "Krishnagiri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_madurai_dh",
      "name": "District Hospital Madurai ART Centre",
      "code": "TN-MAD-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_madurai",
      "districtName": "Madurai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_madurai_sdh",
      "name": "Sub-District / Civil Hospital Madurai ART Centre",
      "code": "TN-MAD-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_madurai",
      "districtName": "Madurai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_madurai",
      "name": "Other ART Centre in Madurai (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_madurai",
      "districtName": "Madurai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_mayiladuthurai_dh",
      "name": "District Hospital Mayiladuthurai ART Centre",
      "code": "TN-MAY-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_mayiladuthurai",
      "districtName": "Mayiladuthurai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_mayiladuthurai_sdh",
      "name": "Sub-District / Civil Hospital Mayiladuthurai ART Centre",
      "code": "TN-MAY-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_mayiladuthurai",
      "districtName": "Mayiladuthurai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_mayiladuthurai",
      "name": "Other ART Centre in Mayiladuthurai (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_mayiladuthurai",
      "districtName": "Mayiladuthurai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_nagapattinam_dh",
      "name": "District Hospital Nagapattinam ART Centre",
      "code": "TN-NAG-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_nagapattinam",
      "districtName": "Nagapattinam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_nagapattinam_sdh",
      "name": "Sub-District / Civil Hospital Nagapattinam ART Centre",
      "code": "TN-NAG-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_nagapattinam",
      "districtName": "Nagapattinam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_nagapattinam",
      "name": "Other ART Centre in Nagapattinam (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_nagapattinam",
      "districtName": "Nagapattinam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_namakkal_dh",
      "name": "District Hospital Namakkal ART Centre",
      "code": "TN-NAM-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_namakkal",
      "districtName": "Namakkal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_namakkal_sdh",
      "name": "Sub-District / Civil Hospital Namakkal ART Centre",
      "code": "TN-NAM-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_namakkal",
      "districtName": "Namakkal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_namakkal",
      "name": "Other ART Centre in Namakkal (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_namakkal",
      "districtName": "Namakkal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_nilgiris_dh",
      "name": "District Hospital Nilgiris ART Centre",
      "code": "TN-NIL-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_nilgiris",
      "districtName": "Nilgiris (Udhagamandalam)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_nilgiris_sdh",
      "name": "Sub-District / Civil Hospital Nilgiris ART Centre",
      "code": "TN-NIL-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_nilgiris",
      "districtName": "Nilgiris (Udhagamandalam)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_nilgiris",
      "name": "Other ART Centre in Nilgiris (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_nilgiris",
      "districtName": "Nilgiris (Udhagamandalam)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_perambalur_dh",
      "name": "District Hospital Perambalur ART Centre",
      "code": "TN-PER-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_perambalur",
      "districtName": "Perambalur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_perambalur_sdh",
      "name": "Sub-District / Civil Hospital Perambalur ART Centre",
      "code": "TN-PER-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_perambalur",
      "districtName": "Perambalur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_perambalur",
      "name": "Other ART Centre in Perambalur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_perambalur",
      "districtName": "Perambalur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_pudukkottai_dh",
      "name": "District Hospital Pudukkottai ART Centre",
      "code": "TN-PUD-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_pudukkottai",
      "districtName": "Pudukkottai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_pudukkottai_sdh",
      "name": "Sub-District / Civil Hospital Pudukkottai ART Centre",
      "code": "TN-PUD-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_pudukkottai",
      "districtName": "Pudukkottai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_pudukkottai",
      "name": "Other ART Centre in Pudukkottai (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_pudukkottai",
      "districtName": "Pudukkottai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_ramanathapuram_dh",
      "name": "District Hospital Ramanathapuram ART Centre",
      "code": "TN-RAM-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ramanathapuram",
      "districtName": "Ramanathapuram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_ramanathapuram_sdh",
      "name": "Sub-District / Civil Hospital Ramanathapuram ART Centre",
      "code": "TN-RAM-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ramanathapuram",
      "districtName": "Ramanathapuram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_ramanathapuram",
      "name": "Other ART Centre in Ramanathapuram (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ramanathapuram",
      "districtName": "Ramanathapuram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_ranipet_dh",
      "name": "District Hospital Ranipet ART Centre",
      "code": "TN-RAN-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ranipet",
      "districtName": "Ranipet",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_ranipet_sdh",
      "name": "Sub-District / Civil Hospital Ranipet ART Centre",
      "code": "TN-RAN-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ranipet",
      "districtName": "Ranipet",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_ranipet",
      "name": "Other ART Centre in Ranipet (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_ranipet",
      "districtName": "Ranipet",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_salem_dh",
      "name": "District Hospital Salem ART Centre",
      "code": "TN-SAL-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_salem",
      "districtName": "Salem",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_salem_sdh",
      "name": "Sub-District / Civil Hospital Salem ART Centre",
      "code": "TN-SAL-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_salem",
      "districtName": "Salem",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_salem",
      "name": "Other ART Centre in Salem (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_salem",
      "districtName": "Salem",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_sivaganga_dh",
      "name": "District Hospital Sivaganga ART Centre",
      "code": "TN-SIV-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_sivaganga",
      "districtName": "Sivaganga",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_sivaganga_sdh",
      "name": "Sub-District / Civil Hospital Sivaganga ART Centre",
      "code": "TN-SIV-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_sivaganga",
      "districtName": "Sivaganga",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_sivaganga",
      "name": "Other ART Centre in Sivaganga (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_sivaganga",
      "districtName": "Sivaganga",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_tenkasi_dh",
      "name": "District Hospital Tenkasi ART Centre",
      "code": "TN-TEN-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tenkasi",
      "districtName": "Tenkasi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_tenkasi_sdh",
      "name": "Sub-District / Civil Hospital Tenkasi ART Centre",
      "code": "TN-TEN-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tenkasi",
      "districtName": "Tenkasi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_tenkasi",
      "name": "Other ART Centre in Tenkasi (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tenkasi",
      "districtName": "Tenkasi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_thanjavur_dh",
      "name": "District Hospital Thanjavur ART Centre",
      "code": "TN-THA-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_thanjavur",
      "districtName": "Thanjavur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_thanjavur_sdh",
      "name": "Sub-District / Civil Hospital Thanjavur ART Centre",
      "code": "TN-THA-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_thanjavur",
      "districtName": "Thanjavur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_thanjavur",
      "name": "Other ART Centre in Thanjavur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_thanjavur",
      "districtName": "Thanjavur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_theni_dh",
      "name": "District Hospital Theni ART Centre",
      "code": "TN-THE-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_theni",
      "districtName": "Theni",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_theni_sdh",
      "name": "Sub-District / Civil Hospital Theni ART Centre",
      "code": "TN-THE-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_theni",
      "districtName": "Theni",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_theni",
      "name": "Other ART Centre in Theni (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_theni",
      "districtName": "Theni",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_thoothukudi_dh",
      "name": "District Hospital Thoothukudi ART Centre",
      "code": "TN-THO-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_thoothukudi",
      "districtName": "Thoothukudi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_thoothukudi_sdh",
      "name": "Sub-District / Civil Hospital Thoothukudi ART Centre",
      "code": "TN-THO-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_thoothukudi",
      "districtName": "Thoothukudi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_thoothukudi",
      "name": "Other ART Centre in Thoothukudi (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_thoothukudi",
      "districtName": "Thoothukudi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tiruchirappalli_dh",
      "name": "District Hospital Tiruchirappalli ART Centre",
      "code": "TN-TIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tiruchirappalli",
      "districtName": "Tiruchirappalli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tiruchirappalli_sdh",
      "name": "Sub-District / Civil Hospital Tiruchirappalli ART Centre",
      "code": "TN-TIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tiruchirappalli",
      "districtName": "Tiruchirappalli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tiruchirappalli",
      "name": "Other ART Centre in Tiruchirappalli (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tiruchirappalli",
      "districtName": "Tiruchirappalli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_tirunelveli_dh",
      "name": "District Hospital Tirunelveli ART Centre",
      "code": "TN-TIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tirunelveli",
      "districtName": "Tirunelveli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_tirunelveli_sdh",
      "name": "Sub-District / Civil Hospital Tirunelveli ART Centre",
      "code": "TN-TIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tirunelveli",
      "districtName": "Tirunelveli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_tirunelveli",
      "name": "Other ART Centre in Tirunelveli (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tirunelveli",
      "districtName": "Tirunelveli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_tirupathur_dh",
      "name": "District Hospital Tirupathur ART Centre",
      "code": "TN-TIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tirupathur",
      "districtName": "Tirupathur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_tirupathur_sdh",
      "name": "Sub-District / Civil Hospital Tirupathur ART Centre",
      "code": "TN-TIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tirupathur",
      "districtName": "Tirupathur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_tirupathur",
      "name": "Other ART Centre in Tirupathur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tirupathur",
      "districtName": "Tirupathur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruppur_dh",
      "name": "District Hospital Tiruppur ART Centre",
      "code": "TN-TIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruppur",
      "districtName": "Tiruppur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruppur_sdh",
      "name": "Sub-District / Civil Hospital Tiruppur ART Centre",
      "code": "TN-TIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruppur",
      "districtName": "Tiruppur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_tiruppur",
      "name": "Other ART Centre in Tiruppur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruppur",
      "districtName": "Tiruppur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruvallur_dh",
      "name": "District Hospital Tiruvallur ART Centre",
      "code": "TN-TIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvallur",
      "districtName": "Tiruvallur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruvallur_sdh",
      "name": "Sub-District / Civil Hospital Tiruvallur ART Centre",
      "code": "TN-TIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvallur",
      "districtName": "Tiruvallur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_tiruvallur",
      "name": "Other ART Centre in Tiruvallur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvallur",
      "districtName": "Tiruvallur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruvannamalai_dh",
      "name": "District Hospital Tiruvannamalai ART Centre",
      "code": "TN-TIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvannamalai",
      "districtName": "Tiruvannamalai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruvannamalai_sdh",
      "name": "Sub-District / Civil Hospital Tiruvannamalai ART Centre",
      "code": "TN-TIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvannamalai",
      "districtName": "Tiruvannamalai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_tiruvannamalai",
      "name": "Other ART Centre in Tiruvannamalai (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvannamalai",
      "districtName": "Tiruvannamalai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruvarur_dh",
      "name": "District Hospital Tiruvarur ART Centre",
      "code": "TN-TIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvarur",
      "districtName": "Tiruvarur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_tiruvarur_sdh",
      "name": "Sub-District / Civil Hospital Tiruvarur ART Centre",
      "code": "TN-TIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvarur",
      "districtName": "Tiruvarur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_tiruvarur",
      "name": "Other ART Centre in Tiruvarur (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_tiruvarur",
      "districtName": "Tiruvarur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_vellore_dh",
      "name": "District Hospital Vellore ART Centre",
      "code": "TN-VEL-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_vellore",
      "districtName": "Vellore",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_vellore_sdh",
      "name": "Sub-District / Civil Hospital Vellore ART Centre",
      "code": "TN-VEL-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_vellore",
      "districtName": "Vellore",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_vellore",
      "name": "Other ART Centre in Vellore (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_vellore",
      "districtName": "Vellore",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_viluppuram_dh",
      "name": "District Hospital Viluppuram ART Centre",
      "code": "TN-VIL-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_viluppuram",
      "districtName": "Viluppuram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_viluppuram_sdh",
      "name": "Sub-District / Civil Hospital Viluppuram ART Centre",
      "code": "TN-VIL-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_viluppuram",
      "districtName": "Viluppuram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_viluppuram",
      "name": "Other ART Centre in Viluppuram (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_viluppuram",
      "districtName": "Viluppuram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tn_virudhunagar_dh",
      "name": "District Hospital Virudhunagar ART Centre",
      "code": "TN-VIR-01",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_virudhunagar",
      "districtName": "Virudhunagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tn_virudhunagar_sdh",
      "name": "Sub-District / Civil Hospital Virudhunagar ART Centre",
      "code": "TN-VIR-02",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_virudhunagar",
      "districtName": "Virudhunagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tn_virudhunagar",
      "name": "Other ART Centre in Virudhunagar (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_tn_virudhunagar",
      "districtName": "Virudhunagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_tn",
      "name": "Other ART Centre in Tamil Nadu (Please specify)",
      "stateId": "state_tn",
      "stateName": "Tamil Nadu",
      "districtId": "dist_other_state_tn",
      "districtName": "Other District in Tamil Nadu",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ts_adilabad_dh",
      "name": "District Hospital Adilabad ART Centre",
      "code": "TS-ADI-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_adilabad",
      "districtName": "Adilabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_adilabad_sdh",
      "name": "Sub-District / Civil Hospital Adilabad ART Centre",
      "code": "TS-ADI-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_adilabad",
      "districtName": "Adilabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_adilabad",
      "name": "Other ART Centre in Adilabad (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_adilabad",
      "districtName": "Adilabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_bhadradri_kothagudem_dh",
      "name": "District Hospital Bhadradri Kothagudem ART Centre",
      "code": "TS-BHA-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_bhadradri_kothagudem",
      "districtName": "Bhadradri Kothagudem",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_bhadradri_kothagudem_sdh",
      "name": "Sub-District / Civil Hospital Bhadradri Kothagudem ART Centre",
      "code": "TS-BHA-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_bhadradri_kothagudem",
      "districtName": "Bhadradri Kothagudem",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_bhadradri_kothagudem",
      "name": "Other ART Centre in Bhadradri Kothagudem (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_bhadradri_kothagudem",
      "districtName": "Bhadradri Kothagudem",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_hanumakonda_dh",
      "name": "District Hospital Hanumakonda ART Centre",
      "code": "TS-HAN-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_hanumakonda",
      "districtName": "Hanumakonda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_hanumakonda_sdh",
      "name": "Sub-District / Civil Hospital Hanumakonda ART Centre",
      "code": "TS-HAN-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_hanumakonda",
      "districtName": "Hanumakonda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_hanumakonda",
      "name": "Other ART Centre in Hanumakonda (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_hanumakonda",
      "districtName": "Hanumakonda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_hyderabad",
      "name": "Other ART Centre in Hyderabad (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_hyderabad",
      "districtName": "Hyderabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_jagtial_dh",
      "name": "District Hospital Jagtial ART Centre",
      "code": "TS-JAG-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jagtial",
      "districtName": "Jagtial",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_jagtial_sdh",
      "name": "Sub-District / Civil Hospital Jagtial ART Centre",
      "code": "TS-JAG-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jagtial",
      "districtName": "Jagtial",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_jagtial",
      "name": "Other ART Centre in Jagtial (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jagtial",
      "districtName": "Jagtial",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_jangaon_dh",
      "name": "District Hospital Jangaon ART Centre",
      "code": "TS-JAN-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jangaon",
      "districtName": "Jangaon",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_jangaon_sdh",
      "name": "Sub-District / Civil Hospital Jangaon ART Centre",
      "code": "TS-JAN-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jangaon",
      "districtName": "Jangaon",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_jangaon",
      "name": "Other ART Centre in Jangaon (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jangaon",
      "districtName": "Jangaon",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_jayashankar_bhupalpally_dh",
      "name": "District Hospital Jayashankar Bhupalpally ART Centre",
      "code": "TS-JAY-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jayashankar_bhupalpally",
      "districtName": "Jayashankar Bhupalpally",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_jayashankar_bhupalpally_sdh",
      "name": "Sub-District / Civil Hospital Jayashankar Bhupalpally ART Centre",
      "code": "TS-JAY-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jayashankar_bhupalpally",
      "districtName": "Jayashankar Bhupalpally",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_jayashankar_bhupalpally",
      "name": "Other ART Centre in Jayashankar Bhupalpally (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jayashankar_bhupalpally",
      "districtName": "Jayashankar Bhupalpally",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_jogulamba_gadwal_dh",
      "name": "District Hospital Jogulamba Gadwal ART Centre",
      "code": "TS-JOG-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jogulamba_gadwal",
      "districtName": "Jogulamba Gadwal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_jogulamba_gadwal_sdh",
      "name": "Sub-District / Civil Hospital Jogulamba Gadwal ART Centre",
      "code": "TS-JOG-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jogulamba_gadwal",
      "districtName": "Jogulamba Gadwal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_jogulamba_gadwal",
      "name": "Other ART Centre in Jogulamba Gadwal (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_jogulamba_gadwal",
      "districtName": "Jogulamba Gadwal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_kamareddy_dh",
      "name": "District Hospital Kamareddy ART Centre",
      "code": "TS-KAM-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_kamareddy",
      "districtName": "Kamareddy",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_kamareddy_sdh",
      "name": "Sub-District / Civil Hospital Kamareddy ART Centre",
      "code": "TS-KAM-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_kamareddy",
      "districtName": "Kamareddy",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_kamareddy",
      "name": "Other ART Centre in Kamareddy (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_kamareddy",
      "districtName": "Kamareddy",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_karimnagar_dh",
      "name": "District Hospital Karimnagar ART Centre",
      "code": "TS-KAR-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_karimnagar",
      "districtName": "Karimnagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_karimnagar_sdh",
      "name": "Sub-District / Civil Hospital Karimnagar ART Centre",
      "code": "TS-KAR-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_karimnagar",
      "districtName": "Karimnagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_karimnagar",
      "name": "Other ART Centre in Karimnagar (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_karimnagar",
      "districtName": "Karimnagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_khammam_dh",
      "name": "District Hospital Khammam ART Centre",
      "code": "TS-KHA-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_khammam",
      "districtName": "Khammam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_khammam_sdh",
      "name": "Sub-District / Civil Hospital Khammam ART Centre",
      "code": "TS-KHA-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_khammam",
      "districtName": "Khammam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_khammam",
      "name": "Other ART Centre in Khammam (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_khammam",
      "districtName": "Khammam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_kumuram_bheem_asifabad_dh",
      "name": "District Hospital Kumuram Bheem Asifabad ART Centre",
      "code": "TS-KUM-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_kumuram_bheem_asifabad",
      "districtName": "Kumuram Bheem Asifabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_kumuram_bheem_asifabad_sdh",
      "name": "Sub-District / Civil Hospital Kumuram Bheem Asifabad ART Centre",
      "code": "TS-KUM-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_kumuram_bheem_asifabad",
      "districtName": "Kumuram Bheem Asifabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_kumuram_bheem_asifabad",
      "name": "Other ART Centre in Kumuram Bheem Asifabad (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_kumuram_bheem_asifabad",
      "districtName": "Kumuram Bheem Asifabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_mahabubabad_dh",
      "name": "District Hospital Mahabubabad ART Centre",
      "code": "TS-MAH-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mahabubabad",
      "districtName": "Mahabubabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_mahabubabad_sdh",
      "name": "Sub-District / Civil Hospital Mahabubabad ART Centre",
      "code": "TS-MAH-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mahabubabad",
      "districtName": "Mahabubabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_mahabubabad",
      "name": "Other ART Centre in Mahabubabad (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mahabubabad",
      "districtName": "Mahabubabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_mahabubnagar_dh",
      "name": "District Hospital Mahabubnagar ART Centre",
      "code": "TS-MAH-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mahabubnagar",
      "districtName": "Mahabubnagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_mahabubnagar_sdh",
      "name": "Sub-District / Civil Hospital Mahabubnagar ART Centre",
      "code": "TS-MAH-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mahabubnagar",
      "districtName": "Mahabubnagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_mahabubnagar",
      "name": "Other ART Centre in Mahabubnagar (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mahabubnagar",
      "districtName": "Mahabubnagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_mancherial_dh",
      "name": "District Hospital Mancherial ART Centre",
      "code": "TS-MAN-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mancherial",
      "districtName": "Mancherial",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_mancherial_sdh",
      "name": "Sub-District / Civil Hospital Mancherial ART Centre",
      "code": "TS-MAN-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mancherial",
      "districtName": "Mancherial",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_mancherial",
      "name": "Other ART Centre in Mancherial (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mancherial",
      "districtName": "Mancherial",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_medak_dh",
      "name": "District Hospital Medak ART Centre",
      "code": "TS-MED-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_medak",
      "districtName": "Medak",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_medak_sdh",
      "name": "Sub-District / Civil Hospital Medak ART Centre",
      "code": "TS-MED-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_medak",
      "districtName": "Medak",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_medak",
      "name": "Other ART Centre in Medak (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_medak",
      "districtName": "Medak",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_medchal_malkajgiri_dh",
      "name": "District Hospital Medchal-Malkajgiri ART Centre",
      "code": "TS-MED-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_medchal_malkajgiri",
      "districtName": "Medchal-Malkajgiri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_medchal_malkajgiri_sdh",
      "name": "Sub-District / Civil Hospital Medchal-Malkajgiri ART Centre",
      "code": "TS-MED-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_medchal_malkajgiri",
      "districtName": "Medchal-Malkajgiri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_medchal_malkajgiri",
      "name": "Other ART Centre in Medchal-Malkajgiri (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_medchal_malkajgiri",
      "districtName": "Medchal-Malkajgiri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_mulugu_dh",
      "name": "District Hospital Mulugu ART Centre",
      "code": "TS-MUL-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mulugu",
      "districtName": "Mulugu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_mulugu_sdh",
      "name": "Sub-District / Civil Hospital Mulugu ART Centre",
      "code": "TS-MUL-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mulugu",
      "districtName": "Mulugu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_mulugu",
      "name": "Other ART Centre in Mulugu (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_mulugu",
      "districtName": "Mulugu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_nagarkurnool_dh",
      "name": "District Hospital Nagarkurnool ART Centre",
      "code": "TS-NAG-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nagarkurnool",
      "districtName": "Nagarkurnool",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_nagarkurnool_sdh",
      "name": "Sub-District / Civil Hospital Nagarkurnool ART Centre",
      "code": "TS-NAG-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nagarkurnool",
      "districtName": "Nagarkurnool",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_nagarkurnool",
      "name": "Other ART Centre in Nagarkurnool (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nagarkurnool",
      "districtName": "Nagarkurnool",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_nalgonda_dh",
      "name": "District Hospital Nalgonda ART Centre",
      "code": "TS-NAL-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nalgonda",
      "districtName": "Nalgonda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_nalgonda_sdh",
      "name": "Sub-District / Civil Hospital Nalgonda ART Centre",
      "code": "TS-NAL-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nalgonda",
      "districtName": "Nalgonda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_nalgonda",
      "name": "Other ART Centre in Nalgonda (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nalgonda",
      "districtName": "Nalgonda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_narayanpet_dh",
      "name": "District Hospital Narayanpet ART Centre",
      "code": "TS-NAR-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_narayanpet",
      "districtName": "Narayanpet",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_narayanpet_sdh",
      "name": "Sub-District / Civil Hospital Narayanpet ART Centre",
      "code": "TS-NAR-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_narayanpet",
      "districtName": "Narayanpet",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_narayanpet",
      "name": "Other ART Centre in Narayanpet (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_narayanpet",
      "districtName": "Narayanpet",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_nirmal_dh",
      "name": "District Hospital Nirmal ART Centre",
      "code": "TS-NIR-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nirmal",
      "districtName": "Nirmal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_nirmal_sdh",
      "name": "Sub-District / Civil Hospital Nirmal ART Centre",
      "code": "TS-NIR-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nirmal",
      "districtName": "Nirmal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_nirmal",
      "name": "Other ART Centre in Nirmal (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nirmal",
      "districtName": "Nirmal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_nizamabad_dh",
      "name": "District Hospital Nizamabad ART Centre",
      "code": "TS-NIZ-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nizamabad",
      "districtName": "Nizamabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_nizamabad_sdh",
      "name": "Sub-District / Civil Hospital Nizamabad ART Centre",
      "code": "TS-NIZ-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nizamabad",
      "districtName": "Nizamabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_nizamabad",
      "name": "Other ART Centre in Nizamabad (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_nizamabad",
      "districtName": "Nizamabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_peddapalli_dh",
      "name": "District Hospital Peddapalli ART Centre",
      "code": "TS-PED-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_peddapalli",
      "districtName": "Peddapalli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_peddapalli_sdh",
      "name": "Sub-District / Civil Hospital Peddapalli ART Centre",
      "code": "TS-PED-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_peddapalli",
      "districtName": "Peddapalli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_peddapalli",
      "name": "Other ART Centre in Peddapalli (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_peddapalli",
      "districtName": "Peddapalli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_rajanna_sircilla_dh",
      "name": "District Hospital Rajanna Sircilla ART Centre",
      "code": "TS-RAJ-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_rajanna_sircilla",
      "districtName": "Rajanna Sircilla",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_rajanna_sircilla_sdh",
      "name": "Sub-District / Civil Hospital Rajanna Sircilla ART Centre",
      "code": "TS-RAJ-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_rajanna_sircilla",
      "districtName": "Rajanna Sircilla",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_rajanna_sircilla",
      "name": "Other ART Centre in Rajanna Sircilla (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_rajanna_sircilla",
      "districtName": "Rajanna Sircilla",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_rangareddy_dh",
      "name": "District Hospital Ranga Reddy ART Centre",
      "code": "TS-RAN-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_rangareddy",
      "districtName": "Ranga Reddy",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_rangareddy_sdh",
      "name": "Sub-District / Civil Hospital Ranga Reddy ART Centre",
      "code": "TS-RAN-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_rangareddy",
      "districtName": "Ranga Reddy",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_rangareddy",
      "name": "Other ART Centre in Ranga Reddy (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_rangareddy",
      "districtName": "Ranga Reddy",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_sangareddy_dh",
      "name": "District Hospital Sangareddy ART Centre",
      "code": "TS-SAN-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_sangareddy",
      "districtName": "Sangareddy",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_sangareddy_sdh",
      "name": "Sub-District / Civil Hospital Sangareddy ART Centre",
      "code": "TS-SAN-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_sangareddy",
      "districtName": "Sangareddy",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_sangareddy",
      "name": "Other ART Centre in Sangareddy (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_sangareddy",
      "districtName": "Sangareddy",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_siddipet_dh",
      "name": "District Hospital Siddipet ART Centre",
      "code": "TS-SID-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_siddipet",
      "districtName": "Siddipet",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_siddipet_sdh",
      "name": "Sub-District / Civil Hospital Siddipet ART Centre",
      "code": "TS-SID-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_siddipet",
      "districtName": "Siddipet",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_siddipet",
      "name": "Other ART Centre in Siddipet (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_siddipet",
      "districtName": "Siddipet",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_suryapet_dh",
      "name": "District Hospital Suryapet ART Centre",
      "code": "TS-SUR-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_suryapet",
      "districtName": "Suryapet",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_suryapet_sdh",
      "name": "Sub-District / Civil Hospital Suryapet ART Centre",
      "code": "TS-SUR-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_suryapet",
      "districtName": "Suryapet",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_suryapet",
      "name": "Other ART Centre in Suryapet (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_suryapet",
      "districtName": "Suryapet",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_vikarabad_dh",
      "name": "District Hospital Vikarabad ART Centre",
      "code": "TS-VIK-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_vikarabad",
      "districtName": "Vikarabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_vikarabad_sdh",
      "name": "Sub-District / Civil Hospital Vikarabad ART Centre",
      "code": "TS-VIK-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_vikarabad",
      "districtName": "Vikarabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_vikarabad",
      "name": "Other ART Centre in Vikarabad (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_vikarabad",
      "districtName": "Vikarabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_wanaparthy_dh",
      "name": "District Hospital Wanaparthy ART Centre",
      "code": "TS-WAN-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_wanaparthy",
      "districtName": "Wanaparthy",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_wanaparthy_sdh",
      "name": "Sub-District / Civil Hospital Wanaparthy ART Centre",
      "code": "TS-WAN-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_wanaparthy",
      "districtName": "Wanaparthy",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_wanaparthy",
      "name": "Other ART Centre in Wanaparthy (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_wanaparthy",
      "districtName": "Wanaparthy",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_warangal_dh",
      "name": "District Hospital Warangal ART Centre",
      "code": "TS-WAR-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_warangal",
      "districtName": "Warangal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_warangal_sdh",
      "name": "Sub-District / Civil Hospital Warangal ART Centre",
      "code": "TS-WAR-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_warangal",
      "districtName": "Warangal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_warangal",
      "name": "Other ART Centre in Warangal (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_warangal",
      "districtName": "Warangal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_ts_yadadri_bhuvanagiri_dh",
      "name": "District Hospital Yadadri Bhuvanagiri ART Centre",
      "code": "TS-YAD-01",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_yadadri_bhuvanagiri",
      "districtName": "Yadadri Bhuvanagiri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ts_yadadri_bhuvanagiri_sdh",
      "name": "Sub-District / Civil Hospital Yadadri Bhuvanagiri ART Centre",
      "code": "TS-YAD-02",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_yadadri_bhuvanagiri",
      "districtName": "Yadadri Bhuvanagiri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ts_yadadri_bhuvanagiri",
      "name": "Other ART Centre in Yadadri Bhuvanagiri (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_ts_yadadri_bhuvanagiri",
      "districtName": "Yadadri Bhuvanagiri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ts",
      "name": "Other ART Centre in Telangana (Please specify)",
      "stateId": "state_ts",
      "stateName": "Telangana",
      "districtId": "dist_other_state_ts",
      "districtName": "Other District in Telangana",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_tr_dhalai_dh",
      "name": "District Hospital Dhalai ART Centre",
      "code": "TR-DHA-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_dhalai",
      "districtName": "Dhalai (Ambassa)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_dhalai_sdh",
      "name": "Sub-District / Civil Hospital Dhalai ART Centre",
      "code": "TR-DHA-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_dhalai",
      "districtName": "Dhalai (Ambassa)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_dhalai",
      "name": "Other ART Centre in Dhalai (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_dhalai",
      "districtName": "Dhalai (Ambassa)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tr_gomati_dh",
      "name": "District Hospital Gomati ART Centre",
      "code": "TR-GOM-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_gomati",
      "districtName": "Gomati (Udaipur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_gomati_sdh",
      "name": "Sub-District / Civil Hospital Gomati ART Centre",
      "code": "TR-GOM-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_gomati",
      "districtName": "Gomati (Udaipur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_gomati",
      "name": "Other ART Centre in Gomati (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_gomati",
      "districtName": "Gomati (Udaipur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tr_khowai_dh",
      "name": "District Hospital Khowai ART Centre",
      "code": "TR-KHO-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_khowai",
      "districtName": "Khowai",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_khowai_sdh",
      "name": "Sub-District / Civil Hospital Khowai ART Centre",
      "code": "TR-KHO-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_khowai",
      "districtName": "Khowai",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_khowai",
      "name": "Other ART Centre in Khowai (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_khowai",
      "districtName": "Khowai",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tr_north_tripura_dh",
      "name": "District Hospital North Tripura ART Centre",
      "code": "TR-NOR-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_north_tripura",
      "districtName": "North Tripura (Dharmanagar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_north_tripura_sdh",
      "name": "Sub-District / Civil Hospital North Tripura ART Centre",
      "code": "TR-NOR-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_north_tripura",
      "districtName": "North Tripura (Dharmanagar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_north_tripura",
      "name": "Other ART Centre in North Tripura (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_north_tripura",
      "districtName": "North Tripura (Dharmanagar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tr_sepahijala_dh",
      "name": "District Hospital Sepahijala ART Centre",
      "code": "TR-SEP-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_sepahijala",
      "districtName": "Sepahijala (Bishramganj)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_sepahijala_sdh",
      "name": "Sub-District / Civil Hospital Sepahijala ART Centre",
      "code": "TR-SEP-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_sepahijala",
      "districtName": "Sepahijala (Bishramganj)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_sepahijala",
      "name": "Other ART Centre in Sepahijala (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_sepahijala",
      "districtName": "Sepahijala (Bishramganj)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tr_south_tripura_dh",
      "name": "District Hospital South Tripura ART Centre",
      "code": "TR-SOU-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_south_tripura",
      "districtName": "South Tripura (Belonia)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_south_tripura_sdh",
      "name": "Sub-District / Civil Hospital South Tripura ART Centre",
      "code": "TR-SOU-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_south_tripura",
      "districtName": "South Tripura (Belonia)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_south_tripura",
      "name": "Other ART Centre in South Tripura (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_south_tripura",
      "districtName": "South Tripura (Belonia)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tr_unakoti_dh",
      "name": "District Hospital Unakoti ART Centre",
      "code": "TR-UNA-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_unakoti",
      "districtName": "Unakoti (Kailashahar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_unakoti_sdh",
      "name": "Sub-District / Civil Hospital Unakoti ART Centre",
      "code": "TR-UNA-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_unakoti",
      "districtName": "Unakoti (Kailashahar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_unakoti",
      "name": "Other ART Centre in Unakoti (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_unakoti",
      "districtName": "Unakoti (Kailashahar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_tr_west_tripura_dh",
      "name": "District Hospital West Tripura ART Centre",
      "code": "TR-WES-01",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_west_tripura",
      "districtName": "West Tripura (Agartala)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_tr_west_tripura_sdh",
      "name": "Sub-District / Civil Hospital West Tripura ART Centre",
      "code": "TR-WES-02",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_west_tripura",
      "districtName": "West Tripura (Agartala)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_tr_west_tripura",
      "name": "Other ART Centre in West Tripura (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_tr_west_tripura",
      "districtName": "West Tripura (Agartala)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_tr",
      "name": "Other ART Centre in Tripura (Please specify)",
      "stateId": "state_tr",
      "stateName": "Tripura",
      "districtId": "dist_other_state_tr",
      "districtName": "Other District in Tripura",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_agra_dh",
      "name": "District Hospital Agra ART Centre",
      "code": "UP-AGR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_agra",
      "districtName": "Agra",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_agra_sdh",
      "name": "Sub-District / Civil Hospital Agra ART Centre",
      "code": "UP-AGR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_agra",
      "districtName": "Agra",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_agra",
      "name": "Other ART Centre in Agra (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_agra",
      "districtName": "Agra",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_aligarh_dh",
      "name": "District Hospital Aligarh ART Centre",
      "code": "UP-ALI-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_aligarh",
      "districtName": "Aligarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_aligarh_sdh",
      "name": "Sub-District / Civil Hospital Aligarh ART Centre",
      "code": "UP-ALI-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_aligarh",
      "districtName": "Aligarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_aligarh",
      "name": "Other ART Centre in Aligarh (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_aligarh",
      "districtName": "Aligarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_ambedkar_nagar_dh",
      "name": "District Hospital Ambedkar Nagar ART Centre",
      "code": "UP-AMB-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ambedkar_nagar",
      "districtName": "Ambedkar Nagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_ambedkar_nagar_sdh",
      "name": "Sub-District / Civil Hospital Ambedkar Nagar ART Centre",
      "code": "UP-AMB-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ambedkar_nagar",
      "districtName": "Ambedkar Nagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_ambedkar_nagar",
      "name": "Other ART Centre in Ambedkar Nagar (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ambedkar_nagar",
      "districtName": "Ambedkar Nagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_amethi_dh",
      "name": "District Hospital Amethi ART Centre",
      "code": "UP-AME-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_amethi",
      "districtName": "Amethi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_amethi_sdh",
      "name": "Sub-District / Civil Hospital Amethi ART Centre",
      "code": "UP-AME-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_amethi",
      "districtName": "Amethi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_amethi",
      "name": "Other ART Centre in Amethi (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_amethi",
      "districtName": "Amethi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_amroha_dh",
      "name": "District Hospital Amroha ART Centre",
      "code": "UP-AMR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_amroha",
      "districtName": "Amroha",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_amroha_sdh",
      "name": "Sub-District / Civil Hospital Amroha ART Centre",
      "code": "UP-AMR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_amroha",
      "districtName": "Amroha",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_amroha",
      "name": "Other ART Centre in Amroha (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_amroha",
      "districtName": "Amroha",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_auraiya_dh",
      "name": "District Hospital Auraiya ART Centre",
      "code": "UP-AUR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_auraiya",
      "districtName": "Auraiya",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_auraiya_sdh",
      "name": "Sub-District / Civil Hospital Auraiya ART Centre",
      "code": "UP-AUR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_auraiya",
      "districtName": "Auraiya",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_auraiya",
      "name": "Other ART Centre in Auraiya (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_auraiya",
      "districtName": "Auraiya",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_ayodhya_dh",
      "name": "District Hospital Ayodhya ART Centre",
      "code": "UP-AYO-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ayodhya",
      "districtName": "Ayodhya (Faizabad)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_ayodhya_sdh",
      "name": "Sub-District / Civil Hospital Ayodhya ART Centre",
      "code": "UP-AYO-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ayodhya",
      "districtName": "Ayodhya (Faizabad)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_ayodhya",
      "name": "Other ART Centre in Ayodhya (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ayodhya",
      "districtName": "Ayodhya (Faizabad)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_azamgarh_dh",
      "name": "District Hospital Azamgarh ART Centre",
      "code": "UP-AZA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_azamgarh",
      "districtName": "Azamgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_azamgarh_sdh",
      "name": "Sub-District / Civil Hospital Azamgarh ART Centre",
      "code": "UP-AZA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_azamgarh",
      "districtName": "Azamgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_azamgarh",
      "name": "Other ART Centre in Azamgarh (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_azamgarh",
      "districtName": "Azamgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_baghpat_dh",
      "name": "District Hospital Baghpat ART Centre",
      "code": "UP-BAG-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_baghpat",
      "districtName": "Baghpat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_baghpat_sdh",
      "name": "Sub-District / Civil Hospital Baghpat ART Centre",
      "code": "UP-BAG-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_baghpat",
      "districtName": "Baghpat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_baghpat",
      "name": "Other ART Centre in Baghpat (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_baghpat",
      "districtName": "Baghpat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_bahraich_dh",
      "name": "District Hospital Bahraich ART Centre",
      "code": "UP-BAH-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bahraich",
      "districtName": "Bahraich",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_bahraich_sdh",
      "name": "Sub-District / Civil Hospital Bahraich ART Centre",
      "code": "UP-BAH-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bahraich",
      "districtName": "Bahraich",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_bahraich",
      "name": "Other ART Centre in Bahraich (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bahraich",
      "districtName": "Bahraich",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_ballia_dh",
      "name": "District Hospital Ballia ART Centre",
      "code": "UP-BAL-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ballia",
      "districtName": "Ballia",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_ballia_sdh",
      "name": "Sub-District / Civil Hospital Ballia ART Centre",
      "code": "UP-BAL-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ballia",
      "districtName": "Ballia",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_ballia",
      "name": "Other ART Centre in Ballia (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ballia",
      "districtName": "Ballia",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_balrampur_dh",
      "name": "District Hospital Balrampur ART Centre",
      "code": "UP-BAL-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_balrampur",
      "districtName": "Balrampur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_balrampur_sdh",
      "name": "Sub-District / Civil Hospital Balrampur ART Centre",
      "code": "UP-BAL-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_balrampur",
      "districtName": "Balrampur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_balrampur",
      "name": "Other ART Centre in Balrampur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_balrampur",
      "districtName": "Balrampur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_banda_dh",
      "name": "District Hospital Banda ART Centre",
      "code": "UP-BAN-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_banda",
      "districtName": "Banda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_banda_sdh",
      "name": "Sub-District / Civil Hospital Banda ART Centre",
      "code": "UP-BAN-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_banda",
      "districtName": "Banda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_banda",
      "name": "Other ART Centre in Banda (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_banda",
      "districtName": "Banda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_barabanki_dh",
      "name": "District Hospital Barabanki ART Centre",
      "code": "UP-BAR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_barabanki",
      "districtName": "Barabanki",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_barabanki_sdh",
      "name": "Sub-District / Civil Hospital Barabanki ART Centre",
      "code": "UP-BAR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_barabanki",
      "districtName": "Barabanki",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_barabanki",
      "name": "Other ART Centre in Barabanki (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_barabanki",
      "districtName": "Barabanki",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_bareilly_dh",
      "name": "District Hospital Bareilly ART Centre",
      "code": "UP-BAR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bareilly",
      "districtName": "Bareilly",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_bareilly_sdh",
      "name": "Sub-District / Civil Hospital Bareilly ART Centre",
      "code": "UP-BAR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bareilly",
      "districtName": "Bareilly",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_bareilly",
      "name": "Other ART Centre in Bareilly (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bareilly",
      "districtName": "Bareilly",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_basti_dh",
      "name": "District Hospital Basti ART Centre",
      "code": "UP-BAS-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_basti",
      "districtName": "Basti",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_basti_sdh",
      "name": "Sub-District / Civil Hospital Basti ART Centre",
      "code": "UP-BAS-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_basti",
      "districtName": "Basti",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_basti",
      "name": "Other ART Centre in Basti (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_basti",
      "districtName": "Basti",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_bhadohi_dh",
      "name": "District Hospital Bhadohi ART Centre",
      "code": "UP-BHA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bhadohi",
      "districtName": "Bhadohi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_bhadohi_sdh",
      "name": "Sub-District / Civil Hospital Bhadohi ART Centre",
      "code": "UP-BHA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bhadohi",
      "districtName": "Bhadohi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_bhadohi",
      "name": "Other ART Centre in Bhadohi (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bhadohi",
      "districtName": "Bhadohi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_bijnor_dh",
      "name": "District Hospital Bijnor ART Centre",
      "code": "UP-BIJ-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bijnor",
      "districtName": "Bijnor",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_bijnor_sdh",
      "name": "Sub-District / Civil Hospital Bijnor ART Centre",
      "code": "UP-BIJ-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bijnor",
      "districtName": "Bijnor",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_bijnor",
      "name": "Other ART Centre in Bijnor (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bijnor",
      "districtName": "Bijnor",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_budaun_dh",
      "name": "District Hospital Budaun ART Centre",
      "code": "UP-BUD-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_budaun",
      "districtName": "Budaun",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_budaun_sdh",
      "name": "Sub-District / Civil Hospital Budaun ART Centre",
      "code": "UP-BUD-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_budaun",
      "districtName": "Budaun",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_budaun",
      "name": "Other ART Centre in Budaun (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_budaun",
      "districtName": "Budaun",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_bulandshahr_dh",
      "name": "District Hospital Bulandshahr ART Centre",
      "code": "UP-BUL-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bulandshahr",
      "districtName": "Bulandshahr",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_bulandshahr_sdh",
      "name": "Sub-District / Civil Hospital Bulandshahr ART Centre",
      "code": "UP-BUL-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bulandshahr",
      "districtName": "Bulandshahr",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_bulandshahr",
      "name": "Other ART Centre in Bulandshahr (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_bulandshahr",
      "districtName": "Bulandshahr",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_chandauli_dh",
      "name": "District Hospital Chandauli ART Centre",
      "code": "UP-CHA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_chandauli",
      "districtName": "Chandauli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_chandauli_sdh",
      "name": "Sub-District / Civil Hospital Chandauli ART Centre",
      "code": "UP-CHA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_chandauli",
      "districtName": "Chandauli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_chandauli",
      "name": "Other ART Centre in Chandauli (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_chandauli",
      "districtName": "Chandauli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_chitrakoot_dh",
      "name": "District Hospital Chitrakoot ART Centre",
      "code": "UP-CHI-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_chitrakoot",
      "districtName": "Chitrakoot",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_chitrakoot_sdh",
      "name": "Sub-District / Civil Hospital Chitrakoot ART Centre",
      "code": "UP-CHI-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_chitrakoot",
      "districtName": "Chitrakoot",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_chitrakoot",
      "name": "Other ART Centre in Chitrakoot (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_chitrakoot",
      "districtName": "Chitrakoot",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_deoria_dh",
      "name": "District Hospital Deoria ART Centre",
      "code": "UP-DEO-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_deoria",
      "districtName": "Deoria",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_deoria_sdh",
      "name": "Sub-District / Civil Hospital Deoria ART Centre",
      "code": "UP-DEO-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_deoria",
      "districtName": "Deoria",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_deoria",
      "name": "Other ART Centre in Deoria (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_deoria",
      "districtName": "Deoria",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_etah_dh",
      "name": "District Hospital Etah ART Centre",
      "code": "UP-ETA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_etah",
      "districtName": "Etah",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_etah_sdh",
      "name": "Sub-District / Civil Hospital Etah ART Centre",
      "code": "UP-ETA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_etah",
      "districtName": "Etah",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_etah",
      "name": "Other ART Centre in Etah (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_etah",
      "districtName": "Etah",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_etawah_dh",
      "name": "District Hospital Etawah ART Centre",
      "code": "UP-ETA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_etawah",
      "districtName": "Etawah",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_etawah_sdh",
      "name": "Sub-District / Civil Hospital Etawah ART Centre",
      "code": "UP-ETA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_etawah",
      "districtName": "Etawah",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_etawah",
      "name": "Other ART Centre in Etawah (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_etawah",
      "districtName": "Etawah",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_farrukhabad_dh",
      "name": "District Hospital Farrukhabad ART Centre",
      "code": "UP-FAR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_farrukhabad",
      "districtName": "Farrukhabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_farrukhabad_sdh",
      "name": "Sub-District / Civil Hospital Farrukhabad ART Centre",
      "code": "UP-FAR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_farrukhabad",
      "districtName": "Farrukhabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_farrukhabad",
      "name": "Other ART Centre in Farrukhabad (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_farrukhabad",
      "districtName": "Farrukhabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_fatehpur_dh",
      "name": "District Hospital Fatehpur ART Centre",
      "code": "UP-FAT-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_fatehpur",
      "districtName": "Fatehpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_fatehpur_sdh",
      "name": "Sub-District / Civil Hospital Fatehpur ART Centre",
      "code": "UP-FAT-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_fatehpur",
      "districtName": "Fatehpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_fatehpur",
      "name": "Other ART Centre in Fatehpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_fatehpur",
      "districtName": "Fatehpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_firozabad_dh",
      "name": "District Hospital Firozabad ART Centre",
      "code": "UP-FIR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_firozabad",
      "districtName": "Firozabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_firozabad_sdh",
      "name": "Sub-District / Civil Hospital Firozabad ART Centre",
      "code": "UP-FIR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_firozabad",
      "districtName": "Firozabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_firozabad",
      "name": "Other ART Centre in Firozabad (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_firozabad",
      "districtName": "Firozabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_gautam_buddha_nagar_dh",
      "name": "District Hospital Gautam Buddha Nagar ART Centre",
      "code": "UP-GAU-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gautam_buddha_nagar",
      "districtName": "Gautam Buddha Nagar (Noida)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_gautam_buddha_nagar_sdh",
      "name": "Sub-District / Civil Hospital Gautam Buddha Nagar ART Centre",
      "code": "UP-GAU-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gautam_buddha_nagar",
      "districtName": "Gautam Buddha Nagar (Noida)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_gautam_buddha_nagar",
      "name": "Other ART Centre in Gautam Buddha Nagar (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gautam_buddha_nagar",
      "districtName": "Gautam Buddha Nagar (Noida)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_ghaziabad_dh",
      "name": "District Hospital Ghaziabad ART Centre",
      "code": "UP-GHA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ghaziabad",
      "districtName": "Ghaziabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_ghaziabad_sdh",
      "name": "Sub-District / Civil Hospital Ghaziabad ART Centre",
      "code": "UP-GHA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ghaziabad",
      "districtName": "Ghaziabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_ghaziabad",
      "name": "Other ART Centre in Ghaziabad (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ghaziabad",
      "districtName": "Ghaziabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_ghazipur_dh",
      "name": "District Hospital Ghazipur ART Centre",
      "code": "UP-GHA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ghazipur",
      "districtName": "Ghazipur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_ghazipur_sdh",
      "name": "Sub-District / Civil Hospital Ghazipur ART Centre",
      "code": "UP-GHA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ghazipur",
      "districtName": "Ghazipur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_ghazipur",
      "name": "Other ART Centre in Ghazipur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_ghazipur",
      "districtName": "Ghazipur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_gonda_dh",
      "name": "District Hospital Gonda ART Centre",
      "code": "UP-GON-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gonda",
      "districtName": "Gonda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_gonda_sdh",
      "name": "Sub-District / Civil Hospital Gonda ART Centre",
      "code": "UP-GON-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gonda",
      "districtName": "Gonda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_gonda",
      "name": "Other ART Centre in Gonda (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gonda",
      "districtName": "Gonda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_gorakhpur_dh",
      "name": "District Hospital Gorakhpur ART Centre",
      "code": "UP-GOR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gorakhpur",
      "districtName": "Gorakhpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_gorakhpur_sdh",
      "name": "Sub-District / Civil Hospital Gorakhpur ART Centre",
      "code": "UP-GOR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gorakhpur",
      "districtName": "Gorakhpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_gorakhpur",
      "name": "Other ART Centre in Gorakhpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_gorakhpur",
      "districtName": "Gorakhpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_hamirpur_dh",
      "name": "District Hospital Hamirpur ART Centre",
      "code": "UP-HAM-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hamirpur",
      "districtName": "Hamirpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_hamirpur_sdh",
      "name": "Sub-District / Civil Hospital Hamirpur ART Centre",
      "code": "UP-HAM-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hamirpur",
      "districtName": "Hamirpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_hamirpur",
      "name": "Other ART Centre in Hamirpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hamirpur",
      "districtName": "Hamirpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_hapur_dh",
      "name": "District Hospital Hapur ART Centre",
      "code": "UP-HAP-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hapur",
      "districtName": "Hapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_hapur_sdh",
      "name": "Sub-District / Civil Hospital Hapur ART Centre",
      "code": "UP-HAP-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hapur",
      "districtName": "Hapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_hapur",
      "name": "Other ART Centre in Hapur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hapur",
      "districtName": "Hapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_hardoi_dh",
      "name": "District Hospital Hardoi ART Centre",
      "code": "UP-HAR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hardoi",
      "districtName": "Hardoi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_hardoi_sdh",
      "name": "Sub-District / Civil Hospital Hardoi ART Centre",
      "code": "UP-HAR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hardoi",
      "districtName": "Hardoi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_hardoi",
      "name": "Other ART Centre in Hardoi (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hardoi",
      "districtName": "Hardoi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_hathras_dh",
      "name": "District Hospital Hathras ART Centre",
      "code": "UP-HAT-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hathras",
      "districtName": "Hathras",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_hathras_sdh",
      "name": "Sub-District / Civil Hospital Hathras ART Centre",
      "code": "UP-HAT-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hathras",
      "districtName": "Hathras",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_hathras",
      "name": "Other ART Centre in Hathras (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_hathras",
      "districtName": "Hathras",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_jalaun_dh",
      "name": "District Hospital Jalaun ART Centre",
      "code": "UP-JAL-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jalaun",
      "districtName": "Jalaun (Orai)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_jalaun_sdh",
      "name": "Sub-District / Civil Hospital Jalaun ART Centre",
      "code": "UP-JAL-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jalaun",
      "districtName": "Jalaun (Orai)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_jalaun",
      "name": "Other ART Centre in Jalaun (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jalaun",
      "districtName": "Jalaun (Orai)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_jaunpur_dh",
      "name": "District Hospital Jaunpur ART Centre",
      "code": "UP-JAU-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jaunpur",
      "districtName": "Jaunpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_jaunpur_sdh",
      "name": "Sub-District / Civil Hospital Jaunpur ART Centre",
      "code": "UP-JAU-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jaunpur",
      "districtName": "Jaunpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_jaunpur",
      "name": "Other ART Centre in Jaunpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jaunpur",
      "districtName": "Jaunpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_jhansi_dh",
      "name": "District Hospital Jhansi ART Centre",
      "code": "UP-JHA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jhansi",
      "districtName": "Jhansi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_jhansi_sdh",
      "name": "Sub-District / Civil Hospital Jhansi ART Centre",
      "code": "UP-JHA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jhansi",
      "districtName": "Jhansi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_jhansi",
      "name": "Other ART Centre in Jhansi (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_jhansi",
      "districtName": "Jhansi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_kannauj_dh",
      "name": "District Hospital Kannauj ART Centre",
      "code": "UP-KAN-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kannauj",
      "districtName": "Kannauj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_kannauj_sdh",
      "name": "Sub-District / Civil Hospital Kannauj ART Centre",
      "code": "UP-KAN-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kannauj",
      "districtName": "Kannauj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_kannauj",
      "name": "Other ART Centre in Kannauj (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kannauj",
      "districtName": "Kannauj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_kanpur_dehat_dh",
      "name": "District Hospital Kanpur Dehat ART Centre",
      "code": "UP-KAN-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kanpur_dehat",
      "districtName": "Kanpur Dehat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_kanpur_dehat_sdh",
      "name": "Sub-District / Civil Hospital Kanpur Dehat ART Centre",
      "code": "UP-KAN-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kanpur_dehat",
      "districtName": "Kanpur Dehat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_kanpur_dehat",
      "name": "Other ART Centre in Kanpur Dehat (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kanpur_dehat",
      "districtName": "Kanpur Dehat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kanpur_dh",
      "name": "District Hospital Kanpur Nagar ART Centre",
      "code": "UP-KAN-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_kanpur",
      "districtName": "Kanpur Nagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kanpur_sdh",
      "name": "Sub-District / Civil Hospital Kanpur Nagar ART Centre",
      "code": "UP-KAN-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_kanpur",
      "districtName": "Kanpur Nagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kanpur",
      "name": "Other ART Centre in Kanpur Nagar (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_kanpur",
      "districtName": "Kanpur Nagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_kasganj_dh",
      "name": "District Hospital Kasganj ART Centre",
      "code": "UP-KAS-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kasganj",
      "districtName": "Kasganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_kasganj_sdh",
      "name": "Sub-District / Civil Hospital Kasganj ART Centre",
      "code": "UP-KAS-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kasganj",
      "districtName": "Kasganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_kasganj",
      "name": "Other ART Centre in Kasganj (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kasganj",
      "districtName": "Kasganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_kaushambi_dh",
      "name": "District Hospital Kaushambi ART Centre",
      "code": "UP-KAU-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kaushambi",
      "districtName": "Kaushambi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_kaushambi_sdh",
      "name": "Sub-District / Civil Hospital Kaushambi ART Centre",
      "code": "UP-KAU-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kaushambi",
      "districtName": "Kaushambi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_kaushambi",
      "name": "Other ART Centre in Kaushambi (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kaushambi",
      "districtName": "Kaushambi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_kheri_dh",
      "name": "District Hospital Kheri ART Centre",
      "code": "UP-KHE-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kheri",
      "districtName": "Kheri (Lakhimpur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_kheri_sdh",
      "name": "Sub-District / Civil Hospital Kheri ART Centre",
      "code": "UP-KHE-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kheri",
      "districtName": "Kheri (Lakhimpur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_kheri",
      "name": "Other ART Centre in Kheri (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kheri",
      "districtName": "Kheri (Lakhimpur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_kushinagar_dh",
      "name": "District Hospital Kushinagar ART Centre",
      "code": "UP-KUS-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kushinagar",
      "districtName": "Kushinagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_kushinagar_sdh",
      "name": "Sub-District / Civil Hospital Kushinagar ART Centre",
      "code": "UP-KUS-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kushinagar",
      "districtName": "Kushinagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_kushinagar",
      "name": "Other ART Centre in Kushinagar (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_kushinagar",
      "districtName": "Kushinagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_lalitpur_dh",
      "name": "District Hospital Lalitpur ART Centre",
      "code": "UP-LAL-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_lalitpur",
      "districtName": "Lalitpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_lalitpur_sdh",
      "name": "Sub-District / Civil Hospital Lalitpur ART Centre",
      "code": "UP-LAL-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_lalitpur",
      "districtName": "Lalitpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_lalitpur",
      "name": "Other ART Centre in Lalitpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_lalitpur",
      "districtName": "Lalitpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_lucknow",
      "name": "Other ART Centre in Lucknow (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_lucknow",
      "districtName": "Lucknow",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_maharajganj_dh",
      "name": "District Hospital Maharajganj ART Centre",
      "code": "UP-MAH-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_maharajganj",
      "districtName": "Maharajganj",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_maharajganj_sdh",
      "name": "Sub-District / Civil Hospital Maharajganj ART Centre",
      "code": "UP-MAH-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_maharajganj",
      "districtName": "Maharajganj",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_maharajganj",
      "name": "Other ART Centre in Maharajganj (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_maharajganj",
      "districtName": "Maharajganj",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_mahoba_dh",
      "name": "District Hospital Mahoba ART Centre",
      "code": "UP-MAH-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mahoba",
      "districtName": "Mahoba",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_mahoba_sdh",
      "name": "Sub-District / Civil Hospital Mahoba ART Centre",
      "code": "UP-MAH-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mahoba",
      "districtName": "Mahoba",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_mahoba",
      "name": "Other ART Centre in Mahoba (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mahoba",
      "districtName": "Mahoba",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_mainpuri_dh",
      "name": "District Hospital Mainpuri ART Centre",
      "code": "UP-MAI-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mainpuri",
      "districtName": "Mainpuri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_mainpuri_sdh",
      "name": "Sub-District / Civil Hospital Mainpuri ART Centre",
      "code": "UP-MAI-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mainpuri",
      "districtName": "Mainpuri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_mainpuri",
      "name": "Other ART Centre in Mainpuri (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mainpuri",
      "districtName": "Mainpuri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_mathura_dh",
      "name": "District Hospital Mathura ART Centre",
      "code": "UP-MAT-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mathura",
      "districtName": "Mathura",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_mathura_sdh",
      "name": "Sub-District / Civil Hospital Mathura ART Centre",
      "code": "UP-MAT-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mathura",
      "districtName": "Mathura",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_mathura",
      "name": "Other ART Centre in Mathura (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mathura",
      "districtName": "Mathura",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_mau_dh",
      "name": "District Hospital Mau ART Centre",
      "code": "UP-MAU-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mau",
      "districtName": "Mau",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_mau_sdh",
      "name": "Sub-District / Civil Hospital Mau ART Centre",
      "code": "UP-MAU-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mau",
      "districtName": "Mau",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_mau",
      "name": "Other ART Centre in Mau (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mau",
      "districtName": "Mau",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_meerut_dh",
      "name": "District Hospital Meerut ART Centre",
      "code": "UP-MEE-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_meerut",
      "districtName": "Meerut",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_meerut_sdh",
      "name": "Sub-District / Civil Hospital Meerut ART Centre",
      "code": "UP-MEE-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_meerut",
      "districtName": "Meerut",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_meerut",
      "name": "Other ART Centre in Meerut (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_meerut",
      "districtName": "Meerut",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_mirzapur_dh",
      "name": "District Hospital Mirzapur ART Centre",
      "code": "UP-MIR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mirzapur",
      "districtName": "Mirzapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_mirzapur_sdh",
      "name": "Sub-District / Civil Hospital Mirzapur ART Centre",
      "code": "UP-MIR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mirzapur",
      "districtName": "Mirzapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_mirzapur",
      "name": "Other ART Centre in Mirzapur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_mirzapur",
      "districtName": "Mirzapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_moradabad_dh",
      "name": "District Hospital Moradabad ART Centre",
      "code": "UP-MOR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_moradabad",
      "districtName": "Moradabad",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_moradabad_sdh",
      "name": "Sub-District / Civil Hospital Moradabad ART Centre",
      "code": "UP-MOR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_moradabad",
      "districtName": "Moradabad",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_moradabad",
      "name": "Other ART Centre in Moradabad (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_moradabad",
      "districtName": "Moradabad",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_muzaffarnagar_dh",
      "name": "District Hospital Muzaffarnagar ART Centre",
      "code": "UP-MUZ-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_muzaffarnagar",
      "districtName": "Muzaffarnagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_muzaffarnagar_sdh",
      "name": "Sub-District / Civil Hospital Muzaffarnagar ART Centre",
      "code": "UP-MUZ-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_muzaffarnagar",
      "districtName": "Muzaffarnagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_muzaffarnagar",
      "name": "Other ART Centre in Muzaffarnagar (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_muzaffarnagar",
      "districtName": "Muzaffarnagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_pilibhit_dh",
      "name": "District Hospital Pilibhit ART Centre",
      "code": "UP-PIL-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_pilibhit",
      "districtName": "Pilibhit",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_pilibhit_sdh",
      "name": "Sub-District / Civil Hospital Pilibhit ART Centre",
      "code": "UP-PIL-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_pilibhit",
      "districtName": "Pilibhit",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_pilibhit",
      "name": "Other ART Centre in Pilibhit (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_pilibhit",
      "districtName": "Pilibhit",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_pratapgarh_dh",
      "name": "District Hospital Pratapgarh ART Centre",
      "code": "UP-PRA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_pratapgarh",
      "districtName": "Pratapgarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_pratapgarh_sdh",
      "name": "Sub-District / Civil Hospital Pratapgarh ART Centre",
      "code": "UP-PRA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_pratapgarh",
      "districtName": "Pratapgarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_pratapgarh",
      "name": "Other ART Centre in Pratapgarh (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_pratapgarh",
      "districtName": "Pratapgarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_prayagraj_dh",
      "name": "District Hospital Prayagraj ART Centre",
      "code": "UP-PRA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_prayagraj",
      "districtName": "Prayagraj (Allahabad)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_prayagraj_sdh",
      "name": "Sub-District / Civil Hospital Prayagraj ART Centre",
      "code": "UP-PRA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_prayagraj",
      "districtName": "Prayagraj (Allahabad)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_prayagraj",
      "name": "Other ART Centre in Prayagraj (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_prayagraj",
      "districtName": "Prayagraj (Allahabad)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_raebareli_dh",
      "name": "District Hospital Raebareli ART Centre",
      "code": "UP-RAE-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_raebareli",
      "districtName": "Raebareli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_raebareli_sdh",
      "name": "Sub-District / Civil Hospital Raebareli ART Centre",
      "code": "UP-RAE-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_raebareli",
      "districtName": "Raebareli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_raebareli",
      "name": "Other ART Centre in Raebareli (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_raebareli",
      "districtName": "Raebareli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_rampur_dh",
      "name": "District Hospital Rampur ART Centre",
      "code": "UP-RAM-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_rampur",
      "districtName": "Rampur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_rampur_sdh",
      "name": "Sub-District / Civil Hospital Rampur ART Centre",
      "code": "UP-RAM-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_rampur",
      "districtName": "Rampur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_rampur",
      "name": "Other ART Centre in Rampur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_rampur",
      "districtName": "Rampur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_saharanpur_dh",
      "name": "District Hospital Saharanpur ART Centre",
      "code": "UP-SAH-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_saharanpur",
      "districtName": "Saharanpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_saharanpur_sdh",
      "name": "Sub-District / Civil Hospital Saharanpur ART Centre",
      "code": "UP-SAH-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_saharanpur",
      "districtName": "Saharanpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_saharanpur",
      "name": "Other ART Centre in Saharanpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_saharanpur",
      "districtName": "Saharanpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_sambhal_dh",
      "name": "District Hospital Sambhal ART Centre",
      "code": "UP-SAM-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sambhal",
      "districtName": "Sambhal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_sambhal_sdh",
      "name": "Sub-District / Civil Hospital Sambhal ART Centre",
      "code": "UP-SAM-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sambhal",
      "districtName": "Sambhal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_sambhal",
      "name": "Other ART Centre in Sambhal (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sambhal",
      "districtName": "Sambhal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_sant_kabir_nagar_dh",
      "name": "District Hospital Sant Kabir Nagar ART Centre",
      "code": "UP-SAN-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sant_kabir_nagar",
      "districtName": "Sant Kabir Nagar (Khalilabad)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_sant_kabir_nagar_sdh",
      "name": "Sub-District / Civil Hospital Sant Kabir Nagar ART Centre",
      "code": "UP-SAN-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sant_kabir_nagar",
      "districtName": "Sant Kabir Nagar (Khalilabad)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_sant_kabir_nagar",
      "name": "Other ART Centre in Sant Kabir Nagar (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sant_kabir_nagar",
      "districtName": "Sant Kabir Nagar (Khalilabad)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_shahjahanpur_dh",
      "name": "District Hospital Shahjahanpur ART Centre",
      "code": "UP-SHA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shahjahanpur",
      "districtName": "Shahjahanpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_shahjahanpur_sdh",
      "name": "Sub-District / Civil Hospital Shahjahanpur ART Centre",
      "code": "UP-SHA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shahjahanpur",
      "districtName": "Shahjahanpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_shahjahanpur",
      "name": "Other ART Centre in Shahjahanpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shahjahanpur",
      "districtName": "Shahjahanpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_shamli_dh",
      "name": "District Hospital Shamli ART Centre",
      "code": "UP-SHA-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shamli",
      "districtName": "Shamli",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_shamli_sdh",
      "name": "Sub-District / Civil Hospital Shamli ART Centre",
      "code": "UP-SHA-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shamli",
      "districtName": "Shamli",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_shamli",
      "name": "Other ART Centre in Shamli (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shamli",
      "districtName": "Shamli",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_shravasti_dh",
      "name": "District Hospital Shravasti ART Centre",
      "code": "UP-SHR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shravasti",
      "districtName": "Shravasti",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_shravasti_sdh",
      "name": "Sub-District / Civil Hospital Shravasti ART Centre",
      "code": "UP-SHR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shravasti",
      "districtName": "Shravasti",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_shravasti",
      "name": "Other ART Centre in Shravasti (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_shravasti",
      "districtName": "Shravasti",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_siddharthnagar_dh",
      "name": "District Hospital Siddharthnagar ART Centre",
      "code": "UP-SID-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_siddharthnagar",
      "districtName": "Siddharthnagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_siddharthnagar_sdh",
      "name": "Sub-District / Civil Hospital Siddharthnagar ART Centre",
      "code": "UP-SID-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_siddharthnagar",
      "districtName": "Siddharthnagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_siddharthnagar",
      "name": "Other ART Centre in Siddharthnagar (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_siddharthnagar",
      "districtName": "Siddharthnagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_sitapur_dh",
      "name": "District Hospital Sitapur ART Centre",
      "code": "UP-SIT-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sitapur",
      "districtName": "Sitapur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_sitapur_sdh",
      "name": "Sub-District / Civil Hospital Sitapur ART Centre",
      "code": "UP-SIT-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sitapur",
      "districtName": "Sitapur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_sitapur",
      "name": "Other ART Centre in Sitapur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sitapur",
      "districtName": "Sitapur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_sonbhadra_dh",
      "name": "District Hospital Sonbhadra ART Centre",
      "code": "UP-SON-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sonbhadra",
      "districtName": "Sonbhadra (Robertsganj)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_sonbhadra_sdh",
      "name": "Sub-District / Civil Hospital Sonbhadra ART Centre",
      "code": "UP-SON-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sonbhadra",
      "districtName": "Sonbhadra (Robertsganj)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_sonbhadra",
      "name": "Other ART Centre in Sonbhadra (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sonbhadra",
      "districtName": "Sonbhadra (Robertsganj)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_sultanpur_dh",
      "name": "District Hospital Sultanpur ART Centre",
      "code": "UP-SUL-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sultanpur",
      "districtName": "Sultanpur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_sultanpur_sdh",
      "name": "Sub-District / Civil Hospital Sultanpur ART Centre",
      "code": "UP-SUL-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sultanpur",
      "districtName": "Sultanpur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_sultanpur",
      "name": "Other ART Centre in Sultanpur (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_sultanpur",
      "districtName": "Sultanpur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_up_unnao_dh",
      "name": "District Hospital Unnao ART Centre",
      "code": "UP-UNN-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_unnao",
      "districtName": "Unnao",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_up_unnao_sdh",
      "name": "Sub-District / Civil Hospital Unnao ART Centre",
      "code": "UP-UNN-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_unnao",
      "districtName": "Unnao",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_up_unnao",
      "name": "Other ART Centre in Unnao (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_up_unnao",
      "districtName": "Unnao",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_varanasi_dh",
      "name": "District Hospital Varanasi ART Centre",
      "code": "UP-VAR-01",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_varanasi",
      "districtName": "Varanasi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_varanasi_sdh",
      "name": "Sub-District / Civil Hospital Varanasi ART Centre",
      "code": "UP-VAR-02",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_varanasi",
      "districtName": "Varanasi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_varanasi",
      "name": "Other ART Centre in Varanasi (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_varanasi",
      "districtName": "Varanasi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_up",
      "name": "Other ART Centre in Uttar Pradesh (Please specify)",
      "stateId": "state_up",
      "stateName": "Uttar Pradesh",
      "districtId": "dist_other_state_up",
      "districtName": "Other District in Uttar Pradesh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_uk_almora_dh",
      "name": "District Hospital Almora ART Centre",
      "code": "UK-ALM-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_almora",
      "districtName": "Almora",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_almora_sdh",
      "name": "Sub-District / Civil Hospital Almora ART Centre",
      "code": "UK-ALM-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_almora",
      "districtName": "Almora",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_almora",
      "name": "Other ART Centre in Almora (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_almora",
      "districtName": "Almora",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_bageshwar_dh",
      "name": "District Hospital Bageshwar ART Centre",
      "code": "UK-BAG-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_bageshwar",
      "districtName": "Bageshwar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_bageshwar_sdh",
      "name": "Sub-District / Civil Hospital Bageshwar ART Centre",
      "code": "UK-BAG-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_bageshwar",
      "districtName": "Bageshwar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_bageshwar",
      "name": "Other ART Centre in Bageshwar (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_bageshwar",
      "districtName": "Bageshwar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_chamoli_dh",
      "name": "District Hospital Chamoli ART Centre",
      "code": "UK-CHA-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_chamoli",
      "districtName": "Chamoli (Gopeshwar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_chamoli_sdh",
      "name": "Sub-District / Civil Hospital Chamoli ART Centre",
      "code": "UK-CHA-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_chamoli",
      "districtName": "Chamoli (Gopeshwar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_chamoli",
      "name": "Other ART Centre in Chamoli (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_chamoli",
      "districtName": "Chamoli (Gopeshwar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_champawat_dh",
      "name": "District Hospital Champawat ART Centre",
      "code": "UK-CHA-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_champawat",
      "districtName": "Champawat",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_champawat_sdh",
      "name": "Sub-District / Civil Hospital Champawat ART Centre",
      "code": "UK-CHA-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_champawat",
      "districtName": "Champawat",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_champawat",
      "name": "Other ART Centre in Champawat (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_champawat",
      "districtName": "Champawat",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_dehradun_dh",
      "name": "District Hospital Dehradun ART Centre",
      "code": "UK-DEH-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_dehradun",
      "districtName": "Dehradun",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_dehradun_sdh",
      "name": "Sub-District / Civil Hospital Dehradun ART Centre",
      "code": "UK-DEH-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_dehradun",
      "districtName": "Dehradun",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_dehradun",
      "name": "Other ART Centre in Dehradun (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_dehradun",
      "districtName": "Dehradun",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_haridwar_dh",
      "name": "District Hospital Haridwar ART Centre",
      "code": "UK-HAR-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_haridwar",
      "districtName": "Haridwar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_haridwar_sdh",
      "name": "Sub-District / Civil Hospital Haridwar ART Centre",
      "code": "UK-HAR-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_haridwar",
      "districtName": "Haridwar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_haridwar",
      "name": "Other ART Centre in Haridwar (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_haridwar",
      "districtName": "Haridwar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_nainital_dh",
      "name": "District Hospital Nainital ART Centre",
      "code": "UK-NAI-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_nainital",
      "districtName": "Nainital",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_nainital_sdh",
      "name": "Sub-District / Civil Hospital Nainital ART Centre",
      "code": "UK-NAI-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_nainital",
      "districtName": "Nainital",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_nainital",
      "name": "Other ART Centre in Nainital (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_nainital",
      "districtName": "Nainital",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_pauri_garhwal_dh",
      "name": "District Hospital Pauri Garhwal ART Centre",
      "code": "UK-PAU-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_pauri_garhwal",
      "districtName": "Pauri Garhwal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_pauri_garhwal_sdh",
      "name": "Sub-District / Civil Hospital Pauri Garhwal ART Centre",
      "code": "UK-PAU-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_pauri_garhwal",
      "districtName": "Pauri Garhwal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_pauri_garhwal",
      "name": "Other ART Centre in Pauri Garhwal (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_pauri_garhwal",
      "districtName": "Pauri Garhwal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_pithoragarh_dh",
      "name": "District Hospital Pithoragarh ART Centre",
      "code": "UK-PIT-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_pithoragarh",
      "districtName": "Pithoragarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_pithoragarh_sdh",
      "name": "Sub-District / Civil Hospital Pithoragarh ART Centre",
      "code": "UK-PIT-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_pithoragarh",
      "districtName": "Pithoragarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_pithoragarh",
      "name": "Other ART Centre in Pithoragarh (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_pithoragarh",
      "districtName": "Pithoragarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_rudraprayag_dh",
      "name": "District Hospital Rudraprayag ART Centre",
      "code": "UK-RUD-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_rudraprayag",
      "districtName": "Rudraprayag",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_rudraprayag_sdh",
      "name": "Sub-District / Civil Hospital Rudraprayag ART Centre",
      "code": "UK-RUD-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_rudraprayag",
      "districtName": "Rudraprayag",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_rudraprayag",
      "name": "Other ART Centre in Rudraprayag (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_rudraprayag",
      "districtName": "Rudraprayag",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_tehri_garhwal_dh",
      "name": "District Hospital Tehri Garhwal ART Centre",
      "code": "UK-TEH-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_tehri_garhwal",
      "districtName": "Tehri Garhwal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_tehri_garhwal_sdh",
      "name": "Sub-District / Civil Hospital Tehri Garhwal ART Centre",
      "code": "UK-TEH-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_tehri_garhwal",
      "districtName": "Tehri Garhwal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_tehri_garhwal",
      "name": "Other ART Centre in Tehri Garhwal (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_tehri_garhwal",
      "districtName": "Tehri Garhwal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_udham_singh_nagar_dh",
      "name": "District Hospital Udham Singh Nagar ART Centre",
      "code": "UK-UDH-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_udham_singh_nagar",
      "districtName": "Udham Singh Nagar (Rudrapur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_udham_singh_nagar_sdh",
      "name": "Sub-District / Civil Hospital Udham Singh Nagar ART Centre",
      "code": "UK-UDH-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_udham_singh_nagar",
      "districtName": "Udham Singh Nagar (Rudrapur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_udham_singh_nagar",
      "name": "Other ART Centre in Udham Singh Nagar (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_udham_singh_nagar",
      "districtName": "Udham Singh Nagar (Rudrapur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_uk_uttarkashi_dh",
      "name": "District Hospital Uttarkashi ART Centre",
      "code": "UK-UTT-01",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_uttarkashi",
      "districtName": "Uttarkashi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_uk_uttarkashi_sdh",
      "name": "Sub-District / Civil Hospital Uttarkashi ART Centre",
      "code": "UK-UTT-02",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_uttarkashi",
      "districtName": "Uttarkashi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_uk_uttarkashi",
      "name": "Other ART Centre in Uttarkashi (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_uk_uttarkashi",
      "districtName": "Uttarkashi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_uk",
      "name": "Other ART Centre in Uttarakhand (Please specify)",
      "stateId": "state_uk",
      "stateName": "Uttarakhand",
      "districtId": "dist_other_state_uk",
      "districtName": "Other District in Uttarakhand",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_wb_alipurduar_dh",
      "name": "District Hospital Alipurduar ART Centre",
      "code": "WB-ALI-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_alipurduar",
      "districtName": "Alipurduar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_alipurduar_sdh",
      "name": "Sub-District / Civil Hospital Alipurduar ART Centre",
      "code": "WB-ALI-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_alipurduar",
      "districtName": "Alipurduar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_alipurduar",
      "name": "Other ART Centre in Alipurduar (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_alipurduar",
      "districtName": "Alipurduar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_bankura_dh",
      "name": "District Hospital Bankura ART Centre",
      "code": "WB-BAN-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_bankura",
      "districtName": "Bankura",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_bankura_sdh",
      "name": "Sub-District / Civil Hospital Bankura ART Centre",
      "code": "WB-BAN-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_bankura",
      "districtName": "Bankura",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_bankura",
      "name": "Other ART Centre in Bankura (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_bankura",
      "districtName": "Bankura",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_birbhum_dh",
      "name": "District Hospital Birbhum ART Centre",
      "code": "WB-BIR-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_birbhum",
      "districtName": "Birbhum (Suri)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_birbhum_sdh",
      "name": "Sub-District / Civil Hospital Birbhum ART Centre",
      "code": "WB-BIR-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_birbhum",
      "districtName": "Birbhum (Suri)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_birbhum",
      "name": "Other ART Centre in Birbhum (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_birbhum",
      "districtName": "Birbhum (Suri)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_cooch_behar_dh",
      "name": "District Hospital Cooch Behar ART Centre",
      "code": "WB-COO-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_cooch_behar",
      "districtName": "Cooch Behar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_cooch_behar_sdh",
      "name": "Sub-District / Civil Hospital Cooch Behar ART Centre",
      "code": "WB-COO-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_cooch_behar",
      "districtName": "Cooch Behar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_cooch_behar",
      "name": "Other ART Centre in Cooch Behar (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_cooch_behar",
      "districtName": "Cooch Behar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_dakshin_dinajpur_dh",
      "name": "District Hospital Dakshin Dinajpur ART Centre",
      "code": "WB-DAK-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_dakshin_dinajpur",
      "districtName": "Dakshin Dinajpur (Balurghat)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_dakshin_dinajpur_sdh",
      "name": "Sub-District / Civil Hospital Dakshin Dinajpur ART Centre",
      "code": "WB-DAK-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_dakshin_dinajpur",
      "districtName": "Dakshin Dinajpur (Balurghat)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_dakshin_dinajpur",
      "name": "Other ART Centre in Dakshin Dinajpur (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_dakshin_dinajpur",
      "districtName": "Dakshin Dinajpur (Balurghat)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_darjeeling_dh",
      "name": "District Hospital Darjeeling ART Centre",
      "code": "WB-DAR-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_darjeeling",
      "districtName": "Darjeeling",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_darjeeling_sdh",
      "name": "Sub-District / Civil Hospital Darjeeling ART Centre",
      "code": "WB-DAR-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_darjeeling",
      "districtName": "Darjeeling",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_darjeeling",
      "name": "Other ART Centre in Darjeeling (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_darjeeling",
      "districtName": "Darjeeling",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_hooghly_dh",
      "name": "District Hospital Hooghly ART Centre",
      "code": "WB-HOO-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_hooghly",
      "districtName": "Hooghly (Chinsurah)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_hooghly_sdh",
      "name": "Sub-District / Civil Hospital Hooghly ART Centre",
      "code": "WB-HOO-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_hooghly",
      "districtName": "Hooghly (Chinsurah)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_hooghly",
      "name": "Other ART Centre in Hooghly (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_hooghly",
      "districtName": "Hooghly (Chinsurah)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_howrah_dh",
      "name": "District Hospital Howrah ART Centre",
      "code": "WB-HOW-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_howrah",
      "districtName": "Howrah",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_howrah_sdh",
      "name": "Sub-District / Civil Hospital Howrah ART Centre",
      "code": "WB-HOW-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_howrah",
      "districtName": "Howrah",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_howrah",
      "name": "Other ART Centre in Howrah (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_howrah",
      "districtName": "Howrah",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_jalpaiguri_dh",
      "name": "District Hospital Jalpaiguri ART Centre",
      "code": "WB-JAL-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_jalpaiguri",
      "districtName": "Jalpaiguri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_jalpaiguri_sdh",
      "name": "Sub-District / Civil Hospital Jalpaiguri ART Centre",
      "code": "WB-JAL-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_jalpaiguri",
      "districtName": "Jalpaiguri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_jalpaiguri",
      "name": "Other ART Centre in Jalpaiguri (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_jalpaiguri",
      "districtName": "Jalpaiguri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_jhargram_dh",
      "name": "District Hospital Jhargram ART Centre",
      "code": "WB-JHA-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_jhargram",
      "districtName": "Jhargram",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_jhargram_sdh",
      "name": "Sub-District / Civil Hospital Jhargram ART Centre",
      "code": "WB-JHA-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_jhargram",
      "districtName": "Jhargram",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_jhargram",
      "name": "Other ART Centre in Jhargram (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_jhargram",
      "districtName": "Jhargram",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_kalimpong_dh",
      "name": "District Hospital Kalimpong ART Centre",
      "code": "WB-KAL-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_kalimpong",
      "districtName": "Kalimpong",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_kalimpong_sdh",
      "name": "Sub-District / Civil Hospital Kalimpong ART Centre",
      "code": "WB-KAL-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_kalimpong",
      "districtName": "Kalimpong",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_kalimpong",
      "name": "Other ART Centre in Kalimpong (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_kalimpong",
      "districtName": "Kalimpong",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_kolkata_dh",
      "name": "District Hospital Kolkata ART Centre",
      "code": "WB-KOL-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_kolkata",
      "districtName": "Kolkata",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_kolkata_sdh",
      "name": "Sub-District / Civil Hospital Kolkata ART Centre",
      "code": "WB-KOL-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_kolkata",
      "districtName": "Kolkata",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_kolkata",
      "name": "Other ART Centre in Kolkata (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_kolkata",
      "districtName": "Kolkata",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_malda_dh",
      "name": "District Hospital Malda ART Centre",
      "code": "WB-MAL-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_malda",
      "districtName": "Malda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_malda_sdh",
      "name": "Sub-District / Civil Hospital Malda ART Centre",
      "code": "WB-MAL-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_malda",
      "districtName": "Malda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_malda",
      "name": "Other ART Centre in Malda (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_malda",
      "districtName": "Malda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_murshidabad_dh",
      "name": "District Hospital Murshidabad ART Centre",
      "code": "WB-MUR-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_murshidabad",
      "districtName": "Murshidabad (Baharampur)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_murshidabad_sdh",
      "name": "Sub-District / Civil Hospital Murshidabad ART Centre",
      "code": "WB-MUR-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_murshidabad",
      "districtName": "Murshidabad (Baharampur)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_murshidabad",
      "name": "Other ART Centre in Murshidabad (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_murshidabad",
      "districtName": "Murshidabad (Baharampur)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_nadia_dh",
      "name": "District Hospital Nadia ART Centre",
      "code": "WB-NAD-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_nadia",
      "districtName": "Nadia (Krishnanagar)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_nadia_sdh",
      "name": "Sub-District / Civil Hospital Nadia ART Centre",
      "code": "WB-NAD-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_nadia",
      "districtName": "Nadia (Krishnanagar)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_nadia",
      "name": "Other ART Centre in Nadia (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_nadia",
      "districtName": "Nadia (Krishnanagar)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_north_24_pgs_dh",
      "name": "District Hospital North 24 Parganas ART Centre",
      "code": "WB-NOR-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_north_24_pgs",
      "districtName": "North 24 Parganas (Barasat)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_north_24_pgs_sdh",
      "name": "Sub-District / Civil Hospital North 24 Parganas ART Centre",
      "code": "WB-NOR-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_north_24_pgs",
      "districtName": "North 24 Parganas (Barasat)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_north_24_pgs",
      "name": "Other ART Centre in North 24 Parganas (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_north_24_pgs",
      "districtName": "North 24 Parganas (Barasat)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_paschim_bardhaman_dh",
      "name": "District Hospital Paschim Bardhaman ART Centre",
      "code": "WB-PAS-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_paschim_bardhaman",
      "districtName": "Paschim Bardhaman (Asansol)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_paschim_bardhaman_sdh",
      "name": "Sub-District / Civil Hospital Paschim Bardhaman ART Centre",
      "code": "WB-PAS-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_paschim_bardhaman",
      "districtName": "Paschim Bardhaman (Asansol)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_paschim_bardhaman",
      "name": "Other ART Centre in Paschim Bardhaman (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_paschim_bardhaman",
      "districtName": "Paschim Bardhaman (Asansol)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_paschim_medinipur_dh",
      "name": "District Hospital Paschim Medinipur ART Centre",
      "code": "WB-PAS-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_paschim_medinipur",
      "districtName": "Paschim Medinipur (Midnapore)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_paschim_medinipur_sdh",
      "name": "Sub-District / Civil Hospital Paschim Medinipur ART Centre",
      "code": "WB-PAS-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_paschim_medinipur",
      "districtName": "Paschim Medinipur (Midnapore)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_paschim_medinipur",
      "name": "Other ART Centre in Paschim Medinipur (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_paschim_medinipur",
      "districtName": "Paschim Medinipur (Midnapore)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_purba_bardhaman_dh",
      "name": "District Hospital Purba Bardhaman ART Centre",
      "code": "WB-PUR-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purba_bardhaman",
      "districtName": "Purba Bardhaman (Bardhaman)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_purba_bardhaman_sdh",
      "name": "Sub-District / Civil Hospital Purba Bardhaman ART Centre",
      "code": "WB-PUR-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purba_bardhaman",
      "districtName": "Purba Bardhaman (Bardhaman)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_purba_bardhaman",
      "name": "Other ART Centre in Purba Bardhaman (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purba_bardhaman",
      "districtName": "Purba Bardhaman (Bardhaman)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_purba_medinipur_dh",
      "name": "District Hospital Purba Medinipur ART Centre",
      "code": "WB-PUR-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purba_medinipur",
      "districtName": "Purba Medinipur (Tamluk)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_purba_medinipur_sdh",
      "name": "Sub-District / Civil Hospital Purba Medinipur ART Centre",
      "code": "WB-PUR-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purba_medinipur",
      "districtName": "Purba Medinipur (Tamluk)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_purba_medinipur",
      "name": "Other ART Centre in Purba Medinipur (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purba_medinipur",
      "districtName": "Purba Medinipur (Tamluk)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_purulia_dh",
      "name": "District Hospital Purulia ART Centre",
      "code": "WB-PUR-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purulia",
      "districtName": "Purulia",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_purulia_sdh",
      "name": "Sub-District / Civil Hospital Purulia ART Centre",
      "code": "WB-PUR-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purulia",
      "districtName": "Purulia",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_purulia",
      "name": "Other ART Centre in Purulia (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_purulia",
      "districtName": "Purulia",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_south_24_parganas_dh",
      "name": "District Hospital South 24 Parganas ART Centre",
      "code": "WB-SOU-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_south_24_parganas",
      "districtName": "South 24 Parganas (Alipore)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_south_24_parganas_sdh",
      "name": "Sub-District / Civil Hospital South 24 Parganas ART Centre",
      "code": "WB-SOU-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_south_24_parganas",
      "districtName": "South 24 Parganas (Alipore)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_south_24_parganas",
      "name": "Other ART Centre in South 24 Parganas (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_south_24_parganas",
      "districtName": "South 24 Parganas (Alipore)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_wb_uttar_dinajpur_dh",
      "name": "District Hospital Uttar Dinajpur ART Centre",
      "code": "WB-UTT-01",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_uttar_dinajpur",
      "districtName": "Uttar Dinajpur (Raiganj)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_wb_uttar_dinajpur_sdh",
      "name": "Sub-District / Civil Hospital Uttar Dinajpur ART Centre",
      "code": "WB-UTT-02",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_uttar_dinajpur",
      "districtName": "Uttar Dinajpur (Raiganj)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_wb_uttar_dinajpur",
      "name": "Other ART Centre in Uttar Dinajpur (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_wb_uttar_dinajpur",
      "districtName": "Uttar Dinajpur (Raiganj)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_wb",
      "name": "Other ART Centre in West Bengal (Please specify)",
      "stateId": "state_wb",
      "stateName": "West Bengal",
      "districtId": "dist_other_state_wb",
      "districtName": "Other District in West Bengal",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_an_nicobar_dh",
      "name": "District Hospital Nicobar ART Centre",
      "code": "AN-NIC-01",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_nicobar",
      "districtName": "Nicobar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_an_nicobar_sdh",
      "name": "Sub-District / Civil Hospital Nicobar ART Centre",
      "code": "AN-NIC-02",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_nicobar",
      "districtName": "Nicobar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_an_nicobar",
      "name": "Other ART Centre in Nicobar (Please specify)",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_nicobar",
      "districtName": "Nicobar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_an_north_and_middle_andaman_dh",
      "name": "District Hospital North and Middle Andaman ART Centre",
      "code": "AN-NOR-01",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_north_and_middle_andaman",
      "districtName": "North and Middle Andaman (Mayabunder)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_an_north_and_middle_andaman_sdh",
      "name": "Sub-District / Civil Hospital North and Middle Andaman ART Centre",
      "code": "AN-NOR-02",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_north_and_middle_andaman",
      "districtName": "North and Middle Andaman (Mayabunder)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_an_north_and_middle_andaman",
      "name": "Other ART Centre in North and Middle Andaman (Please specify)",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_north_and_middle_andaman",
      "districtName": "North and Middle Andaman (Mayabunder)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_an_south_andaman_dh",
      "name": "District Hospital South Andaman ART Centre",
      "code": "AN-SOU-01",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_south_andaman",
      "districtName": "South Andaman (Port Blair)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_an_south_andaman_sdh",
      "name": "Sub-District / Civil Hospital South Andaman ART Centre",
      "code": "AN-SOU-02",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_south_andaman",
      "districtName": "South Andaman (Port Blair)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_an_south_andaman",
      "name": "Other ART Centre in South Andaman (Please specify)",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_an_south_andaman",
      "districtName": "South Andaman (Port Blair)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_an",
      "name": "Other ART Centre in Andaman and Nicobar Islands (Please specify)",
      "stateId": "state_an",
      "stateName": "Andaman and Nicobar Islands",
      "districtId": "dist_other_state_an",
      "districtName": "Other District in Andaman and Nicobar Islands",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ch_chandigarh_dh",
      "name": "District Hospital Chandigarh ART Centre",
      "code": "CH-CHA-01",
      "stateId": "state_ch",
      "stateName": "Chandigarh",
      "districtId": "dist_ch_chandigarh",
      "districtName": "Chandigarh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ch_chandigarh_sdh",
      "name": "Sub-District / Civil Hospital Chandigarh ART Centre",
      "code": "CH-CHA-02",
      "stateId": "state_ch",
      "stateName": "Chandigarh",
      "districtId": "dist_ch_chandigarh",
      "districtName": "Chandigarh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ch_chandigarh",
      "name": "Other ART Centre in Chandigarh (Please specify)",
      "stateId": "state_ch",
      "stateName": "Chandigarh",
      "districtId": "dist_ch_chandigarh",
      "districtName": "Chandigarh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ch",
      "name": "Other ART Centre in Chandigarh (Please specify)",
      "stateId": "state_ch",
      "stateName": "Chandigarh",
      "districtId": "dist_other_state_ch",
      "districtName": "Other District in Chandigarh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_dh_dd_dadra_and_nagar_haveli_dh",
      "name": "District Hospital Dadra and Nagar Haveli ART Centre",
      "code": "DH_DD-DAD-01",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_dadra_and_nagar_haveli",
      "districtName": "Dadra and Nagar Haveli (Silvassa)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dh_dd_dadra_and_nagar_haveli_sdh",
      "name": "Sub-District / Civil Hospital Dadra and Nagar Haveli ART Centre",
      "code": "DH_DD-DAD-02",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_dadra_and_nagar_haveli",
      "districtName": "Dadra and Nagar Haveli (Silvassa)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dh_dd_dadra_and_nagar_haveli",
      "name": "Other ART Centre in Dadra and Nagar Haveli (Please specify)",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_dadra_and_nagar_haveli",
      "districtName": "Dadra and Nagar Haveli (Silvassa)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dh_dd_daman_dh",
      "name": "District Hospital Daman ART Centre",
      "code": "DH_DD-DAM-01",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_daman",
      "districtName": "Daman",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dh_dd_daman_sdh",
      "name": "Sub-District / Civil Hospital Daman ART Centre",
      "code": "DH_DD-DAM-02",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_daman",
      "districtName": "Daman",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dh_dd_daman",
      "name": "Other ART Centre in Daman (Please specify)",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_daman",
      "districtName": "Daman",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dh_dd_diu_dh",
      "name": "District Hospital Diu ART Centre",
      "code": "DH_DD-DIU-01",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_diu",
      "districtName": "Diu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dh_dd_diu_sdh",
      "name": "Sub-District / Civil Hospital Diu ART Centre",
      "code": "DH_DD-DIU-02",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_diu",
      "districtName": "Diu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dh_dd_diu",
      "name": "Other ART Centre in Diu (Please specify)",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_dh_dd_diu",
      "districtName": "Diu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_dh_dd",
      "name": "Other ART Centre in Dadra and Nagar Haveli and Daman and Diu (Please specify)",
      "stateId": "state_dh_dd",
      "stateName": "Dadra and Nagar Haveli and Daman and Diu",
      "districtId": "dist_other_state_dh_dd",
      "districtName": "Other District in Dadra and Nagar Haveli and Daman and Diu",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_other_dist_central_delhi",
      "name": "Other ART Centre in Central Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_central_delhi",
      "districtName": "Central Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_east_delhi_dh",
      "name": "District Hospital East Delhi ART Centre",
      "code": "DL-EAS-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_east_delhi",
      "districtName": "East Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_east_delhi_sdh",
      "name": "Sub-District / Civil Hospital East Delhi ART Centre",
      "code": "DL-EAS-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_east_delhi",
      "districtName": "East Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_east_delhi",
      "name": "Other ART Centre in East Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_east_delhi",
      "districtName": "East Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dl_new_delhi_dh",
      "name": "District Hospital New Delhi ART Centre",
      "code": "DL-NEW-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_new_delhi",
      "districtName": "New Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dl_new_delhi_sdh",
      "name": "Sub-District / Civil Hospital New Delhi ART Centre",
      "code": "DL-NEW-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_new_delhi",
      "districtName": "New Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dl_new_delhi",
      "name": "Other ART Centre in New Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_new_delhi",
      "districtName": "New Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_north_delhi_dh",
      "name": "District Hospital North Delhi ART Centre",
      "code": "DL-NOR-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_north_delhi",
      "districtName": "North Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_north_delhi_sdh",
      "name": "Sub-District / Civil Hospital North Delhi ART Centre",
      "code": "DL-NOR-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_north_delhi",
      "districtName": "North Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_north_delhi",
      "name": "Other ART Centre in North Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_north_delhi",
      "districtName": "North Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dl_north_east_delhi_dh",
      "name": "District Hospital North East Delhi ART Centre",
      "code": "DL-NOR-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_north_east_delhi",
      "districtName": "North East Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dl_north_east_delhi_sdh",
      "name": "Sub-District / Civil Hospital North East Delhi ART Centre",
      "code": "DL-NOR-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_north_east_delhi",
      "districtName": "North East Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dl_north_east_delhi",
      "name": "Other ART Centre in North East Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_north_east_delhi",
      "districtName": "North East Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dl_north_west_delhi_dh",
      "name": "District Hospital North West Delhi ART Centre",
      "code": "DL-NOR-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_north_west_delhi",
      "districtName": "North West Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dl_north_west_delhi_sdh",
      "name": "Sub-District / Civil Hospital North West Delhi ART Centre",
      "code": "DL-NOR-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_north_west_delhi",
      "districtName": "North West Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dl_north_west_delhi",
      "name": "Other ART Centre in North West Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_north_west_delhi",
      "districtName": "North West Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dl_shahdara_dh",
      "name": "District Hospital Shahdara ART Centre",
      "code": "DL-SHA-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_shahdara",
      "districtName": "Shahdara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dl_shahdara_sdh",
      "name": "Sub-District / Civil Hospital Shahdara ART Centre",
      "code": "DL-SHA-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_shahdara",
      "districtName": "Shahdara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dl_shahdara",
      "name": "Other ART Centre in Shahdara (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_shahdara",
      "districtName": "Shahdara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_south_delhi",
      "name": "Other ART Centre in South Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_south_delhi",
      "districtName": "South Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dl_south_east_delhi_dh",
      "name": "District Hospital South East Delhi ART Centre",
      "code": "DL-SOU-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_south_east_delhi",
      "districtName": "South East Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dl_south_east_delhi_sdh",
      "name": "Sub-District / Civil Hospital South East Delhi ART Centre",
      "code": "DL-SOU-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_south_east_delhi",
      "districtName": "South East Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dl_south_east_delhi",
      "name": "Other ART Centre in South East Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_south_east_delhi",
      "districtName": "South East Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_dl_south_west_delhi_dh",
      "name": "District Hospital South West Delhi ART Centre",
      "code": "DL-SOU-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_south_west_delhi",
      "districtName": "South West Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_dl_south_west_delhi_sdh",
      "name": "Sub-District / Civil Hospital South West Delhi ART Centre",
      "code": "DL-SOU-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_south_west_delhi",
      "districtName": "South West Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_dl_south_west_delhi",
      "name": "Other ART Centre in South West Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_dl_south_west_delhi",
      "districtName": "South West Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_west_delhi_dh",
      "name": "District Hospital West Delhi ART Centre",
      "code": "DL-WES-01",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_west_delhi",
      "districtName": "West Delhi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_west_delhi_sdh",
      "name": "Sub-District / Civil Hospital West Delhi ART Centre",
      "code": "DL-WES-02",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_west_delhi",
      "districtName": "West Delhi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_west_delhi",
      "name": "Other ART Centre in West Delhi (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_west_delhi",
      "districtName": "West Delhi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_dl",
      "name": "Other ART Centre in Delhi (NCT) (Please specify)",
      "stateId": "state_dl",
      "stateName": "Delhi (NCT)",
      "districtId": "dist_other_state_dl",
      "districtName": "Other District in Delhi (NCT)",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_jk_anantnag_dh",
      "name": "District Hospital Anantnag ART Centre",
      "code": "JK-ANA-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_anantnag",
      "districtName": "Anantnag",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_anantnag_sdh",
      "name": "Sub-District / Civil Hospital Anantnag ART Centre",
      "code": "JK-ANA-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_anantnag",
      "districtName": "Anantnag",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_anantnag",
      "name": "Other ART Centre in Anantnag (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_anantnag",
      "districtName": "Anantnag",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_bandipora_dh",
      "name": "District Hospital Bandipora ART Centre",
      "code": "JK-BAN-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_bandipora",
      "districtName": "Bandipora",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_bandipora_sdh",
      "name": "Sub-District / Civil Hospital Bandipora ART Centre",
      "code": "JK-BAN-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_bandipora",
      "districtName": "Bandipora",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_bandipora",
      "name": "Other ART Centre in Bandipora (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_bandipora",
      "districtName": "Bandipora",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_baramulla_dh",
      "name": "District Hospital Baramulla ART Centre",
      "code": "JK-BAR-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_baramulla",
      "districtName": "Baramulla",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_baramulla_sdh",
      "name": "Sub-District / Civil Hospital Baramulla ART Centre",
      "code": "JK-BAR-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_baramulla",
      "districtName": "Baramulla",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_baramulla",
      "name": "Other ART Centre in Baramulla (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_baramulla",
      "districtName": "Baramulla",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_budgam_dh",
      "name": "District Hospital Budgam ART Centre",
      "code": "JK-BUD-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_budgam",
      "districtName": "Budgam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_budgam_sdh",
      "name": "Sub-District / Civil Hospital Budgam ART Centre",
      "code": "JK-BUD-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_budgam",
      "districtName": "Budgam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_budgam",
      "name": "Other ART Centre in Budgam (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_budgam",
      "districtName": "Budgam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_doda_dh",
      "name": "District Hospital Doda ART Centre",
      "code": "JK-DOD-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_doda",
      "districtName": "Doda",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_doda_sdh",
      "name": "Sub-District / Civil Hospital Doda ART Centre",
      "code": "JK-DOD-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_doda",
      "districtName": "Doda",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_doda",
      "name": "Other ART Centre in Doda (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_doda",
      "districtName": "Doda",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_ganderbal_dh",
      "name": "District Hospital Ganderbal ART Centre",
      "code": "JK-GAN-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_ganderbal",
      "districtName": "Ganderbal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_ganderbal_sdh",
      "name": "Sub-District / Civil Hospital Ganderbal ART Centre",
      "code": "JK-GAN-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_ganderbal",
      "districtName": "Ganderbal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_ganderbal",
      "name": "Other ART Centre in Ganderbal (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_ganderbal",
      "districtName": "Ganderbal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_jammu_dh",
      "name": "District Hospital Jammu ART Centre",
      "code": "JK-JAM-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_jammu",
      "districtName": "Jammu",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_jammu_sdh",
      "name": "Sub-District / Civil Hospital Jammu ART Centre",
      "code": "JK-JAM-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_jammu",
      "districtName": "Jammu",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_jammu",
      "name": "Other ART Centre in Jammu (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_jammu",
      "districtName": "Jammu",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_kathua_dh",
      "name": "District Hospital Kathua ART Centre",
      "code": "JK-KAT-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kathua",
      "districtName": "Kathua",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_kathua_sdh",
      "name": "Sub-District / Civil Hospital Kathua ART Centre",
      "code": "JK-KAT-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kathua",
      "districtName": "Kathua",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_kathua",
      "name": "Other ART Centre in Kathua (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kathua",
      "districtName": "Kathua",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_kishtwar_dh",
      "name": "District Hospital Kishtwar ART Centre",
      "code": "JK-KIS-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kishtwar",
      "districtName": "Kishtwar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_kishtwar_sdh",
      "name": "Sub-District / Civil Hospital Kishtwar ART Centre",
      "code": "JK-KIS-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kishtwar",
      "districtName": "Kishtwar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_kishtwar",
      "name": "Other ART Centre in Kishtwar (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kishtwar",
      "districtName": "Kishtwar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_kulgam_dh",
      "name": "District Hospital Kulgam ART Centre",
      "code": "JK-KUL-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kulgam",
      "districtName": "Kulgam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_kulgam_sdh",
      "name": "Sub-District / Civil Hospital Kulgam ART Centre",
      "code": "JK-KUL-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kulgam",
      "districtName": "Kulgam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_kulgam",
      "name": "Other ART Centre in Kulgam (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kulgam",
      "districtName": "Kulgam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_kupwara_dh",
      "name": "District Hospital Kupwara ART Centre",
      "code": "JK-KUP-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kupwara",
      "districtName": "Kupwara",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_kupwara_sdh",
      "name": "Sub-District / Civil Hospital Kupwara ART Centre",
      "code": "JK-KUP-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kupwara",
      "districtName": "Kupwara",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_kupwara",
      "name": "Other ART Centre in Kupwara (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_kupwara",
      "districtName": "Kupwara",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_poonch_dh",
      "name": "District Hospital Poonch ART Centre",
      "code": "JK-POO-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_poonch",
      "districtName": "Poonch",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_poonch_sdh",
      "name": "Sub-District / Civil Hospital Poonch ART Centre",
      "code": "JK-POO-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_poonch",
      "districtName": "Poonch",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_poonch",
      "name": "Other ART Centre in Poonch (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_poonch",
      "districtName": "Poonch",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_pulwama_dh",
      "name": "District Hospital Pulwama ART Centre",
      "code": "JK-PUL-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_pulwama",
      "districtName": "Pulwama",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_pulwama_sdh",
      "name": "Sub-District / Civil Hospital Pulwama ART Centre",
      "code": "JK-PUL-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_pulwama",
      "districtName": "Pulwama",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_pulwama",
      "name": "Other ART Centre in Pulwama (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_pulwama",
      "districtName": "Pulwama",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_rajouri_dh",
      "name": "District Hospital Rajouri ART Centre",
      "code": "JK-RAJ-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_rajouri",
      "districtName": "Rajouri",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_rajouri_sdh",
      "name": "Sub-District / Civil Hospital Rajouri ART Centre",
      "code": "JK-RAJ-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_rajouri",
      "districtName": "Rajouri",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_rajouri",
      "name": "Other ART Centre in Rajouri (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_rajouri",
      "districtName": "Rajouri",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_ramban_dh",
      "name": "District Hospital Ramban ART Centre",
      "code": "JK-RAM-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_ramban",
      "districtName": "Ramban",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_ramban_sdh",
      "name": "Sub-District / Civil Hospital Ramban ART Centre",
      "code": "JK-RAM-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_ramban",
      "districtName": "Ramban",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_ramban",
      "name": "Other ART Centre in Ramban (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_ramban",
      "districtName": "Ramban",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_reasi_dh",
      "name": "District Hospital Reasi ART Centre",
      "code": "JK-REA-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_reasi",
      "districtName": "Reasi",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_reasi_sdh",
      "name": "Sub-District / Civil Hospital Reasi ART Centre",
      "code": "JK-REA-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_reasi",
      "districtName": "Reasi",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_reasi",
      "name": "Other ART Centre in Reasi (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_reasi",
      "districtName": "Reasi",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_samba_dh",
      "name": "District Hospital Samba ART Centre",
      "code": "JK-SAM-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_samba",
      "districtName": "Samba",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_samba_sdh",
      "name": "Sub-District / Civil Hospital Samba ART Centre",
      "code": "JK-SAM-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_samba",
      "districtName": "Samba",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_samba",
      "name": "Other ART Centre in Samba (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_samba",
      "districtName": "Samba",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_shopian_dh",
      "name": "District Hospital Shopian ART Centre",
      "code": "JK-SHO-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_shopian",
      "districtName": "Shopian",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_shopian_sdh",
      "name": "Sub-District / Civil Hospital Shopian ART Centre",
      "code": "JK-SHO-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_shopian",
      "districtName": "Shopian",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_shopian",
      "name": "Other ART Centre in Shopian (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_shopian",
      "districtName": "Shopian",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_srinagar_dh",
      "name": "District Hospital Srinagar ART Centre",
      "code": "JK-SRI-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_srinagar",
      "districtName": "Srinagar",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_srinagar_sdh",
      "name": "Sub-District / Civil Hospital Srinagar ART Centre",
      "code": "JK-SRI-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_srinagar",
      "districtName": "Srinagar",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_srinagar",
      "name": "Other ART Centre in Srinagar (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_srinagar",
      "districtName": "Srinagar",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_jk_udhampur_dh",
      "name": "District Hospital Udhampur ART Centre",
      "code": "JK-UDH-01",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_udhampur",
      "districtName": "Udhampur",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_jk_udhampur_sdh",
      "name": "Sub-District / Civil Hospital Udhampur ART Centre",
      "code": "JK-UDH-02",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_udhampur",
      "districtName": "Udhampur",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_jk_udhampur",
      "name": "Other ART Centre in Udhampur (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_jk_udhampur",
      "districtName": "Udhampur",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_jk",
      "name": "Other ART Centre in Jammu and Kashmir (Please specify)",
      "stateId": "state_jk",
      "stateName": "Jammu and Kashmir",
      "districtId": "dist_other_state_jk",
      "districtName": "Other District in Jammu and Kashmir",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_la_leh_dh",
      "name": "District Hospital Leh ART Centre",
      "code": "LA-LEH-01",
      "stateId": "state_la",
      "stateName": "Ladakh",
      "districtId": "dist_la_leh",
      "districtName": "Leh",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_la_leh_sdh",
      "name": "Sub-District / Civil Hospital Leh ART Centre",
      "code": "LA-LEH-02",
      "stateId": "state_la",
      "stateName": "Ladakh",
      "districtId": "dist_la_leh",
      "districtName": "Leh",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_la_leh",
      "name": "Other ART Centre in Leh (Please specify)",
      "stateId": "state_la",
      "stateName": "Ladakh",
      "districtId": "dist_la_leh",
      "districtName": "Leh",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_la_kargil_dh",
      "name": "District Hospital Kargil ART Centre",
      "code": "LA-KAR-01",
      "stateId": "state_la",
      "stateName": "Ladakh",
      "districtId": "dist_la_kargil",
      "districtName": "Kargil",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_la_kargil_sdh",
      "name": "Sub-District / Civil Hospital Kargil ART Centre",
      "code": "LA-KAR-02",
      "stateId": "state_la",
      "stateName": "Ladakh",
      "districtId": "dist_la_kargil",
      "districtName": "Kargil",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_la_kargil",
      "name": "Other ART Centre in Kargil (Please specify)",
      "stateId": "state_la",
      "stateName": "Ladakh",
      "districtId": "dist_la_kargil",
      "districtName": "Kargil",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_la",
      "name": "Other ART Centre in Ladakh (Please specify)",
      "stateId": "state_la",
      "stateName": "Ladakh",
      "districtId": "dist_other_state_la",
      "districtName": "Other District in Ladakh",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_ld_lakshadweep_dh",
      "name": "District Hospital Lakshadweep ART Centre",
      "code": "LD-LAK-01",
      "stateId": "state_ld",
      "stateName": "Lakshadweep",
      "districtId": "dist_ld_lakshadweep",
      "districtName": "Lakshadweep (Kavaratti)",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_ld_lakshadweep_sdh",
      "name": "Sub-District / Civil Hospital Lakshadweep ART Centre",
      "code": "LD-LAK-02",
      "stateId": "state_ld",
      "stateName": "Lakshadweep",
      "districtId": "dist_ld_lakshadweep",
      "districtName": "Lakshadweep (Kavaratti)",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_ld_lakshadweep",
      "name": "Other ART Centre in Lakshadweep (Please specify)",
      "stateId": "state_ld",
      "stateName": "Lakshadweep",
      "districtId": "dist_ld_lakshadweep",
      "districtName": "Lakshadweep (Kavaratti)",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_ld",
      "name": "Other ART Centre in Lakshadweep (Please specify)",
      "stateId": "state_ld",
      "stateName": "Lakshadweep",
      "districtId": "dist_other_state_ld",
      "districtName": "Other District in Lakshadweep",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_dist_py_karaikal_dh",
      "name": "District Hospital Karaikal ART Centre",
      "code": "PY-KAR-01",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_karaikal",
      "districtName": "Karaikal",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_py_karaikal_sdh",
      "name": "Sub-District / Civil Hospital Karaikal ART Centre",
      "code": "PY-KAR-02",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_karaikal",
      "districtName": "Karaikal",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_py_karaikal",
      "name": "Other ART Centre in Karaikal (Please specify)",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_karaikal",
      "districtName": "Karaikal",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_py_mahe_dh",
      "name": "District Hospital Mahe ART Centre",
      "code": "PY-MAH-01",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_mahe",
      "districtName": "Mahe",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_py_mahe_sdh",
      "name": "Sub-District / Civil Hospital Mahe ART Centre",
      "code": "PY-MAH-02",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_mahe",
      "districtName": "Mahe",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_py_mahe",
      "name": "Other ART Centre in Mahe (Please specify)",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_mahe",
      "districtName": "Mahe",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_py_puducherry_dh",
      "name": "District Hospital Puducherry ART Centre",
      "code": "PY-PUD-01",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_puducherry",
      "districtName": "Puducherry",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_py_puducherry_sdh",
      "name": "Sub-District / Civil Hospital Puducherry ART Centre",
      "code": "PY-PUD-02",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_puducherry",
      "districtName": "Puducherry",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_py_puducherry",
      "name": "Other ART Centre in Puducherry (Please specify)",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_puducherry",
      "districtName": "Puducherry",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_dist_py_yanam_dh",
      "name": "District Hospital Yanam ART Centre",
      "code": "PY-YAN-01",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_yanam",
      "districtName": "Yanam",
      "facilityType": "District Hospital",
      "active": true
    },
    {
      "id": "artc_dist_py_yanam_sdh",
      "name": "Sub-District / Civil Hospital Yanam ART Centre",
      "code": "PY-YAN-02",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_yanam",
      "districtName": "Yanam",
      "facilityType": "Sub-District Hospital",
      "active": true
    },
    {
      "id": "artc_other_dist_py_yanam",
      "name": "Other ART Centre in Yanam (Please specify)",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_py_yanam",
      "districtName": "Yanam",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other_dist_other_state_py",
      "name": "Other ART Centre in Puducherry (Please specify)",
      "stateId": "state_py",
      "stateName": "Puducherry",
      "districtId": "dist_other_state_py",
      "districtName": "Other District in Puducherry",
      "facilityType": "Other",
      "active": true
    },
    {
      "id": "artc_other_dist_other",
      "name": "Other ART Centre in Other District (Please specify)",
      "stateId": "state_other",
      "stateName": "Other State / Union Territory",
      "districtId": "dist_other",
      "districtName": "Other District",
      "facilityType": "Other / Private / NGO",
      "active": true
    },
    {
      "id": "artc_other",
      "name": "Other ART Centre (Please specify)",
      "stateId": "state_other",
      "stateName": "Other",
      "districtId": "dist_other",
      "districtName": "Other",
      "facilityType": "Other",
      "active": true
    }
  ]
};
