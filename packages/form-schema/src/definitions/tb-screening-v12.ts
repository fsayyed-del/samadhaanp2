// ============================================================================
// Samadhaan Phase 2: Closed-Settings TB Screening and Follow-up Platform
// Authoritative Form Definition & Multilingual XLSForm Literal Mapping
// Version: 12 (Kobo XLSForm literal parity)
// Languages: English, Hindi, Gujarati, Marathi
// Roles: coordinator ("Prison Coordinator / Peer Volunteer"), spm_me ("SPM / M&E")
// ============================================================================

export interface MultilingualText {
  en: string;
  hi?: string;
  gu?: string;
  mr?: string;
}

export type SupportedLanguage = 'en' | 'hi' | 'gu' | 'mr';

export interface ChoiceOption {
  id: string;
  label: MultilingualText;
  stateFilter?: string;
}

export interface ChoiceList {
  name: string;
  choices: ChoiceOption[];
}

export interface FormQuestionField {
  name: string;
  type:
    | 'text'
    | 'integer'
    | 'date'
    | 'select_one'
    | 'select_multiple'
    | 'note'
    | 'calculate'
    | 'begin_group'
    | 'end_group';
  label?: MultilingualText;
  hint?: MultilingualText;
  required?: boolean;
  appearance?: string;
  constraint?: string;
  constraintMessage?: MultilingualText;
  relevant?: string;
  choiceList?: string;
  calculation?: string;
  ownerRole?: 'coordinator' | 'spm_me' | 'both';
}

export interface FormGroup {
  name: string;
  label: MultilingualText;
  appearance?: string;
  relevant?: string;
  fields: FormQuestionField[];
}

export interface TBScreeningFormDefinition {
  formId: 'tb_screening_phase2';
  version: '12';
  title: MultilingualText;
  defaultLanguage: 'en';
  languages: SupportedLanguage[];
  groups: FormGroup[];
  choiceLists: Record<string, ChoiceOption[]>;
}

// ----------------------------------------------------------------------------
// Authoritative Choice Lists from XLSForm
// ----------------------------------------------------------------------------
export const TB_CHOICE_LISTS: Record<string, ChoiceOption[]> = {
  yes_no: [
    { id: 'yes', label: { en: 'Yes', hi: 'हाँ', gu: 'Yes', mr: 'Yes' } },
    { id: 'no', label: { en: 'No', hi: 'नहीं', gu: 'No', mr: 'No' } },
  ],

  qp6ix67: [
    { id: 'chandigarh', label: { en: 'Chandigarh', hi: 'चंडीगढ़', gu: 'Chandigarh', mr: 'Chandigarh' } },
    { id: 'dd___dnh', label: { en: 'DD & DNH', hi: 'दीव दमन और दादरा नगर हवेली', gu: 'DD & DNH', mr: 'DD & DNH' } },
    { id: 'goa', label: { en: 'Goa', hi: 'गोवा', gu: 'Goa', mr: 'Goa' } },
    { id: 'gujarat', label: { en: 'Gujarat', hi: 'गुजरात', gu: 'Gujarat', mr: 'Gujarat' } },
    { id: 'jammu_and_kashmir', label: { en: 'Jammu and Kashmir', hi: 'जम्मू और कश्मीर', gu: 'Jammu and Kashmir', mr: 'Jammu and Kashmir' } },
    { id: 'ladakh', label: { en: 'Ladakh', hi: 'लद्दाख', gu: 'Ladakh', mr: 'Ladakh' } },
    { id: 'madhya_pradesh', label: { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश', gu: 'Madhya Pradesh', mr: 'Madhya Pradesh' } },
    { id: 'maharashtra', label: { en: 'Maharashtra', hi: 'महाराष्ट्र', gu: 'Maharashtra', mr: 'Maharashtra' } },
    { id: 'mumbai', label: { en: 'Mumbai', hi: 'मुंबई', gu: 'Mumbai', mr: 'Mumbai' } },
    { id: 'uttarakhand', label: { en: 'Uttarakhand', hi: 'उत्तराखंड', gu: 'Uttarakhand', mr: 'Uttarakhand' } },
    { id: 'mizoram', label: { en: 'Mizoram', hi: 'मिजोरम', gu: 'Mizoram', mr: 'Mizoram' } },
    { id: 'manipur', label: { en: 'Manipur', hi: 'मणिपुर', gu: 'Manipur', mr: 'Manipur' } },
  ],

  districts_list: [
    // Gujarat
    { id: 'ahmedabad', label: { en: 'Ahmedabad', hi: 'अहमदाबाद', gu: 'Ahmedabad', mr: 'Ahmedabad' }, stateFilter: 'gujarat' },
    { id: 'amreli', label: { en: 'Amreli', hi: 'अमरेली', gu: 'Amreli', mr: 'Amreli' }, stateFilter: 'gujarat' },
    { id: 'anand', label: { en: 'Anand', hi: 'आनंद', gu: 'Anand', mr: 'Anand' }, stateFilter: 'gujarat' },
    { id: 'arvalli', label: { en: 'Arvalli', hi: 'अरवल्ली', gu: 'Arvalli', mr: 'Arvalli' }, stateFilter: 'gujarat' },
    { id: 'banaskantha', label: { en: 'Banaskantha', hi: 'बनासकांठा', gu: 'Banaskantha', mr: 'Banaskantha' }, stateFilter: 'gujarat' },
    { id: 'bharuch', label: { en: 'Bharuch', hi: 'भरूच', gu: 'Bharuch', mr: 'Bharuch' }, stateFilter: 'gujarat' },
    { id: 'bhavnagar', label: { en: 'Bhavnagar', hi: 'भावनगर', gu: 'Bhavnagar', mr: 'Bhavnagar' }, stateFilter: 'gujarat' },
    { id: 'botad', label: { en: 'Botad', hi: 'बोटाद', gu: 'Botad', mr: 'Botad' }, stateFilter: 'gujarat' },
    { id: 'chhota_udaipur', label: { en: 'Chhota Udaipur', hi: 'छोटा उदयपुर', gu: 'Chhota Udaipur', mr: 'Chhota Udaipur' }, stateFilter: 'gujarat' },
    { id: 'dahod', label: { en: 'Dahod', hi: 'दाहोद', gu: 'Dahod', mr: 'Dahod' }, stateFilter: 'gujarat' },
    { id: 'dang', label: { en: 'Dang', hi: 'डांग', gu: 'Dang', mr: 'Dang' }, stateFilter: 'gujarat' },
    { id: 'devbhoomi_dwarka', label: { en: 'Devbhoomi Dwarka', hi: 'देवभूमि द्वारका', gu: 'Devbhoomi Dwarka', mr: 'Devbhoomi Dwarka' }, stateFilter: 'gujarat' },
    { id: 'gandhinagar', label: { en: 'Gandhinagar', hi: 'गांधीनगर', gu: 'Gandhinagar', mr: 'Gandhinagar' }, stateFilter: 'gujarat' },
    { id: 'gir_somnath', label: { en: 'Gir Somnath', hi: 'गिर सोमनाथ', gu: 'Gir Somnath', mr: 'Gir Somnath' }, stateFilter: 'gujarat' },
    { id: 'jamnagar', label: { en: 'Jamnagar', hi: 'जामनगर', gu: 'Jamnagar', mr: 'Jamnagar' }, stateFilter: 'gujarat' },
    { id: 'junagadh', label: { en: 'Junagadh', hi: 'जूनागढ़', gu: 'Junagadh', mr: 'Junagadh' }, stateFilter: 'gujarat' },
    { id: 'kheda', label: { en: 'Kheda', hi: 'खेड़ा', gu: 'Kheda', mr: 'Kheda' }, stateFilter: 'gujarat' },
    { id: 'kutch', label: { en: 'Kutch', hi: 'कच्छ', gu: 'Kutch', mr: 'Kutch' }, stateFilter: 'gujarat' },
    { id: 'mahisagar', label: { en: 'Mahisagar', hi: 'महिसागर', gu: 'Mahisagar', mr: 'Mahisagar' }, stateFilter: 'gujarat' },
    { id: 'mehsana', label: { en: 'Mehsana', hi: 'मेहसाणा', gu: 'Mehsana', mr: 'Mehsana' }, stateFilter: 'gujarat' },
    { id: 'morbi', label: { en: 'Morbi', hi: 'मोरबी', gu: 'Morbi', mr: 'Morbi' }, stateFilter: 'gujarat' },
    { id: 'narmada', label: { en: 'Narmada', hi: 'नर्मदा', gu: 'Narmada', mr: 'Narmada' }, stateFilter: 'gujarat' },
    { id: 'navsari', label: { en: 'Navsari', hi: 'नवसारी', gu: 'Navsari', mr: 'Navsari' }, stateFilter: 'gujarat' },
    { id: 'panchmahal', label: { en: 'Panchmahal', hi: 'पंचमहाल', gu: 'Panchmahal', mr: 'Panchmahal' }, stateFilter: 'gujarat' },
    { id: 'patan', label: { en: 'Patan', hi: 'पाटन', gu: 'Patan', mr: 'Patan' }, stateFilter: 'gujarat' },
    { id: 'porbandar', label: { en: 'Porbandar', hi: 'पोरबंदर', gu: 'Porbandar', mr: 'Porbandar' }, stateFilter: 'gujarat' },
    { id: 'rajkot', label: { en: 'Rajkot', hi: 'राजकोट', gu: 'Rajkot', mr: 'Rajkot' }, stateFilter: 'gujarat' },
    { id: 'sabarkantha', label: { en: 'Sabarkantha', hi: 'साबरकांठा', gu: 'Sabarkantha', mr: 'Sabarkantha' }, stateFilter: 'gujarat' },
    { id: 'surat', label: { en: 'Surat', hi: 'सूरत', gu: 'Surat', mr: 'Surat' }, stateFilter: 'gujarat' },
    { id: 'surendranagar', label: { en: 'Surendranagar', hi: 'सुरेंद्रनगर', gu: 'Surendranagar', mr: 'Surendranagar' }, stateFilter: 'gujarat' },
    { id: 'tapi', label: { en: 'Tapi', hi: 'तापी', gu: 'Tapi', mr: 'Tapi' }, stateFilter: 'gujarat' },
    { id: 'vadodara', label: { en: 'Vadodara', hi: 'वडोदरा', gu: 'Vadodara', mr: 'Vadodara' }, stateFilter: 'gujarat' },
    { id: 'valsad', label: { en: 'Valsad', hi: 'वलसाड', gu: 'Valsad', mr: 'Valsad' }, stateFilter: 'gujarat' },
    { id: 'other_gujarat', label: { en: 'Other (specify)', hi: 'अन्य (विवरण दें)', gu: 'Other (specify)', mr: 'इतर (सांगा)' }, stateFilter: 'gujarat' },

    // Madhya Pradesh
    { id: 'bhopal', label: { en: 'Bhopal', hi: 'भोपाल', gu: 'Bhopal', mr: 'Bhopal' }, stateFilter: 'madhya_pradesh' },
    { id: 'indore', label: { en: 'Indore', hi: 'इंदौर', gu: 'Indore', mr: 'Indore' }, stateFilter: 'madhya_pradesh' },
    { id: 'gwalior', label: { en: 'Gwalior', hi: 'ग्वालियर', gu: 'Gwalior', mr: 'Gwalior' }, stateFilter: 'madhya_pradesh' },
    { id: 'jabalpur', label: { en: 'Jabalpur', hi: 'जबलपुर', gu: 'Jabalpur', mr: 'Jabalpur' }, stateFilter: 'madhya_pradesh' },
    { id: 'ujjain', label: { en: 'Ujjain', hi: 'उज्जैन', gu: 'Ujjain', mr: 'Ujjain' }, stateFilter: 'madhya_pradesh' },
    { id: 'sagar', label: { en: 'Sagar', hi: 'सागर', gu: 'Sagar', mr: 'Sagar' }, stateFilter: 'madhya_pradesh' },
    { id: 'satna', label: { en: 'Satna', hi: 'सतना', gu: 'Satna', mr: 'Satna' }, stateFilter: 'madhya_pradesh' },
    { id: 'rewa', label: { en: 'Rewa', hi: 'रीवा', gu: 'Rewa', mr: 'Rewa' }, stateFilter: 'madhya_pradesh' },
    { id: 'ratlam', label: { en: 'Ratlam', hi: 'रतलाम', gu: 'Ratlam', mr: 'Ratlam' }, stateFilter: 'madhya_pradesh' },
    { id: 'other_madhya_pradesh', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'madhya_pradesh' },

    // Maharashtra
    { id: 'pune', label: { en: 'Pune', hi: 'पुणे', gu: 'Pune', mr: 'पुणे' }, stateFilter: 'maharashtra' },
    { id: 'nagpur', label: { en: 'Nagpur', hi: 'नागपुर', gu: 'Nagpur', mr: 'नागपूर' }, stateFilter: 'maharashtra' },
    { id: 'thane', label: { en: 'Thane', hi: 'ठाणे', gu: 'Thane', mr: 'ठाणे' }, stateFilter: 'maharashtra' },
    { id: 'nashik', label: { en: 'Nashik', hi: 'नाशिक', gu: 'Nashik', mr: 'नाशिक' }, stateFilter: 'maharashtra' },
    { id: 'chhatrapati_sambhajinagar_aurangabad', label: { en: 'Chhatrapati Sambhajinagar (Aurangabad)', hi: 'छत्रपति संभाजीनगर', gu: 'Aurangabad', mr: 'छत्रपती संभाजीनगर' }, stateFilter: 'maharashtra' },
    { id: 'kolhapur', label: { en: 'Kolhapur', hi: 'कोल्हापुर', gu: 'Kolhapur', mr: 'कोल्हापूर' }, stateFilter: 'maharashtra' },
    { id: 'solapur', label: { en: 'Solapur', hi: 'सोलापुर', gu: 'Solapur', mr: 'सोलापूर' }, stateFilter: 'maharashtra' },
    { id: 'amravati', label: { en: 'Amravati', hi: 'अमरावती', gu: 'Amravati', mr: 'अमरावती' }, stateFilter: 'maharashtra' },
    { id: 'nanded', label: { en: 'Nanded', hi: 'नांदेड़', gu: 'Nanded', mr: 'नांदेड' }, stateFilter: 'maharashtra' },
    { id: 'sangli', label: { en: 'Sangli', hi: 'सांगली', gu: 'Sangli', mr: 'सांगली' }, stateFilter: 'maharashtra' },
    { id: 'jalgaon', label: { en: 'Jalgaon', hi: 'जलगांव', gu: 'Jalgaon', mr: 'जळगाव' }, stateFilter: 'maharashtra' },
    { id: 'akola', label: { en: 'Akola', hi: 'अकोला', gu: 'Akola', mr: 'अकोला' }, stateFilter: 'maharashtra' },
    { id: 'latur', label: { en: 'Latur', hi: 'लातूर', gu: 'Latur', mr: 'लातूर' }, stateFilter: 'maharashtra' },
    { id: 'dhule', label: { en: 'Dhule', hi: 'धुले', gu: 'Dhule', mr: 'धुळे' }, stateFilter: 'maharashtra' },
    { id: 'ahilyanagar_ahmednagar', label: { en: 'Ahilyanagar (Ahmednagar)', hi: 'अहिल्यानगर', gu: 'Ahmednagar', mr: 'अहिल्यानगर' }, stateFilter: 'maharashtra' },
    { id: 'chandrapur', label: { en: 'Chandrapur', hi: 'चंद्रपुर', gu: 'Chandrapur', mr: 'चंद्रपूर' }, stateFilter: 'maharashtra' },
    { id: 'parbhani', label: { en: 'Parbhani', hi: 'परभणी', gu: 'Parbhani', mr: 'परभणी' }, stateFilter: 'maharashtra' },
    { id: 'jalna', label: { en: 'Jalna', hi: 'जालना', gu: 'Jalna', mr: 'जालना' }, stateFilter: 'maharashtra' },
    { id: 'beed', label: { en: 'Beed', hi: 'बीड', gu: 'Beed', mr: 'बीड' }, stateFilter: 'maharashtra' },
    { id: 'satara', label: { en: 'Satara', hi: 'सातारा', gu: 'Satara', mr: 'सातारा' }, stateFilter: 'maharashtra' },
    { id: 'yavatmal', label: { en: 'Yavatmal', hi: 'यवतमाळ', gu: 'Yavatmal', mr: 'यवतमाळ' }, stateFilter: 'maharashtra' },
    { id: 'other_maharashtra', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'maharashtra' },

    // Mumbai
    { id: 'mumbai_mumbai_city', label: { en: 'Mumbai City', hi: 'मुंबई शहर', gu: 'Mumbai City', mr: 'मुंबई शहर' }, stateFilter: 'mumbai' },
    { id: 'mumbai_suburban', label: { en: 'Mumbai Suburban', hi: 'मुंबई उपनगर', gu: 'Mumbai Suburban', mr: 'मुंबई उपनगर' }, stateFilter: 'mumbai' },
    { id: 'other_mumbai', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'mumbai' },

    // Uttarakhand
    { id: 'dehradun', label: { en: 'Dehradun', hi: 'देहरादून', gu: 'Dehradun', mr: 'Dehradun' }, stateFilter: 'uttarakhand' },
    { id: 'haridwar', label: { en: 'Haridwar', hi: 'हरिद्वार', gu: 'Haridwar', mr: 'Haridwar' }, stateFilter: 'uttarakhand' },
    { id: 'nainital', label: { en: 'Nainital', hi: 'नैनीताल', gu: 'Nainital', mr: 'Nainital' }, stateFilter: 'uttarakhand' },
    { id: 'udham_singh_nagar', label: { en: 'Udham Singh Nagar', hi: 'उधम सिंह नगर', gu: 'Udham Singh Nagar', mr: 'Udham Singh Nagar' }, stateFilter: 'uttarakhand' },
    { id: 'almora', label: { en: 'Almora', hi: 'अल्मोड़ा', gu: 'Almora', mr: 'Almora' }, stateFilter: 'uttarakhand' },
    { id: 'pauri_garhwal', label: { en: 'Pauri Garhwal', hi: 'पौड़ी गढ़वाल', gu: 'Pauri Garhwal', mr: 'Pauri Garhwal' }, stateFilter: 'uttarakhand' },
    { id: 'tehri_garhwal', label: { en: 'Tehri Garhwal', hi: 'टिहरी गढ़वाल', gu: 'Tehri Garhwal', mr: 'Tehri Garhwal' }, stateFilter: 'uttarakhand' },
    { id: 'other_uttarakhand', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'uttarakhand' },

    // Manipur
    { id: 'imphal_east', label: { en: 'Imphal East', hi: 'इम्फाल पूर्व', gu: 'Imphal East', mr: 'Imphal East' }, stateFilter: 'manipur' },
    { id: 'imphal_west', label: { en: 'Imphal West', hi: 'इम्फाल पश्चिम', gu: 'Imphal West', mr: 'Imphal West' }, stateFilter: 'manipur' },
    { id: 'bishnupur', label: { en: 'Bishnupur', hi: 'विष्णुपुर', gu: 'Bishnupur', mr: 'Bishnupur' }, stateFilter: 'manipur' },
    { id: 'thoubal', label: { en: 'Thoubal', hi: 'थौबल', gu: 'Thoubal', mr: 'Thoubal' }, stateFilter: 'manipur' },
    { id: 'churachandpur', label: { en: 'Churachandpur', hi: 'चुराचांदपुर', gu: 'Churachandpur', mr: 'Churachandpur' }, stateFilter: 'manipur' },
    { id: 'senapati', label: { en: 'Senapati', hi: 'सेनापति', gu: 'Senapati', mr: 'Senapati' }, stateFilter: 'manipur' },
    { id: 'ukhrul', label: { en: 'Ukhrul', hi: 'उखरुल', gu: 'Ukhrul', mr: 'Ukhrul' }, stateFilter: 'manipur' },
    { id: 'other_manipur', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'manipur' },

    // Mizoram
    { id: 'aizawl', label: { en: 'Aizawl', hi: 'आइजोल', gu: 'Aizawl', mr: 'Aizawl' }, stateFilter: 'mizoram' },
    { id: 'lunglei', label: { en: 'Lunglei', hi: 'लुंगलेई', gu: 'Lunglei', mr: 'Lunglei' }, stateFilter: 'mizoram' },
    { id: 'champhai', label: { en: 'Champhai', hi: 'चम्फाई', gu: 'Champhai', mr: 'Champhai' }, stateFilter: 'mizoram' },
    { id: 'kolasib', label: { en: 'Kolasib', hi: 'कोलासिब', gu: 'Kolasib', mr: 'Kolasib' }, stateFilter: 'mizoram' },
    { id: 'serchhip', label: { en: 'Serchhip', hi: 'सेरछिप', gu: 'Serchhip', mr: 'Serchhip' }, stateFilter: 'mizoram' },
    { id: 'mamit', label: { en: 'Mamit', hi: 'मामित', gu: 'Mamit', mr: 'Mamit' }, stateFilter: 'mizoram' },
    { id: 'lawngtlai', label: { en: 'Lawngtlai', hi: 'लॉंगत्लाइ', gu: 'Lawngtlai', mr: 'Lawngtlai' }, stateFilter: 'mizoram' },
    { id: 'siaha', label: { en: 'Siaha', hi: 'सियाहा', gu: 'Siaha', mr: 'Siaha' }, stateFilter: 'mizoram' },
    { id: 'other_mizoram', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'mizoram' },

    // J&K
    { id: 'srinagar', label: { en: 'Srinagar', hi: 'श्रीनगर', gu: 'Srinagar', mr: 'Srinagar' }, stateFilter: 'jammu_and_kashmir' },
    { id: 'jammu', label: { en: 'Jammu', hi: 'जम्मू', gu: 'Jammu', mr: 'Jammu' }, stateFilter: 'jammu_and_kashmir' },
    { id: 'anantnag', label: { en: 'Anantnag', hi: 'अनंतनाग', gu: 'Anantnag', mr: 'Anantnag' }, stateFilter: 'jammu_and_kashmir' },
    { id: 'baramulla', label: { en: 'Baramulla', hi: 'बारामूला', gu: 'Baramulla', mr: 'Baramulla' }, stateFilter: 'jammu_and_kashmir' },
    { id: 'kathua', label: { en: 'Kathua', hi: 'कठुआ', gu: 'Kathua', mr: 'Kathua' }, stateFilter: 'jammu_and_kashmir' },
    { id: 'pulwama', label: { en: 'Pulwama', hi: 'पुलवामा', gu: 'Pulwama', mr: 'Pulwama' }, stateFilter: 'jammu_and_kashmir' },
    { id: 'udhampur', label: { en: 'Udhampur', hi: 'उधमपुर', gu: 'Udhampur', mr: 'Udhampur' }, stateFilter: 'jammu_and_kashmir' },
    { id: 'other_jammu_and_kashmir', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'jammu_and_kashmir' },

    // Ladakh
    { id: 'leh', label: { en: 'Leh', hi: 'लेह', gu: 'Leh', mr: 'Leh' }, stateFilter: 'ladakh' },
    { id: 'kargil', label: { en: 'Kargil', hi: 'कारगिल', gu: 'Kargil', mr: 'Kargil' }, stateFilter: 'ladakh' },
    { id: 'other_ladakh', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'ladakh' },

    // Goa
    { id: 'north_goa', label: { en: 'North Goa', hi: 'उत्तर गोवा', gu: 'North Goa', mr: 'उत्तर गोवा' }, stateFilter: 'goa' },
    { id: 'south_goa', label: { en: 'South Goa', hi: 'दक्षिण गोवा', gu: 'South Goa', mr: 'दक्षिण गोवा' }, stateFilter: 'goa' },
    { id: 'other_goa', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'goa' },

    // Chandigarh
    { id: 'chandigarh', label: { en: 'Chandigarh', hi: 'चंडीगढ़', gu: 'Chandigarh', mr: 'Chandigarh' }, stateFilter: 'chandigarh' },
    { id: 'other_chandigarh', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'chandigarh' },

    // DD & DNH
    { id: 'daman', label: { en: 'Daman', hi: 'दमन', gu: 'Daman', mr: 'Daman' }, stateFilter: 'dd___dnh' },
    { id: 'diu', label: { en: 'Diu', hi: 'दीव', gu: 'Diu', mr: 'Diu' }, stateFilter: 'dd___dnh' },
    { id: 'dadra_and_nagar_haveli', label: { en: 'Dadra and Nagar Haveli', hi: 'दादरा और नगर हवेली', gu: 'Dadra & Nagar Haveli', mr: 'दादरा आणि नगर हवेली' }, stateFilter: 'dd___dnh' },
    { id: 'other_dd___dnh', label: { en: 'Other (specify)', hi: 'अन्य', gu: 'Other', mr: 'इतर' }, stateFilter: 'dd___dnh' },
  ],

  wi7ed74: [
    { id: 'CJ', label: { en: 'Central Jail', hi: 'केंद्रीय कारागार', gu: 'Central Jail', mr: 'मध्यवर्ती कारागृह' } },
    { id: 'DJ', label: { en: 'District Jail', hi: 'जिला कारागार', gu: 'District Jail', mr: 'जिल्हा कारागृह' } },
    { id: 'SJ', label: { en: 'Sub Jail', hi: 'उप कारागार', gu: 'Sub Jail', mr: 'उप कारागृह' } },
    { id: 'SPJ', label: { en: 'Special Jail', hi: 'विशेष कारागार', gu: 'Special Jail', mr: 'विशेष कारागृह' } },
    { id: 'OJ', label: { en: 'Open Jail', hi: 'खुला कारागार', gu: 'Open Jail', mr: 'खुले कारागृह' } },
    { id: 'BJ', label: { en: 'Borstal Jail', hi: 'बोर्स्टल जेल', gu: 'Borstal Jail', mr: 'बोर्स्टल जेल' } },
    { id: 'WJ', label: { en: 'Women Jail', hi: 'महिला कारागार', gu: 'Women Jail', mr: 'महिला कारागृह' } },
    { id: 'OTJ', label: { en: 'Other Jail', hi: 'अन्य जेल', gu: 'Other Jail', mr: 'इतर जेल' } },
    { id: 'OT', label: { en: 'Others', hi: 'अन्य', gu: 'Others', mr: 'इतर' } },
    { id: 'SS', label: { en: 'Shakti Sadan', hi: 'शक्ति सदन', gu: 'Shakti Sadan', mr: 'शक्ती सदन' } },
    { id: 'SG', label: { en: 'Swadhar Greh', hi: 'स्वाधार गृह', gu: 'Swadhar Greh', mr: 'स्वाधार गृह' } },
    { id: 'UH', label: { en: 'Ujjawala Home', hi: 'उज्ज्वला होम', gu: 'Ujjawala Home', mr: 'उज्ज्वला होम' } },
    { id: 'NN', label: { en: 'Nari Niketan', hi: 'नारी निकेतन', gu: 'Nari Niketan', mr: 'नारी निकेतन' } },
    { id: 'OSC', label: { en: 'One Stop Center', hi: 'वन स्टॉप सेंटर', gu: 'One Stop Center', mr: 'वन स्टॉप सेंटर' } },
    { id: 'OSRH', label: { en: 'Other State Run Home', hi: 'अन्य राज्य संचालित गृह', gu: 'Other State Run Home', mr: 'इतर राज्य संचालित गृह' } },
    { id: 'JHCCI', label: { en: 'Juvenile Homes & CCI', hi: 'बाल सुधार गृह / सीसीआई', gu: 'Juvenile Homes & CCI', mr: 'बाल सुधार गृह / सीसीआय' } },
    { id: 'DDRC', label: { en: 'DDRC/DDAC/Pvt. DAC', hi: 'नशामुक्ति केंद्र / डीडीआरसी', gu: 'DDRC/DDAC/Pvt. DAC', mr: 'डीडीआरसी' } },
  ],

  lg13r45: [
    { id: 'prison', label: { en: 'Prison', hi: 'कारागार / जेल', gu: 'Prison', mr: 'कारागृह' } },
    { id: 'other_closed_setting', label: { en: 'Other Closed Setting', hi: 'अन्य बंद संस्थान', gu: 'Other Closed Setting', mr: 'इतर बंद संस्था' } },
    { id: 'jh_cci', label: { en: 'JH-CCI', hi: 'बाल सुधार गृह (JH-CCI)', gu: 'JH-CCI', mr: 'JH-CCI' } },
    { id: 'ddrc', label: { en: 'DDRC', hi: 'पुनर्वास केंद्र (DDRC)', gu: 'DDRC', mr: 'DDRC' } },
  ],

  zr31w39: [
    { id: 'under_trial', label: { en: 'Under Trial', hi: 'विचाराधीन कैदी (अंडर ट्रायल)', gu: 'Under Trial', mr: 'न्यायप्रविष्ट कैदी' } },
    { id: 'convicted', label: { en: 'Convicted', hi: 'दोषसिद्ध कैदी (कनविक्‍टेड)', gu: 'Convicted', mr: 'दोषसिद्ध कैदी' } },
    { id: 'other', label: { en: 'Other', hi: 'अन्य', gu: 'Other', mr: 'इतर' } },
  ],

  uy7wx80: [
    { id: 'male', label: { en: 'Male', hi: 'पुरुष', gu: 'Male', mr: 'पुरुष' } },
    { id: 'female', label: { en: 'Female', hi: 'महिला', gu: 'Female', mr: 'महिला' } },
    { id: 'tg', label: { en: 'TG (Transgender)', hi: 'ट्रांसजेंडर / अन्य', gu: 'TG', mr: 'तृतीयपंथी' } },
  ],

  contact_skip_reason: [
    { id: 'no_phone', label: { en: 'Does not have a phone', hi: 'फोन नहीं है', gu: 'Does not have a phone', mr: 'फोन नाही' } },
    { id: 'refused', label: { en: 'Refused to share', hi: 'साझा करने से इनकार', gu: 'Refused to share', mr: 'सामायिक करण्यास नकार' } },
    { id: 'other_reason', label: { en: 'Other reason', hi: 'अन्य कारण', gu: 'Other reason', mr: 'इतर कारण' } },
  ],

  country_list: [
    { id: 'india', label: { en: 'India', hi: 'भारत', gu: 'India', mr: 'भारत' } },
    { id: 'nepal', label: { en: 'Nepal', hi: 'नेपाल', gu: 'Nepal', mr: 'नेपाळ' } },
    { id: 'bangladesh', label: { en: 'Bangladesh', hi: 'बांग्लादेश', gu: 'Bangladesh', mr: 'बांगलादेश' } },
    { id: 'myanmar', label: { en: 'Myanmar', hi: 'म्यांमार', gu: 'Myanmar', mr: 'म्यानमार' } },
    { id: 'afghanistan', label: { en: 'Afghanistan', hi: 'अफगानिस्तान', gu: 'Afghanistan', mr: 'अफगाणिस्तान' } },
    { id: 'pakistan', label: { en: 'Pakistan', hi: 'पाकिस्तान', gu: 'Pakistan', mr: 'पाकिस्तान' } },
    { id: 'sri_lanka', label: { en: 'Sri Lanka', hi: 'श्रीलंका', gu: 'Sri Lanka', mr: 'श्रीलंका' } },
    { id: 'bhutan', label: { en: 'Bhutan', hi: 'भूटान', gu: 'Bhutan', mr: 'भूतान' } },
    { id: 'nigeria', label: { en: 'Nigeria', hi: 'नाइजीरिया', gu: 'Nigeria', mr: 'नायजेरिया' } },
    { id: 'kenya', label: { en: 'Kenya', hi: 'केन्या', gu: 'Kenya', mr: 'केनिया' } },
    { id: 'other_country', label: { en: 'Other (not listed)', hi: 'अन्य देश', gu: 'Other (not listed)', mr: 'इतर देश' } },
  ],

  bg4cn19: [
    { id: 'Suspected_TB_CASE', label: { en: 'Suspected TB CASE', hi: 'संदिग्ध टीबी केस', gu: 'Suspected TB CASE', mr: 'संशयित क्षयरोग रुग्ण' } },
    { id: 'NORMAL', label: { en: 'NORMAL', hi: 'सामान्य (नॉर्मल)', gu: 'NORMAL', mr: 'सामान्य' } },
  ],

  oq8ua69: [
    { id: 'cough_of_any_duration', label: { en: 'Cough', hi: 'खांसी', gu: 'Cough', mr: 'खोकला' } },
    { id: 'fever', label: { en: 'Haemoptysis (Coughing blood)', hi: 'खून की उल्टी / खांसी में खून', gu: 'Haemoptysis', mr: 'खोकलयातून रक्त पडणे' } },
    { id: 'weight_loss', label: { en: 'Chest Pain', hi: 'सीने में दर्द', gu: 'Chest Pain', mr: 'छातीत दुखणे' } },
    { id: 'night_sweats', label: { en: 'Fever', hi: 'बुखार', gu: 'Fever', mr: 'ताप' } },
    { id: 'lymph_nodes', label: { en: 'Night Sweats', hi: 'रात को पसीना आना', gu: 'Night Sweats', mr: 'रात्री घाम येणे' } },
    { id: 'loss_of_appetite', label: { en: 'Loss of Appetite', hi: 'भूख में कमी', gu: 'Loss of Appetite', mr: 'भूक मंदावणे' } },
    { id: 'Weight_Loss_2', label: { en: 'Weight Loss', hi: 'वजन कम होना', gu: 'Weight Loss', mr: 'वजन कमी होणे' } },
    { id: 'Dyspnea', label: { en: 'Dyspnea (Shortness of breath)', hi: 'सांस फूलना', gu: 'Dyspnea', mr: 'श्वास घेण्यास त्रास' } },
    { id: 'Fatigue', label: { en: 'Fatigue', hi: 'थकान / कमजोरी', gu: 'Fatigue', mr: 'अशक्तपणा' } },
    { id: 'Reduced_Physical_Activity', label: { en: 'Reduced Physical Activity', hi: 'शारीरिक गतिविधि में कमी', gu: 'Reduced Physical Activity', mr: 'शारीरिक हालचाली मंदावणे' } },
    { id: 'No_Symptomps', label: { en: 'No Symptoms', hi: 'कोई लक्षण नहीं', gu: 'No Symptoms', mr: 'कोणतीही लक्षणे नाहीत' } },
  ],

  ay2bz68: [
    { id: 'yes', label: { en: 'Yes', hi: 'हाँ', gu: 'Yes', mr: 'होय' } },
    { id: 'no', label: { en: 'No', hi: 'नहीं', gu: 'No', mr: 'नाही' } },
  ],

  vy75i97: [
    { id: 'yes', label: { en: 'Yes', hi: 'हाँ (टीबी की पुष्टि)', gu: 'Yes', mr: 'होय' } },
    { id: 'no', label: { en: 'No', hi: 'नहीं', gu: 'No', mr: 'नाही' } },
    { id: 'unknown', label: { en: 'Unknown / Inconclusive', hi: 'अज्ञात / अनिर्णीत', gu: 'Unknown', mr: 'माहित नाही' } },
  ],

  au6nz98: [
    { id: 'Pulmonary_tuberculosis_(PTB)', label: { en: 'Pulmonary (Lungs)', hi: 'फुफ्फुसीय टीबी (फेफड़े)', gu: 'Pulmonary', mr: 'फुफ्फुसीय क्षयरोग' } },
    { id: 'Extrapulmonary_tuberculosis_(EPTB)', label: { en: 'Extrapulmonary Tuberculosis', hi: 'गैर-फुफ्फुसीय टीबी', gu: 'Extrapulmonary Tuberculosis', mr: 'फुफ्फुसाव्यतिरिक्त क्षयरोग' } },
    { id: 'unknown', label: { en: 'Unknown', hi: 'अज्ञात', gu: 'Unknown', mr: 'अज्ञात' } },
  ],

  el3rs46: [
    { id: 'dmc_designated_microscopy_centre', label: { en: 'DMC-Designated microscopy centre', hi: 'DMC-नामित माइक्रोस्कोपी केंद्र', gu: 'DMC', mr: 'DMC' } },
    { id: 'tdc_tb_diagnostic_centre', label: { en: 'TDC-TB Diagnostic Centre', hi: 'TDC-टीबी निदान केंद्र', gu: 'TDC', mr: 'TDC' } },
    { id: 'cbnaat', label: { en: 'CBNAAT Lab', hi: 'CBNAAT प्रयोगशाला', gu: 'CBNAAT', mr: 'CBNAAT' } },
    { id: 'dst_drug_susceptibility_testing', label: { en: 'DST-Drug susceptibility testing', hi: 'DST-दवा संवेदनशीलता परीक्षण', gu: 'DST', mr: 'DST' } },
    { id: 'radiology', label: { en: 'Radiology / Hospital', hi: 'रेडियोलॉजी / अस्पताल', gu: 'Radiology', mr: 'रेडिओलॉजी' } },
    { id: 'histopathology', label: { en: 'Histopathology', hi: 'हिस्टोपैथोलॉजी', gu: 'Histopathology', mr: 'हिस्टोपॅथॉलॉजी' } },
    { id: 'art_centre', label: { en: 'ART Centre', hi: 'एआरटी केंद्र', gu: 'ART Centre', mr: 'एआरटी केंद्र' } },
    { id: 'pvt____others', label: { en: 'Pvt. & Others', hi: 'निजी एवं अन्य', gu: 'Pvt. & Others', mr: 'खाजगी व इतर' } },
  ],

  lc95g29: [
    { id: 'positive', label: { en: 'Positive', hi: 'पॉजिटिव (Positive)', gu: 'Positive', mr: 'पॉझिटिव्ह' } },
    { id: 'negative', label: { en: 'Negative', hi: 'नेगेटिव (Negative)', gu: 'Negative', mr: 'निगेटिव्ह' } },
    { id: 'unknown', label: { en: 'Unknown / Not Tested', hi: 'अज्ञात / परीक्षण नहीं हुआ', gu: 'Unknown', mr: 'अज्ञात' } },
  ],

  no7du10: [
    { id: 'pre_art', label: { en: 'Pre ART', hi: 'प्री-एआरटी (Pre ART)', gu: 'Pre ART', mr: 'प्री-एआरटी' } },
    { id: 'on_art', label: { en: 'On ART', hi: 'एआरटी पर (On ART)', gu: 'On ART', mr: 'एआरटी सुरू' } },
  ],
};

// ----------------------------------------------------------------------------
// Authoritative 10-Group Survey Definition
// ----------------------------------------------------------------------------
export const TBScreeningSurveyV12: TBScreeningFormDefinition = {
  formId: 'tb_screening_phase2',
  version: '12',
  title: {
    en: 'TB Screening & Care Program in Closed Settings',
    hi: 'बंद संस्थानों में टीबी स्क्रीनिंग एवं देखभाल कार्यक्रम',
    gu: 'ટીબી સ્ક્રીનિંગ અને સંભાળ કાર્યક્રમ',
    mr: 'बंदिस्त संस्थांमध्ये क्षयरोग तपासणी व काळजी कार्यक्रम',
  },
  defaultLanguage: 'en',
  languages: ['en', 'hi', 'gu', 'mr'],
  choiceLists: TB_CHOICE_LISTS,
  groups: [
    // 1 of 10 | Consent
    {
      name: 'grp_consent',
      label: {
        en: '1 of 10  |  Consent',
        hi: '1/10  |  सहमति',
        gu: '1/10  |  સહમતિ',
        mr: '1/10  |  संमती',
      },
      appearance: 'field-list',
      fields: [
        {
          name: 'note_consent_header',
          type: 'note',
          label: {
            en: '--- TB SCREENING PROGRAM ---\nConfirm before proceeding.',
            hi: '--- टीबी स्क्रीनिंग प्रोग्राम ---\nआगे बढ़ने से पहले पुष्टि करें।',
            gu: 'ટીબી સ્ક્રીનિંગ પ્રોગ્રામ',
            mr: 'टीबी तपासणी कार्यक्रम',
          },
          ownerRole: 'coordinator',
        },
        {
          name: 'consent_obtained',
          type: 'select_one',
          choiceList: 'yes_no',
          label: {
            en: 'Verbal consent obtained from inmate?',
            hi: 'क्या कैदी से मौखिक सहमति ली गई?',
            gu: 'કેદીની મૌખિક સંમતિ મળી?',
            mr: 'कैद्याची तोंडी संमती मिळाली?',
          },
          hint: {
            en: 'Mandatory. Cannot proceed without consent.',
            hi: 'अनिवार्य। सहमति के बिना आगे नहीं बढ़ सकते।',
          },
          required: true,
          appearance: 'quick',
          constraint: ". = 'yes'",
          constraintMessage: {
            en: 'Consent required to proceed with screening.',
            hi: 'स्क्रीनिंग जारी रखने के लिए सहमति आवश्यक है।',
          },
          ownerRole: 'coordinator',
        },
        {
          name: 'note_stop',
          type: 'note',
          label: {
            en: '[ STOP ] Cannot proceed without consent.',
            hi: '[ रुकें ] सहमति के बिना आगे नहीं बढ़ा जा सकता।',
            gu: '[ STOP ] Cannot proceed without consent.',
            mr: '[ STOP ] Cannot proceed without consent.',
          },
          relevant: "${consent_obtained} = 'no'",
          ownerRole: 'coordinator',
        },
      ],
    },

    // 2 of 10 | Screening Details
    {
      name: 'grp_screening',
      label: {
        en: '2 of 10  |  Screening Details',
        hi: '2/10  |  स्क्रीनिंग विवरण',
        gu: '2/10  |  સ્ક્રીનિંગ વિગતો',
        mr: '2/10  |  तपासणी तपशील',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'Serial_Number',
          type: 'integer',
          label: {
            en: 'Serial Number',
            hi: 'क्रम संख्या',
            gu: 'ક્રમ સંખ્યા',
            mr: 'अनुक्रमांक',
          },
          hint: {
            en: 'Enter the serial number for this screening record',
            hi: 'इस स्क्रीनिंग रिकॉर्ड की क्रम संख्या दर्ज करें',
          },
          required: true,
          appearance: 'numbers',
          constraint: '. > 0',
          constraintMessage: {
            en: 'Serial number must be greater than 0',
            hi: 'क्रम संख्या 0 से अधिक होनी चाहिए',
          },
          ownerRole: 'coordinator',
        },
        {
          name: 'staff_name',
          type: 'text',
          label: {
            en: 'Name of the Staff',
            hi: 'स्टाफ का नाम',
            gu: 'સ્ટાફનું નામ',
            mr: 'कर्मचाऱ्याचे नाव',
          },
          hint: {
            en: 'Enter your full name',
            hi: 'अपना पूरा नाम दर्ज करें',
          },
          required: true,
          ownerRole: 'coordinator',
        },
        {
          name: 'screening_state',
          type: 'select_one',
          choiceList: 'qp6ix67',
          label: {
            en: 'State (Screening Location)',
            hi: 'राज्य (स्क्रीनिंग स्थान)',
            gu: 'રાજ્ય (સ્ક્રીનિંગ સ્થળ)',
            mr: 'राज्य (तपासणी ठिकाण)',
          },
          hint: {
            en: 'State where screening is conducted',
            hi: 'वह राज्य जहाँ स्क्रीनिंग की जा रही है',
          },
          required: true,
          appearance: 'minimal autocomplete',
          ownerRole: 'coordinator',
        },
        {
          name: 'screening_district',
          type: 'select_one',
          choiceList: 'districts_list',
          label: {
            en: 'District (Screening Location)',
            hi: 'जिला (स्क्रीनिंग स्थान)',
            gu: 'જિલ્લો (સ્ક્રીનિંગ સ્થળ)',
            mr: 'जिल्हा (तपासणी ठिकाण)',
          },
          hint: {
            en: 'Select district after choosing state',
            hi: 'राज्य चुनने के बाद जिला चुनें',
          },
          required: true,
          appearance: 'minimal autocomplete',
          relevant: "state=${screening_state}",
          ownerRole: 'coordinator',
        },
        {
          name: 'screening_district_other',
          type: 'text',
          label: {
            en: 'Please specify District',
            hi: 'जिला बताएं',
            gu: 'Please specify District',
            mr: 'Please specify District',
          },
          required: true,
          relevant: "starts-with(${screening_district},'other_')",
          ownerRole: 'coordinator',
        },
        {
          name: 'facility_code',
          type: 'select_one',
          choiceList: 'wi7ed74',
          label: {
            en: 'Facility Name / Code',
            hi: 'सुविधा का नाम / कोड',
            gu: 'સુવિધાનું નામ',
            mr: 'सुविधेचे नाव',
          },
          hint: {
            en: 'Select the screening facility',
            hi: 'स्क्रीनिंग सुविधा का चयन करें',
          },
          required: true,
          appearance: 'minimal autocomplete',
          ownerRole: 'coordinator',
        },
        {
          name: 'facility_type',
          type: 'select_one',
          choiceList: 'lg13r45',
          label: {
            en: 'Facility Type',
            hi: 'सुविधा का प्रकार',
            gu: 'સુવિધાનો પ્રકાર',
            mr: 'सुविधेचा प्रकार',
          },
          required: true,
          appearance: 'autocomplete',
          ownerRole: 'coordinator',
        },
        {
          name: 'screening_date',
          type: 'date',
          label: {
            en: 'Date of Screening / CH X-Ray',
            hi: 'स्क्रीनिंग की तारीख',
            gu: 'સ્ક્રીનિંગ તારીખ',
            mr: 'तपासणी तारीख',
          },
          hint: {
            en: 'Defaults to today. Change only if screening was on a different date.',
            hi: 'आज की तारीख डिफ़ॉल्ट है। केवल तभी बदलें जब स्क्रीनिंग किसी और दिन हुई हो।',
          },
          required: true,
          ownerRole: 'coordinator',
        },
        {
          name: 'unique_id',
          type: 'calculate',
          calculation:
            "concat(if(${screening_state}='chandigarh','CH',if(${screening_state}='dd___dnh','DD',if(${screening_state}='goa','GA',if(${screening_state}='gujarat','GJ',if(${screening_state}='jammu_and_kashmir','JK',if(${screening_state}='ladakh','LA',if(${screening_state}='madhya_pradesh','MP',if(${screening_state}='maharashtra','MH',if(${screening_state}='mumbai','MB',if(${screening_state}='uttarakhand','UK',if(${screening_state}='mizoram','MZ',if(${screening_state}='manipur','MN','XX')))))))))))),translate(substr(${screening_district},0,2),'abcdefghijklmnopqrstuvwxyz','ABCDEFGHIJKLMNOPQRSTUVWXYZ'),${facility_code},format-date-time(now(),'%Y%m%d%H%M%S'))",
          ownerRole: 'coordinator',
        },
        {
          name: 'Unique_ID_note',
          type: 'note',
          label: {
            en: '[ ID ] ${unique_id}',
            hi: '[ ID ] ${unique_id}',
            gu: '[ ID ] ${unique_id}',
            mr: '[ ID ] ${unique_id}',
          },
          hint: {
            en: 'Auto-generated Unique ID. Note this down.',
            hi: 'स्वचालित रूप से उत्पन्न यूनिक आईडी। इसे नोट करें।',
          },
          ownerRole: 'coordinator',
        },
      ],
    },

    // 3 of 10 | Inmate Identity
    {
      name: 'grp_identity',
      label: {
        en: '3 of 10  |  Inmate Identity',
        hi: '3/10  |  कैदी की पहचान',
        gu: '3/10  |  કેદીની ઓળખ',
        mr: '3/10  |  कैद्याची ओळख',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'inmate_name',
          type: 'text',
          label: {
            en: 'Inmate Name',
            hi: 'कैदी का नाम',
            gu: 'કેદીનું નામ',
            mr: 'कैद्याचे नाव',
          },
          hint: {
            en: 'Enter full name as per official records',
            hi: 'आधिकारिक रिकॉर्ड के अनुसार पूरा नाम दर्ज करें',
          },
          required: true,
          ownerRole: 'coordinator',
        },
        {
          name: 'inmate_type',
          type: 'select_one',
          choiceList: 'zr31w39',
          label: {
            en: 'Inmate Type',
            hi: 'कैदी का प्रकार',
            gu: 'કેદીનો પ્રકાર',
            mr: 'कैद्याचा प्रकार',
          },
          required: true,
          appearance: 'quick',
          ownerRole: 'coordinator',
        },
        {
          name: 'inmate_type_other',
          type: 'text',
          label: {
            en: 'Specify Inmate Type',
            hi: 'कैदी का प्रकार बताएं',
            gu: 'Specify Inmate Type',
            mr: 'Specify Inmate Type',
          },
          required: true,
          relevant: "${inmate_type} = 'other'",
          ownerRole: 'coordinator',
        },
        {
          name: 'father_husband_name',
          type: 'text',
          label: {
            en: "Father / Husband's Name",
            hi: 'पिता / पति का नाम',
            gu: 'પિતા / પતિનું નામ',
            mr: 'वडील / पतीचे नाव',
          },
          hint: {
            en: 'Optional. Enter father or husband name if available.',
            hi: 'वैकल्पिक। यदि उपलब्ध हो तो पिता या पति का नाम दर्ज करें।',
          },
          required: true,
          relevant: "${consent_obtained} = 'yes'",
          ownerRole: 'coordinator',
        },
      ],
    },

    // 4 of 10 | Demographics
    {
      name: 'grp_demo',
      label: {
        en: '4 of 10  |  Demographics',
        hi: '4/10  |  जनसांख्यिकी',
        gu: '4/10  |  જનસાંખ્યિકી',
        mr: '4/10  |  लोकसंख्याशास्त्र',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'date_of_birth',
          type: 'date',
          label: {
            en: 'Date of Birth (Optional)',
            hi: 'जन्म तिथि (वैकल्पिक)',
            gu: 'જન્મ તારીખ (વૈકલ્પિક)',
            mr: 'जन्मतारीख (पर्यायी)',
          },
          hint: {
            en: 'Leave blank if unknown',
            hi: 'यदि ज्ञात न हो तो खाली छोड़ दें',
          },
          required: false,
          ownerRole: 'coordinator',
        },
        {
          name: 'age',
          type: 'integer',
          label: {
            en: 'Age (in completed years)',
            hi: 'आयु (पूर्ण वर्षों में)',
            gu: 'ઉંમર (પૂર્ણ વર્ષોમાં)',
            mr: 'वय (पूर्ण वर्षांमध्ये)',
          },
          hint: {
            en: 'Estimate if DOB unknown',
            hi: 'यदि जन्मतिथि अज्ञात हो तो अनुमानित आयु दर्ज करें',
          },
          required: true,
          appearance: 'numbers',
          constraint: '. >= 0 and . <= 120',
          constraintMessage: {
            en: 'Age must be between 0 and 120 years',
            hi: 'आयु 0 से 120 वर्ष के बीच होनी चाहिए',
          },
          ownerRole: 'coordinator',
        },
        {
          name: 'note_juvenile',
          type: 'note',
          label: {
            en: '[ ! ] JUVENILE: Under 18. Ensure JH-CCI protocol is followed.',
            hi: '[ ! ] किशोर: 18 वर्ष से कम। JH-CCI प्रोटोकॉल सुनिश्चित करें।',
            gu: '[ ! ] JUVENILE: Under 18. Ensure JH-CCI protocol is followed.',
            mr: '[ ! ] JUVENILE: Under 18. Ensure JH-CCI protocol is followed.',
          },
          relevant: '${age} < 18',
          ownerRole: 'coordinator',
        },
        {
          name: 'sex',
          type: 'select_one',
          choiceList: 'uy7wx80',
          label: {
            en: 'Sex',
            hi: 'लिंग',
            gu: 'જાતિ',
            mr: 'लिंग',
          },
          required: true,
          appearance: 'quick',
          ownerRole: 'coordinator',
        },
        {
          name: 'contact_number',
          type: 'text',
          label: {
            en: 'Contact Number (Optional)',
            hi: 'संपर्क नंबर (वैकल्पिक)',
            gu: 'સંપર્ક નંબર (વૈકલ્પિક)',
            mr: 'संपर्क क्रमांक (पर्यायी)',
          },
          hint: {
            en: '10-digit mobile number. Leave blank if unavailable.',
            hi: '10 अंकों का मोबाइल नंबर। यदि उपलब्ध न हो तो खाली छोड़ें।',
          },
          required: false,
          appearance: 'numbers',
          constraint: "regex(normalize-space(.), '^[0-9]{10}$') or normalize-space(.) = ''",
          constraintMessage: {
            en: 'Enter a valid 10-digit mobile number',
            hi: 'एक मान्य 10 अंकों का मोबाइल नंबर दर्ज करें',
          },
          ownerRole: 'coordinator',
        },
        {
          name: 'contact_skip_reason',
          type: 'select_one',
          choiceList: 'contact_skip_reason',
          label: {
            en: 'Reason for no contact number',
            hi: 'संपर्क नंबर न होने का कारण',
            gu: 'Reason for no contact number',
            mr: 'Reason for no contact number',
          },
          required: true,
          appearance: 'quick',
          relevant: "normalize-space(${contact_number})=''",
          ownerRole: 'coordinator',
        },
      ],
    },

    // 5 of 10 | Inmate Address
    {
      name: 'grp_address',
      label: {
        en: '5 of 10  |  Inmate Address',
        hi: '5/10  |  कैदी का पता',
        gu: '5/10  |  સરનામું',
        mr: '5/10  |  पत्ता',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'address_block_house',
          type: 'text',
          label: {
            en: 'Block / House No.',
            hi: 'ब्लॉक / मकान नंबर',
            gu: 'બ્લોક / ઘર નંબર',
            mr: 'ब्लॉक / घर क्रमांक',
          },
          required: false,
          ownerRole: 'coordinator',
        },
        {
          name: 'address_street',
          type: 'text',
          label: {
            en: 'Street / Locality Name',
            hi: 'सड़क / मोहल्ले का नाम',
            gu: 'શેરી / વિસ્તારનું નામ',
            mr: 'रस्ता / परिसराचे नाव',
          },
          required: false,
          ownerRole: 'coordinator',
        },
        {
          name: 'address_city',
          type: 'text',
          label: {
            en: 'City / Village',
            hi: 'शहर / गाँव',
            gu: 'શહેર / ગામ',
            mr: 'शहर / गाव',
          },
          required: true,
          ownerRole: 'coordinator',
        },
        {
          name: 'address_country',
          type: 'select_one',
          choiceList: 'country_list',
          label: {
            en: 'Country of Origin',
            hi: 'मूल देश',
            gu: 'મૂળ દેશ',
            mr: 'मूळ देश',
          },
          hint: {
            en: 'Type to search. Select India for Indian inmates.',
            hi: 'भारतीय कैदियों के लिए India चुनें।',
          },
          required: true,
          appearance: 'autocomplete',
          ownerRole: 'coordinator',
        },
        {
          name: 'address_state',
          type: 'select_one',
          choiceList: 'qp6ix67',
          label: {
            en: 'State',
            hi: 'राज्य',
            gu: 'રાજ્ય',
            mr: 'राज्य',
          },
          hint: {
            en: 'Select state. Choose Other if not listed.',
            hi: 'राज्य का चयन करें।',
          },
          required: true,
          appearance: 'minimal autocomplete',
          relevant: "${address_country} = 'india'",
          ownerRole: 'coordinator',
        },
        {
          name: 'address_district',
          type: 'select_one',
          choiceList: 'districts_list',
          label: {
            en: 'District',
            hi: 'जिला',
            gu: 'જિલ્લો',
            mr: 'जिल्हा',
          },
          hint: {
            en: 'Select district after choosing state.',
            hi: 'राज्य चुनने के बाद जिला चुनें।',
          },
          required: true,
          appearance: 'minimal autocomplete',
          relevant: "${address_country} = 'india'",
          ownerRole: 'coordinator',
        },
        {
          name: 'address_district_other',
          type: 'text',
          label: {
            en: 'Please specify District',
            hi: 'जिला बताएं',
            gu: 'Please specify District',
            mr: 'Please specify District',
          },
          required: true,
          relevant: "starts-with(${address_district},'other_')",
          ownerRole: 'coordinator',
        },
        {
          name: 'address_state_foreign',
          type: 'text',
          label: {
            en: 'State / Province',
            hi: 'राज्य / प्रांत',
            gu: 'State / Province',
            mr: 'State / Province',
          },
          required: true,
          relevant: "${address_country} != 'india'",
          ownerRole: 'coordinator',
        },
        {
          name: 'address_district_foreign',
          type: 'text',
          label: {
            en: 'District / Region',
            hi: 'जिला / क्षेत्र',
            gu: 'District / Region',
            mr: 'District / Region',
          },
          required: false,
          relevant: "${address_country} != 'india'",
          ownerRole: 'coordinator',
        },
        {
          name: 'address_pin_code',
          type: 'integer',
          label: {
            en: 'Pin Code',
            hi: 'पिन कोड',
            gu: 'પિન કોડ',
            mr: 'पिन कोड',
          },
          hint: {
            en: '6-digit PIN code',
            hi: '6 अंकों का पिन कोड',
          },
          required: false,
          appearance: 'numbers',
          relevant: "${address_country} = 'india'",
          constraint: "regex(., '^[0-9]{6}$') or . = ''",
          constraintMessage: {
            en: 'PIN code must be exactly 6 digits',
            hi: 'पिन कोड ठीक 6 अंकों का होना चाहिए',
          },
          ownerRole: 'coordinator',
        },
      ],
    },

    // 6 of 10 | TB Screening
    {
      name: 'grp_tb',
      label: {
        en: '6 of 10  |  TB Screening',
        hi: '6/10  |  टीबी स्क्रीनिंग',
        gu: '6/10  |  ટીબી સ્ક્રીનિંગ',
        mr: '6/10  |  क्षयरोग तपासणी',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'xray_result',
          type: 'select_one',
          choiceList: 'bg4cn19',
          label: {
            en: 'Chest X-Ray Result',
            hi: 'चेस्ट एक्स-रे परिणाम',
            gu: 'છાતીનો એક્સ-રે પરિણામ',
            mr: 'छातीचा एक्स-रे निकाल',
          },
          hint: {
            en: 'Select the X-ray result',
            hi: 'एक्स-रे परिणाम चुनें',
          },
          required: true,
          appearance: 'quick',
          ownerRole: 'coordinator',
        },
        {
          name: 'symptoms_10s',
          type: 'select_multiple',
          choiceList: 'oq8ua69',
          label: {
            en: '10S Symptoms Present',
            hi: '10S लक्षण मौजूद',
            gu: '10S લક્ષણો',
            mr: '10S लक्षणे',
          },
          hint: {
            en: 'Select ALL symptoms. Select No Symptoms if none.',
            hi: 'सभी मौजूद लक्षण चुनें। यदि कोई नहीं है तो No Symptoms चुनें।',
          },
          required: true,
          appearance: 'columns-pack',
          ownerRole: 'coordinator',
        },
        {
          name: 'note_high_risk',
          type: 'note',
          label: {
            en: '[ !! ] HIGH RISK: 3+ symptoms. Prioritize immediate referral.',
            hi: '[ !! ] उच्च जोखिम: 3+ लक्षण। तत्काल रेफरल को प्राथमिकता दें।',
            gu: '[ !! ] HIGH RISK: 3+ symptoms. Prioritize immediate referral.',
            mr: '[ !! ] HIGH RISK: 3+ symptoms. Prioritize immediate referral.',
          },
          relevant: 'count-selected(${symptoms_10s}) >= 3',
          ownerRole: 'coordinator',
        },
        {
          name: 'tb_past_history',
          type: 'select_one',
          choiceList: 'ay2bz68',
          label: {
            en: 'Past History of TB?',
            hi: 'पिछला टीबी इतिहास?',
            gu: 'ટીબીનો પૂર્વ ઇતિહાસ?',
            mr: 'टीबीचा मागील इतिहास?',
          },
          hint: {
            en: 'Has inmate ever been treated for TB?',
            hi: 'क्या कैदी का कभी टीबी का इलाज हुआ है?',
          },
          required: true,
          appearance: 'quick',
          ownerRole: 'coordinator',
        },
      ],
    },

    // 7 of 10 | Referral & Diagnosis (Phase 2 - SPM/M&E Owned)
    {
      name: 'grp_referral',
      label: {
        en: '7 of 10  |  Referral & Diagnosis',
        hi: '7/10  |  रेफरल और निदान',
        gu: '7/10  |  રેફરલ અને નિદાન',
        mr: '7/10  |  रेफरल आणि निदान',
      },
      relevant:
        "${consent_obtained}='yes' and ((${xray_result}='Suspected_TB_CASE') or (count-selected(${symptoms_10s}) > 0 and not(selected(${symptoms_10s},'No_Symptomps')) and not(${symptoms_10s}='No_Symptomps')))",
      fields: [
        {
          name: 'note_referral',
          type: 'note',
          label: {
            en: '[ Referral Details ]\nDate of Referral and Facility Referred To will be updated after sputum test results.\nTB Diagnosis and Treatment details will be added once confirmed.',
            hi: '[ रेफरल विवरण ]\nरेफरल की तारीख और सुविधा का विवरण थूक परीक्षण के बाद अपडेट किया जाएगा।\nटीबी निदान विवरण पुष्टि होने पर जोड़ा जाएगा।',
            gu: '[ + ] Referral and diagnosis details for TB positive / suspected cases.',
            mr: '[ + ] Referral and diagnosis details for TB positive / suspected cases.',
          },
          ownerRole: 'spm_me',
        },
        {
          name: 'referral_date',
          type: 'date',
          label: {
            en: 'Date of Referral for TB Examination',
            hi: 'रेफरल तारीख',
            gu: 'Date of Referral for TB Examination',
            mr: 'Date of Referral for TB Examination',
          },
          hint: {
            en: 'Fill when available. Not required immediately.',
            hi: 'उपलब्ध होने पर भरें।',
          },
          required: false,
          ownerRole: 'spm_me',
        },
        {
          name: 'referred_facility',
          type: 'select_one',
          choiceList: 'el3rs46',
          label: {
            en: 'Facility Referred To',
            hi: 'रेफर की गई सुविधा',
            gu: 'Facility Referred To',
            mr: 'Facility Referred To',
          },
          required: false,
          appearance: 'autocomplete',
          ownerRole: 'spm_me',
        },
        {
          name: 'tb_diagnosed',
          type: 'select_one',
          choiceList: 'vy75i97',
          label: {
            en: 'TB Diagnosed?',
            hi: 'टीबी का निदान हुआ?',
            gu: 'ટીબીનું નિદાન થયું?',
            mr: 'टीबीचे निदान झाले?',
          },
          hint: {
            en: 'Was TB confirmed after examination?',
            hi: 'क्या जांच के बाद टीबी की पुष्टि हुई?',
          },
          required: true,
          appearance: 'quick',
          ownerRole: 'spm_me',
        },
        {
          name: 'tb_diagnosis_date',
          type: 'date',
          label: {
            en: 'Date of TB Diagnosis',
            hi: 'टीबी निदान की तारीख',
            gu: 'ટીબી નિદાન તારીખ',
            mr: 'टीबी निदान तारीख',
          },
          required: false,
          ownerRole: 'spm_me',
        },
        {
          name: 'tb_type',
          type: 'select_one',
          choiceList: 'au6nz98',
          label: {
            en: 'Type of TB Diagnosed',
            hi: 'टीबी का प्रकार',
            gu: 'ટીબીનો પ્રકાર',
            mr: 'टीबीचा प्रकार',
          },
          hint: {
            en: 'Pulmonary=lungs | Extrapulmonary=other organs',
            hi: 'Pulmonary=फेफड़े | Extrapulmonary=अन्य अंग',
          },
          required: false,
          appearance: 'quick',
          ownerRole: 'spm_me',
        },
        {
          name: 'att_start_date',
          type: 'date',
          label: {
            en: 'Date of Starting ATT',
            hi: 'ATT शुरू करने की तारीख',
            gu: 'ATT શરૂ કરવાની તારીખ',
            mr: 'ATT सुरू करण्याची तारीख',
          },
          required: false,
          ownerRole: 'spm_me',
        },
        {
          name: 'att_completion_date',
          type: 'date',
          label: {
            en: 'Date of Treatment Completion',
            hi: 'उपचार पूर्ण होने की तारीख',
            gu: 'સારવાર પૂર્ણ થવાની તારીખ',
            mr: 'उपचार पूर्ण होण्याची तारीख',
          },
          required: false,
          ownerRole: 'spm_me',
        },
      ],
    },

    // 8 of 10 | HIV & ART Status
    {
      name: 'grp_hiv',
      label: {
        en: '8 of 10  |  HIV & ART Status',
        hi: '8/10  |  HIV और ART स्थिति',
        gu: '8/10  |  HIV અને ART સ્થિતિ',
        mr: '8/10  |  HIV आणि ART स्थिती',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'hiv_status',
          type: 'select_one',
          choiceList: 'lc95g29',
          label: {
            en: 'HIV Status',
            hi: 'HIV स्थिति',
            gu: 'HIV સ્થિતિ',
            mr: 'HIV स्थिती',
          },
          hint: {
            en: 'Select current HIV status',
            hi: 'वर्तमान एचआईवी स्थिति चुनें',
          },
          required: true,
          appearance: 'quick',
          ownerRole: 'coordinator',
        },
        {
          name: 'art_status_at_referral',
          type: 'select_one',
          choiceList: 'no7du10',
          label: {
            en: 'Status at Time of Referral (Pre ART / On ART)',
            hi: 'रेफरल के समय ART स्थिति',
            gu: 'Status at Time of Referral (Pre ART / On ART)',
            mr: 'Status at Time of Referral (Pre ART / On ART)',
          },
          hint: {
            en: 'Was the inmate on ART at time of referral?',
            hi: 'क्या कैदी रेफरल के समय एआरटी पर था?',
          },
          required: true,
          appearance: 'quick',
          relevant: "${hiv_status} = 'positive'",
          ownerRole: 'coordinator',
        },
        {
          name: 'art_number',
          type: 'text',
          label: {
            en: 'ART Number (if on ART at time of referral)',
            hi: 'ART नंबर (रेफरल के समय ART पर होने पर)',
            gu: 'ART Number',
            mr: 'ART Number',
          },
          hint: {
            en: 'Enter ART number',
            hi: 'एआरटी नंबर दर्ज करें',
          },
          required: false,
          relevant: "${hiv_status} = 'positive'",
          ownerRole: 'coordinator',
        },
      ],
    },

    // 9 of 10 | Registration
    {
      name: 'grp_reg',
      label: {
        en: '9 of 10  |  Registration',
        hi: '9/10  |  पंजीकरण',
        gu: '9/10  |  નોંધણી',
        mr: '9/10  |  नोंदणी',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'nikshay_abha_id',
          type: 'text',
          label: {
            en: 'NIKSHAY / ABHA ID',
            hi: 'NIKSHAY / ABHA ID',
            gu: 'NIKSHAY / ABHA ID',
            mr: 'NIKSHAY / ABHA ID',
          },
          hint: {
            en: '14-digit Nikshay ID from Nikshay portal',
            hi: 'निक्षय पोर्टल से 14 अंकों की निक्षय आईडी',
          },
          required: false,
          relevant: "${tb_diagnosed} = 'yes' and not(selected(${symptoms_10s}, 'Weight_Loss_2')) and ${tb_type} != 'unknown'",
          ownerRole: 'spm_me',
        },
        {
          name: 'nikshay_registration_date',
          type: 'date',
          label: {
            en: 'Date of Registration on Nikshay',
            hi: 'निक्षय पर पंजीकरण तारीख',
            gu: 'Date of Registration on Nikshay',
            mr: 'Date of Registration on Nikshay',
          },
          required: false,
          relevant: "${tb_diagnosed} = 'yes' and not(selected(${symptoms_10s}, 'Weight_Loss_2')) and ${tb_type} != 'unknown'",
          ownerRole: 'spm_me',
        },
        {
          name: 'remarks',
          type: 'text',
          label: {
            en: 'Remarks / Additional Notes',
            hi: 'टिप्पणी',
            gu: 'નોંધ',
            mr: 'टिप्पणी',
          },
          hint: {
            en: 'Any additional observations',
            hi: 'कोई अतिरिक्त टिप्पणी या अवलोकन',
          },
          required: false,
          ownerRole: 'coordinator',
        },
      ],
    },

    // 10 of 10 | Review & Submit
    {
      name: 'grp_confirm',
      label: {
        en: '10 of 10  |  Review & Submit',
        hi: '10/10  |  समीक्षा और सबमिट',
        gu: '10/10  |  સમીક્ષા અને સબમિટ',
        mr: '10/10  |  पुनरावलोकन आणि सादर करा',
      },
      appearance: 'field-list',
      relevant: "${consent_obtained} = 'yes'",
      fields: [
        {
          name: 'note_summary',
          type: 'note',
          label: {
            en: '[ REVIEW BEFORE SUBMITTING ]\n\nSr. No.   : ${Serial_Number}\nInmate    : ${inmate_name}\nFather/Husband: ${father_husband_name}\nAge / Sex : ${age} yrs  |  ${sex}\nFacility  : ${facility_code}  |  ${screening_state}\nDate      : ${screening_date}\nUnique ID : ${unique_id}\nX-Ray     : ${xray_result}\nHIV       : ${hiv_status}\n\n[ ! ] Once submitted, edits are recorded in audit history.',
            hi: '[ सबमिट करने से पहले समीक्षा करें ]\n\nक्र.सं.        : ${Serial_Number}\nकैदी           : ${inmate_name}\nपिता/पति       : ${father_husband_name}\nआयु/लिंग       : ${age} वर्ष  |  ${sex}\nसुविधा         : ${facility_code}  |  ${screening_state}\nतारीख          : ${screening_date}\nID             : ${unique_id}\nएक्स-रे        : ${xray_result}\nHIV            : ${hiv_status}\n\n[ ! ] एक बार सबमिट करने के बाद संपादन ऑडिट में दर्ज होगा।',
            gu: '[ સબમિટ કરતા પહેલા સમીક્ષા કરો ]',
            mr: '[ सबमिट करण्यापूर्वी तपासा ]',
          },
          ownerRole: 'coordinator',
        },
      ],
    },
  ],
};

// ----------------------------------------------------------------------------
// Utility helper to evaluate the Unique ID calculation formula
// ----------------------------------------------------------------------------
export function calculateUniqueId(stateCode: string, districtCode: string, facilityCode: string, date: Date = new Date()): string {
  const statePrefixMap: Record<string, string> = {
    chandigarh: 'CH',
    dd___dnh: 'DD',
    goa: 'GA',
    gujarat: 'GJ',
    jammu_and_kashmir: 'JK',
    ladakh: 'LA',
    madhya_pradesh: 'MP',
    maharashtra: 'MH',
    mumbai: 'MB',
    uttarakhand: 'UK',
    mizoram: 'MZ',
    manipur: 'MN',
  };

  const st = statePrefixMap[stateCode?.toLowerCase()] || 'XX';
  const dist = (districtCode || 'XX').substring(0, 2).toUpperCase();
  const fac = facilityCode || 'FAC';
  
  const pad = (n: number) => n.toString().padStart(2, '0');
  const timestamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;

  return `${st}${dist}${fac}${timestamp}`;
}
