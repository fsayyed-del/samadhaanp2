# Official NACO 528 ART Centres Parser & Data Generator
import json
import re

raw_ocr_pages = [
    # Page 1
    """1 Andaman & Nicobar Islands South Andaman G. B. Pant Hospital DHS Annexe Building Near Rear Gate, Atlanta Point, Port Blair, Andaman and Nicobar Islands 744104
2 Andhra Pradesh Anantapur Anantapur ART Centre, O.P.No.3A, 1st Floor, Govt, General Hospital, Ananthapuram - 515001
3 Andhra Pradesh Anantapur Kadiri ART Centre, Area Hospital, Khadri, Ananthapur Dist.
4 Andhra Pradesh Anantapur RDT ARTCentre,Rural Development Trust Hospital, Bathalapalli (Village & Mandal) Pin: 515661, Anantapur (District), Andhra Pradesh
5 Andhra Pradesh Chittoor Chittoor ART Centre, Room No: 27 Dist.Hqrs. Hospital, Chittoor - 517001
6 Andhra Pradesh Chittoor Tirupathi ART Centre, OP Block, OP No.25, SVRR GG Hospital, Tirupati
7 Andhra Pradesh Chittoor Madanapalli ART Centre, Area Hospital, Patel road, Madanapalli, Chittoor District Pin 517325.
8 Andhra Pradesh East Godavari Kakinada ART Centre, Government General Hospital, Kakinada - 533008, East Godavari District, Andhra Pradesh
9 Andhra Pradesh East Godavari Rajahmundry ART Centre, District Head Quarters Hospital, Rajahmundry, Andhra Pradesh
10 Andhra Pradesh East Godavari Amalapuram ART Centre, Area Hospital, Amalapuram - 533201, East Godavari District, Andhra Pradesh
11 Andhra Pradesh East Godavari Tuni ART Centre, Area Hospital, Tuni, East Godavari
12 Andhra Pradesh Guntur Guntur ART Centre, Government General Hospital, Opp. Railway Station, Guntur, PIN: 522001
13 Andhra Pradesh Guntur Tenali ART Centre, Area Hospital, Tenali, Guntur District, Andhra Pradesh
14 Andhra Pradesh Guntur Narasaraopet ART Centre, Area Hospital, Macherla Road Narsaropet- 522601, Guntur District
15 Andhra Pradesh Guntur IDH-Guntur ART Centre, Govt. Fever Hosp-IDH Hospital, Amarvathi Road, Gorantla-522515, Guntur District
16 Andhra Pradesh Guntur NRI ART Centre, NRIGH & MC, Chinakakani , Guntur District, 522503
17 Andhra Pradesh Guntur Chilkaluripet ART Centre, Area Hospital, Chilkaluripeta
18 Andhra Pradesh Kadapa Kadapa ART Centre, RIMS General Hospital, Putlampalli, Kadapa-516002
19 Andhra Pradesh Kadapa Produtur ART Centre, Area Hospital, Proddutur- 516360, Kadapa District. Ph.No. 9603366400
20 Andhra Pradesh Kurnool Kurnool ART Centre, Opp ICCTC, OP NO:40, Govt. Gen. Hospital, Kurnool
21 Andhra Pradesh Kurnool Nandyal ART Centre, District Hospital, Noonepally, Nandyal, Kurnool- 518502
22 Andhra Pradesh Krishna Machilipatnam A.P.V.V.P, District Hospital, Beside Noble, Ramanaidupet, Machilipatnam,Krishna district, 521001
23 Andhra Pradesh Krishna Vijayawada ART Centre, New GGH, 3rd (Dignostic ) Block, Gunadala, Vijayawada- 52008.
24 Andhra Pradesh Krishna OGGH Vijayawada ART Centre, Old GGH, Hamanpet, Opp Thummalapalli, Vijayawada- 520003
25 Andhra Pradesh Krishna Gudiwada ART Centre, Area Hospital, Gudivada
26 Andhra Pradesh Nellore Nellore ART Centre, DSR Dist. Hqrs. Hospital, Dargamitta, A.K. Nagar Post, Nellore-524 004
27 Andhra Pradesh Nellore Gudur ART Centre, Area Hospital Road, Gudur, SPSR Nellore- 524101
28 Andhra Pradesh Prakasam Ongole ART Centre, Room-25, RIMS Hospital Ongole, Prakasam Dist.
29 Andhra Pradesh Prakasam Marakapur ART Centre, Area Hospital, marakapur-523316 , Prakasam District
30 Andhra Pradesh Prakasam Chirala ART Centre, Area Hospital, Chirala- 523155, Prakasam District, AP
31 Andhra Pradesh Srikakulam Srikakulam ART Centre, RIMS General Hospital, Balaga Road, Srikakulam Town- 5324001""",

    # Page 2
    """32 Andhra Pradesh Visakhapatnam Anakapalli ART Centre, Room No 99, Area Hospital, Pool Bagh Road, Gavarapalem, Anakapalli, Vizag
33 Andhra Pradesh Visakhapatnam Visakhapatnam ART Centre, OP No:32, TH Ward, King George Hospital, Visakhapatnam-530002
34 Andhra Pradesh Visakhapatnam Chest-Vizag ART Centre, Government Hospital for Chest & Communicable Diseases, Vishakapatnam
35 Andhra Pradesh Visakhapatnam Narsipatnam ART Centre, Area Hospital, Narsipatnam, Vizag
36 Andhra Pradesh Vizianagaram Vizianagaram ART Centre, District Hospital, Vizianagaram- 535003
37 Andhra Pradesh Vizianagaram Parvathipuram ART Centre, Area Hospital, Parvathipuram
38 Andhra Pradesh West Godavari Eluru ART Centre, Room No.100, Dist. Head Government Hospital, Eluru, West Godavari Dist. 534001
39 Andhra Pradesh West Godavari Tadepalligudem ART Centre, Area Hospital, TadepalliGudem- 534101, West Godavari
40 Andhra Pradesh West Godavari Bhimavaram Area Hospital, Bhimavaram, West Godavari- 534201 
41 Andhra Pradesh West Godavari Tanuku ART Centre, Area Hopsital, Tanuku
42 Assam Barpeta FAAMC & Hospital Fakhruddin Ali Ahmed Medical College & Hospital, Barpeta-Hospital-Jania Rd, Barpeta Town, Assam 781301
43 Assam Cachar SMCH, Cachar Silchar Medical College & Hospital, Masimpur, Uttar Krishnapur Pt III, Assam 788014
44 Assam Dibrugarh AMCH, Dibrugarh Assam Medical College & Hospital, Barbari, Dibrugarh, Assam 786002
45 Assam Jorhat JMC & Hospital, Jorhat Jorhat Medical College, Kushal Konwar Path, Barbheta, P.O. Jorhat, Pincode-785001, Assam, India
46 Assam Kamrup GMCH, Guwahati Guwahati Medical College & Hospital, MCH Complex, GMCH Rd, Bhangagarh, Guwahati, Assam 781032
47 Assam Nagaon FI ART Centre, BP Civil Hospital Bhogeshwari Phukanani Civil Hospital, NH 36, Nagaon, Assam 782001
48 Arunachal Pradesh Papumpare Naharlagun Arunachal State Hospital Naharlagun
49 Bihar Bhagalpur JLNMCH, Bhagalpur ARTC, OPD, Block, JLNMCH, Bhagalpur, Bihar 812002
50 Bihar Begusarai SH, Begusarai ART Centre, Sadar Hospital Begusarai, Near DM Office Begusarai, Bihar, 851101
51 Bihar Darbhanga DMCH, Darbhanga ART Centre, Darbhanga Medical College Hospital, Laheriasarai, Darbhanga, Bihar, 846003
52 Bihar East Champaran SH, Motihari ART Centre, Sadar Hospital, Balua Tall Road, Motihari, Bihar, 845401
53 Bihar Gopalganj SH, Gopalganj ART Centre, OPD Building, Sadar Hospital Gopalganj, Bihar, 841428
54 Bihar Gaya ANMMCH, Gaya Anugrah Narayan Magadh Medical College & Hospital, Sherghati Road, Gaya, Bihar, 823001
55 Bihar Hajipur SH, Hajipur ARTC Sadar Hospital Hajipur, Vaishali, Bihar, 844101
56 Bihar Khagaria SH, Khagaria ARTC Sadar Hospital Khagaria, Khagaria, Bihar, 851204
57 Bihar Katihar KMC, Katihar ART Centre Katihar Medical College, Katihar, Post- Katihar, Dist- Katihar, Bihar, Pin Code- 854106
58 Bihar Madhubani SH, Madhubani ART Centre, Sadar Hospital, Room No.-26 , OPD Building, Sadar Hospital, Madhubani, Bihar 847211
59 Bihar Muzaffapur SKMCH, Muzaffarpur Sri Krishna Medical College & Hospital, Uma Nagar, Ahiyapur, Muzaffarpur, Bihar, 842004
60 Bihar Patna PMCH, Patna ART Centre, Patna Medical College Hospital, Patna, Bihar 800004
61 Bihar Patna RMRI, Patna ARTC, RMRIMS, AGAMKUAN, Patna- 7, Bihar, 800007
62 Bihar Saran SH, Chapra Sadar Hospital Chapra, ART Centre Sadar Hospital Chapra Saran, Bihar, 841301
63 Bihar Sitamarhi SH, Sitamarhi Sadar Hospital, Sitamarhi, Room No. 11, 1st Floor, OPD Building, Sadar Hospital, Sitamarhi, Bihar, 843302""",

    # Page 3
    """64 Bihar Samastipur SH, Samastipur Sadar Hospital Samastipur, Samastipur, Bihar, 848101
65 Chhattisgarh Bilaspur Bilaspur ART Centre, Chhattisgarh Institute of Medical Science (CIMS), Bilaspur
66 Chhattisgarh Durg Durg ART Center, Govt. Hospital, Durg- 491001
67 Chhattisgarh Jagadalpur Jagadalpur ART Center, Late Shri Baliram Kashyap Memorial Hospital, Jagdalpur
68 Chhattisgarh Raipur Raipur Room No 301-302, 3rd Floor, Dr B R Ambedkar Memorial Hospital (MEKAHARA), Raipur- 492001
69 Chhattisgarh Sarguja Sarguja A.R.T. Center, Room No. 1, Raghunath Dist. Hospital Ambikapur, Surguja, Chhattisgarh
70 Chandigarh Chandigarh PGI Centre of Excellence Centre of Excellence, Room No. 2023-2024, 2019, 2nd Floor, B-Block, New OPD, PGIMER, Chandigarh-2741425
71 Delhi Central Lok Nayak Hospital, New Delhi ART Centre, 6th Floor, East Wing, New OPD Building, Lok Nayak Hospital, Delhi Gate, Delhi 110002
72 Delhi North-East GTB Hospital, Delhi The ART Centre, Ground Floor, OPD Block, Guru Teg Bahadur Hospital, Tahirpur Road, GTB Enclave, Sahadara, Delhi -110095
73 Delhi New Delhi Dr. RML Hospital ART Centre, Ground Floor, Staff Canteen Building, Dr. RML Hospital, Baba Kharak Singh Marg, New Delhi-110001
74 Delhi New Delhi Kalawati Saran Children Hospital Pediatric Centre of Excellence, Kalawati Saran Children's Hospital, Bangla Sahib Marg, New Delhi - 110001
75 Delhi New Delhi Lal Bahadur Shastri Hospital Near Kalyanvas Colony, Mayur Vihar, Phase -II, Khichripur, New Delhi, Delhi 110001
76 Delhi North-West Dr. Baba Saheb Ambedkar Hospital ART Centre, Room No 1020, Basement, Dr. Baba Saheb Ambedkar Hospital, Sector- 6, Rohini, New Delhi 110085
77 Delhi North-West Deep Chand Bandhu Hospital FI-ART Centre, Deep Chand Bandhu Hopital, Ashok Vihar, New Delhi-110052
78 Delhi South All India Institute of Medical Science ART Centre, All India Institute of Medical Sciences, Ansari Nagar (Ring Road), New Delhi-110029.
79 Delhi South National Institute of TB and Respiratory Diseases ART Centre, Ground Floor, Near OPD Block, National Institute of TB and Respiratory Diseases, Sri Aurobindo Marg, Near Qutub Minar, Mehrauli, New Delhi-110030
80 Delhi South-West Safdarjung Hospital ART Centre, H Block, Near Medical Store, Safdarjang Hospital , New Delhi - 110029
81 Delhi West DDU Hospital ND. ART Centre, Skin Dept, 1st Floor, OPD-5, Deen Dayal Upadhayaya Hospital, Hari Nagar, New Delhi - 110064
82 Gujarat Ahmedbad B J Medical College, Ahmedabad (Civil) 201/202, Ground Floor, OPD Building, Civil Hospital Campus, Asarwa, Ahmedabad
83 Gujarat Ahmedbad V S General Hospital, Ahmedabad A.R.T. Centre, 2nd Floor, OPD Building, Nr. Medical OPD, Ellisbridge, V S General Hospital, Ahmedabad
84 Gujarat Ahmedbad Sola Civil Hospital, Sola, A'bad 209, OPD Building, 2nd Floor, Sola Civil Hospital, Ahmedabad
85 Gujarat Amreli General Hospital, Amreli 1st Floor, General OPD Building, General Hospital, Amreli
86 Gujarat Banaskantha General Hospital, Palanpur ART Centre,General Hospital, Palanpur
87 Gujarat Bharuch General Hospital, Bharuch OPD 5, OPD Building, General Hospital, Bharuch
88 Gujarat Bhavnagar Sir T General Hospital, Bhavnagar Basemet, New OPD Building, Sir T. General Hospital, Bhavnagar
89 Gujarat Dahod General Hospital, Dahod ART Center , General Hospital, Nr.Station Road, Dahod
90 Gujarat Gandhinagar GMERS MC & General Hospital, Gandhinagar G2, Above Sonography Room, Sector-12, Civil Hospital Campus, Gandhinagar
91 Gujarat Godhra General Hospital, Godhra RDC Building, Room No.4, General Hospital, Godhra
92 Gujarat Jamnagar G. G. Hospital - Jamnagar Ground Floor, Obstetrics & Gynecology Bldg., Nr. ICTC "Vatsayan" Kendra, G. G. Hospital, Jamnagar""",

    # Page 4
    """93 Gujarat Junagadh Civil Hospital, Junagadh A.R.T. Centre, Civil Hospital, Junagadh
94 Gujarat Kheda General Hospital, Nadiad Civil Hoispital, B/H Kidney Hospital, Petlad Road, Nadiad
95 Gujarat Kachchh G K General Hospital, Bhuj-Kutch A.R.T. Centre, G.K.General Hospital, Bhuj-Kutchh
96 Gujarat Morbi FIARTC General Hospital Morbi FIARTC General Hospital Morbi
97 Gujarat Mehsana General Hospital, Mehsana, ART Centre, OPD-Building, Opp. S.T.Bus Station, Rajmahel Road, Mehhsana
98 Gujarat Navsari M G General Hospital, Navsari M G General Hospital, Station Road, Navsari
99 Gujarat Patan G H Hospital, Patan Block C, No.12 Physiotheraphy Department, GMERS Medical College & Hospital, Dharpur, Patan
100 Gujarat Porbandar Bhavsinhji General Hospital, Porbandar Ground FLOOR, Nr. Medical/Orthopedic OPD, Bhavsinhji General Hospital, Porbandar
101 Gujarat Rajkot PDU Hospital, Rajkot 26, 2nd Floor, New OPD Building, PDU Hospital, Rajkot
102 Gujarat Rajkot FI ARTC, Govt. Hospital, Gondal FI ARTC, Govt. Hospital, Gondal
103 Gujarat Sabarkantha Sir Pratap General Hospital, Himmatnagar 1st Floor, OPD Building, Room No.12, Sir Pratap General Hospital, Himmatnagar
104 Gujarat Surendranagar M G S. General Hospital M G S. General Hospital, 1st Floor, Above PP Unit, Opp. DAPCU Office, Opp. Bus Stand, Surendranagar
105 Gujarat Surat New Civil Hospital, Surat Government Medical College, OPD-18, OPD Building, 1st Floor, New Civil Hospital, Ring Road, Majura Gate, Surat
106 Gujarat Surat SMIMER Hospita, Surat SMIMER Hospital, Umarwada, Surat
107 Gujarat Tapi General Hospital, Vyara Above District Centre, General Hospital, Vyara, Dist. Tapi
108 Gujarat Surat Reliance HIV & TB Control Center, Surat (PPP) Reliance HIV & TB Control Center, Hazira, Surat (PPP)
109 Gujarat Vadodara SSG Hospital, Vadodara OPD 26, SSG Hospital, Vadodara
110 Gujarat Vadodara GMERS Medical College, Gotri, Vadodara ART Centre, GMERS Medical College, Gotri, Vadodara
111 Gujarat Valsad Civil Hospital, Valsad Halar Road, Nanakwada, Civil Hospital, Valsad
112 Goa North Goa Goa Medical college ART Centre, Opp Pediatric Dept, Goa Medical College, Bambolim Goa. 403002
113 Goa South Goa Hospicio Hospital Fr Miranda Road, Margao, Margao, Goa, 403601
114 Himachal Pradesh Bilaspur FI ART R.H.BILASPUR FI-ART Center, Regional Hospital, Bilaspur-174001 (HP).
115 Himachal Pradesh Hamirpur ART Centre RH Hamirpur HP ART Center, Room No. 501, Regional Hospital, Hamirpur-177001 (HP)
116 Himachal Pradesh Kangra ARTC, DRPGMC, Kangra at Tanda (HP) Dr. Rajendra Prashad Government Medical College (DRPGMC) at Tanda, Kangra-176001 (HP)
117 Himachal Pradesh Mandi FI ART Zonal Hospital Mandi (HP) FI-ART Center, Zonal Hospital, Mandi- 175001 (HP)
118 Himachal Pradesh Shimla IGMC, Shimla ART Center, Indira Gandhi Medical College (IGMC), Shimla-171001 (HP)
119 Himachal Pradesh Una FI ARTC, RH-Una FI-Art Center, Room No. 228, 1st Floor, Regional Hospital, Una-174303 (HP)
120 Haryana Rohtak ART Centre, PGIMS, Rohtak ART CENTRE, WARD NO.26, PGIMS ROHTAK
121 Jharkhand Deoghar Sadar Hospital Deoghar ART Centre Sadar Hospital Deoghar, Jharkhand Pin- 814112
122 Jharkhand Dhanbad Patliputra Medical College And Hospital, Dhanbad ART Centre PMCH Dhanbad, Jharkhand Pin- 826005
123 Jharkhand Daltonganj A.R.T Centre, Sadar Hospital, Daltonganj ART Centre Sadar Hospital Daltonganj, Jharkhand Pin- 822101
124 Jharkhand Giridih Giridih ART Centre Sadar Hospital Giridih, Jharkhand Pin- 815301
125 Jharkhand Hazaribagh ARTC Hazaribagh ART Centre Sadar Hospital Hazaribagh, Jharkhand Pin- 825301
126 Jharkhand Jamshedpur MGMMC & Hospital, Jamshedpur ART Centre MGM Medical College Hospial , Sakchi Jamshedpur-Jharkhand Pin-831001
127 Jharkhand Ranchi Rajendra Institute Of Medical Sciences ART Centre Rajendra Institute of Medical Sciences Bariatu, Ranchi, Jharkhand, Pin- 834009
128 J&K Jammu Art Plus Centre GMC Jammu ART Plus Centre, Ground Floor Opposite registration Counter, Bakshi Nagar, GMC, Jammu - 180001""",

    # Page 5
    """129 J&K Srinagar ART Centre SKIMS ART Centre, Shere Kashmir Institute of Medical Science, Soura, Srinagar,Kashmir- 190011
130 Karnataka Bidar Bidar ART Centre, District Hospital, Bidar- 585401
131 Karnataka Belgaum Athani ART Centre General Hospital Athani
132 Karnataka Belgaum Belgaum ART Centre, District Hospital Belgaum, DR B R Ambedkar Road, Near Chennamma Circle, Belgaum-590001
133 Karnataka Belgaum Chikkodi Administrative Medical Officer, General Hospital, Chikkodi- 591239
134 Karnataka Belgaum Gokak Art Centre, Government City Hospital Gokak Falls Road .Gokak-591307, Tq: Gokak, Dist: Belgaum
135 Karnataka Belgaum Raibagh ART Centre, General Hospital, Raibagh, Belgaum District
136 Karnataka Belgaum Saudatti ART Centre, General Hospital, Hanumgeri Road, Saundatti-591126, Belgaum District
137 Karnataka Bijapur Bijapur ART Centre, Room NO.8, Athani road, District Hospital, Bijapur- 586101
138 Karnataka Bijapur Indi ART Centre, Room No 100, Taluka Hospital Bijapur road, Indi- 586209
139 Karnataka Bijapur Muddebihal ART Center, General Hospital, Muddebihal-586212
140 Karnataka Bijapur Sindagi ART Centre, Taluka Hospital, Sindagi-586128
141 Karnataka Bagalkot Bagalkot ART Centre, District Hospital, Sect. No-11, Navanagar, Bagalkot - 587101
142 Karnataka Bagalkot Hungund, Bgl Dist ART Centre General Hospital, Hungund, Bagalkot District
143 Karnataka Bagalkot Jamakandi ART Centre, Sub-Divisional Hospital, Jamakhandi - 587301
144 Karnataka Bagalkot Mudhol ART Centre, Taluka Hospital, Mudhol- 587313
145 Karnataka Bangalore Bowring ART Centre, Bowring & Lady Curzon Hospital ,Shivaji nagar, Bangalore-51 
146 Karnataka Bangalore IGICH Regional Paediatric ART Centre, Indira Gandhi Institute of Child Health South Hospital Complex, Dharmaram College Post, Bangalore - 560029
147 Karnataka Bangalore Indiranagar ART Center ,CV Raman General Hospital, 80 feet road, Indira nagar, Bangalore - 560038
148 Karnataka Bangalore K C General ART Centre, K C General Hospital Malleshwaram, Bangalore - 560003 
149 Karnataka Bangalore KIMS, B'lore Comprehensive Care Support & Research Centre, KIMS Hospital, ART Centre ,V.V. Puram, Bangalore- 560004 
150 Karnataka Bangalore St. Johns, B'lore ART Centre, Room No 32, Opp to day care, St Johns Medical College Hospital, Sarjapura road , John nagar, Bangalore-560034 
151 Karnataka Bangalore Victoria, B'lore ART Centre, Victoria Hospital, K.R. Market, Bangalore - 560002
152 Karnataka Bellary Bellary ART Centre, VIMS, OPD Room No 121, Contonment, Bellary - 583104
153 Karnataka Bellary Hospet ART Centre, Government General Hospital (100 Bed), M.J. Nagar, Hospet, Pin: 583201 Bellary (Dist)
154 Karnataka Bellary Sirguppa ART Centre, General Hospital, Sirguppa-583121
155 Karnataka Chitradurga Chitradurga ART Centre, District Hospital, Chitradurga - 577501
156 Karnataka Chikmangalur Chikmangalur ART Centre, Mallegowda General Hospital, Chikmangalur- 577101
157 Karnataka Chikballapura Chikballapura ART Centre, District Hospital, Chikaballapura
158 Karnataka Chamarajnagar Chamarajnagar ART Centre, District Hospital, Chamrajnagar- 571313
159 Karnataka Chamarajnagar Kollegal ART Centre, General Hospital, M M Hill Road, Kollegal -571440, Chamarajnagar District
160 Karnataka Dharwad Dharwad ART Centre, Beside of Kariyamma Temple, District Hospital, Dharwad 580 001""",

    # Page 6
    """161 Karnataka Dharwad Hubli ART Centre, OPD -09,Karnataka Institute of Medical Sciences (KIMS), Hubli - 580 022
162 Karnataka Doddaballapur Doddaballapur ART Centre, Room No 1, General Hospital, Doddaballapura
163 Karnataka Davangere Channagiri ART Centre, General Hospital, Channagiri- 587301
164 Karnataka Davangere Davangere ART Centre, Chigateri District Hospital, Davangere-577004
165 Karnataka Gulbarga Acc, Wadi ART Centre, ACC Ayushman Trust, Opposite Wadi Town Police Station, Wadi Junction, Tq: Chittapur, Dist:Gulburga - 585225
166 Karnataka Yadgir Yadgir District Hospital, ART Centre, Yadgiri - 585202
167 Karnataka Gadag Gadag ART Centre, District Hospital, Gadag- 582101
168 Karnataka Gulbarga Gulbarga ART Centre, District Hospital, Sedam Road, Gulbarga - 585 105
169 Karnataka Gulbarga Jewargi ART Centre, Taluk Government Hospital, Jewargi
170 Karnataka Hassan Hassan Sri Chamarajendra Hospital, District Hospital, ART Centre, Hassan- 573201
171 Karnataka Haveri Haveri ART Centre, District Hospital, Haveri- 581110
172 Karnataka Karwar Karwar ART Centre, District Hospital, Karwar- 581301
173 Karnataka Karwar Sirsi ART Centre, Pandit General Hospital, Sirsi-581401, Uttara Kannada District
174 Karnataka Kodagu Kodagu ART Centre, District Hospital, Kodagu
175 Karnataka Kolar Kolar ART Centre, SNR District Hospital, Kolar- 563101
176 Karnataka Koppal Gangavathi ART Centre, General Hospital, Gangavathi- 583227
177 Karnataka Koppal Koppal ART Centre, District Hospital Koppal- 583231
178 Karnataka Mandya Mandya ART Centre, District Hospital, Mandya- 571401
179 Karnataka Mangalore KMC, Mangalore ART Centre, Kasturaba Medical College, Mangalore
180 Karnataka Mangalore Mangalore ART Centre, District Wenlock Hospital, Mangalore
181 Karnataka Mysore Asha Kirana ART Centre, Asha Kirana Hospital, CA-1, Ring Road, Hebbal Industrial Housing Area, Hebbal, Mysore- 570016
182 Karnataka Mysore JSS, Mysore ART Centre, J S S Hospital, Mysore
183 Karnataka Mysore K R Hosp, Mysore ART Centre, K.R.Hospital, (MMC& RI), Irwin Road, Mysore - 570001
184 Karnataka Ramanagara Ramanagara ART Centre, District Hospital, Ramanagara- 571511
185 Karnataka Raichur Lingasagur A.R.T.Centre, Administrative Medical Officer, Government General Hospital, Lingasugur, Raichur Distirct- 584122
186 Karnataka Raichur Raichur ART Centre, OPD 18, Yaramarasa Road, District Hospital, Raichur - 584101
187 Karnataka Raichur Sindanur ART Centre, General Hospital, Sindhanur- 584128
188 Karnataka Shimoga Shimoga ART Centre, District Macgann Hospital Shimoga- 577201
189 Karnataka Tumkur Sira (FI-ART) ART Centre, General Hospital, Sira- 572137, Tumkur District
190 Karnataka Tumkur Tiptur ART Center, General Hospital, Tiptur- 572201
191 Karnataka Tumkur Tumkur ART Centre, District Hospital, Tumkur- 572101
192 Karnataka Udupi Kundapur ART Center, Taluk Government Hospital, Kundapur- 576201
193 Karnataka Udupi Udupi ART Centre, District Hospital, Udupi- 576101
194 Kerala Alappuzha Alappuzha Dept. Of Medicine, Govt.T.D.Medical College Hospital, Vandanam, Alappuzha-688005
195 Kerala Ernakulam Ernakulam ART Centre, General Hospital, Hospital Road, Ernakulam- 682011
196 Kerala Kollam Kollam FI ART Center, District Hospital, Kollam 691001
197 Kerala Kannur Kannur FI ART Center, District Hospital, Kannur 17
198 Kerala Kottayam Kottayam Dept. of Medicine, Govt. Medical College, Kottayam- 686008
199 Kerala Kasargod Kasargod ART Centre, General Hospital, Kasaragod, Pincode - 671121
200 Kerala Kozhikode Kozhikode Dept of Medicine, Medical College, Kozhikode, 673008""",

    # Page 7
    """201 Kerala Palakkad Palakkad ART Centre, District Hospital, Palakkad - 678001
202 Kerala Thrissur Thrissur Dept. Of Medicine, Medical College Chest Hospital, Mulagunathukav, Thrissur-680596
203 Kerala Trivandrum Trivandrum Department Of Medicine, Medical College Hospital, Trivandrum- 695011, Kerala
204 Meghalaya Shillong ARTC Civil Hospital Shillong,Meghalaya ART Civil Hospital, East Khasi Hills District, Shillong-793001
205 Maharashtra Akola Akola GMC ART Centre, Department of Medicine Collecore Office Road, In front of Mungilal Bajuriya School, GMC Akola 444001
206 Maharashtra Akola Lady hardinge DWH District Women Hospital, Akola, Near Durga Square, Akola-444001
207 Maharashtra Amravati Amravati GH ART Centre, Amravati, District Civil Hospital, Irwin Square, OPD Building, 2nd Floor, Amravati-444601
208 Maharashtra Ahmednagar Ahmadnagar CH ART Centre, Civil Hospital, Near Tophkhana Police Station, Nagar -Manmad Road, Ahmednagar-414001 
209 Maharashtra Ahmednagar Pravara Medical Trust, Loni, A'nagar ART Centre, Medical Superintendent, Pravara Rural Hospital, PMT, Loni, Taluka-Rahata, Dist- Ahmednagar 413 736
210 Maharashtra Aurangabad Aurangabad GMC ART Plus Centre, Aurangabad, OPD-136, OPD Building, 1st Floor, Govt. Medical College & Hospital, Aurangabad- 431003,
211 Maharashtra Aurangabad SDH Vaijapur, Aurangabad ART Center, Sub District Hospital, Vaijapur, Yewala Road, Near Bothra Petrol Pump, Pin Code- 423701
212 Maharashtra Aurangabad Rural Health Unit, Paithan ART Center, Rural Health Unit - Paithan, In front of Marathi Paithani, Paithan - Tal, District- Aurangabad - 431107
213 Maharashtra Beed SRTR Ambejogai, Beed ART Centre - Ambejogai Ground Floor, Building of Medicine, SRTR Medical College, Ambejogai, Tal-Ambejogai, Dist-Beed, Pin code -431517.
214 Maharashtra Beed Beed CH ART Centre, Civil Hospital Beed, Barshi Road, Beed - 431122
215 Maharashtra Buldhana Buldhana DH ART Centre, District General Hospital, Buldhana, Beside Ward No. 9, District General Hospital Campus, Buldhana, District- Buldhana- 443001 
216 Maharashtra Mumbai Sir. J.J.ART Center JJ ART Center, Sir J. J. Hospital, OPD Building, Ground floor, Sir J. J. Road, Byculla, Mumbai - 400008. 
217 Maharashtra Mumbai Sir. J.J.ART Center 2 JJ ART Center, Sir J. J. Hospital, OPD Building, Ground floor, Sir J. J. Road, Byculla, Mumbai - 400008. 
218 Maharashtra Mumbai KEM ART Center 5th Floor, CVTC Bldg. Seth G. S. Medical College & KEM Hospital, Acharya Donde road, Parel, Mumbai- 400012
219 Maharashtra Mumbai BYL Nair ART Center Nair ART Center, OPD Building, 4th Floor, Nair Hospital, Dr. A.L. Marg, Mumbai Central, Mumbai- 400 008
220 Maharashtra Mumbai LTMGH Sion ART Center Sion ART Centre, Old OPD Bldg, Old OPD 07, 2nd Floor, LTMG Hospital, Sion, Mumbai - 400022
221 Maharashtra Mumbai Pediatric Center of Excellence Pediatric ART Center of Excellence, 1st floor, College Bldg, LTMMC & LTMG Hospital, Sion, Mumbai - 400 022
222 Maharashtra Mumbai Shatabdi Govandi ART Center Pt. Madan Mohan Malaviya Shatabdi Hospital, OPD-19, Ground floor, Waman Tukaram Patil Marg, Near Ducks Company, Govandi, Mumbai- 400 088
223 Maharashtra Mumbai Siddharth ART Center Siddharth ART Centre, 4th Floor , Hospital Bldg, Siddharth Nagar,Dr. Subramanium Road, Opp. Motilal Nagar Post Office, Goregaon (West), Mumbai-4000104""",

    # Page 8
    """224 Maharashtra Mumbai M T Agarwal ART Center Ground floor, canteen place, near secuity cabin Ver Savarkar Municipal Hospital, Opp. Chintamani Deshmukh Garden, Mulund, Mumbai -4 0081
225 Maharashtra Mumbai L & T ART Center L & T ART Center, 1st Floor, Koldongari Municipal Dispensary, Opp. Garware, Sahar Road, Andheri (E), Mumbai 400 069
226 Maharashtra Mumbai Godrej ART Center Godrej ART Center, Pirojshanagar,Vikhroli (East), Mumbai - 400079
227 Maharashtra Mumbai BDBA ART Center Bhartaratna Dr. Babasheb Ambedkar Hospital, Kandivali, Parekh nagar, S.V. Road, Kandivali (W), Mumbai- 400067
228 Maharashtra Mumbai Dr R N Cooper ART Center Dr. R.N.Cooper Hospital. ART Center. Basement, Dr. R.N.Cooper Hospital. Juhu, Vile Parle (W) Mumbai- 400056
229 Maharashtra Mumbai K B Bhabha (Bandra) ART Center K. B. Bhabha Municipal Gen. Hosp. ART Center, OPD No 1,Behind Municipal Bank, K. B. Bhabha Hospital, R.K. PatkarMarg,, Bandra (W), Mumbai-400 050
230 Maharashtra Mumbai Rajawadi ART Center Rajawadi ART Center, OPD Bldg., OPD No-21, Seth Vadilal Chahhtrabhuj Gandhi & Monji Anidas Mun. Gen. Hospital, Rajawadi, Ghatkoper-(E), Mumbai-400 077
231 Maharashtra Bhandara Bhandara CH ART Center Bhandara, District General Hospital, Bhandara, Near Bus Depo, Bhandara - 441904 (MS)
232 Maharashtra Chandrapur Chandrapur CH ART Centre General Hospital, Chandrapur, Room No. 42, Chhota Bazar, Near Jatpura Gate, Chandrapur- 442402 
233 Maharashtra Chandrapur BILT,Chandrapur BILT ART Center, Ballarpur, Kalamandir, Qtr. No. C-22, Opp. Auditorium Hall, Ballarpur, Dist. Chandrapur 442901
234 Maharashtra Chandrapur Warora ART Warora ,SDH Warora ,Dist Chandrapur
235 Maharashtra Dhule Dhule GMC ART Centre, Dhule GMC Sakri Road Civil Hospital Campus Behind Dean Office Dhule 424001
236 Maharashtra Dhule Sub District Hospital, Shirpur ART Centre, Sub District Hospital, Shirpur, District- Dhule- 425405
237 Maharashtra Gadchiroli Gadchiroli CH ART Center, General Hospital, Mul Road, Gadchiroli Dist., Gadchiroli- 442504
238 Maharashtra Gondia Gondia CH ART Centre Gondia, K.T.S. General Hospital, Behind Nehru Putala, Nehru Chowk, Gondia- 441601 
239 Maharashtra Hingoli Hingoli CH ART Centre, District General Hospital, Durga Road, Risala Bazar, Hingoli-431513
240 Maharashtra Jalgaon Jalgaon CH ART Centre, Civil Hospital, Civil Campus, Jilha Peth, Jalgaon-425001
241 Maharashtra Jalgaon Rural Hospital, Amalner ART Centre, Amalner, Rural Hospital, Amalner, Dist.- Jalgaon- 425401
242 Maharashtra Jalna Jalna CH ART Centre, Civil Hospital, Jalna OPD No. 4, Gut No. 488, Civil Hospital, Jalna-431203
243 Maharashtra Kolhapur Kolhapur RCSM GMC ART Center, R.C.S.M.G.M.C. and C.P.R. Hospital, Kolhapur, Bhausingji Road, Dasara Chowk, Room No. 301, OPD Building, 3rd floor, Kolhapur- 416002
244 Maharashtra Kolhapur SDH Gadhinglaj, Kolhapur ART Centre, Sub-District Hospital Gadhinglaj, Tal- Gadhinglaj, Dist-Kolhpur, Pin-416502
245 Maharashtra Kolhapur Ichalkaranji IGMH, Kolhapur ART Centre, Indira Gandhi Memorial Hospital, Ichalkaranji, Room No. 64, Ichalkaranji- 416115, Tal- Hatkanangale, Dist. Kolhapur
246 Maharashtra Kolhapur Savitribai Phule Corp. , Kolhapur ART Center, Savitribai Phule Corporation Hospital, Near Gokhale College, Kolhapur, Dist.- Kolhapur- 416012
247 Maharashtra Latur Latur GMC Art Centre, Latur, Government Medical College, OPD Building First Floor, In front of OPD No. 30, Dist.- Latur- 413512""",

    # Page 9
    """248 Maharashtra Latur Sub District Hospital, Udgir ART Centre, Sub District Hospital, Udgir In front of Shivaji College, Udgir, Tal-Udgir, Dist.- Latur, Pin- 0413517
249 Maharashtra Nandurbar Nandurbar CH ART Centre Nandurbar, Civil Hospital Nandurbar, Tapi Building, Quarters Room No. 3 & 4, Civil Hospital Premises, Dist: Nandurbar - 425412 
250 Maharashtra Nanded Nanded GMC ART Centre, Dr. S. Chavan Govt. Medical Collage, Nanded, OPD Bulding, Room No. 95, Near Municipal Co-opration, Z.P. Road, Nanded- 431601
251 Maharashtra Nagpur GMC Nagpur ART Centre, Govt. Medical College, Nagpur Room No.96, OPD Building- 1st Floor, Dept. of Medicine, Medical Square, Hanumaan Nagar, Nagpur- 440003
252 Maharashtra Nagpur IGMC, Nagpur ART Centre, IGGMC Nagpur Indira Gandhi Govt. Medical College, Near Ram Mandir, C.A. Road, Nagpur-02(Maharashtra)
253 Maharashtra Nagpur SDH Kamptee, Nagpur ART Centre Sub District Hospital Kamptee, Kamptee - 441002, District - Nagpur
254 Maharashtra Nasik Nashik CH ART Centre Nashik ,Civil Hospital, OPD NO 9, Trambak Road Thakkar bazzar, NEAR CBS, Nashik - 422001 
255 Maharashtra Nasik SDH Malegaon ART Centre, Malegaon, General Hospital, Kalikutti Maidaan, Rahul Nagar, Malegaon- 423203
256 Maharashtra Osmanabad Osmanabad CH ART Centre, Osmanabad Civil Hospital, Marawad Galli, Osmanabad - 413501 
257 Maharashtra Osmanabad Rural Hospital, Sastur ART Centre, Rural Hospital Sastur (Sparsh), Tq-Lohara, Dist - Osmanabad - 413606.
258 Maharashtra Parbhani Parbhani CH ART Centre Parbhani, District Civil Hospital, Subhash Road, Parbhani - 431401
259 Maharashtra Pune Sasoon G H Pune (BJMC) ART Centre BJMC Pune,BJMC & Sasoon Gaeral Hospital, infoisis building OPD No 88, Pune 01
260 Maharashtra Pune AFMC,Pune Armed Fourse Medical College, Pune 411040
261 Maharashtra Pune YCM, Pune ART Centre YCM, Pune. Bajaj Auto Ltd Ycm Hospital ART Centre OPD No 6,Ground Floor Yashwantrao Chavan Memorial Hospital(Pcmc) Sant Tukaram Nagar,Pimpri-411018 
262 Maharashtra Pune Nari Pune NARI ART Centre, Pune S.No.996, Plot No.383, Near Homibhabha Hospital, Gokhalenagar Road, Behind Tech Mahindra Company, Deep Bunglow Chowk, Model Colony, Pune 411 016
263 Maharashtra Pune SDH Baramati, Pune ART centre, Baramati,Sub District Hospital/Silverjublee Hospital, Tatas Road, Baramati-413102
264 Maharashtra Pune BSRC Hospital, Yerwada ART Centre Bharatratna Swargiya Rajiv Gandhi Hospital, Parnkuti Paytha, Near Shankar Mandir, Opp. Bundgarden Bridge Yerawada Pune
265 Maharashtra Pune District Hospital, Aundh ART Centre Aundh District Hospital, Pune Aundh Camp Area, Aundh Dist. - Pune, Pin code - 411027
266 Maharashtra Raigad Raigad DH A.R.T. Centre Civil Hospital, Alibag-Raigad, in front of Nursing School, Raigad-Alibag 402201
267 Maharashtra Raigad Reliance, Raigad ART Centre, Reliance Dhirubhai Ambani, Reliance Dhirubhai Ambani Hospital Lodhivali Reliance Dah Raigad -410206 Patalganga 
268 Maharashtra Ratnagiri Ratnagiri CH ART Centre, Civil Hospital Ratnagiri OPD No.15, Casualty Department, Ratnagiri - 415612""",

    # Page 10
    """269 Maharashtra Sindhudurg Sidhudurg CH ART Center, Sindhudurg, Near TB Office, Sindhudurg, Civil Hospital Campus, Sindhudurgnagari, Tal - Kudal, Dist -Sindhudurg, Pin code - 416812, Phone No. - 02362-228093
270 Maharashtra Solapur Solapur GMC ART Center Solapur, Dr. V.M. Govt. Medical College, Solapur OPD No. 39, Shri Chatrapati Shivaji Maharaj Sarvopchar Rugnalaya, Solapur-413003
271 Maharashtra Solapur SDH Pandharpur, Solapur Sub District Hospital, Pandharpur Near Off Ram Bagh, Juni Peth Tq.- Pandharpur, Dist- Solapur - 413304
272 Maharashtra Solapur RH Barshi , Solapur ART Centre, Barshi, Rural Hospital, Barshi, Opp. I.T.I. Govt. College, Gadegaon Road, Tal.- Barshi, District Solapur, Pin Code- 413401, 02184223349/02184228149
273 Maharashtra Sangli PVPG Singli ART Center, GMC Sangli, OPD No.10, Padmabhushan Vasantdada Patil Govt. Hospital, Dr. Babasaheb Ambedkar road, Sangli. Tal. Miraj. District- Sangli, PIN- 416 416
274 Maharashtra Sangli Bharti Vidyapith, Sangli ART Centre, Bharati Vidyapeeth University Medical College & Hospital, Wanleswadi, Sangli- 416414, Maharashtra
275 Maharashtra Sangli Miraj GMC,Sangli ART Center, Miraj, Government Medical College & Hospital, Miraj, Pandharpur Road, Tal. Miraj., District- Sangli. PIN- 416410
276 Maharashtra Sangli SDH Islampur, Sangli ART Centre, Islampur, Sub District Hospital, Islampur, Mall Gali Near Sadguru College, Tal-Walwa, Dist-Sangli, Pin-415409
277 Maharashtra Satara Satara CH ART Centre Satara, SKNP Civil Hospital, Satara - 415001
278 Maharashtra Satara SDH Karad, Satara ART centre Karad, Swa. Sou. Venutai Yashwantrao Chavan, Sub District Hospital, Karad, Dist - Satara - 415110
279 Maharashtra Satara SDH Phaltan, Satara ART Centre, Phaltan, Sub District Hospital Phaltan, Raviwar Peth, Tal : Phaltan, Dist: Satara - 415523
280 Maharashtra Thane Thane CH A.R.T. Centre, Thane, Vitthal Sayanna Gen. Hospital, Tembhi Naka, Nr. Dist. Court, Agyari Lane, OPD 11 A, Old Dharamshala Bldg. Ground floor, Thane (W) - 400601 
281 Maharashtra Thane NMMC Vashi, Thane ART Centre, Vashi, Navi Mumbai Municipal Croporation General Hospital Vashi Sec-10 A, Near Saint Mary Church,Vashi, Navi Mumbai 400703
282 Maharashtra Thane Kalwa CSMH, Thane ART Centre Kalwa, Chatapati Shivaji Maharaj Rugnalay & Rajiv Gandhi Medical College. OPD NO.25, Ground Floor, Old Belapur Road, Kalva- 400605
283 Maharashtra Thane Ulhasnagar Central Hosp., Thane ART Centre Ulhasnagar, Central Hospital Ulhasnagar-3, Shivaji Chowk, Ulhasnagar Thane- 421003
284 Maharashtra Thane Bhiwandi IGM, Thane ART Centre, Bhiwandi, Indira Gandhi Memorial Sub District Hospital, Bhiwandi kacheri Pada, In front of Hasin Cenema Talkis, Bhiwandi, Dist Thane, Pin Code-421302
285 Maharashtra Thane Corporation Hospital, Bhayander Bharat Ratna Indira Gandhi Rugnalaya- Bhayander, Poonam Sagar Complex, Opposite Allahabad Bank, Mira Road, Thane - 401107
286 Maharashtra Thane Rukminibai Hospital, Kalyan, KDMC ART Centre, Kalyan, Mahatma Phule Chowk, Near Panchayat Samiti Office, Murbad Road, Kalyan, Thane - 421304 
287 Maharashtra Thane Shastrinagar Hospital, Dombiwali, KDMC ART Centre, Dombivali, Shastri Nagar Hospital, K.D.M.C. Hospital - Dombivli (W), District Thane
288 Maharashtra Wardha Wardha CH ART Center, Wardha, General Hospital, near Eye Ward Back side of TB Ward, Subhash Chandra Chowk, Wardha - 442001""",

    # Page 11
    """289 Maharashtra Washim Washim CH A.R.T. Centre, Washim Civil Hospital, Near Akola Naka, Washim, Washim-444505
290 Maharashtra Yavatmal Yavatmal GMC ART Centre, Yavatmal, Shri. V. N. Govt. Medical College, Yavatmal, New Building, Dept. Of Microbiology, Shri. V.N. Govt. Medical College, Waghapur Road, Yavatmal- 445001
291 Maharashtra Yavatmal SDH Pusad, Yavatmal ART Centre Pusad, Sub District Hospital, Banjara Colony, Karla Road, Pusad, District - Yavatmal - 445204
292 Manipur Bishnupur Bishnupur DH Art Centre, District Hospital, Bishnupur-Manipur-795126
293 Manipur Churachandpur Churachandpur DH ART Centre, District Hospital, Churachandpur-795128
294 Manipur Churachandpur MSF-Churachandpur MSF-Holland,Churachandpur,Manipur-795128
295 Manipur Chandel Chandel DH ART Centre, District Hospital, Chandel, Manipur-795127
296 Manipur Chandel MSF-Moreh Medicins Sans Frontieres/Doctors without Borders cLinic , Moreh Ward no. 2 Mission Veng,Manipur-795131
297 Manipur Chandel ART centre, CHC Moreh Moreh Hospital, Ward no. 7, Heinoumakhong-795131
298 Manipur Imphal East JNIMS ART Centre Jnims Porompat Imphal East Manipur, Imphal East-795006
299 Manipur Imphal East JNIMS PCOE, JNIMS, First Floor, Room No. 89, Porompat- 795005
300 Manipur Senapati Senapati DH ART Centre, District Hospital, Senapati-795106
301 Manipur Tamenglong Tamenglong DH Dsitrict Hospital Tamenglong, 795141
302 Manipur Thoubal Thoubal ART Centre District Hospital Thoubal,khangabok-795138
303 Manipur Ukhrul Ukhrul DH District Hospital Ukhrul, Kamphasom-795142
304 Manipur Imphal West RIMS ART Centre, RIMS Hospital, Imphal West-795004
305 Madhya Pradesh Balaghat Balaghat ART Centre, District Hospital, Above Ayush Department, First Floor, Balaghat 481001
306 Madhya Pradesh Barwani Barwani ART Centre, District Hospital, Barwani (MP) 451551
307 Madhya Pradesh Burhanpur Burhanpur ART Centre, Nehru District Hospital, Burhanpur (MP) 450331
308 Madhya Pradesh Bhopal Bhopal ART Centre, Medical OPD, Hamidia Hospital, Bhopal (MP) 462001
309 Madhya Pradesh Dhar Dhar ART Centre, District Hospital, Dhar (MP) 454001
310 Madhya Pradesh Gwalior Gwalior ART Centre, Madhav Raje Dispensary, GR Medical College, Gwalior (MP)
311 Madhya Pradesh Indore Indore ART Centre, Old OPD, MY Hospital, Indore (MP) 452001
312 Madhya Pradesh Jabalpur Jabalpur ART Centre, NSCB Medical College, Nagpur Road, Jabalpur (MP) 482003
313 Madhya Pradesh Khandwa Khandwa ART Centre, District Hospital, Khandwa (MP) 450001
314 Madhya Pradesh Khargone Khargone FIART Centre, First Floor Near Store Room, District Hospital, Khargone
315 Madhya Pradesh Mandsaur Mandsaur ART Centre, District Hospital,Near TB Hospital, Mandsaur (MP) 458001
316 Madhya Pradesh Neemuch Neemuch ART Centre, New OPD, First Floor, District Hospital, Neemuch (MP) 458441
317 Madhya Pradesh Rewa Rewa ART Centre, SS Medical College, Sanjay Gandhi Memorial Hospital, Rewa (MP) 486001
318 Madhya Pradesh Ratlam Ratlam ART Centre, District Hospital,Near TB Hospital, Ratlam (MP) 457001
319 Madhya Pradesh Sagar Sagar ART Centre, Medicine OPD, Bundelkhand Medical College, Sagar (MP) 470002
320 Madhya Pradesh Seoni Seoni ART Centre, Indira Gandhi District Hospital, Seoni (MP) 480661
321 Madhya Pradesh Shivpuri Shivpuri ART Centre, District Hospital, Above Old Building, Shivpuri 473551
322 Madhya Pradesh Ujjain Ujjain ART Centre, Medicine Department, RD Gardi Medical College, Agar Road, Surasa, Ujjain (MP) 456006
323 Mizoram Aizawl E CH (Aizawl) ART Plus Centre, Civil Hospital Aizawl, Dawrpui, Aizawl, Mizoram- 796001""",

    # Page 12
    """324 Mizoram Aizawl W Kulikawn Hospital ART Centre, Kulikawn Hospital, Kulikawn , Mizoram
325 Mizoram Champhai CH (Champhai) ART Centre, Civil Hospital Champhai, Champhai, Mizoram
326 Mizoram Kolasib DH (Kolasib) ART Centre, District Hospital, Kolasib, Mizoram
327 Mizoram Lunglei CH (Lunglei) ART Centre, Civil Hospital Lunglei, Lunglei, Mizoram
328 Mizoram Mamit DH (Mamit) ART Centre, District Hospital, Mamit, Mizoram
329 Nagaland Dimapur DH, Dimapur ART Center, District Hospital, Dimapur - 797112
330 Nagaland Kohima NHA Kohima ART Plus Center, Naga Hospital Authority, Kohima - 797001
331 Nagaland Kiphire District Hospital Kiphire, Nagaland ART Centre, District Hospital, Kiphire - 798611
332 Nagaland Mokokchung IMDH, Mokokchung ART Center, Dr. Imkongliba Memorial District Hospital, Mokokchung - 798601
333 Nagaland Phek DH, Phek FI-ARTC,District Hospital, Phek - 797108
334 Nagaland Peren CHC, Jalukie FI-ARTC, Community Health Care, Jalukie - 797110
335 Nagaland Tuensang DH, Tuensang ART Centre, District Hospital, Tuensang - 7986123
336 Nagaland Zunheboto DH Zunheboto, Nagaland ART Centre, District Hospital, Zunheboto - 798620
337 Odisha Angul DHH, Angul ART Centre, District Headquarters Hospital, Angul, Pin. No.759122
338 Odisha Bhadrak DHH, Bhadrak ART Centre, District Headquarters Hospital, Bhadrak, Pin. No.756100
339 Odisha Balangir DHH, Balangir ART Centre, District Headquarters Hospital, Bolangir, Pin. No.767001
340 Odisha Balasore DHH, Balasore ART Centre, District Headquarters Hospital, Balasore, Pin. No.756001
341 Odisha Cuttack SCB Medical College, Cuttack ART Plus Centre, SCB Medical College, Cuttack, Dist.: Cuttack, Pin. No.753007
342 Odisha Ganjam MKCG Medical College, Berhampur ART Centre, MKCG Medical College, Berhampur, Dist.: Ganjam, Pin. No.760004
343 Odisha Ganjam Sub-Divisional Hospital, Bhanjanagar ART Centre, Sub Divisional Hospital, Bhanjanagar, Dist.: Ganjam, Pin. No.761126
344 Odisha Khordha Capital Hospital, Bhubaneswar ART Centre, Capital Hospital, Bhubaneswar, Dist. Khordha, Pin. No.751001
345 Odisha Koraput DHH, Koraput ART Centre, District Headquarters Hospital, Koraput, Pin. No.764020
346 Odisha Nabarangpur DHH, Nabarangpur ART Centre, District Headquarters Hospital, Nabarangpur, Pin. No.764059
347 Odisha Nayagarh FI-ART Centre, DHH, Nayagarh ART Centre, District Headquarters Hospital, Nayagarh, Pin. No.752077
348 Odisha Puri DHH, Puri ART Centre, District Headquarters Hospital, Puri, Pin. No.752001
349 Odisha Rayagada FI-ART Centre, DHH, Rayagada ART Centre, District Headquarters Hospital, Rayagada, Pin. No.765001
350 Odisha Sambalpur VSS Medical College, Burla ART Centre, VSS Medical College, Burla, Dist.: Sambalpur, Pin. No.768017
351 Odisha Sundargarh Rourkela Govt. Hospital, Rourkela ART Centre, Rourkela Govt. Hospital, Rourkela, Dist.: Sundargarh, Pin. No.769004
352 Punjab Amritsar Amritsar ART Centre , Govt.Medical College & Hospital, Near Swami Vivekanand De-addiction Centre Amritsar
353 Punjab Bathinda Bathinda ART Centre Civil Hospital Bathinda
354 Punjab Ferozepur Ferozepur ART Centre Civil Hospital Ferozepur
355 Punjab Gurdaspur FI-ART CH Batala ART Centre Civil Hospital Batala
356 Punjab Hoshiarpur Hoshiarpur ART Centre Civil Hospital Hoshiarpur
357 Punjab Jalandhar Jalandhar ART Centre Civil Hospital Jalandhar
358 Punjab Ludhiana Ludhiana ART Centre Civil Hospital Ludhiana
359 Punjab Moga FI-ART CH Moga ART Centre Civil Hospital Moga
360 Punjab Pathankot Pathankot ART Centre Civil Hospital Pathankot
361 Punjab Patiala Patiala ART Centre, Govt. Medical College & Rajindra Hospital Patiala
362 Punjab Ropar FI-ART CH Ropar ART Centre Civil Hospital Ropar""",

    # Page 13
    """363 Punjab Tarn Tara Tarn Taran ART Centre Civil Hospital Tarn Taran
364 Pondicherry Pondicherry IGGGH & PGI, Pondicherry Pondicherry ART Centre, OPD Block ,OPD No:41,1st Floor, Indira Gandhi Govt.General Hospital,& Post Graduate Institute(IGGGH &PGI),Rue Victor Simonel street, Pondicherry 605001,Phone No: 0413- 2224579,Fax : Pondicherry SACS 0413- 2343596
365 Rajasthan Ajmer Ajmer Near Orthopedic Ward , JLN Hospital , Ajmer
366 Rajasthan Alwar Alwar Govt Dist Hospital , Alwar
367 Rajasthan Bikaner Bikaner PBM Hospital, Bikaner
368 Rajasthan Bhilwara Bhilwara MG Hospital , Bhilwara
369 Rajasthan Barmer Barmer Govt Dist Hospital, Barmer
370 Rajasthan Banswara Banswara M G Hospital , Banswara
371 Rajasthan Bharatpur Bharatpur RBM Govt Dist Hospital , Bharatpur
372 Rajasthan Chittorgarh Chittorgarh Sanwaliaji Govt Dist Hospital, Chittorgarh
373 Rajasthan Churu Churu DB Govt Dist Hospital , Churu
374 Rajasthan Dungarpur Dungarpur Hardev Joshi Govt Dist Hospital, Dungarpur
375 Rajasthan Hanumangarh Hanumangarh MGM Govt Dist Hospital , Hanumangarh
376 Rajasthan Jodhpur Jodhpur Infectious Disese Institute , K N Chest Hospital , Jodhpur
377 Rajasthan Jhunjhunu Jhunjhunu Govt Dist Hospital, Jhunjhunu
378 Rajasthan Jalore Jalore Govt Dist Hospital , Jalore
379 Rajasthan Jaipur Jaipur Basement of Dhanvantari OPD , SMS Hospital, Jaipur
380 Rajasthan Kota Kota New Medical College Hospital, Kota
381 Rajasthan Nagaur Nagaur Govt Dist Hospital , Nagaur
382 Rajasthan Pali Pali Near Blood Bank , Bangad Hospital, Pali
383 Rajasthan Rajsamand Rajsamand R K Hospital, Rajsamand
384 Rajasthan Sri Ganga Nagar Sri Ganga Nagar Civil Hospital , Suratgarh Road, Sri Ganga Nagar
385 Rajasthan Sikar Sikar Near Blood Bank S K Hosital , Sikar
386 Rajasthan Sirohi Sirohi Govt Dist Hospital , Sirohi
387 Rajasthan Udaipur Udaipur Near Trauma Center , MB Hospital , Udaipur
388 Sikkim East Sikkim ART Plus Centre,STNM Hospital, Gangtok ART Plus Centre,Sikkim State AIDS Control Society Building, STNM Hospital Complex, Gangtok, East Sikkim, Pin:737101,
389 Telangana Adilabad Adilabad ART Centre, Rajiv Gandhi Institute of Medical Sciences (RIMS) ADILABAD - 504 001
390 Telangana Hyderabad Chest Hyd ART Centre - Govt. Genl. & Chest Hospital, Hyderabad
391 Telangana Hyderabad Gandhi ART Centre, O.P. Block, 1st Floor, Room No'S.281 TO 288, Gandhi Hospital, Secunderabad-500 003.
392 Telangana Hyderabad King Koti ART Centre,District Hospital, King Koti, Hyderabad-500016
393 Telangana Hyderabad Niloufer Paediatric ART Center, 1st Floor OP Block, Niloufer Hospital, Red Hills, Hyderabad - 500 004.
394 Telangana Hyderabad Osmania ART Centre,Room No:216 ,First Floor , Jublee Block, Osmania General Hospital , Afzalgunj, ART Centre,Hyderabad-500 012
395 Telangana Khammam Khammam Room No.39, ART Centre, District Hospital , Khammam - 507002 
396 Telangana Khammam Bhadrachalam ART Centre, Govt.Area Hospital, Bhadrachalam, Khammam -507111
397 Telangana Karimnagar Karimnagar ART Centre, Dist.Hqrs.Hosptial, Karimnagar- 505 001.
398 Telangana Karimnagar Ramagundam ART Centre,,Area Hospital, Godavri Khanni, Ramagundem, Karimnagar.
399 Telangana Karimnagar Jagityal ART Centre,,Area Hospital jagtial, Karimnagar district, pin 505327
400 Telangana Mahabubnagar Mahbubnagar ART Centre, Room No 24, District Hospital, Mehabubnagar- 509 001
401 Telangana Medak Sangareddy ART Centre,,Room No -33,DIST Hospital,Sangareddy,Medak Dist-502001""",

    # Page 14
    """402 Telangana Medak Siddipet ART Centre, Area Hospital, Siddipet
403 Telangana Nalgonda Nalgonda ART Centre,District H.Q Hospital, OP Block, Room No 3, Gollaguda,Nalgonda, Pin Code 508 001
404 Telangana Nalgonda Suryapet ART Centre,,Area Hospital,Thalla Gadda, suryapet pin:508213 
405 Telangana Nizamabad Nizamabad ART Centre, District Hospital, RP Road, Nizamabad, 503 001
406 Telangana Nizamabad Kama Reddy ARTCentre, Area Hospital, Kamareddy, 503111, Nizamabad district
407 Telangana Nizamabad Banswada ART Centre, Area Hospital, Banswada
408 Telangana Rangareddy Tandur ART Centre,District Hospital,Tandur- 501141, Rangareddy District. 
409 Telangana Warangal Warangal ART Centre,ROOM NO :108 , MGMH ,Warangal Pin Code No: 506002
410 Telangana Warangal Janagon ART Centre, Area Hospital, Jangaon, Warangal
411 Tamil Nadu Ariyalur Jayamkondam ART Center ART Center Govt. Hospital, T.Palur Road, Jayamkondam, Udayarpalayam (Tk), Ariyalur District. - 621 802
412 Tamil Nadu Coimbatore Coimbatore ART Centre ART Centre, OP No. 41, Coimbatore Medical Colege Hospital, Coimbatore, Tamilnadu - 641 018
413 Tamil Nadu Coimbatore Pollachi ART centre Government Hospital, Udumalpet Road, Pollachi - 642 001, Coimbatore District
414 Tamil Nadu Chengalpattu Chengalpattu ARTC ART Centre, Chengalpattu Medical College & Hospital, Chengalpattu, Tamilnadu
415 Tamil Nadu Chennai Rajiv Gandhi Government General Hospital, (MMC) ARTC ART Center, Rajiv Gandhi Govt. General Hospital(RGGGH), Chennai - 3
416 Tamil Nadu Chennai Govt.Kilpauk Medical College & Hospital, ART Centre ART Centre, KILPAUK MEDICAL COLLEGE (KMC), Poonamalle High Road, Chennai, Tamilnadu- 10
417 Tamil Nadu Chennai Institute of O&G and GHfor Women and Children, ART Centre ART Center, Institute of Obstretics and Gynaecology( IOG), No.11, Police Commissioner Office Road, Egmore, Chennai - 600 008.
418 Tamil Nadu Chennai RPC, ICH & Hospital for Children, (ICH) Paediatric Centre of Excellence ART Centre, ICH & HC., Institute of Child Health and Govt.Hospital for Children,Halls Road, Egmore, Chennai - 600 008
419 Tamil Nadu Chennai Stantely Medical College Hospital ARTC ART Centre, Stanley Medical College & Hospital, Chennai, Tamilnadu
420 Tamil Nadu Cuddalore Cuddalore-ARTC ART Centre, Government Head Quarters Hospital, Cuddalore, Tamilnadu - 607 001
421 Tamil Nadu Cuddalore Virudhachalam-ARTC ART Centre , Government Hospital Virudhachalam 606001
422 Tamil Nadu Dindigul Dindigul ARTC ART Centre, Trichy Road, Government Head Quarters Hospital, Dindigul, Tamilnadu 624 001
423 Tamil Nadu Dindigul Palani ART Centre ART Centre , Government Hospital , Near Bus Stand ,Dindigul Road,Palani-624601
424 Tamil Nadu Dharmapuri Dharmapuri ARTC ART Centre, Room No. 68, Government Dharmapuri medical college hospital Dharmapuri, Tamilnadu - 636 701
425 Tamil Nadu Krishnagiri Krishnagiri ARTC ART Centre, Government Head Quarters Hospital, Gandhiji Road, Oldpet, Krishnagiri - 635 001.
426 Tamil Nadu Krishnagiri Hosur ARTC ART Centre, Govt hospital. D kotta road. Hosur.635109
427 Tamil Nadu Dharmapuri Harur GH, Dharmapuri District ART Centre, Govt. Hospital, harur 636903, Dharmapuri
428 Tamil Nadu Erode Erode ARTC ART Centre, Govt. District Headquartes Hospital, Erode, Tamilnadu
429 Tamil Nadu Kanniyakumari Kanyakumari ART centre ART Centre, Kanyakumari Govt. Medical College Hospital - Asaripallam, Nagercoil, Kanyakumari District, Tamilnadu - 629 201
430 Tamil Nadu Karur Karur ARTC ART Centre,Government Head Quarters Hospital,GH Road,Karur District, Tamilnadu - 639 001
431 Tamil Nadu Kancheepuram GHTM - ARTC Centre of Excellence ART Centre, Govt.Hospital of Thoracic Medicine, Tambaram Sanatorium, Chennai, Tamilnadu - 600 047""",

    # Page 15
    """432 Tamil Nadu Madurai GRH, ART centre,Madurai ART centre, Ward 121, Govt Rajaji Hospital, Goripalayam, Madurai, Tamilnadu 625020
433 Tamil Nadu Madurai Melur, ART Centre, Madurai DT ART Center, Government Hospital Melur, Madurai - 625 106.
434 Tamil Nadu Madurai Thirumangalam Art Centre ART Centre, OP.No : 8, Muncif Court Road,Govt. Hospital, Thirumangalam, Tamilnadu - 625706 
435 Tamil Nadu Nagapattinam Nagapattinam ART Centre ART Centre, Government District Head Quarters Hospital, Nagapattinam, Tamil Nadu - 611 001
436 Tamil Nadu Namakkal Namakkal ARTC ART Centre, Govt.Head Quarter Hospital, Mohanur Road, Namakkal, Tamilnadu - 637 001
437 Tamil Nadu Namakkal Thiruchengode ARTC ART Center, Government Hospital Tiruchengodu, Namakkal - 637 211
438 Tamil Nadu Namakkal Rasipuram GH, Namakkal District ART Centre,Govt. Hospital, Rasipuram 637 408, Namakkal.
439 Tamil Nadu Perambalur Perambalur ARTC ART Centre, Govt. Headquarters Hospital, Perambalur, Tamilnadu 621 612
440 Tamil Nadu Pudukkottai Pudukottai ARTC ART Centre, Govt. District Headquarters Hospital, Pudukottai, Tamilnadu
441 Tamil Nadu Ramanathapuram Ramanathapuram ART Centre ART Centre, Govt. District Headquartes Hospital, Ramanathapuram, Tamilnadu-623501
442 Tamil Nadu Salem Salem ARTC, Salem Dist. ART Centre, Government Mohan kumaramangalam Medical college and Hospital,Salem - 636 001
443 Tamil Nadu Salem Attur , ART Centre, Salem Dist. ART Center, Government Hospital Authur, Salem - 636 102. 
444 Tamil Nadu Salem OMALUR ARTC, Salem Dist. ART Centre, The ART Medical Officer Government HospitalOmalur
445 Tamil Nadu Sivagangai Sivagangai ART Centre ART Centre, Sivagangai Medical College & Hospital, Sivagangai, Tamilnadu- 630 561
446 Tamil Nadu Tirupur Tirupur ARTC ART Center, Govt. District Head Quarters Hospital, Tirupur, Tamilnadu
447 Tamil Nadu Thiruvallur Thiruvallur ARTC ART Centre - Government District Head Quarters Hospital , J N Road Thiruvallur, Tamilnadu 602 001
448 Tamil Nadu Theni THENI Art Centre ART Centre, OP No. 70, Govt. Theni Medical College Hospital, Theni, Tamilnadu- 625 512
449 Tamil Nadu Theni CUMBUM ART Centre ART centre, Room No. 6, Government Hospital, Cumbum, Theni District -625 516
450 Tamil Nadu Thanjavur Thanjavur ARTC ART Centre, Thanjavur Medical College Hospital, Thanjavur, Tamilnadu - 613 004
451 Tamil Nadu Thanjavur Kumbakonam ART Centre ART Centre, The ART Medical Officer ,Government Head Quarters Hospital, Kumbakonam, Thanjavur District
452 Tamil Nadu The Nilgiris Ooty ART Centre ART Centre, Govt. District Headquarters Hospital,Ooty, Nilgiris, Tamilnadu-643001
453 Tamil Nadu Tirunelveli Tirunelveli ARTC ART Centre, Tirunelveli Govt. Medical College Hospital, Tirunelveli, Tamilnadu - 627 011
454 Tamil Nadu Tirunelveli Tenkasi HQH, Tirunelveli District ART centre, Govt. District Head Quarters Hospital, Tenkasi 627811, Tiunelveli.
455 Tamil Nadu Trichy Trichy ART Centre, ART Centre, Room No. 35 B, Mahathma Gandhi Memorial Govt. Hospital, Trichy, Tamilnadu - 620 017
456 Tamil Nadu Trichy Manaparai ART Centre, ART Centre. Government District Head Quarters Hospital Manaparai, Trichy District
457 Tamil Nadu Toothukudi Toothukudi ARTC ART Center, Thoothukudi Govt. Medical College Hospital, Tuticorin, Tamilnadu 628 008
458 Tamil Nadu Tiruvanamalai Tiruvannamalai ARTC ART Centre - Government Tiruvannamalai Medical College Hospital , Thiruvannamalai, Tamilnadu Pin - 606 601""",

    # Page 16
    """459 Tamil Nadu Thiruvarur Tiruvarur ART Centre, Thiruvarur Medical College & Hospital, Thiruvarur, Tamilnadu
460 Tamil Nadu Vellore Vellore ARTC ART Center, Govt.Vellore Medical College & Hospital, Adukkamparai, Vellore, Tamilnadu - 632 011
461 Tamil Nadu Vellore Tirupattur ART Centre ART Centre, Government Hospital Tirupattur, Vellore District 63560
462 Tamil Nadu Vellore CMC, Vellore CMC-ACTFID-ART Centre,S.P.Complex(Near SBI ATM) IDA Scudder Road,Vellore-632004.
463 Tamil Nadu Villupuram Villupuram ART Center ART Medical Officer, ART Centre, Government Medical College and Hospital, Government Hospital Old (Near Signal ), Viluppuram, Tamilnadu 605602. 
464 Tamil Nadu Villupuram Kallakurichi ARTC Governmernt Head Quarter Hospital, Kallakurichi, Villupuram District. -606203
465 Tamil Nadu Virudhunagar Virudhunagar ART Centre ART Centre, Govt. Headquarters Hospital, Ramamoorthy Road, Virudhunagar, Tamilnadu - 626 001
466 Tripura Dhalai Kulai hospital Purba Nalichhara, Tripura 799278
467 Tripura Dharmanagar District Hospital North Tripura Dharmanagar District Hospital, North Tripura, Dharmanagar
468 Tripura West AGMC & GBP Hospital ART Centre, Agartala Governmemt Medical College, P.O- Kunjaban, Agartala, Tripura West, Pin-799006
469 Uttar Pradesh Agra SNMC Agra ART Center, Behind O.P.D. No.-12, New O.P.D. Building, S.N.Medical College, Agra
470 Uttar Pradesh Allahabad MLN Allahabad OPD 2/40 , Swaroop Rani Nehru Hospital, Allahabad
471 Uttar Pradesh Aligarh JLNMC Aligarh OPD 7 J.N.Medical College,Aligarh Muslim University Aligarh
472 Uttar Pradesh Azamgarh DH Azamgarh ART Center Divisional District Hospital , Harra Ki Chungi Azamgarh 276001
473 Uttar Pradesh Ballia DH Ballia ART Centre District Hospital Ballia Pin- 277001
474 Uttar Pradesh Bijnor DH Bijnor Room 19, FIART District Hospital Mndawar Road Bijnor-246701
475 Uttar Pradesh Banda DH Banda District:(male)Hospital Banda-210001
476 Uttar Pradesh Behraich DH Behraich FI ART Centre Room No. 3, District Male Hospital Bahraich
477 Uttar Pradesh Bareilly DH, Bareilly Maharana Pratap District Combined Hospital Bareilly-243003
478 Uttar Pradesh Balrampur DH Balrampur Memorial District Hospital Balrampur-271201
479 Uttar Pradesh Basti DH, Basti ART Centre,District Hospital,Old Blood Bank
480 Uttar Pradesh Deoria DH DEORIA ART Centre District Hospital Deoria (U.P.)-274001
481 Uttar Pradesh Etawah RIMSR Etawah ART Centre, Medicine Department, Up Rims & R, Saifai, Etawah-206130
482 Uttar Pradesh Faizabad DH, Faizabad ART Center, District Hospital Faizabad, 224001 
483 Uttar Pradesh Gonda DH Gonda Babu Ishwar Sharan District Hospital, Gonda-271001
484 Uttar Pradesh Gorakhpur BRD Medical College, Gorakhpur ART Centre, Department of Medicine, BRD Medical College, Gorakhpur-273 013
485 Uttar Pradesh Ghaziabad DH Ghaziabad Govt. District MMC Hospital, GT Road, Ghaziabad
486 Uttar Pradesh Ghazipur DH Ghazipur Art Centre 1St Floor O.P.D. Building, District Male Hospital,Mishra Bajar Ghazipur. U.P. 233001
487 Uttar Pradesh Jalaun DH Jalaun District:(male)Hospital Orai Jalaun-285001
488 Uttar Pradesh Jaunpur DH Jaunpur First floor OPD C-1-District Hospital Jaunpur
489 Uttar Pradesh Jhansi MLB Jhansi Room No. 120-122 Old Emergency, M.L.B. Medical College, Jhansi
490 Uttar Pradesh Kanpur GSVM Kanpur I.D. Hospital, G.S.V.M. Medical College, Kanpur
491 Uttar Pradesh Kushinagar DH Kushinagar Combined District Hospital Ravindra Nagar District Hospital Kushinagar 
492 Uttar Pradesh Lucknow KGMU, Lucknow ART Plus Centre Department of Medicine, KGMU, Lucknow
493 Uttar Pradesh Lucknow Dr. RMLCombined Hospital, Gomtinagar, Lucknow, U.P A.R.T Centre,Dr.R.M.L.Hospital, Gomtinagr, Lucknow-226010""",

    # Page 17
    """494 Uttar Pradesh Mau Mau ART Centre,Hospital (Male) District -Mau 272501
495 Uttar Pradesh Moradabad Moradabad District Hospital Civil Line Moradabad Pin-244001
496 Uttar Pradesh Meerut LLRM Medical College ART Centre, O.P.D No-18,S.V.B.P Hospital, L.L.R.M, Medical College, Meerut - 250004
497 Uttar Pradesh Maharajganj DH Maharajganj District Combined Hospital Maharajganj Phrenda road Maharajganj-273303
498 Uttar Pradesh Mathura DH Mathura Near Holigate, Agra Road Mathura-281001
499 Uttar Pradesh Muzaffar Nagar DH Muzaffar Nagar District Hospital, Muzaffar Naagr
500 Uttar Pradesh Pratapgarh DH Pratapgarh District Male Hospital Pratapgarh Kacuhry Road Pin 230001
501 Uttar Pradesh Raebareily NTPC Unchahar Raebareily ART centre, NTPC HOSPITAL CAMPUS-229406
502 Uttar Pradesh Siddhart Nagar DH Siddhart Nagar ART Centre Joint Hospital Siddharthnagar (272207)
503 Uttar Pradesh Saharanpur DH Saharanpur S.B.D District Hospital-247001
504 Uttar Pradesh Sultanpur DH Sultanpur District Male Hospital Sultanpur, Main Road 228001
505 Uttar Pradesh Varanasi IMS BHU Varanasi ART Centre, Dept. of Medicine, Institute of Medical Sciences, BHU, Varanasi, 221005
506 Uttar Pradesh Varanasi PDDU Hospital Varanasi ART Centre Pt. Deen Dayal Upadhyay Govt Hospital, Pandeypur, Varanasi
507 Uttarakhand Dehradun ARTC, Doon Hospital, Dehradun Room No. 102, Second Floor, New OPD Building, Doon Hospital, Dehradun-248001
508 Uttarakhand Nainital ARTC, Dr. S.T.G.M.C. Haldwani Dr. Sushila Tiwari Govt. Hospital, Haldwani - 263139
509 Uttarakhand Pithoragarh FI-ARTC, Distt. Hosp. Pithoragarh. B.D. Pandey, District Hospital, Pithoragarh 262501
510 West Bengal Burdwan ARTC, BMC&H Burdwan Medical College & Hospital, P.O. & Dist. - Burdwan, PIN - 713104
511 West Bengal Bankura FI-ARTC Bankura Sammillani MC&H Bankura Sammillani Medical College & Hospital, Room No. 98 C/D, 1st Floor, (Opposite of Skin Department), Gobindonagar, Kenduadihi, Bankur,P.O.- Kenduadihi, P.S.- Bankura, Dist.-Bankura, PIN - 722102
512 West Bengal Kolkata ARTC, R.G.Kar MC&H R.G.Kar Medical College & Hospital 1,Khudiram Bose Sarani, Kolkata - 700 004
513 West Bengal Kolkata ARTC, S.S.K.M. Hospital IPGMER, SSKM Hospital, 244, Archaryya Jagadish Chandra Bose Road, Kolkata - 700 020.
514 West Bengal Kolkata ARTC, STM School of Tropical Medicine, Chittaranjan Avenue, Kolkata - 700 073
515 West Bengal Kolkata RPAC, MC&H Regional Paediatric ART Centre, 3rd Floor Medical College Hospital Building behiind Deptt of Heamatology 88, College Street Medical College Kolkata 73 
516 West Bengal Cooch Behar ART,MJN Coochbihar DH Cooch Behar District Hospital, M.J.N. Hospital, P.O. & Dist. - Cooch Behar 
517 West Bengal Darjeeling North Bengal Medical College & Hospital North Bengal Medical College & Hospital, P.O. Sushruta Nagar,Siliguri Dist.- Darjeeling, West Bengal, India, PIN - 734012
518 West Bengal Darjeeling District Hospital Darjeeling Darjeeling District Hospital,Eden Hospital, Darjeeling - 734010
519 West Bengal Hooghly ARTC, Chinsurah .D.H. Immambara Sadar Hospital, District Hospital Hooghly, Hooghly - 712 010.
520 West Bengal Murshibad Murshidabad Medical College & Hospital (Sadar Campus) Murshidabad Medical College & Hospital, P.O. - Baharampur, Dist. - Murshidabad
521 West Bengal Malda ARTC, Malda MC&H Malda District Hospital, P.O. & Dist. - Malda, PIN - 732101
522 West Bengal West Medinipur Medinipore Medical College and Hospital Medinipur Medical College & Hospital, Sadar Hospital Road, P.O. - Medinipur, Dist. - West Medinipur West Bengal - 721101.
523 West Bengal West Medinipur ART Centre, Ghatal S.D. Hospital, Ghatal Paschim Medinipur Ghatal SDH, Dist. Paschim Medinipur, P.O. & P.S. Ghatal, Pin - 721212""",

    # Page 18
    """524 West Bengal Nadia FI-ARTC Nadia DH Nadia District Hospital, P.O. - Krishnanagar, P.S. - Kotoali, Dist. - Nadia, PIN 741101
525 West Bengal North 24 Pgs Nort 24 Parganas District Hospital, Barasat North 24 Pgs District Hospital, P.O. - Banomalipur, P.S. - Barasat, Dist. - N 24 Pgs PIN - 700 129
526 West Bengal South 24 Parganas ARTC, M.R.Bangur Hospital M. R. Bangur Hospital 241, Desh Pran Sasmal Rd. Kolkata -33.
527 West Bengal East Medinipur FI-ARTC Tamluk D.H. Tamluk District Hospital, P.O. + P.S. - Tamluk, Dist. - Purba Medinipur, PIN - 721636.
528 West Bengal Uttar Dinajpur ARTC, Islampur SDH Islampur Sub Divisional Hospital P.O. - Islampur & Dist. -Uttardinajpur PIN - 733202."""
]

# Standard State Map
KNOWN_STATES = [
    ("state_an", "Andaman & Nicobar Islands"),
    ("state_ap", "Andhra Pradesh"),
    ("state_ar", "Arunachal Pradesh"),
    ("state_as", "Assam"),
    ("state_br", "Bihar"),
    ("state_ch", "Chandigarh"),
    ("state_ct", "Chhattisgarh"),
    ("state_dh", "Dadra & Nagar Haveli and Daman & Diu"),
    ("state_dl", "Delhi (NCT)"),
    ("state_ga", "Goa"),
    ("state_gj", "Gujarat"),
    ("state_hr", "Haryana"),
    ("state_hp", "Himachal Pradesh"),
    ("state_jk", "Jammu & Kashmir"),
    ("state_jh", "Jharkhand"),
    ("state_ka", "Karnataka"),
    ("state_kl", "Kerala"),
    ("state_la", "Ladakh"),
    ("state_ld", "Lakshadweep"),
    ("state_mp", "Madhya Pradesh"),
    ("state_mh", "Maharashtra"),
    ("state_mn", "Manipur"),
    ("state_ml", "Meghalaya"),
    ("state_mz", "Mizoram"),
    ("state_nl", "Nagaland"),
    ("state_or", "Odisha"),
    ("state_py", "Puducherry"),
    ("state_pb", "Punjab"),
    ("state_rj", "Rajasthan"),
    ("state_sk", "Sikkim"),
    ("state_tn", "Tamil Nadu"),
    ("state_tg", "Telangana"),
    ("state_tr", "Tripura"),
    ("state_up", "Uttar Pradesh"),
    ("state_ut", "Uttarakhand"),
    ("state_wb", "West Bengal"),
]

def slugify(text):
    text = re.sub(r'[^a-zA-Z0-9]+', '_', text.strip().lower())
    return text.strip('_')

# Normalize state names in OCR
STATE_NORMALIZE = {
    "andaman & nicobar islands": "Andaman & Nicobar Islands",
    "andhra pradesh": "Andhra Pradesh",
    "assam": "Assam",
    "arunachal pradesh": "Arunachal Pradesh",
    "bihar": "Bihar",
    "chhattisgarh": "Chhattisgarh",
    "chandigarh": "Chandigarh",
    "delhi": "Delhi (NCT)",
    "gujarat": "Gujarat",
    "goa": "Goa",
    "himachal pradesh": "Himachal Pradesh",
    "haryana": "Haryana",
    "jharkhand": "Jharkhand",
    "j&k": "Jammu & Kashmir",
    "karnataka": "Karnataka",
    "kerala": "Kerala",
    "meghalaya": "Meghalaya",
    "maharashtra": "Maharashtra",
    "manipur": "Manipur",
    "madhya pradesh": "Madhya Pradesh",
    "mizoram": "Mizoram",
    "nagaland": "Nagaland",
    "odisha": "Odisha",
    "punjab": "Punjab",
    "pondicherry": "Puducherry",
    "rajasthan": "Rajasthan",
    "sikkim": "Sikkim",
    "telangana": "Telangana",
    "tamil nadu": "Tamil Nadu",
    "tripura": "Tripura",
    "uttar pradesh": "Uttar Pradesh",
    "uttarakhand": "Uttarakhand",
    "west bengal": "West Bengal",
}

def parse_all_rows():
    parsed_items = []
    
    # regex for line: starts with number
    for page_idx, page_str in enumerate(raw_ocr_pages):
        lines = page_str.strip().split("\n")
        for line in lines:
            line = line.strip()
            if not line:
                continue
            m = re.match(r"^(\d+)\s+(.+)$", line)
            if not m:
                print(f"Failed to match line: {line}")
                continue
            sno = int(m.group(1))
            rest = m.group(2).strip()
            
            # Match state from beginning of rest
            matched_state = None
            for raw_state, norm_state in STATE_NORMALIZE.items():
                if rest.lower().startswith(raw_state + " "):
                    matched_state = norm_state
                    rest_after_state = rest[len(raw_state):].strip()
                    break
            
            if not matched_state:
                print(f"Could not find state for sno {sno}: {rest}")
                continue
            
            # In each row, format is: <District> <Name of ARTC> <Address>
            # Let's split rest_after_state into district, name, address
            tokens = rest_after_state.split(" ")
            
            # Common districts often 1 or 2 words
            # Let's see if we have heuristic
            district = tokens[0]
            # Handle multi-word districts
            if len(tokens) > 2 and tokens[0].lower() in ["east", "west", "north", "south", "south-west", "north-east", "north-west", "new", "sri", "uttar", "dakshin", "purba", "paschim"]:
                district = f"{tokens[0]} {tokens[1]}"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 2 and tokens[0].lower() == "chamarajnagar":
                district = "Chamarajanagar"
                remaining_tokens = tokens[1:]
            elif len(tokens) > 2 and tokens[0].lower() == "muzaffar" and tokens[1].lower() == "nagar":
                district = "Muzaffarnagar"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 2 and tokens[0].lower() == "siddhart" and tokens[1].lower() == "nagar":
                district = "Siddharthnagar"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 3 and tokens[0].lower() == "nort" and tokens[1].lower() == "24":
                district = "North 24 Parganas"
                remaining_tokens = tokens[3:]
            elif len(tokens) > 3 and tokens[0].lower() == "south" and tokens[1].lower() == "24":
                district = "South 24 Parganas"
                remaining_tokens = tokens[3:]
            elif len(tokens) > 3 and tokens[0].lower() == "east" and tokens[1].lower() == "medinipur":
                district = "East Medinipur (Purba Medinipur)"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 3 and tokens[0].lower() == "west" and tokens[1].lower() == "medinipur":
                district = "West Medinipur (Paschim Medinipur)"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 3 and tokens[0].lower() == "uttar" and tokens[1].lower() == "dinajpur":
                district = "Uttar Dinajpur"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 3 and tokens[0].lower() == "cooch" and tokens[1].lower() == "behar":
                district = "Cooch Behar"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 2 and tokens[0].lower() == "imphal" and tokens[1].lower() in ["east", "west"]:
                district = f"Imphal {tokens[1].capitalize()}"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 2 and tokens[0].lower() == "aizawl" and tokens[1].lower() in ["e", "w"]:
                district = "Aizawl"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 2 and tokens[0].lower() == "east" and tokens[1].lower() == "sikkim":
                district = "East Sikkim"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 2 and tokens[0].lower() == "tarn" and tokens[1].lower() == "tara":
                district = "Tarn Taran"
                remaining_tokens = tokens[2:]
            elif len(tokens) > 2 and tokens[0].lower() == "the" and tokens[1].lower() == "nilgiris":
                district = "The Nilgiris"
                remaining_tokens = tokens[2:]
            else:
                remaining_tokens = tokens[1:]
            
            # Now remaining_tokens has <Name of ARTC> and <Complete Address>
            # Let's find ART Centre Name and Address
            full_rem = " ".join(remaining_tokens)
            
            # Many addresses start with "ART Centre" or "ART Center" or "Room No" or "Civil Hospital" or "Hospital" or "OPD" or "Govt" or "DHS"
            # If "ART Centre" or "ART Center" is in full_rem after position 5, split there
            artc_name = full_rem
            address = ""
            
            addr_split_keywords = ["ART Centre,", "ART Center,", "ART Centre -", "ART Center -", "ART Centre ,", "ART Centre", "ART Center", "Dept. Of Medicine", "Dept of Medicine", "Department Of Medicine", "District Hospital,", "Sadar Hospital", "Room No", "Opp ", "Near ", "1st Floor", "2nd Floor", "Ground Floor", "Block C", "G2,", "RDC Building", "Fakhruddin", "Silchar Medical", "Assam Medical", "Jorhat Medical", "Guwahati Medical", "Bhogeshwari", "Arunachal State", "Sri Krishna Medical", "Dr. Sushila", "B.D. Pandey", "Burdwan Medical", "Bankura Sammillani", "R.G.Kar Medical", "IPGMER", "School of Tropical", "Regional Paediatric", "Cooch Behar District", "North Bengal Medical", "Darjeeling District", "Immambara Sadar", "Murshidabad Medical", "Malda District", "Medinipur Medical", "Ghatal SDH", "Nadia District", "North 24 Pgs", "M. R. Bangur", "Tamluk District", "Islampur Sub"]
            
            found_split = False
            for kw in addr_split_keywords:
                pos = full_rem.find(kw)
                if pos > 3: # after the short name
                    artc_name = full_rem[:pos].strip(" ,-")
                    address = full_rem[pos:].strip()
                    found_split = True
                    break
            
            if not found_split:
                # If short name is first 2-3 words
                words = full_rem.split(" ")
                if len(words) > 4:
                    artc_name = " ".join(words[:2])
                    address = " ".join(words[2:])
                else:
                    artc_name = full_rem
                    address = full_rem
            
            # Format clean full display name for ART Centre
            # Example: "Kakinada (Government General Hospital, East Godavari)" or "KEM ART Center, Parel"
            clean_name = artc_name
            if not clean_name.lower().startswith("art") and not "hospital" in clean_name.lower() and not "centre" in clean_name.lower() and not "center" in clean_name.lower() and not "college" in clean_name.lower():
                clean_name = f"{clean_name} ART Centre"
            
            parsed_items.append({
                "s_no": sno,
                "state_name": matched_state,
                "district_name": district.strip(),
                "artc_short_name": artc_name.strip(),
                "artc_name": clean_name.strip(),
                "address": address.strip()
            })
            
    print(f"Successfully parsed {len(parsed_items)} official ART centres from 18 pages.")
    return parsed_items

items = parse_all_rows()

# Group by State and District
states_dict = {}
for state_id, state_name in KNOWN_STATES:
    states_dict[state_name] = {
        "id": state_id,
        "name": state_name,
        "districts": {}
    }

# Also ensure "Other State" is present
states_dict["Other State"] = {
    "id": "state_other",
    "name": "Other State / UT (Please specify)",
    "districts": {
        "Other District": {
            "id": "dist_other",
            "name": "Other District (Please specify)",
            "art_centres": [
                {
                    "id": "artc_other",
                    "code": "OTHER",
                    "name": "Other / Not Listed ART Centre (Please specify)",
                    "facility_type": "Other / Private / NGO",
                    "active": True
                }
            ]
        }
    }
}

for item in items:
    sname = item["state_name"]
    dname = item["district_name"]
    artc_name = item["artc_name"]
    code = f"NACO-ART-{item['s_no']:03d}"
    
    if sname not in states_dict:
        # Create state entry if not present
        sid = "state_" + slugify(sname)
        states_dict[sname] = {
            "id": sid,
            "name": sname,
            "districts": {}
        }
    
    state_obj = states_dict[sname]
    sid = state_obj["id"]
    
    if dname not in state_obj["districts"]:
        did = f"dist_{slugify(sid)}_{slugify(dname)}"
        state_obj["districts"][dname] = {
            "id": did,
            "name": dname,
            "art_centres": []
        }
    
    dist_obj = state_obj["districts"][dname]
    did = dist_obj["id"]
    
    artc_id = f"artc_{item['s_no']:03d}_{slugify(dname)}"
    full_display = f"{artc_name} — {item['address'][:60]}..." if len(item['address']) > 20 and item['address'] not in artc_name else artc_name
    
    dist_obj["art_centres"].append({
        "id": artc_id,
        "code": code,
        "name": full_display,
        "address": item["address"],
        "facility_type": "Official NACO ART Centre",
        "active": True
    })

# Add "Other / Not Listed" option to EVERY district in EVERY state
for sname, state_obj in states_dict.items():
    sid = state_obj["id"]
    # Ensure "Other District" exists for every state
    other_dist_id = f"dist_other_{sid}"
    if "Other District" not in state_obj["districts"]:
        state_obj["districts"]["Other District"] = {
            "id": other_dist_id,
            "name": f"Other District in {sname} (Please specify)",
            "art_centres": []
        }
    
    for dname, dist_obj in state_obj["districts"].items():
        did = dist_obj["id"]
        # Add "Other / Not Listed ART Centre" as the last option
        other_artc_id = f"artc_other_{did}"
        dist_obj["art_centres"].append({
            "id": other_artc_id,
            "code": "NOT_LISTED",
            "name": f"Other / Not Listed ART Centre in {dname} (Please specify)",
            "facility_type": "Other / Private / NGO",
            "active": True
        })

# Flatten into LookupDataset format
all_states = []
all_districts = []
all_art_centres = []

for sname, sdata in states_dict.items():
    all_states.append({
        "id": sdata["id"],
        "name": sdata["name"]
    })
    for dname, ddata in sdata["districts"].items():
        all_districts.append({
            "id": ddata["id"],
            "stateId": sdata["id"],
            "name": ddata["name"]
        })
        for cdata in ddata["art_centres"]:
            all_art_centres.append({
                "id": cdata["id"],
                "code": cdata.get("code", "NACO"),
                "name": cdata["name"],
                "stateId": sdata["id"],
                "stateName": sdata["name"],
                "districtId": ddata["id"],
                "districtName": ddata["name"],
                "facilityType": cdata.get("facility_type", "Official NACO ART Centre"),
                "active": True
            })

print(f"Generated {len(all_states)} States/UTs, {len(all_districts)} Districts, and {len(all_art_centres)} ART Centres (including Not Listed options for all).")

# Output TypeScript fixture file
ts_output = f"""import type {{ LookupDatasetResponse }} from './types';

export const DefaultLookupDataset: LookupDatasetResponse = {{
  datasetId: 'art-centres-national',
  version: '2026.3.0',
  publishedAt: '2026-08-20T11:20:00.000Z',
  states: {json.dumps(all_states, indent=2)},
  districts: {json.dumps(all_districts, indent=2)},
  artCentres: {json.dumps(all_art_centres, indent=2)}
}};
"""

with open("/home/azureuser/alliance-field-forms/packages/contracts/src/fixtures.ts", "w") as f:
    f.write(ts_output)

with open("/home/azureuser/alliance-field-forms/apps/web/lib/lookups/fixtures.ts", "w") as f:
    f.write(ts_output)

print("Saved to packages/contracts/src/fixtures.ts and apps/web/lib/lookups/fixtures.ts")
