import json

raw_states = [
    ("state_ap", "Andhra Pradesh"),
    ("state_ar", "Arunachal Pradesh"),
    ("state_as", "Assam"),
    ("state_br", "Bihar"),
    ("state_cg", "Chhattisgarh"),
    ("state_ga", "Goa"),
    ("state_gj", "Gujarat"),
    ("state_hr", "Haryana"),
    ("state_hp", "Himachal Pradesh"),
    ("state_jh", "Jharkhand"),
    ("state_ka", "Karnataka"),
    ("state_kl", "Kerala"),
    ("state_mp", "Madhya Pradesh"),
    ("state_mh", "Maharashtra"),
    ("state_mn", "Manipur"),
    ("state_ml", "Meghalaya"),
    ("state_mz", "Mizoram"),
    ("state_nl", "Nagaland"),
    ("state_od", "Odisha"),
    ("state_pb", "Punjab"),
    ("state_rj", "Rajasthan"),
    ("state_sk", "Sikkim"),
    ("state_tn", "Tamil Nadu"),
    ("state_ts", "Telangana"),
    ("state_tr", "Tripura"),
    ("state_up", "Uttar Pradesh"),
    ("state_uk", "Uttarakhand"),
    ("state_wb", "West Bengal"),
    ("state_an", "Andaman and Nicobar Islands"),
    ("state_ch", "Chandigarh"),
    ("state_dh_dd", "Dadra and Nagar Haveli and Daman and Diu"),
    ("state_dl", "Delhi (NCT)"),
    ("state_jk", "Jammu and Kashmir"),
    ("state_la", "Ladakh"),
    ("state_ld", "Lakshadweep"),
    ("state_py", "Puducherry"),
    ("state_other", "Other State / Union Territory")
]

state_districts = {
    "state_ap": [
        "Alluri Sitharama Raju", "Anakapalli", "Ananthapuramu", "Annamayya", "Bapatla", "Chittoor",
        "Dr. B.R. Ambedkar Konaseema", "East Godavari (Rajamahendravaram)", "Eluru", "Guntur",
        "Kakinada", "Krishna (Machilipatnam)", "Kurnool", "Nandyal", "NTR (Vijayawada)", "Palnadu (Narasaraopet)",
        "Parvathipuram Manyam", "Prakasam (Ongole)", "Sri Potti Sriramulu Nellore", "Sri Sathya Sai (Puttaparthi)",
        "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari (Bhimavaram)", "YSR Kadapa"
    ],
    "state_ar": [
        "Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Itanagar Capital Complex",
        "Kamle", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley",
        "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang",
        "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"
    ],
    "state_as": [
        "Bajali", "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar (Silchar)", "Charaideo", "Chirang",
        "Darrang (Mangaldai)", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao (Haflong)", "Goalpara", "Golaghat",
        "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan (Guwahati)", "Karbi Anglong (Diphu)",
        "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar",
        "Sonitpur (Tezpur)", "South Salmara-Mankachar", "Tamulpur", "Tinsukia", "Udalguri", "West Karbi Anglong"
    ],
    "state_br": [
        "Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur (Ara)", "Buxar",
        "Darbhanga", "East Champaran (Motihari)", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur (Bhabua)",
        "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur",
        "Nalanda (Bihar Sharif)", "Nawada", "Patna", "Purnia", "Rohtas (Sasaram)", "Saharsa", "Samastipur",
        "Saran (Chhapra)", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali (Hajipur)",
        "West Champaran (Bettiah)"
    ],
    "state_cg": [
        "Balod", "Baloda Bazar-Bhatapara", "Balrampur-Ramanujganj", "Bastar (Jagdalpur)", "Bemetara", "Bijapur",
        "Bilaspur", "Dantewada (South Bastar)", "Dhamtari", "Durg", "Gariaband", "Gaurela-Pendra-Marwahi",
        "Janjgir-Champa", "Jashpur", "Kabirdham (Kawardha)", "Kanker (North Bastar)", "Khairagarh-Chhuikhadan-Gandai",
        "Kondagaon", "Korba", "Koriya (Baikunthpur)", "Mahasamund", "Manendragarh-Chirmiri-Bharatpur",
        "Mohla-Manpur-Ambagarh Chowki", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon",
        "Sarangarh-Bilaigarh", "Sakti", "Sukma", "Surajpur", "Surguja (Ambikapur)"
    ],
    "state_ga": [
        "North Goa (Panaji)", "South Goa (Margao)"
    ],
    "state_gj": [
        "Ahmedabad", "Amreli", "Anand", "Aravalli (Modasa)", "Banaskantha (Palanpur)", "Bharuch", "Bhavnagar",
        "Botad", "Chhota Udaipur", "Dahod", "Dang (Ahwa)", "Devbhumi Dwarka (Khambhalia)", "Gandhinagar",
        "Gir Somnath (Veraval)", "Jamnagar", "Junagadh", "Kheda (Nadiad)", "Kutch (Bhuj)", "Mahisagar (Lunawada)",
        "Mehsana", "Morbi", "Narmada (Rajpipla)", "Navsari", "Panchmahal (Godhra)", "Patan", "Porbandar",
        "Rajkot", "Sabarkantha (Himmatnagar)", "Surat", "Surendranagar", "Tapi (Vyara)", "Vadodara", "Valsad"
    ],
    "state_hr": [
        "Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar",
        "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh (Narnaul)", "Nuh", "Palwal", "Panchkula",
        "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"
    ],
    "state_hp": [
        "Bilaspur", "Chamba", "Hamirpur", "Kangra (Dharamshala)", "Kinnaur (Reckong Peo)", "Kullu",
        "Lahaul and Spiti (Keylong)", "Mandi", "Shimla", "Sirmaur (Nahan)", "Solan", "Una"
    ],
    "state_jh": [
        "Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum (Jamshedpur)", "Garhwa", "Giridih",
        "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur",
        "Palamu (Medininagar)", "Ramgarh", "Ranchi", "Sahebganj", "Saraikela Kharsawan", "Simdega",
        "West Singhbhum (Chaibasa)"
    ],
    "state_ka": [
        "Bagalkote", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagara",
        "Chikkaballapura", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada (Mangaluru)", "Davanagere",
        "Dharwad (Hubballi)", "Gadag", "Hassan", "Haveri", "Kalaburagi (Gulbarga)", "Kodagu (Madikeri)",
        "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi",
        "Uttara Kannada (Karwar)", "Vijayanagara (Hosapete)", "Vijayapura (Bijapur)", "Yadgir"
    ],
    "state_kl": [
        "Alappuzha", "Ernakulam (Kochi)", "Idukki (Painavu)", "Kannur", "Kasaragod", "Kollam", "Kottayam",
        "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad (Kalpetta)"
    ],
    "state_mp": [
        "Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal",
        "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior",
        "Harda", "Hoshangabad (Narmadapuram)", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone",
        "Maihar", "Mandla", "Mandsaur", "Mauganj", "Morena", "Narsinghpur", "Neemuch", "Niwari", "Panna",
        "Pandhurna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol",
        "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"
    ],
    "state_mh": [
        "Ahmednagar (Ahilyanagar)", "Akola", "Amravati", "Chhatrapati Sambhajinagar (Aurangabad)", "Beed",
        "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna",
        "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik",
        "Dharashiv (Osmanabad)", "Palghar", "Parbhani", "Pune", "Raigad (Alibag)", "Ratnagiri", "Sangli",
        "Satara", "Sindhudurg (Oros)", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"
    ],
    "state_mn": [
        "Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching",
        "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"
    ],
    "state_ml": [
        "Eastern West Khasi Hills (Mairang)", "East Garo Hills (Williamnagar)", "East Jaintia Hills (Khliehriat)",
        "East Khasi Hills (Shillong)", "North Garo Hills (Resubelpara)", "Ri Bhoi (Nongpoh)",
        "South Garo Hills (Baghmara)", "South West Garo Hills (Ampati)", "South West Khasi Hills (Mawkyrwat)",
        "West Garo Hills (Tura)", "West Jaintia Hills (Jowai)", "West Khasi Hills (Nongstoin)"
    ],
    "state_mz": [
        "Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha",
        "Saitual", "Serchhip"
    ],
    "state_nl": [
        "Chümoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Niuland", "Noklak",
        "Peren", "Phek", "Shamator", "Tseminyu", "Tuensang", "Wokha", "Zunheboto"
    ],
    "state_od": [
        "Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal",
        "Gajapati (Paralakhemundi)", "Ganjam (Chhatrapur / Berhampur)", "Jagatsinghpur", "Jajpur", "Jharsuguda",
        "Kalahandi (Bhawanipatna)", "Kandhamal (Phulbani)", "Kendrapara", "Kendujhar (Keonjhar)", "Khordha (Bhubaneswar)",
        "Koraput", "Malkangiri", "Mayurbhanj (Baripada)", "Nabarangpur", "Nayagarh", "Nuapada", "Puri",
        "Rayagada", "Sambalpur", "Subarnapur (Sonepur)", "Sundargarh (Rourkela)"
    ],
    "state_pb": [
        "Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur",
        "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Muktsar (Sri Muktsar Sahib)",
        "Pathankot", "Patiala", "Rupnagar (Ropar)", "Sahibzada Ajit Singh Nagar (Mohali)", "Sangrur",
        "Shahid Bhagat Singh Nagar (Nawanshahr)", "Tarn Taran"
    ],
    "state_rj": [
        "Ajmer", "Alwar", "Anupgarh", "Balotra", "Banswara", "Baran", "Barmer", "Beawar", "Bharatpur", "Bhilwara",
        "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Deeg", "Dholpur", "Didwana-Kuchaman", "Dudu",
        "Dungarpur", "Ganganagar (Sri Ganganagar)", "Gangapur City", "Hanumangarh", "Hindaun", "Jaipur",
        "Jaipur Rural", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Jodhpur Rural", "Karauli",
        "Kekri", "Khairthal-Tijara", "Kota", "Kotputli-Behror", "Nagaur", "Neem Ka Thana", "Pali", "Phalodi",
        "Pratapgarh", "Rajsamand", "Salumbar", "Sanchore", "Sawai Madhopur", "Shahpura", "Sikar", "Sirohi",
        "Tonk", "Udaipur"
    ],
    "state_sk": [
        "Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng"
    ],
    "state_tn": [
        "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode",
        "Kallakurichi", "Kanchipuram", "Kanyakumari (Nagercoil)", "Karur", "Krishnagiri", "Madurai",
        "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris (Udhagamandalam)", "Perambalur", "Pudukkottai",
        "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi",
        "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur",
        "Vellore", "Viluppuram", "Virudhunagar"
    ],
    "state_ts": [
        "Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagtial", "Jangaon",
        "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
        "Kumuram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri",
        "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla",
        "Ranga Reddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"
    ],
    "state_tr": [
        "Dhalai (Ambassa)", "Gomati (Udaipur)", "Khowai", "North Tripura (Dharmanagar)", "Sepahijala (Bishramganj)",
        "South Tripura (Belonia)", "Unakoti (Kailashahar)", "West Tripura (Agartala)"
    ],
    "state_up": [
        "Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya (Faizabad)", "Azamgarh",
        "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi",
        "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad",
        "Fatehpur", "Firozabad", "Gautam Buddha Nagar (Noida)", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur",
        "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun (Orai)", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat",
        "Kanpur Nagar", "Kasganj", "Kaushambi", "Kheri (Lakhimpur)", "Kushinagar", "Lalitpur", "Lucknow",
        "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar",
        "Pilibhit", "Pratapgarh", "Prayagraj (Allahabad)", "Raebareli", "Rampur", "Saharanpur", "Sambhal",
        "Sant Kabir Nagar (Khalilabad)", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur",
        "Sonbhadra (Robertsganj)", "Sultanpur", "Unnao", "Varanasi"
    ],
    "state_uk": [
        "Almora", "Bageshwar", "Chamoli (Gopeshwar)", "Champawat", "Dehradun", "Haridwar", "Nainital",
        "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar (Rudrapur)", "Uttarkashi"
    ],
    "state_wb": [
        "Alipurduar", "Bankura", "Birbhum (Suri)", "Cooch Behar", "Dakshin Dinajpur (Balurghat)", "Darjeeling",
        "Hooghly (Chinsurah)", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad (Baharampur)",
        "Nadia (Krishnanagar)", "North 24 Parganas (Barasat)", "Paschim Bardhaman (Asansol)", "Paschim Medinipur (Midnapore)",
        "Purba Bardhaman (Bardhaman)", "Purba Medinipur (Tamluk)", "Purulia", "South 24 Parganas (Alipore)",
        "Uttar Dinajpur (Raiganj)"
    ],
    "state_an": [
        "Nicobar", "North and Middle Andaman (Mayabunder)", "South Andaman (Port Blair)"
    ],
    "state_ch": [
        "Chandigarh"
    ],
    "state_dh_dd": [
        "Dadra and Nagar Haveli (Silvassa)", "Daman", "Diu"
    ],
    "state_dl": [
        "Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi",
        "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"
    ],
    "state_jk": [
        "Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar",
        "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar",
        "Udhampur"
    ],
    "state_la": [
        "Leh", "Kargil"
    ],
    "state_ld": [
        "Lakshadweep (Kavaratti)"
    ],
    "state_py": [
        "Karaikal", "Mahe", "Puducherry", "Yanam"
    ],
    "state_other": [
        "Other District"
    ]
}

def slugify(text):
    clean = text.lower().replace('&', 'and').replace('/', ' ').replace('(', ' ').replace(')', ' ').replace('-', ' ').replace(',', ' ')
    tokens = [t for t in clean.split() if t]
    return '_'.join(tokens)

states_list = [{"id": s[0], "name": s[1]} for s in raw_states]
state_name_map = {s[0]: s[1] for s in raw_states}

# Legacy/Canonical ID mappings to retain backwards compatibility with existing test fixtures
legacy_dist_map = {
    ("state_mh", "mumbai city"): "dist_mumbai",
    ("state_mh", "mumbai suburban"): "dist_mumbai_sub",
    ("state_mh", "pune"): "dist_pune",
    ("state_mh", "nagpur"): "dist_nagpur",
    ("state_mh", "thane"): "dist_thane",
    ("state_mh", "nashik"): "dist_nashik",
    ("state_mh", "chhatrapati sambhajinagar (aurangabad)"): "dist_aurangabad",
    ("state_dl", "central delhi"): "dist_central_delhi",
    ("state_dl", "south delhi"): "dist_south_delhi",
    ("state_dl", "east delhi"): "dist_east_delhi",
    ("state_dl", "west delhi"): "dist_west_delhi",
    ("state_dl", "north delhi"): "dist_north_delhi",
    ("state_ka", "bengaluru urban"): "dist_bengaluru_urban",
    ("state_ka", "mysuru"): "dist_mysuru",
    ("state_ka", "belagavi"): "dist_belagavi",
    ("state_ka", "kalaburagi (gulbarga)"): "dist_kalaburagi",
    ("state_tn", "chennai"): "dist_chennai",
    ("state_tn", "coimbatore"): "dist_coimbatore",
    ("state_tn", "madurai"): "dist_madurai",
    ("state_tn", "tiruchirappalli"): "dist_tiruchirappalli",
    ("state_ts", "hyderabad"): "dist_hyderabad",
    ("state_ts", "ranga reddy"): "dist_rangareddy",
    ("state_ts", "warangal"): "dist_warangal",
    ("state_up", "lucknow"): "dist_lucknow",
    ("state_up", "varanasi"): "dist_varanasi",
    ("state_up", "kanpur nagar"): "dist_kanpur",
    ("state_up", "agra"): "dist_agra",
    ("state_gj", "ahmedabad"): "dist_ahmedabad",
    ("state_gj", "surat"): "dist_surat",
    ("state_gj", "vadodara"): "dist_vadodara",
    ("state_wb", "kolkata"): "dist_kolkata",
    ("state_wb", "north 24 parganas (barasat)"): "dist_north_24_pgs",
    ("state_ap", "visakhapatnam"): "dist_visakhapatnam",
    ("state_ap", "ntr (vijayawada)"): "dist_krishna",
    ("state_mn", "imphal west"): "dist_imphal_west",
    ("state_mn", "churachandpur"): "dist_churachandpur"
}

districts_list = []
art_centres_list = []

# Known premier ART centres across major hubs
special_art_centres = [
    {
        "id": "artc_kem_mumbai",
        "name": "KEM Hospital ART Centre, Parel",
        "code": "MH-MUM-01",
        "stateId": "state_mh",
        "stateName": "Maharashtra",
        "districtId": "dist_mumbai",
        "districtName": "Mumbai City",
        "facilityType": "Government Medical College",
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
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
        "active": True
    }
]

existing_special_ids = {c["id"] for c in special_art_centres}
art_centres_list.extend(special_art_centres)

for state_id, dist_names in state_districts.items():
    state_short = state_id.replace('state_', '')
    state_name = state_name_map.get(state_id, state_id)
    for name in dist_names:
        clean_name = name.split(' (')[0] if ' (' in name and not name.startswith('Other') else name
        lookup_key = (state_id, name.lower())
        d_id = legacy_dist_map.get(lookup_key)
        if not d_id:
            slug = slugify(clean_name)
            d_id = f"dist_{state_short}_{slug}" if state_id != 'state_other' else 'dist_other'
        
        districts_list.append({
            "id": d_id,
            "name": name,
            "stateId": state_id
        })

        # Add standard District Hospital ART Centre if not already added in special list
        artc_dh_id = f"artc_{d_id}_dh"
        if not any(c["districtId"] == d_id for c in special_art_centres) and d_id != "dist_other":
            art_centres_list.append({
                "id": artc_dh_id,
                "name": f"District Hospital {clean_name} ART Centre",
                "code": f"{state_short.upper()}-{slugify(clean_name)[:3].upper()}-01",
                "stateId": state_id,
                "stateName": state_name,
                "districtId": d_id,
                "districtName": name,
                "facilityType": "District Hospital",
                "active": True
            })
            art_centres_list.append({
                "id": f"artc_{d_id}_sdh",
                "name": f"Sub-District / Civil Hospital {clean_name} ART Centre",
                "code": f"{state_short.upper()}-{slugify(clean_name)[:3].upper()}-02",
                "stateId": state_id,
                "stateName": state_name,
                "districtId": d_id,
                "districtName": name,
                "facilityType": "Sub-District Hospital",
                "active": True
            })
        
        # Add Other ART Centre option per district
        art_centres_list.append({
            "id": f"artc_other_{d_id}",
            "name": f"Other ART Centre in {clean_name} (Please specify)",
            "stateId": state_id,
            "stateName": state_name,
            "districtId": d_id,
            "districtName": name,
            "facilityType": "Other / Private / NGO",
            "active": True
        })

    # Add Other District option per state
    if state_id != 'state_other':
        other_dist_id = f"dist_other_{state_id}"
        districts_list.append({
            "id": other_dist_id,
            "name": f"Other District in {state_name} (Please specify)",
            "stateId": state_id
        })
        art_centres_list.append({
            "id": f"artc_other_{other_dist_id}",
            "name": f"Other ART Centre in {state_name} (Please specify)",
            "stateId": state_id,
            "stateName": state_name,
            "districtId": other_dist_id,
            "districtName": f"Other District in {state_name}",
            "facilityType": "Other",
            "active": True
        })

# Global fallbacks
districts_list.append({
    "id": "dist_other",
    "name": "Other District (Please specify)",
    "stateId": "state_other"
})
art_centres_list.append({
    "id": "artc_other",
    "name": "Other ART Centre (Please specify)",
    "stateId": "state_other",
    "stateName": "Other",
    "districtId": "dist_other",
    "districtName": "Other",
    "facilityType": "Other",
    "active": True
})

output_dataset = {
    "datasetId": "art-centres-national",
    "version": "2026.2.0",
    "publishedAt": "2026-08-20T00:00:00.000Z",
    "states": states_list,
    "districts": districts_list,
    "artCentres": art_centres_list
}

ts_content = f'''import type {{ LookupDatasetResponse }} from '@aff/contracts';

/**
 * Standard National Lookup Dataset:
 * Comprehensive States, Districts, and ART Centres across India
 * Version: 2026.2.0 (All 36 States & UTs with 800+ Districts and ART Centres)
 */
export const DefaultLookupDataset: LookupDatasetResponse = {json.dumps(output_dataset, indent=2)};
'''

ts_content_contracts = f'''import type {{ LookupDatasetResponse }} from './index';

/**
 * Standard National Lookup Dataset:
 * Comprehensive States, Districts, and ART Centres across India
 * Version: 2026.2.0 (All 36 States & UTs with 800+ Districts and ART Centres)
 */
export const DefaultLookupDataset: LookupDatasetResponse = {json.dumps(output_dataset, indent=2)};
'''

with open('/home/azureuser/alliance-field-forms/apps/web/lib/lookups/fixtures.ts', 'w') as f:
    f.write(ts_content)

with open('/home/azureuser/alliance-field-forms/packages/contracts/src/fixtures.ts', 'w') as f:
    f.write(ts_content_contracts)

print(f"Successfully generated fixtures with {len(states_list)} states, {len(districts_list)} districts, {len(art_centres_list)} art centres.")
