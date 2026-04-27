// WalletWise Station Registry
const STATION_COORDS = {
  ".BAGHAJATIN": [
    22.4851,
    88.3732
  ],
  "AATTUR BUS STAND": [
    11.5964,
    78.5861
  ],
  "ABADA": [
    22.7333,
    88.2333
  ],
  "ABHAIPUR": [
    25.0167,
    85.2833
  ],
  "ABHANPUR JN.": [
    21.3667,
    81.3667
  ],
  "ABHAYAPURI A": [
    26.3333,
    90.6667
  ],
  "ABHORE BUS STAND": [
    25.0167,
    72.9667
  ],
  "ABJUGANJ": [
    25.4333,
    85.2333
  ],
  "ABOHAR": [
    29.9833,
    75.0833
  ],
  "ABU ROAD": [
    24.5333,
    73.2333
  ],
  "ABU ROAD BUS STAND": [
    24.4597,
    72.7856
  ],
  "ABUROAD BUS STAND": [
    24.4597,
    72.7856
  ],
  "ABUTARA HALT": [
    24.65,
    92.7833
  ],
  "ACHAL GANJ": [
    27.1167,
    79.0667
  ],
  "ACHALDA": [
    25.7167,
    79.75
  ],
  "ACHARYA NARE": [
    23.7,
    86.3667
  ],
  "ACHEGAON": [
    20.5333,
    75.0667
  ],
  "ACHHNERA JN.": [
    26.5833,
    77.2333
  ],
  "ADALPAHARI": [
    23.5333,
    86.7833
  ],
  "ADAPUR": [
    18.0667,
    83.5333
  ],
  "ADARKI": [
    18.0667,
    74.4667
  ],
  "ADARSH NAGAR": [
    28.7,
    77.2167
  ],
  "ADARSHNAGAR": [
    28.7,
    77.2167
  ],
  "ADAS ROAD": [
    23.7,
    86.3667
  ],
  "ADAVALI": [
    17.5667,
    73.4667
  ],
  "ADESAR": [
    23.6333,
    70.2333
  ],
  "ADHARTAL": [
    23.3667,
    80.05
  ],
  "ADHIKARI": [
    22.6167,
    88.3667
  ],
  "ADHINPUR": [
    29.2333,
    76.95
  ],
  "ADHYATMIK NA": [
    25.5942,
    85.1376
  ],
  "ADHYATMIK NAGAR": [
    28.7064,
    77.0664
  ],
  "ADI SAPTAGRA": [
    23.0563,
    72.5172
  ],
  "ADI SAPTAGRAM": [
    23.0253,
    72.5719
  ],
  "ADICHUNCHUNA": [
    15.2833,
    76.7833
  ],
  "ADIHALLI": [
    15.2833,
    76.7833
  ],
  "ADILABAD": [
    19.2833,
    78.2833
  ],
  "ADILABAD BUS STAND": [
    19.6667,
    78.5333
  ],
  "ADINA": [
    25.1833,
    87.6
  ],
  "ADIPUR": [
    23.0333,
    69.6667
  ],
  "ADIPUR BUS STAND": [
    23.0833,
    68.7167
  ],
  "ADIRAMPATNAM BUS STAND": [
    10.7667,
    79.9
  ],
  "ADITYAPUR": [
    22.7833,
    86.1333
  ],
  "ADONI": [
    16.2833,
    76.7833
  ],
  "ADOOR BUS STAND": [
    9.1333,
    76.7333
  ],
  "ADRA": [
    23.7833,
    86.7833
  ],
  "ADRAJ MOTI": [
    23.7833,
    86.7833
  ],
  "ADRI ROAD": [
    22.7,
    86.3667
  ],
  "ADUTHURAI": [
    10.7833,
    79.2833
  ],
  "AGARAM SIBBA": [
    13.2833,
    79.7833
  ],
  "AGARPARA": [
    22.7333,
    88.3667
  ],
  "AGARTALA": [
    23.8467,
    91.2833
  ],
  "AGAS": [
    24.3333,
    83.2833
  ],
  "AGASOD": [
    24.2833,
    83.2833
  ],
  "AGAUTHAR HAL": [
    25.2833,
    86.2833
  ],
  "AGHWANPUR": [
    25.2833,
    86.2833
  ],
  "AGOMONI": [
    24.2833,
    83.2833
  ],
  "AGORI KHAS": [
    24.2833,
    83.2833
  ],
  "AGRA  FORT": [
    27.1833,
    78.0033
  ],
  "AGRA BUS STAND": [
    27.1833,
    78.0167
  ],
  "AGRA CANTT": [
    27.2167,
    78.0167
  ],
  "AGRA CITY": [
    27.2167,
    78.0167
  ],
  "AGRA FORT": [
    27.1823,
    77.9939
  ],
  "AGRADWIP": [
    22.2833,
    88.2833
  ],
  "AGRAN DHULGA": [
    24.2833,
    83.2833
  ],
  "AGSAULI": [
    24.2833,
    83.2833
  ],
  "AGTHORI": [
    24.2833,
    83.2833
  ],
  "AHALYAPUR F": [
    24.2833,
    83.2833
  ],
  "AHERA": [
    24.2833,
    83.2833
  ],
  "AHERWADI H": [
    24.2833,
    83.2833
  ],
  "AHIMANPUR": [
    24.2833,
    83.2833
  ],
  "AHIRAN H": [
    24.2833,
    83.2833
  ],
  "AHIRAULI (HA": [
    24.2833,
    83.2833
  ],
  "AHJU": [
    24.2833,
    83.2833
  ],
  "AHMADNAGAR": [
    19.0833,
    74.2833
  ],
  "AHMADPUR JN.": [
    24.2833,
    83.2833
  ],
  "AHMED GARH": [
    24.2833,
    83.2833
  ],
  "AHMEDABAD": [
    23.0333,
    72.5333
  ],
  "AHMEDABAD AIRPORT": [
    23.0772,
    72.6347
  ],
  "AHMEDABAD BUS STAND": [
    23.0333,
    72.6
  ],
  "AHMEDABAD JN": [
    23.0333,
    72.5333
  ],
  "AHMEDNAGAR BUS STAND": [
    19.1,
    74.7333
  ],
  "AHMEDPUR BUS STAND": [
    18.7167,
    76.9333
  ],
  "AHRAURA ROAD": [
    24.2833,
    83.2833
  ],
  "AIGAWAN": [
    24.2833,
    83.2833
  ],
  "AILAM HALT": [
    24.2833,
    83.2833
  ],
  "AISHBAGH": [
    26.7833,
    80.9333
  ],
  "AIT JN": [
    24.2833,
    83.2833
  ],
  "AITHAL": [
    24.2833,
    83.2833
  ],
  "AIYANAPURAM": [
    24.2833,
    83.2833
  ],
  "AJAIBPUR": [
    24.2833,
    83.2833
  ],
  "AJAKOLLU HAL": [
    24.2833,
    83.2833
  ],
  "AJAMPUR": [
    24.2833,
    83.2833
  ],
  "AJARKA": [
    24.2833,
    83.2833
  ],
  "AJGAIN": [
    24.2833,
    83.2833
  ],
  "AJHAI": [
    24.2833,
    83.2833
  ],
  "AJHARAIL": [
    24.2833,
    83.2833
  ],
  "AJIT": [
    30.7203,
    76.6953
  ],
  "AJIT GILL MA": [
    30.7203,
    76.6953
  ],
  "AJITWAL": [
    30.7203,
    76.6953
  ],
  "AJMER BUS STAND": [
    26.45,
    74.6333
  ],
  "AJMER JN.": [
    26.4322,
    74.6453
  ],
  "AJNI": [
    21.1733,
    78.9833
  ],
  "AJNOD": [
    21.1733,
    78.9833
  ],
  "AKAIPUR H": [
    21.1733,
    78.9833
  ],
  "AKALKOT ROAD": [
    17.1333,
    76.2333
  ],
  "AKALTARA": [
    22.1333,
    82.2333
  ],
  "AKANAPET": [
    17.4333,
    78.2333
  ],
  "AKASHI  PH": [
    17.4333,
    78.2333
  ],
  "AKATHAMURI": [
    17.4333,
    78.2333
  ],
  "AKBAR GANJ": [
    26.7333,
    80.2333
  ],
  "AKBARNAGAR": [
    26.7333,
    80.2333
  ],
  "AKBARPUR JN.": [
    26.7333,
    80.2333
  ],
  "AKELA HANSPU": [
    26.7333,
    80.2333
  ],
  "AKIVEEDU BUS STAND": [
    16.6,
    81.0667
  ],
  "AKIVIDU": [
    26.7333,
    80.2333
  ],
  "AKKAMPET": [
    17.4333,
    78.2333
  ],
  "AKKARAIPPATT": [
    10.9333,
    78.2333
  ],
  "AKKIHEBBALU": [
    10.9333,
    78.2333
  ],
  "AKODIA": [
    21.1333,
    76.2333
  ],
  "AKOLA BUS STAND": [
    20.7,
    77.0667
  ],
  "AKOLA JN.": [
    20.7333,
    77.2333
  ],
  "AKOLNER": [
    20.7333,
    77.2333
  ],
  "AKONA": [
    20.7333,
    77.2333
  ],
  "AKOT BUS STAND": [
    21.1,
    77.0667
  ],
  "AKRA": [
    20.7333,
    77.2333
  ],
  "AKSHAYWAT RA": [
    20.7333,
    77.2333
  ],
  "AKURDI": [
    18.7333,
    73.2333
  ],
  "ALAI": [
    18.7333,
    73.2333
  ],
  "ALAKKUDI": [
    18.7333,
    73.2333
  ],
  "ALAL": [
    18.7333,
    73.2333
  ],
  "ALAM NAGAR": [
    18.7333,
    73.2333
  ],
  "ALAM PUR ROA": [
    18.7333,
    73.2333
  ],
  "ALAMANDA": [
    18.7333,
    73.2333
  ],
  "ALAMPUR": [
    18.7333,
    73.2333
  ],
  "ALAMURU BUS STAND": [
    16.7833,
    81.9
  ],
  "ALANDI": [
    18.7333,
    73.2333
  ],
  "ALANGARU BUS STAND": [
    10.9667,
    76.95
  ],
  "ALAPPAKKAM": [
    13.0333,
    80.2333
  ],
  "ALAWAL PUR": [
    13.0333,
    80.2333
  ],
  "ALAWALPUR ID": [
    13.0333,
    80.2333
  ],
  "ALEHPUR": [
    13.0333,
    80.2333
  ],
  "ALER": [
    13.0333,
    80.2333
  ],
  "ALEWAHI": [
    23.0119,
    72.5333
  ],
  "ALGAPUR": [
    24.5333,
    88.3667
  ],
  "ALIGANJ": [
    25.2333,
    83.0667
  ],
  "ALIGARH JN.": [
    27.9333,
    78.0667
  ],
  "ALINDRA ROAD": [
    22.5333,
    88.3667
  ],
  "ALIPUR DUAR": [
    26.5333,
    88.3667
  ],
  "ALIYAVADA": [
    15.7333,
    75.3667
  ],
  "ALLAHABAD BUS STAND": [
    25.45,
    81.85
  ],
  "ALLAHABAD CI": [
    25.4333,
    81.7333
  ],
  "ALLAHABAD JN": [
    25.4333,
    81.7333
  ],
  "ALLAPPUZHA BUS STAND": [
    9.5,
    76.3333
  ],
  "ALLEPPEY": [
    9.5333,
    76.3667
  ],
  "ALLEPPEY BUS STAND": [
    9.5,
    76.3333
  ],
  "ALLURUROAD": [
    16.3667,
    80.3667
  ],
  "ALMATTI": [
    15.3667,
    75.3667
  ],
  "ALMATTI BUS STAND": [
    16.3333,
    75.9
  ],
  "ALMAW (HALT)": [
    22.3667,
    72.3667
  ],
  "ALNAVAR JN.": [
    14.9667,
    74.7333
  ],
  "ALNIYA": [
    24.3667,
    72.3667
  ],
  "ALTAGRAM": [
    23.3667,
    72.3667
  ],
  "ALUABARI ROA": [
    26.3667,
    88.3667
  ],
  "ALUVA BUS STAND": [
    10.1167,
    76.35
  ],
  "ALWAE BUS STAND": [
    10.6167,
    76.2167
  ],
  "ALWAL HALT": [
    22.3667,
    88.3667
  ],
  "ALWAR JN.": [
    27.9667,
    76.6333
  ],
  "ALWAR TIRUNA": [
    27.9667,
    76.6333
  ],
  "ALWAYE": [
    10.0667,
    76.9667
  ],
  "AMAGURA": [
    23.3667,
    72.3667
  ],
  "AMALAPURAM BUS STAND": [
    16.5833,
    82.0167
  ],
  "AMALNER": [
    21.3667,
    74.3667
  ],
  "AMALPUR": [
    21.3667,
    74.3667
  ],
  "AMALSAD": [
    21.3667,
    74.3667
  ],
  "AMANVADI": [
    20.3667,
    73.3667
  ],
  "AMAR SAHEED": [
    20.3667,
    73.3667
  ],
  "AMARAVATI BUS STAND": [
    19.9667,
    73.45
  ],
  "AMARAVILLA H": [
    20.3667,
    73.3667
  ],
  "AMARDA ROAD": [
    20.3667,
    73.3667
  ],
  "AMARESHWARCAMP BUS STAND": [
    19.9667,
    73.45
  ],
  "AMARGARH": [
    20.3667,
    73.3667
  ],
  "AMARGOL": [
    20.3667,
    73.3667
  ],
  "AMARPUR-JORA": [
    20.3667,
    73.3667
  ],
  "AMARPURA": [
    20.3667,
    73.3667
  ],
  "AMARPURA RAT": [
    20.3667,
    73.3667
  ],
  "AMARSAR": [
    20.3667,
    73.3667
  ],
  "AMARUN": [
    20.3667,
    73.3667
  ],
  "AMAUSI": [
    20.3667,
    73.3667
  ],
  "AMB  ANDAURA": [
    20.3667,
    73.3667
  ],
  "AMBAGAON": [
    20.3667,
    73.3667
  ],
  "AMBAJI BUS STAND": [
    24.3353,
    72.8563
  ],
  "AMBAJIPETA BUS STAND": [
    16.4833,
    80.4667
  ],
  "AMBAJOGAI BUS STAND": [
    18.7333,
    76.3833
  ],
  "AMBALA BUS STAND": [
    29.8833,
    76.7833
  ],
  "AMBALA CANTT": [
    30.3667,
    76.9667
  ],
  "AMBALA CITY": [
    30.4333,
    76.85
  ],
  "AMBALAPUZHA": [
    10.0833,
    76.25
  ],
  "AMBARI": [
    17.2833,
    76.75
  ],
  "AMBARI FALAK": [
    17.2833,
    76.75
  ],
  "AMBASAMUDRAM": [
    8.65,
    77.65
  ],
  "AMBASSA": [
    26.65,
    85.95
  ],
  "AMBATTUR": [
    13.0833,
    80.15
  ],
  "AMBATURAI": [
    22.2833,
    72.95
  ],
  "AMBERNATH": [
    19.0833,
    73.05
  ],
  "AMBIAPUR": [
    21.65,
    75.65
  ],
  "AMBIKA (ROHI": [
    23.2833,
    72.95
  ],
  "AMBIKA BHAWA": [
    23.2833,
    72.95
  ],
  "AMBIKA KALNA": [
    23.2833,
    72.95
  ],
  "AMBIKAPUR": [
    23.2833,
    72.95
  ],
  "AMBIKESHWAR": [
    23.2833,
    72.95
  ],
  "AMBIVLI": [
    19.0833,
    73.05
  ],
  "AMBLE": [
    17.2833,
    76.75
  ],
  "AMBLI ROAD": [
    17.2833,
    76.75
  ],
  "AMBLIYASAN J": [
    17.2833,
    76.75
  ],
  "AMBODALA": [
    17.2833,
    76.75
  ],
  "AMBUR": [
    12.2833,
    78.65
  ],
  "AMDAPUR BUS STAND": [
    28.7167,
    77.2667
  ],
  "AMDARA": [
    23.2833,
    72.95
  ],
  "AMDI": [
    23.2833,
    72.95
  ],
  "AMET BUS STAND": [
    25.3,
    73.4333
  ],
  "AMETHI": [
    26.2833,
    81.95
  ],
  "AMGAON": [
    23.2833,
    72.95
  ],
  "AMGURI": [
    26.2833,
    94.15
  ],
  "AMHERA  HALT": [
    23.2833,
    72.95
  ],
  "AMILA (HALT)": [
    23.2833,
    72.95
  ],
  "AMIN": [
    23.2833,
    72.95
  ],
  "AMINGAD BUS STAND": [
    15.1,
    75.8667
  ],
  "AMJONGA": [
    23.2833,
    72.95
  ],
  "AMLA JN.": [
    23.2833,
    72.95
  ],
  "AMLAI": [
    23.2833,
    72.95
  ],
  "AMLETHA": [
    23.2833,
    72.95
  ],
  "AMLI": [
    23.2833,
    72.95
  ],
  "AMLO": [
    23.2833,
    72.95
  ],
  "AMLORI SARSA": [
    23.2833,
    72.95
  ],
  "AMMANABROLU": [
    14.2833,
    80.15
  ],
  "AMMAPALI": [
    14.2833,
    80.15
  ],
  "AMMAPET": [
    14.2833,
    80.15
  ],
  "AMMASANDRA": [
    14.2833,
    80.15
  ],
  "AMMUGUDA HAL": [
    17.4853,
    78.4753
  ],
  "AMNAPUR": [
    17.4853,
    78.4753
  ],
  "AMONI": [
    17.4853,
    78.4753
  ],
  "AMRAVATI": [
    21.2353,
    77.7333
  ],
  "AMRELI": [
    21.6333,
    71.6333
  ],
  "AMRELI PARA": [
    21.6333,
    71.6333
  ],
  "AMRITHAPURA": [
    13.3333,
    74.8333
  ],
  "AMRITSAR AIRPORT": [
    31.7092,
    74.8042
  ],
  "AMRITSAR BUS STAND": [
    31.6333,
    74.85
  ],
  "AMRITSAR JN.": [
    31.6233,
    74.8833
  ],
  "AMROHA": [
    28.8333,
    78.3333
  ],
  "AMRUTVEL": [
    21.2353,
    77.7333
  ],
  "AMTA": [
    19.2833,
    73.2833
  ],
  "ANAKAPALLE": [
    17.4833,
    82.9833
  ],
  "ANAKAPALLI BUS STAND": [
    16.9667,
    81.7833
  ],
  "ANAKARA BUS STAND": [
    8.9,
    76.9
  ],
  "ANAMALAI ROA": [
    10.4833,
    76.9833
  ],
  "ANAND BUS STAND": [
    22.55,
    72.95
  ],
  "ANAND JN.": [
    22.3833,
    72.9833
  ],
  "ANAND NAGAR": [
    22.3833,
    72.9833
  ],
  "ANAND VIHAR": [
    28.6333,
    77.2833
  ],
  "ANANDATANDAV": [
    22.3833,
    72.9833
  ],
  "ANANDPUR SAH": [
    22.3833,
    72.9833
  ],
  "ANANGUR": [
    22.3833,
    72.9833
  ],
  "ANANTAPUR": [
    14.7333,
    77.2833
  ],
  "ANANTAPUR BUS STAND": [
    14.6833,
    77.6
  ],
  "ANANTAPURAM": [
    14.7333,
    77.2833
  ],
  "ANANTAPURAM BUS STAND": [
    14.6833,
    77.6
  ],
  "ANANTARAJUPE": [
    14.7333,
    77.2833
  ],
  "ANANTNAG": [
    33.7833,
    75.2833
  ],
  "ANANTPAITH": [
    14.7333,
    77.2833
  ],
  "ANAPARTI": [
    14.7333,
    77.2833
  ],
  "ANARA": [
    24.2833,
    88.2833
  ],
  "ANAS": [
    24.2833,
    88.2833
  ],
  "ANATHAVARAM BUS STAND": [
    16.9333,
    82.0333
  ],
  "ANCHELI": [
    24.2833,
    88.2833
  ],
  "ANCHURI PH": [
    24.2833,
    88.2833
  ],
  "ANDAL JN.": [
    10.2833,
    77.2833
  ],
  "ANDANAPETTAI": [
    10.2833,
    77.2833
  ],
  "ANDHERI": [
    19.0833,
    72.8833
  ],
  "ANDUL": [
    22.3833,
    88.2833
  ],
  "ANEKAL ROAD": [
    12.9833,
    77.2833
  ],
  "ANGADGERI H": [
    13.2833,
    74.2833
  ],
  "ANGADI": [
    11.2833,
    75.2833
  ],
  "ANGADIPURAM": [
    11.2833,
    75.2833
  ],
  "ANGAI HALT": [
    11.2833,
    75.2833
  ],
  "ANGALAKUDURU": [
    13.2833,
    74.2833
  ],
  "ANGALAKUDURU BUS STAND": [
    16.5667,
    80.65
  ],
  "ANGAMALI (FO": [
    10.2833,
    76.2833
  ],
  "ANGAMALY BUS STAND": [
    10.2,
    76.4
  ],
  "ANGAR": [
    21.3333,
    85.2833
  ],
  "ANGAR GHAT": [
    21.3333,
    85.2833
  ],
  "ANGUA PH": [
    21.3333,
    85.2833
  ],
  "ANGUL": [
    20.8833,
    85.2833
  ],
  "ANGUL BUS STAND": [
    21.1333,
    85.0333
  ],
  "ANIPUR": [
    21.3333,
    85.2833
  ],
  "ANJANGAON BUS STAND": [
    21.1667,
    77.3
  ],
  "ANJANI": [
    21.3333,
    85.2833
  ],
  "ANJAR": [
    24.2833,
    69.2833
  ],
  "ANJAR BUS STAND": [
    23.1333,
    70.0333
  ],
  "ANJI SHAHABA": [
    21.3333,
    85.2833
  ],
  "ANKAI": [
    21.3333,
    85.2833
  ],
  "ANKLAV": [
    21.3333,
    85.2833
  ],
  "ANKLESHWAR BUS STAND": [
    21.65,
    73.0167
  ],
  "ANKLESHWAR J": [
    21.6833,
    73.0167
  ],
  "ANKLESHWAR U": [
    21.6833,
    73.0167
  ],
  "ANKOLA": [
    14.6167,
    74.2833
  ],
  "ANKOLA BUS STAND": [
    14.65,
    74.3
  ],
  "ANKORAH (AKO": [
    25.0333,
    85.2333
  ],
  "ANKUSPUR": [
    18.9,
    83.45
  ],
  "ANNANUR": [
    13.0667,
    80.2667
  ],
  "ANNAVARAM": [
    17.2833,
    82.4
  ],
  "ANNAVARAM BUS STAND": [
    17.2833,
    82.4
  ],
  "ANNECHAKANAH": [
    12.9667,
    77.6
  ],
  "ANNIGERI": [
    15.6167,
    75.4333
  ],
  "ANNUR BUS STAND": [
    11.7333,
    77.5333
  ],
  "ANPARA": [
    24.1833,
    83.9667
  ],
  "ANTAH": [
    24.3167,
    76.3
  ],
  "ANTRI": [
    24.1833,
    74.3667
  ],
  "ANTU": [
    26.05,
    81.9
  ],
  "ANUGRAH NARA": [
    24.3833,
    84.05
  ],
  "ANUP SHAHR": [
    27.9667,
    78.4667
  ],
  "ANUPGANJ": [
    29.3667,
    77.05
  ],
  "ANUPGARH": [
    29.1833,
    73.2
  ],
  "ANUPPAMBATTU": [
    13.0667,
    80.2667
  ],
  "ANUPPUR JN.": [
    23.1,
    81.75
  ],
  "ANVARDIKANPE": [
    12.9667,
    77.6
  ],
  "AONLA": [
    27.9333,
    79.05
  ],
  "APPAPURAM BUS STAND": [
    16.45,
    80.55
  ],
  "APPIKATLA": [
    16.1,
    80.7667
  ],
  "APTA": [
    18.1833,
    73.2167
  ],
  "ARA": [
    8.5123,
    77.0623
  ],
  "ARABAGATTA": [
    13.1333,
    80.0667
  ],
  "ARAG": [
    17.2833,
    78.2833
  ],
  "ARAKKONAM JN": [
    12.9833,
    79.2833
  ],
  "ARAKKONAM NO": [
    12.9833,
    79.2833
  ],
  "ARAKKONAM WE": [
    12.9833,
    79.2833
  ],
  "ARAKU": [
    18.2833,
    83.2833
  ],
  "ARALAGUPPE": [
    14.2833,
    75.2833
  ],
  "ARALVAYMOLI": [
    8.9833,
    77.2833
  ],
  "ARAMBAG": [
    23.2833,
    86.2833
  ],
  "ARAMBAKKAM": [
    13.0833,
    80.2833
  ],
  "ARAND": [
    17.2833,
    76.2833
  ],
  "ARANGHATA": [
    23.2833,
    88.2833
  ],
  "ARANGMAHANAD": [
    18.2833,
    76.2833
  ],
  "ARANTHANGI BUS STAND": [
    10.15,
    79.0667
  ],
  "ARAON": [
    24.2833,
    89.2833
  ],
  "ARARIYA": [
    25.2833,
    86.2833
  ],
  "ARARIYA COUR": [
    25.2833,
    86.2833
  ],
  "ARASALU": [
    14.2833,
    75.2833
  ],
  "ARAUL MAKANP": [
    23.2833,
    86.2833
  ],
  "ARAVALI ROAD": [
    26.2833,
    75.2833
  ],
  "ARAVALLI": [
    26.2833,
    75.2833
  ],
  "ARAVANKADU": [
    10.2833,
    79.2833
  ],
  "ARCHIPATHAR": [
    27.2833,
    92.2833
  ],
  "ARELI (HALT)": [
    23.2833,
    85.2833
  ],
  "AREPALLI HAL": [
    16.2833,
    80.2833
  ],
  "ARGORA  PH": [
    22.9667,
    72.6167
  ],
  "ARGUL": [
    20.5,
    85.85
  ],
  "ARIGADA": [
    19.45,
    83.0167
  ],
  "ARIYALUR": [
    11.1333,
    79.0833
  ],
  "ARJANSAR": [
    29.05,
    73.4333
  ],
  "ARJUNAHALLI": [
    14.6167,
    75.7167
  ],
  "ARJUNI": [
    21.5333,
    79.9
  ],
  "ARKHA HALT": [
    25.3556,
    85.2877
  ],
  "ARMOOR": [
    18.2369,
    78.2861
  ],
  "ARMOOR BUS STAND": [
    18.7833,
    78.2833
  ],
  "ARNEJ": [
    23.3694,
    72.7064
  ],
  "ARNETHA": [
    24.9953,
    72.6553
  ],
  "ARNI BUS STAND": [
    12.6667,
    79.2833
  ],
  "ARNI ROAD": [
    19.6643,
    78.9603
  ],
  "ARNIYA": [
    25.4444,
    76.7333
  ],
  "ARSENI": [
    20.1333,
    76.0667
  ],
  "ARSIKERE JN.": [
    13.3139,
    76.2583
  ],
  "ARTALAKATTA": [
    14.2333,
    74.7333
  ],
  "ARTS COLLAGE": [
    16.9667,
    74.5833
  ],
  "ARUMUGANERI": [
    9.0667,
    78.45
  ],
  "ARUMUGANERI BUS STAND": [
    8.7333,
    78.0333
  ],
  "ARUN NAGAR H": [
    12.9667,
    74.85
  ],
  "ARUNACHAL": [
    27.0833,
    93.25
  ],
  "ARUPPUKKOTTA": [
    8.9667,
    77.65
  ],
  "ARUPPUKOTTAI BUS STAND": [
    9.4667,
    78.1
  ],
  "ARUR H.": [
    18.1333,
    77.2833
  ],
  "ASAFPUR": [
    24.2333,
    83.2333
  ],
  "ASAIPUR JOBN": [
    24.2333,
    83.2333
  ],
  "ASALODA": [
    20.2333,
    75.2333
  ],
  "ASAN": [
    20.2333,
    75.2333
  ],
  "ASANBONI": [
    20.2333,
    75.2333
  ],
  "ASANGAON": [
    19.2333,
    74.2333
  ],
  "ASANSOL BUS STAND": [
    23.6833,
    86.95
  ],
  "ASANSOL MAIN": [
    23.6833,
    86.6833
  ],
  "ASAOTI": [
    20.2333,
    75.2333
  ],
  "ASARANADA": [
    20.2333,
    75.2333
  ],
  "ASAUDAH": [
    20.2333,
    75.2333
  ],
  "ASHAPURA GOM": [
    23.2333,
    72.2333
  ],
  "ASHAPURNA DE": [
    23.2333,
    72.2333
  ],
  "ASHOK NAGAR": [
    23.2333,
    72.2333
  ],
  "ASHOKAPURAM": [
    23.2333,
    72.2333
  ],
  "ASHOKNAGAR R": [
    23.2333,
    72.2333
  ],
  "ASHTA BUS STAND": [
    22.0203,
    75.2333
  ],
  "ASHTEGAON": [
    19.2333,
    74.2333
  ],
  "ASHTI BUS STAND": [
    19.2967,
    75.5139
  ],
  "ASIFABAD ROA": [
    19.2333,
    74.2333
  ],
  "ASIND BUS STAND": [
    25.7333,
    74.3333
  ],
  "ASIRGARH ROA": [
    19.2333,
    74.2333
  ],
  "ASLANA": [
    20.2333,
    75.2333
  ],
  "ASLU": [
    20.2333,
    75.2333
  ],
  "ASNOTI": [
    20.2333,
    75.2333
  ],
  "ASOKHAR": [
    24.2333,
    73.2333
  ],
  "ASPARI": [
    20.2333,
    75.2333
  ],
  "ASRA HALT": [
    20.2333,
    75.2333
  ],
  "ASTHAL BOHAR": [
    29.2333,
    76.2333
  ],
  "ASVALI": [
    20.2333,
    75.2333
  ],
  "ASWAPURAM": [
    16.2333,
    77.2333
  ],
  "ASWAPURAM BUS STAND": [
    17.0667,
    79.4667
  ],
  "ATA": [
    20.2333,
    75.2333
  ],
  "ATAMANDA": [
    20.2333,
    75.2333
  ],
  "ATARI JN": [
    20.2333,
    75.2333
  ],
  "ATARRA": [
    20.2333,
    75.2333
  ],
  "ATELI": [
    20.2333,
    75.2333
  ],
  "ATGAON": [
    20.2333,
    75.2333
  ],
  "ATHANI BUS STAND": [
    16.7333,
    75.0667
  ],
  "ATHMAL GOLA": [
    26.2333,
    72.2333
  ],
  "ATHSARAI": [
    20.2333,
    75.2333
  ],
  "ATRAMPUR": [
    20.2333,
    75.2333
  ],
  "ATRAULI ROAD": [
    20.2333,
    75.2333
  ],
  "ATRAURA (HAL": [
    20.2333,
    75.2333
  ],
  "ATRU": [
    20.2333,
    75.2333
  ],
  "ATTABIRA": [
    20.2333,
    75.2333
  ],
  "ATTILI": [
    20.2333,
    75.2333
  ],
  "ATTINGAL BUS STAND": [
    8.7,
    76.8333
  ],
  "ATTIPATTU": [
    13.2333,
    80.2333
  ],
  "ATTIPATTU PU": [
    13.2333,
    80.2333
  ],
  "ATTUR": [
    11.2333,
    78.2333
  ],
  "ATUL": [
    20.2333,
    75.2333
  ],
  "ATWA KURSATH": [
    20.2333,
    75.2333
  ],
  "ATWA MUTHIA": [
    20.2333,
    75.2333
  ],
  "AUJURI": [
    20.2333,
    75.2333
  ],
  "AULENDA": [
    20.2333,
    75.2333
  ],
  "AUNG": [
    24.7,
    84.9667
  ],
  "AUNLAJORI JN": [
    29.7833,
    79.5167
  ],
  "AUNRIHAR JN.": [
    25.7,
    83.3167
  ],
  "AURANG NAGAR": [
    19.8833,
    75.35
  ],
  "AURANGABAD": [
    19.8833,
    75.35
  ],
  "AURANGABAD AIRPORT": [
    19.8625,
    75.3975
  ],
  "AURANGABAD BUS STAND": [
    19.8767,
    75.3167
  ],
  "AUSA ROAD": [
    18.2667,
    76.5
  ],
  "AUTHOOR BUS STAND": [
    9.1833,
    78.6
  ],
  "AUVANEESWARA": [
    11.7,
    79.7333
  ],
  "AUWA": [
    25.3333,
    73.7
  ],
  "AVADI": [
    13.1167,
    80.1
  ],
  "AVADI BUS STAND": [
    13.1167,
    80.1
  ],
  "AVATIHALLI": [
    14.5667,
    75.7
  ],
  "AVIDHA": [
    23.5167,
    79.3
  ],
  "AVIDI BUS STAND": [
    11.3667,
    79.7667
  ],
  "AVINASHI BUS STAND": [
    11.2167,
    77.2667
  ],
  "AWA GARH": [
    26.9119,
    80.9114
  ],
  "AWANTIPURA": [
    9.5333,
    76.7833
  ],
  "AWAPUR F": [
    21.1333,
    79.0667
  ],
  "AWASANI": [
    21.1333,
    79.0667
  ],
  "AWATARNAGAR": [
    26.9119,
    80.9114
  ],
  "AYANDUR": [
    23.0333,
    85.3667
  ],
  "AYODHYA": [
    26.7333,
    82.1667
  ],
  "AYODHYAPATTI": [
    26.7333,
    82.1667
  ],
  "AYYALUR": [
    12.1833,
    76.7833
  ],
  "AYYAMPET": [
    17.2833,
    78.2833
  ],
  "AZAMGARH": [
    26.0667,
    83.1833
  ],
  "AZAMNAGAR RO": [
    25.3667,
    83.1833
  ],
  "AZARA": [
    25.5667,
    91.2667
  ],
  "AZHWARKURUCH": [
    10.9667,
    79.1333
  ],
  "AZIMGANJ  CI": [
    24.7167,
    88.2667
  ],
  "AZIMGANJ JN.": [
    24.3731,
    88.2669
  ],
  "B G NAGAR": [
    13.0167,
    77.5167
  ],
  "BAAD": [
    24.7,
    79.55
  ],
  "BABA BAKALA": [
    31.5333,
    75.2333
  ],
  "BABA LAKSHMA": [
    17.0667,
    79.4667
  ],
  "BABAGANJ HAL": [
    25.9667,
    83.3667
  ],
  "BABARPUR": [
    28.7,
    77.3
  ],
  "BABATPUR": [
    25.9667,
    84.4667
  ],
  "BABHAN GAON": [
    27.5333,
    79.75
  ],
  "BABHANJYOTIY": [
    26.6333,
    93.7667
  ],
  "BABHNAN": [
    27.1167,
    83.5667
  ],
  "BABINA": [
    25.4333,
    78.2833
  ],
  "BABLAD": [
    17.0667,
    79.4667
  ],
  "BABRALA": [
    25.5333,
    82.2333
  ],
  "BABUGARH": [
    25.65,
    82.45
  ],
  "BABUPETH": [
    25.65,
    82.45
  ],
  "BABUPUR (HAL": [
    17.5833,
    78.2333
  ],
  "BACHELI": [
    22.65,
    80.65
  ],
  "BACHHARPUR H": [
    25.65,
    82.45
  ],
  "BACHHRAWN": [
    25.65,
    82.45
  ],
  "BACHWARA JN.": [
    25.65,
    82.45
  ],
  "BADA PADAGAO": [
    20.65,
    76.65
  ],
  "BADABANDHA R": [
    25.65,
    82.45
  ],
  "BADAKHANDITA": [
    25.65,
    82.45
  ],
  "BADALPUR PH": [
    25.65,
    82.45
  ],
  "BADAMI": [
    15.95,
    75.45
  ],
  "BADAMI BUS STAND": [
    15.6167,
    75.6833
  ],
  "BADAMPAHAR": [
    22.65,
    85.65
  ],
  "BADAMPUDI": [
    16.65,
    81.65
  ],
  "BADANAGUPPE": [
    15.95,
    75.45
  ],
  "BADARPUR JN.": [
    26.65,
    91.45
  ],
  "BADARWAS": [
    31.65,
    77.65
  ],
  "BADAUN": [
    28.25,
    78.65
  ],
  "BADAUSA": [
    28.25,
    78.65
  ],
  "BADDOWAL": [
    31.65,
    75.65
  ],
  "BADEARAPUR": [
    25.65,
    82.45
  ],
  "BADHADA": [
    23.65,
    72.65
  ],
  "BADHAI BALAM": [
    25.65,
    82.45
  ],
  "BADHAL": [
    25.65,
    82.45
  ],
  "BADHARI KALA": [
    25.65,
    82.45
  ],
  "BADKULLA": [
    25.65,
    82.45
  ],
  "BADLA GHAT": [
    25.65,
    82.45
  ],
  "BADLAPUR": [
    19.05,
    72.95
  ],
  "BADLI": [
    28.65,
    77.25
  ],
  "BADMAL": [
    25.65,
    82.45
  ],
  "BADNAPUR": [
    25.65,
    82.45
  ],
  "BADNERA JN.": [
    21.05,
    78.65
  ],
  "BADODAR": [
    23.65,
    72.65
  ],
  "BADOLI BUS STAND": [
    29.7833,
    76.3167
  ],
  "BADSHAHNAGAR": [
    25.65,
    82.45
  ],
  "BADSHAHPUR": [
    25.65,
    82.45
  ],
  "BADULIPAR": [
    25.65,
    82.45
  ],
  "BADWASI": [
    25.65,
    82.45
  ],
  "BAGADIA  PH": [
    25.65,
    82.45
  ],
  "BAGAHA": [
    25.65,
    82.45
  ],
  "BAGAHA BISHN": [
    25.65,
    82.45
  ],
  "BAGAHAI ROAD": [
    25.65,
    82.45
  ],
  "BAGALIA": [
    25.65,
    82.45
  ],
  "BAGALKOT": [
    16.25,
    75.65
  ],
  "BAGALKOT BUS STAND": [
    16.1833,
    75.7
  ],
  "BAGARPUR HAL": [
    28.65,
    77.25
  ],
  "BAGAVATHIPUR": [
    25.65,
    82.45
  ],
  "BAGBAHRA": [
    25.65,
    82.45
  ],
  "BAGDIHI": [
    25.65,
    82.45
  ],
  "BAGDOGRA": [
    26.65,
    88.35
  ],
  "BAGDOGRA AIRPORT": [
    26.6833,
    88.3167
  ],
  "BAGESHPURA": [
    25.65,
    82.45
  ],
  "BAGEWADI H": [
    16.4667,
    74.5833
  ],
  "BAGH BAZAR": [
    24.9,
    85.0167
  ],
  "BAGHAJATIN": [
    22.4833,
    88.3667
  ],
  "BAGHAULI": [
    25.9667,
    83.3667
  ],
  "BAGHMARA HAL": [
    23.7333,
    86.8167
  ],
  "BAGHNAPARA": [
    22.9667,
    88.3667
  ],
  "BAGHOIKUSA": [
    25.9667,
    86.5167
  ],
  "BAGHORA": [
    24.6167,
    84.0333
  ],
  "BAGHPAT ROAD": [
    29.0167,
    77.2167
  ],
  "BAGILA": [
    23.7667,
    86.4667
  ],
  "BAGMAR": [
    22.3667,
    75.7667
  ],
  "BAGNAN": [
    22.4667,
    87.9667
  ],
  "BAGRAKOT": [
    26.5333,
    89.5333
  ],
  "BAGRATAWA": [
    25.4667,
    85.5667
  ],
  "BAGRI NAGAR": [
    25.5333,
    76.0667
  ],
  "BAGTHAR": [
    24.7833,
    79.4
  ],
  "BAGULA": [
    23.1667,
    88.6333
  ],
  "BAGUMRA": [
    22.7833,
    75.7667
  ],
  "BAGWADA": [
    22.3667,
    75.7667
  ],
  "BAGWALI": [
    29.7833,
    77.05
  ],
  "BAH": [
    27.0333,
    78.0667
  ],
  "BAHADUR SING": [
    29.7833,
    76.3167
  ],
  "BAHADURGARH": [
    28.6833,
    76.9333
  ],
  "BAHADURPUR": [
    25.6,
    85.4667
  ],
  "BAHAI HALT": [
    25.7833,
    84.4667
  ],
  "BAHALDA ROAD": [
    22.5333,
    86.7
  ],
  "BAHANAGA BAZ": [
    21.5333,
    86.7333
  ],
  "BAHARU F": [
    24.7833,
    84.7833
  ],
  "BAHAWAL BASI": [
    29.45,
    75.0
  ],
  "BAHERI": [
    28.8833,
    79.0333
  ],
  "BAHERWA (HAL": [
    26.7833,
    83.3667
  ],
  "BAHILPURWA": [
    26.7833,
    83.3667
  ],
  "BAHIR KHANDA": [
    22.7833,
    88.4
  ],
  "BAHIRA KALIB": [
    24.7833,
    84.7833
  ],
  "BAHIRGACHHI": [
    22.7833,
    88.4
  ],
  "BAHIRPUYA HA": [
    25.7833,
    84.4667
  ],
  "BAHJOI": [
    28.6333,
    78.6333
  ],
  "BAHMAN DIWAN": [
    29.4333,
    75.0667
  ],
  "BAHMNIWALA": [
    29.7833,
    74.3667
  ],
  "BAHORA CHAND": [
    28.6833,
    77.2333
  ],
  "BAHRAICH": [
    27.5833,
    81.5833
  ],
  "BAHRAM": [
    34.1833,
    74.75
  ],
  "BAHUARA(HALT": [
    25.9667,
    85.45
  ],
  "BAIDYABATI": [
    22.6833,
    88.35
  ],
  "BAIDYANATHDH": [
    24.3,
    87.85
  ],
  "BAIGUDA": [
    19.55,
    83.6333
  ],
  "BAIHATA": [
    26.3333,
    91.7
  ],
  "BAIHATOLA": [
    24.7,
    84.0167
  ],
  "BAIJNATH MAN": [
    32.05,
    76.6333
  ],
  "BAIJNATH PAP": [
    32.05,
    76.6333
  ],
  "BAIJNATHPUR": [
    26.2167,
    85.5333
  ],
  "BAIKUNTH": [
    23.7833,
    86.3667
  ],
  "BAIKUNTH WES": [
    23.7833,
    86.3667
  ],
  "BAIKUNTHPUR": [
    24.6333,
    92.3667
  ],
  "BAILEY ROAD": [
    25.6167,
    85.3167
  ],
  "BAILHONGAL BUS STAND": [
    15.7833,
    74.85
  ],
  "BAINCHI": [
    23.0333,
    88.2667
  ],
  "BAINCHI GRAM": [
    23.0333,
    88.2667
  ],
  "BAINDOOR BUS STAND": [
    14.5333,
    74.3667
  ],
  "BAIRAGARH": [
    23.45,
    79.9
  ],
  "BAIRAGNIA": [
    26.75,
    84.95
  ],
  "BAIRI HALT": [
    25.9667,
    83.9667
  ],
  "BAISWARA": [
    26.9667,
    80.75
  ],
  "BAITALPUR": [
    26.2,
    83.5333
  ],
  "BAITARANI RO": [
    20.95,
    86.2167
  ],
  "BAIYYAPPANAH": [
    14.2333,
    75.0167
  ],
  "BAJAKARE": [
    15.1167,
    74.9167
  ],
  "BAJALTA": [
    32.0333,
    75.8833
  ],
  "BAJEKHAN HAL": [
    34.0833,
    74.7333
  ],
  "BAJPATTI": [
    26.5833,
    85.5333
  ],
  "BAJPE BUS STAND": [
    12.9,
    74.9
  ],
  "BAJRANJGARH": [
    23.2333,
    83.6333
  ],
  "BAJUD": [
    23.7167,
    74.4667
  ],
  "BAJVA": [
    23.0333,
    73.2167
  ],
  "BAKAINA HALT": [
    25.9667,
    83.9667
  ],
  "BAKAL": [
    22.7167,
    75.7833
  ],
  "BAKANIAN BHA": [
    25.3167,
    85.5167
  ],
  "BAKARKUDI": [
    20.6333,
    85.8667
  ],
  "BAKASPUR": [
    26.2333,
    91.6333
  ],
  "BAKAYANWALA": [
    30.35,
    74.2667
  ],
  "BAKHLETA": [
    26.3,
    83.5167
  ],
  "BAKHOTI KHAS": [
    29.2333,
    79.6333
  ],
  "BAKHRABAD": [
    25.9667,
    83.9667
  ],
  "BAKHRI": [
    25.7833,
    85.4
  ],
  "BAKHSHA": [
    24.7833,
    92.7833
  ],
  "BAKHTIYARPUR": [
    25.45,
    85.5167
  ],
  "BAKKAS": [
    24.7833,
    92.7833
  ],
  "BAKRA ROAD": [
    23.7167,
    86.2833
  ],
  "BAKROL": [
    21.7833,
    72.7833
  ],
  "BAKTAL": [
    24.7833,
    92.7833
  ],
  "BAKUDI": [
    24.7833,
    92.7833
  ],
  "BAKULHA": [
    22.6167,
    75.7333
  ],
  "BALA GARH": [
    29.8667,
    77.3167
  ],
  "BALABHADRAPU": [
    21.233,
    80.233
  ],
  "BALABHADRAPUR": [
    19.4333,
    84.8667
  ],
  "BALAGHAT JN.": [
    21.7833,
    80.0667
  ],
  "BALAMAU JN.": [
    27.1667,
    80.7333
  ],
  "BALANAGAR": [
    17.45,
    78.3667
  ],
  "BALANGIR": [
    20.7167,
    83.4833
  ],
  "BALANGIR ROA": [
    20.8333,
    83.2833
  ],
  "BALANGIR ROAD": [
    20.7167,
    83.4833
  ],
  "BALAPALLE": [
    14.1667,
    78.9167
  ],
  "BALARAMAPURA": [
    19.0833,
    72.8667
  ],
  "BALARAMBATI": [
    23.2333,
    86.8667
  ],
  "BALAROAD": [
    24.1167,
    87.2333
  ],
  "BALASIRING": [
    20.5333,
    85.8667
  ],
  "BALASORE": [
    21.5,
    86.9333
  ],
  "BALAWALI": [
    29.3667,
    79.4667
  ],
  "BALDIYA BUS STAND": [
    24.7833,
    72.6167
  ],
  "BALE": [
    15.2333,
    74.0333
  ],
  "BALENAHALLI": [
    14.4667,
    75.2333
  ],
  "BALGONA": [
    23.7667,
    87.2333
  ],
  "BALHARSHAH": [
    19.85,
    79.3333
  ],
  "BALIAKHERI": [
    29.35,
    77.0667
  ],
  "BALICHAK": [
    22.3667,
    87.5667
  ],
  "BALIKOTIA": [
    20.6333,
    85.6333
  ],
  "BALIMARA": [
    20.35,
    85.7
  ],
  "BALIPARA": [
    26.7,
    92.6333
  ],
  "BALIYA BUS STAND": [
    25.7833,
    84.95
  ],
  "BALLABGARH": [
    28.35,
    77.3167
  ],
  "BALLALPURE": [
    16.7,
    74.4667
  ],
  "BALLE-DA-PIR": [
    31.2333,
    75.7
  ],
  "BALLEKERE": [
    14.3667,
    75.2333
  ],
  "BALLI": [
    15.4,
    73.9667
  ],
  "BALLIA": [
    25.7667,
    84.15
  ],
  "BALLUPUR FLA": [
    29.4667,
    79.3
  ],
  "BALLY": [
    22.6333,
    88.3333
  ],
  "BALLY GHAT": [
    22.6333,
    88.35
  ],
  "BALLY HALT": [
    22.6333,
    88.3167
  ],
  "BALLYGUNGE J": [
    22.5333,
    88.3667
  ],
  "BALOD": [
    20.7333,
    81.2
  ],
  "BALOTRA JN.": [
    25.8167,
    72.2333
  ],
  "BALPUR": [
    24.1333,
    72.7
  ],
  "BALRAI": [
    27.7,
    77.7833
  ],
  "BALRAMPUR": [
    27.4333,
    82.1833
  ],
  "BALRAMPUR,": [
    27.3333,
    81.7833
  ],
  "BALSAMAND": [
    24.7833,
    74.4667
  ],
  "BALUGAN": [
    19.6333,
    84.7833
  ],
  "BALURGHAT": [
    25.2167,
    88.7667
  ],
  "BALWA": [
    24.7833,
    72.6167
  ],
  "BALWANTPURA": [
    26.95,
    77.5333
  ],
  "BALWARA": [
    26.3167,
    73.0333
  ],
  "BAMANGACHHI": [
    22.7167,
    88.3833
  ],
  "BAMANGRAM": [
    23.65,
    87.2333
  ],
  "BAMANHAT": [
    26.0667,
    87.7667
  ],
  "BAMANHERI": [
    29.2333,
    76.95
  ],
  "BAMANI": [
    21.7667,
    80.35
  ],
  "BAMANWALI": [
    29.45,
    75.0167
  ],
  "BAMHANI": [
    21.3833,
    80.35
  ],
  "BAMHRAULI": [
    25.9667,
    80.2333
  ],
  "BAMIANA": [
    29.2333,
    76.95
  ],
  "BAMLA": [
    28.0167,
    76.2833
  ],
  "BAMNIA": [
    22.0667,
    74.3
  ],
  "BAMOUR GAON": [
    23.2167,
    79.05
  ],
  "BAMRA": [
    22.2167,
    84.0667
  ],
  "BAMSIN": [
    26.5667,
    83.0667
  ],
  "BAMUNIGAON": [
    26.4667,
    93.1667
  ],
  "BAMUR": [
    23.7333,
    85.8667
  ],
  "BANAGALAPALL": [
    18.7667,
    83.5333
  ],
  "BANAHATTI BUS STAND": [
    16.5667,
    75.95
  ],
  "BANAHI": [
    27.0667,
    84.15
  ],
  "BANAPURA": [
    22.6333,
    75.95
  ],
  "BANAR": [
    25.2833,
    73.3167
  ],
  "BANARHAT": [
    26.8833,
    88.0667
  ],
  "BANAS": [
    25.2667,
    73.3167
  ],
  "BANASANDRA": [
    12.9667,
    77.7
  ],
  "BANASANKARI": [
    12.9433,
    77.5633
  ],
  "BANASTHALI N": [
    27.3833,
    75.0667
  ],
  "BANASWADI": [
    12.9833,
    77.65
  ],
  "BANAVAR": [
    12.4333,
    75.0333
  ],
  "BANBIHARI -": [
    23.2333,
    87.0667
  ],
  "BANCHARI": [
    24.7,
    79.4
  ],
  "BAND HAMIRPU": [
    24.9667,
    79.6333
  ],
  "BANDA JN": [
    25.4667,
    80.3333
  ],
  "BANDAKPUR": [
    24.05,
    81.45
  ],
  "BANDANWARA": [
    25.0667,
    76.7333
  ],
  "BANDAR PH": [
    17.3667,
    78.4667
  ],
  "BANDARKHAL": [
    24.7833,
    79.6333
  ],
  "BANDARUPALLE": [
    16.4333,
    80.0667
  ],
  "BANDEL JN": [
    22.9433,
    88.3833
  ],
  "BANDEL JN.": [
    22.9447,
    88.4447
  ],
  "BANDEL JN.': [22.9433, 88.3833],\n   \"BANDIKUI JN.": [
    27.0563,
    76.5719
  ],
  "BANDH BARETH": [
    25.0667,
    76.7333
  ],
  "BANDHUA": [
    24.7833,
    79.6333
  ],
  "BANDHUA KALA": [
    25.0667,
    76.7333
  ],
  "BANDIKUI JN": [
    27.0667,
    76.5667
  ],
  "BANDIKUI JN.": [
    27.4444,
    76.4444
  ],
  "BANDNATH": [
    25.0667,
    76.7333
  ],
  "BANDRA": [
    19.05,
    72.8333
  ],
  "BANDRA TERMI": [
    19.05,
    72.8333
  ],
  "BANESWAR": [
    26.0667,
    91.6333
  ],
  "BANGA": [
    31.6667,
    75.9833
  ],
  "BANGALBAREE": [
    25.3667,
    87.1833
  ],
  "BANGALORE AIRPORT": [
    13.1667,
    77.6333
  ],
  "BANGALORE BUS STAND": [
    12.9667,
    77.5667
  ],
  "BANGALORE CA": [
    12.9833,
    77.5833
  ],
  "BANGALORE EA": [
    12.9833,
    77.65
  ],
  "BANGALORE INTL AIRPORT BUS STAND": [
    13.1667,
    77.6333
  ],
  "BANGAON JN": [
    23.0667,
    88.8333
  ],
  "BANGAON JN.": [
    23.0456,
    88.8383
  ],
  "BANGARI": [
    16.2167,
    80.4667
  ],
  "BANGARMAU": [
    26.9,
    80.2167
  ],
  "BANGARPET JN": [
    12.9667,
    78.2
  ],
  "BANGI NIHAL": [
    29.3833,
    75.0667
  ],
  "BANGRIPOSI": [
    22.4333,
    86.5333
  ],
  "BANGROD": [
    24.6333,
    75.8667
  ],
  "BANGURGRAM H": [
    22.9667,
    88.3667
  ],
  "BANGURKELA": [
    22.9667,
    86.4667
  ],
  "BANI": [
    32.6167,
    75.35
  ],
  "BANI BIHAR": [
    25.3667,
    85.3667
  ],
  "BANIHAL": [
    33.4333,
    75.2
  ],
  "BANIYA SANDA": [
    24.7833,
    71.7833
  ],
  "BANKA": [
    24.8833,
    86.9167
  ],
  "BANKA GHAT": [
    25.2667,
    86.9
  ],
  "BANKAPASI": [
    23.7833,
    84.5667
  ],
  "BANKATA": [
    25.3667,
    84.5
  ],
  "BANKHEDI": [
    22.6333,
    78.35
  ],
  "BANKIMNAGAR": [
    23.55,
    87.0667
  ],
  "BANKODA": [
    21.85,
    80.4
  ],
  "BANKRA NAYAB": [
    24.6167,
    72.6167
  ],
  "BANKURA": [
    23.2333,
    86.95
  ],
  "BANMANKHI JN": [
    26.9,
    87.6333
  ],
  "BANMORE": [
    26.2833,
    78.0667
  ],
  "BANNADKA BELVAI BUS STAND": [
    13.0333,
    75.0333
  ],
  "BANNI MAHAMM": [
    24.1833,
    71.4667
  ],
  "BANNIKOPPA": [
    15.0167,
    75.7
  ],
  "BANO": [
    22.05,
    85.3
  ],
  "BANPAS": [
    29.7,
    79.6167
  ],
  "BANPUR": [
    20.0667,
    85.7833
  ],
  "BANSADHARA P": [
    18.7167,
    83.7833
  ],
  "BANSDIH ROAD": [
    25.8667,
    84.2333
  ],
  "BANSH BARIA": [
    23.2167,
    86.3667
  ],
  "BANSHLAI BRI": [
    24.6167,
    87.7833
  ],
  "BANSI PAHARP": [
    27.1833,
    81.0667
  ],
  "BANSINALA HA": [
    25.0833,
    85.45
  ],
  "BANSIPUR": [
    26.0667,
    85.2667
  ],
  "BANSKHO": [
    24.7833,
    85.4667
  ],
  "BANSPANI": [
    22.0667,
    86.0667
  ],
  "BANSTOLA P.H": [
    23.5333,
    85.3
  ],
  "BANTA RUGHNA": [
    26.7833,
    88.0667
  ],
  "BANTANAHAL": [
    14.9667,
    75.9667
  ],
  "BANTAWALA": [
    12.9333,
    74.8833
  ],
  "BANTHRA": [
    27.4667,
    77.6333
  ],
  "BANWALI": [
    29.45,
    75.0667
  ],
  "BAP": [
    27.3667,
    74.3667
  ],
  "BAPATIA": [
    22.2333,
    71.0667
  ],
  "BAPATLA BUS STAND": [
    15.9167,
    80.4667
  ],
  "BAPUDHAM MOT": [
    24.65,
    72.7833
  ],
  "BAR": [
    25.0667,
    82.0667
  ],
  "BAR LONGFER": [
    25.2333,
    92.9667
  ],
  "BARA": [
    25.1,
    85.6
  ],
  "BARA BANI": [
    24.7833,
    84.0167
  ],
  "BARA BANKI J": [
    27.0667,
    81.1833
  ],
  "BARA GUDHA": [
    24.7833,
    85.4667
  ],
  "BARA HAPJAN": [
    26.7833,
    88.0667
  ],
  "BARA JAMADA": [
    22.0667,
    85.4
  ],
  "BARA-GOPAL": [
    25.5667,
    84.7
  ],
  "BARABAMBO": [
    22.0667,
    86.0667
  ],
  "BARABAR HALT": [
    25.0667,
    85.0667
  ],
  "BARABHATI": [
    23.5333,
    85.3
  ],
  "BARABHUM": [
    23.2667,
    86.0667
  ],
  "BARACHAK JN.": [
    23.5333,
    86.85
  ],
  "BARADEV": [
    24.7833,
    79.5667
  ],
  "BARADWAR": [
    24.7833,
    81.7333
  ],
  "BARAGAON": [
    25.3667,
    85.4667
  ],
  "BARAHAT": [
    24.7833,
    88.0667
  ],
  "BARAHU": [
    24.7833,
    88.0667
  ],
  "BARAIGRAM JN": [
    24.7833,
    88.0667
  ],
  "BARAIPURA  H": [
    24.7833,
    88.0667
  ],
  "BARAKALAN": [
    24.7833,
    88.0667
  ],
  "BARAKAR": [
    23.7333,
    86.85
  ],
  "BARAL": [
    24.7833,
    88.0667
  ],
  "BARALA": [
    24.7833,
    88.0667
  ],
  "BARAMATI": [
    18.1667,
    74.5667
  ],
  "BARAMULLA": [
    34.2,
    74.35
  ],
  "BARAN": [
    25.1,
    76.5167
  ],
  "BARANAGAR RO": [
    22.65,
    88.3667
  ],
  "BARANG JN.": [
    20.4333,
    85.85
  ],
  "BARAPALASI": [
    24.7833,
    88.0667
  ],
  "BARARA": [
    30.0333,
    77.0333
  ],
  "BARARA BUZUR": [
    30.0333,
    77.0333
  ],
  "BARASAT JN.": [
    22.7167,
    88.45
  ],
  "BARAUNI FLAG": [
    25.45,
    85.9833
  ],
  "BARAUNI JN.": [
    25.45,
    85.9833
  ],
  "BARAUT": [
    29.6,
    77.25
  ],
  "BARAW MORE": [
    24.7833,
    88.0667
  ],
  "BARAWAHA": [
    24.7833,
    88.0667
  ],
  "BARAYLA CHAU": [
    24.7833,
    88.0667
  ],
  "BARBATPUR": [
    24.7833,
    88.0667
  ],
  "BARBIL": [
    22.0667,
    85.4
  ],
  "BARCHHI ROAD": [
    24.7833,
    88.0667
  ],
  "BARDA": [
    24.7833,
    88.0667
  ],
  "BARDDHAMAN J": [
    23.2833,
    88.2833
  ],
  "BARDDHAMAN JN": [
    23.2667,
    87.85
  ],
  "BARDDHAMAN JN.": [
    23.2667,
    87.85
  ],
  "BARDOLI": [
    21.1333,
    73.1167
  ],
  "BARDOLI BUS STAND": [
    21.1333,
    73.1167
  ],
  "BAREILLY BUS STAND": [
    28.35,
    79.4333
  ],
  "BAREILLY CAN": [
    28.35,
    79.4333
  ],
  "BAREILLY CIT": [
    28.3472,
    79.4464
  ],
  "BAREILLY JN": [
    28.3472,
    79.4464
  ],
  "BAREILLY JN.": [
    28.3472,
    79.4464
  ],
  "BAREJADI NAN": [
    22.7369,
    75.7414
  ],
  "BARELIPAR": [
    24.4939,
    79.9939
  ],
  "BARETA": [
    29.8953,
    75.1933
  ],
  "BARETH": [
    25.0953,
    79.0397
  ],
  "BARGACHIA": [
    22.4333,
    88.2333
  ],
  "BARGAON GUJA": [
    29.2333,
    79.6333
  ],
  "BARGARH": [
    21.3333,
    83.6167
  ],
  "BARGARH ROAD": [
    21.3333,
    83.6167
  ],
  "BARGAWAN": [
    25.5333,
    80.7167
  ],
  "BARGI": [
    22.9333,
    79.9333
  ],
  "BARGOLAI": [
    26.4833,
    90.7167
  ],
  "BARH": [
    25.4833,
    85.7167
  ],
  "BARHAJ BAZAR": [
    26.2833,
    83.5667
  ],
  "BARHAN JN.": [
    27.0167,
    78.0667
  ],
  "BARHARAGANJ": [
    26.2833,
    83.5667
  ],
  "BARHARWA JN.": [
    24.8833,
    87.6167
  ],
  "BARHI": [
    24.2833,
    85.4333
  ],
  "BARHIYA": [
    25.2833,
    86.4333
  ],
  "BARHNI": [
    27.05,
    83.7833
  ],
  "BARI": [
    25.9667,
    76.0333
  ],
  "BARI BRAHMAN": [
    32.7167,
    74.8667
  ],
  "BARIARPUR": [
    24.5333,
    87.45
  ],
  "BARIPADA PH": [
    21.95,
    86.6167
  ],
  "BARIPURA": [
    24.5333,
    87.45
  ],
  "BARITHEN GAR": [
    24.5333,
    87.45
  ],
  "BARIWALA": [
    30.1333,
    74.2333
  ],
  "BARKA HALT": [
    25.3667,
    85.3667
  ],
  "BARKAKANA": [
    23.6167,
    85.9667
  ],
  "BARKAKANA AV": [
    23.456,
    85.234
  ],
  "BARKAKANA JN.": [
    23.6167,
    85.2833
  ],
  "BARKHEDA": [
    23.1833,
    79.0833
  ],
  "BARKICHANPI": [
    24.1167,
    85.4667
  ],
  "BARKIPONA": [
    23.7833,
    85.3
  ],
  "BARKISALAIYA": [
    24.3667,
    79.3667
  ],
  "BARKUR": [
    13.4833,
    74.9667
  ],
  "BARKUR BUS STAND": [
    13.4833,
    74.9667
  ],
  "BARLAI": [
    22.9667,
    75.7833
  ],
  "BARLANGA": [
    20.7167,
    83.4833
  ],
  "BARMASIA": [
    25.9667,
    87.2333
  ],
  "BARMER": [
    25.75,
    71.3833
  ],
  "BARNAGAR": [
    23.0667,
    75.0667
  ],
  "BARNALA": [
    30.0333,
    75.55
  ],
  "BARODA BUS STAND": [
    22.3,
    73.2
  ],
  "BAROG": [
    31.0833,
    76.9333
  ],
  "BARPALI": [
    21.9,
    83.55
  ],
  "BARPATHAR": [
    26.3167,
    93.0667
  ],
  "BARPETA ROAD": [
    26.3167,
    91.0167
  ],
  "BARRA BAZAR": [
    22.5667,
    88.3667
  ],
  "BARRACKPORE": [
    22.7667,
    88.3667
  ],
  "BARRAJPUR": [
    22.7333,
    88.1333
  ],
  "BARSALI": [
    24.6333,
    92.7667
  ],
  "BARSATHI": [
    25.8667,
    85.7167
  ],
  "BARSHI": [
    18.2333,
    75.7
  ],
  "BARSHI BUS STAND": [
    18.2333,
    75.7
  ],
  "BARSI TAKLI": [
    19.7833,
    75.3833
  ],
  "BARSITAKLI": [
    19.9167,
    76.3667
  ],
  "BARSOI JN.": [
    25.6333,
    87.9167
  ],
  "BARSOLA": [
    28.8667,
    76.2333
  ],
  "BARSUAN": [
    23.0333,
    86.0667
  ],
  "BARTARA": [
    17.6833,
    76.85
  ],
  "BARTARA  HAL": [
    21.1333,
    78.9667
  ],
  "BARTARA HALT": [
    25.9667,
    87.2333
  ],
  "BARUA BAMUNG": [
    27.0167,
    94.9167
  ],
  "BARUA CHAK": [
    22.5333,
    88.3667
  ],
  "BARUA NAGAR": [
    24.8833,
    92.7833
  ],
  "BARUD": [
    21.7167,
    80.7833
  ],
  "BARUI PARA": [
    22.3667,
    88.35
  ],
  "BARUIPUR JN.": [
    22.3667,
    88.35
  ],
  "BARUNA": [
    24.7167,
    84.0167
  ],
  "BARUNDNI": [
    21.6333,
    80.6333
  ],
  "BARUVA": [
    18.85,
    84.5833
  ],
  "BARWA KALAN": [
    28.0667,
    77.0333
  ],
  "BARWA SAGAR": [
    25.3667,
    79.7
  ],
  "BARWADIH JN": [
    23.85,
    85.4667
  ],
  "BARWALA": [
    29.5667,
    75.7833
  ],
  "BARWALAROAD": [
    24.6,
    73.7167
  ],
  "BARWASNI HAL": [
    24.7,
    79.0167
  ],
  "BARYA RAM": [
    25.9667,
    83.5333
  ],
  "BARYAL HIMAC": [
    31.3167,
    76.9667
  ],
  "BASAI": [
    28.2333,
    77.4
  ],
  "BASAI DHANKO": [
    27.1833,
    77.9667
  ],
  "BASAMPALLE": [
    13.65,
    79.2833
  ],
  "BASANTAPUR": [
    29.2333,
    75.7833
  ],
  "BASAR": [
    27.9667,
    94.7
  ],
  "BASARI": [
    22.95,
    78.7833
  ],
  "BASAVAKALYAN BUS STAND": [
    17.8667,
    76.95
  ],
  "BASAVANA BAG": [
    17.4,
    78.4667
  ],
  "BASBARI": [
    26.2333,
    89.4667
  ],
  "BASERI": [
    24.6333,
    79.3
  ],
  "BASHARATGANJ": [
    26.6833,
    82.1
  ],
  "BASI KIRATPU": [
    29.7167,
    77.3
  ],
  "BASIN BRIDGE": [
    13.0833,
    80.2833
  ],
  "BASIRHAT": [
    22.6667,
    88.8667
  ],
  "BASKATWA BH": [
    25.3167,
    85.3167
  ],
  "BASMAT": [
    19.3167,
    76.9333
  ],
  "BASMAT BUS STAND": [
    19.2833,
    77.1667
  ],
  "BASNI": [
    26.2667,
    73.0167
  ],
  "BASSI": [
    26.8833,
    75.0333
  ],
  "BASSI BERISA": [
    26.8833,
    75.0333
  ],
  "BASSI PATHAN": [
    29.9667,
    77.2833
  ],
  "BASTA": [
    21.3667,
    86.7333
  ],
  "BASTI": [
    26.7833,
    82.7333
  ],
  "BASTOI (HALT": [
    25.9667,
    84.0667
  ],
  "BASUCHAK HAL": [
    25.5333,
    85.4667
  ],
  "BASUDEBPUR H": [
    20.7833,
    86.0667
  ],
  "BASUDEOPUR C": [
    20.7833,
    86.0667
  ],
  "BASUGAON": [
    26.45,
    90.5333
  ],
  "BASUKINATH": [
    24.3667,
    87.0667
  ],
  "BASULDANGA": [
    24.7833,
    87.7833
  ],
  "BASULYA SUTA": [
    22.3667,
    88.3667
  ],
  "BASWA": [
    27.2833,
    76.7667
  ],
  "BATADRAWA RO": [
    20.7833,
    86.0667
  ],
  "BATALA BUS STAND": [
    31.8167,
    75.2667
  ],
  "BATALA JN.": [
    31.8167,
    75.2667
  ],
  "BATALA SUGAR": [
    31.8167,
    75.2667
  ],
  "BATASI": [
    25.3667,
    85.2667
  ],
  "BATASPUR": [
    23.5333,
    87.0667
  ],
  "BATESAR": [
    29.2333,
    75.7
  ],
  "BATHINDA BUS STAND": [
    30.2167,
    74.95
  ],
  "BATHINDA CAN": [
    30.2167,
    74.95
  ],
  "BATHINDA JN": [
    30.2167,
    74.95
  ],
  "BATHNA KRITT": [
    25.9667,
    84.0667
  ],
  "BATHNAHA": [
    26.9,
    84.8667
  ],
  "BATHUA BAZAR": [
    25.9667,
    84.0667
  ],
  "BATLAGUNDU BUS STAND": [
    10.1667,
    77.75
  ],
  "BATTULAPURAM": [
    17.6833,
    78.5333
  ],
  "BATUVA. P.H.": [
    20.7833,
    86.0667
  ],
  "BAUDPUR": [
    22.9667,
    88.5333
  ],
  "BAURIA JN": [
    22.9667,
    88.2333
  ],
  "BAVLA": [
    22.8333,
    72.3667
  ],
  "BAWAL": [
    28.0667,
    76.5833
  ],
  "BAWANI KHERA": [
    28.9667,
    75.7833
  ],
  "BAWLI HALT": [
    24.6333,
    73.4667
  ],
  "BAYAD": [
    23.4667,
    73.4833
  ],
  "BAYANA": [
    26.9,
    77.2833
  ],
  "BAYTU": [
    26.0667,
    71.2333
  ],
  "BAYYAVARAM": [
    17.0667,
    81.5333
  ],
  "BAZARASU": [
    25.9667,
    83.5333
  ],
  "BAZARGHAT": [
    24.7,
    92.7833
  ],
  "BAZIDA JATAN": [
    29.6333,
    76.7833
  ],
  "BAZPUR": [
    29.1667,
    79.1333
  ],
  "BC ROAD BUS STAND": [
    12.8667,
    74.8833
  ],
  "BCROAD BUS STAND": [
    12.8667,
    74.8833
  ],
  "BEAS JN": [
    31.5333,
    75.7
  ],
  "BEAWAR": [
    26.1,
    74.3167
  ],
  "BEAWAR BUS STAND": [
    26.1,
    74.3167
  ],
  "BEAWER BUS STAND": [
    26.1,
    74.3167
  ],
  "BEBEJIA": [
    26.4333,
    93.6167
  ],
  "BECHRAJI": [
    23.9667,
    72.9667
  ],
  "BEDETTI": [
    10.2333,
    78.8167
  ],
  "BEDHAM": [
    29.45,
    79.0667
  ],
  "BEGAMPET": [
    17.4333,
    78.45
  ],
  "BEGAMPUR": [
    32.9833,
    74.7667
  ],
  "BEGDAEWAI": [
    23.7833,
    86.3167
  ],
  "BEGU SARAI": [
    25.7,
    86.0333
  ],
  "BEGUNIA": [
    20.3667,
    85.5333
  ],
  "BEGUNKODAR": [
    23.7833,
    85.4333
  ],
  "BEHAJ": [
    26.7833,
    80.7833
  ],
  "BEHTA HAZIPU": [
    29.2333,
    77.6333
  ],
  "BEHTAGOKAL": [
    25.9667,
    79.8
  ],
  "BEHULA": [
    23.7833,
    86.3167
  ],
  "BEJAI BUS STAND": [
    12.8593,
    74.8433
  ],
  "BEJNAL": [
    23.2833,
    71.5333
  ],
  "BELA": [
    25.7833,
    84.0333
  ],
  "BELA NAGAR": [
    24.9667,
    85.0333
  ],
  "BELA TAL": [
    27.0667,
    79.0667
  ],
  "BELAGULA": [
    17.6167,
    77.9
  ],
  "BELAKOBA": [
    23.7064,
    87.1919
  ],
  "BELANDUR ROA": [
    12.9143,
    77.6864
  ],
  "BELANKI": [
    16.4939,
    74.9333
  ],
  "BELAPUR": [
    19.0733,
    73.0114
  ],
  "BELAPUR C.B.": [
    19.0733,
    73.0114
  ],
  "BELASAR  HAL": [
    13.0608,
    77.5558
  ],
  "BELBONI": [
    22.35,
    87.7
  ],
  "BELBONI PH": [
    17.6333,
    74.9833
  ],
  "BELDA": [
    22.0833,
    87.3167
  ],
  "BELDANGA": [
    23.9333,
    88.2333
  ],
  "BELERHAT": [
    22.9667,
    88.5333
  ],
  "BELGAHNA": [
    22.7167,
    82.6333
  ],
  "BELGAUM": [
    15.8667,
    74.5
  ],
  "BELGAUM BUS STAND": [
    15.8527,
    74.5053
  ],
  "BELGHARIA": [
    22.7167,
    88.4
  ],
  "BELHA": [
    21.7167,
    81.0667
  ],
  "BELIAGHATA R": [
    22.5667,
    88.3833
  ],
  "BELIATOR PH": [
    23.6333,
    86.7833
  ],
  "BELKHEDA": [
    21.7167,
    76.3167
  ],
  "BELLAM KONDA": [
    17.45,
    78.9667
  ],
  "BELLAMPALLI": [
    18.7833,
    79.5333
  ],
  "BELLARY BUS STAND": [
    15.1399,
    76.9203
  ],
  "BELLARY JN.": [
    15.1333,
    76.9167
  ],
  "BELLARYCANTT": [
    15.1333,
    76.9167
  ],
  "BELMAN BUS STAND": [
    13.1333,
    74.8667
  ],
  "BELMURI": [
    22.95,
    88.2167
  ],
  "BELPAHAR": [
    21.9667,
    83.5333
  ],
  "BELRAYAN": [
    25.4333,
    83.5667
  ],
  "BELSIRI": [
    24.6333,
    92.7833
  ],
  "BELSONDA": [
    16.0667,
    74.0667
  ],
  "BELTHANGADY BUS STAND": [
    12.9833,
    75.2667
  ],
  "BELTHARA ROA": [
    26.3167,
    83.8667
  ],
  "BELUR": [
    22.7167,
    88.0667
  ],
  "BELUR BUS STAND": [
    13.1617,
    75.9714
  ],
  "BELURMATH": [
    23.4167,
    86.2167
  ],
  "BELVAI BUS STAND": [
    12.9833,
    75.2667
  ],
  "BELVANDI": [
    19.0333,
    73.5333
  ],
  "BEML NAGAR": [
    15.4333,
    75.1333
  ],
  "BENAL": [
    24.9,
    76.0667
  ],
  "BENAL H": [
    21.1933,
    75.7833
  ],
  "BENAPUR": [
    22.0667,
    87.75
  ],
  "BENDI": [
    22.9667,
    87.8667
  ],
  "BENIGANJ": [
    25.9667,
    84.3167
  ],
  "BENIPATTI": [
    26.8,
    85.5167
  ],
  "BENIPATTI PI": [
    22.2333,
    83.4667
  ],
  "BENIPURGRAM": [
    25.4,
    87.2667
  ],
  "BENISAR": [
    29.3667,
    75.0667
  ],
  "BENODA": [
    23.4,
    86.3667
  ],
  "BENOY BADAL": [
    22.5667,
    88.3667
  ],
  "BEOHARI": [
    24.05,
    82.5833
  ],
  "BERAWANYA": [
    25.9667,
    85.4
  ],
  "BERCHHA": [
    23.45,
    75.6167
  ],
  "BERHAMPORE C": [
    24.9333,
    88.2333
  ],
  "BERHAMPORE COURT": [
    24.1,
    88.25
  ],
  "BERHAMPUR": [
    19.3167,
    84.7833
  ],
  "BERIA DAULAT": [
    25.9667,
    84.3167
  ],
  "BERMO": [
    23.7333,
    85.9667
  ],
  "BERO": [
    24.0667,
    84.05
  ],
  "BERORE": [
    31.0667,
    76.0333
  ],
  "BERUGRAM": [
    22.9667,
    88.3667
  ],
  "BES": [
    25.9667,
    85.4
  ],
  "BESROLI": [
    28.1833,
    76.6167
  ],
  "BETAMCHERLA": [
    15.7167,
    78.1667
  ],
  "BETAWAD": [
    21.8667,
    74.5667
  ],
  "BETGARA": [
    23.6167,
    87.2667
  ],
  "BETHAMPURDI": [
    19.9167,
    76.3667
  ],
  "BETHERIA GHO": [
    22.4333,
    87.7833
  ],
  "BETHUADAHARI": [
    23.6333,
    88.3833
  ],
  "BETNOTI PH": [
    21.7833,
    86.85
  ],
  "BETTADANAGEN": [
    14.6333,
    75.7333
  ],
  "BETTAHALASUR": [
    13.3333,
    77.4667
  ],
  "BETTIAH": [
    26.8,
    84.5167
  ],
  "BETUL": [
    21.9167,
    77.9
  ],
  "BETUR PH": [
    23.2333,
    88.5333
  ],
  "BEVINAHALU": [
    14.4333,
    75.2667
  ],
  "BEWAR BHOJAN": [
    27.6167,
    77.6833
  ],
  "BHABHAR": [
    24.0333,
    72.15
  ],
  "BHABTA": [
    24.6333,
    72.7667
  ],
  "BHABUA ROAD": [
    24.7833,
    83.6
  ],
  "BHACHAU": [
    23.2833,
    70.35
  ],
  "BHACHAU BUS STAND": [
    23.2833,
    70.35
  ],
  "BHACHHBAR": [
    25.05,
    85.3667
  ],
  "BHADAIYAN": [
    26.7833,
    83.3667
  ],
  "BHADAN": [
    25.6833,
    83.55
  ],
  "BHADANPUR": [
    29.2333,
    76.95
  ],
  "BHADAURA": [
    25.9667,
    83.5667
  ],
  "BHADBHUNJA": [
    22.9667,
    71.4667
  ],
  "BHADER": [
    22.3667,
    71.7
  ],
  "BHADLI": [
    21.95,
    71.3
  ],
  "BHADOHI": [
    25.4,
    82.5667
  ],
  "BHADRACHALAM": [
    17.6667,
    80.8833
  ],
  "BHADRACHALAM BUS STAND": [
    17.6667,
    80.8833
  ],
  "BHADRAKH": [
    21.05,
    86.45
  ],
  "BHADRAULI": [
    29.5333,
    77.0667
  ],
  "BHADRAVATI": [
    17.6333,
    75.7167
  ],
  "BHADRESHWAR": [
    22.9667,
    69.9
  ],
  "BHADRI": [
    27.6,
    77.6167
  ],
  "BHADROLI HAL": [
    19.6333,
    72.7667
  ],
  "BHADUTOLA PH": [
    23.6167,
    86.3667
  ],
  "BHADWA PARA": [
    24.6167,
    92.7833
  ],
  "BHAGA JN": [
    24.05,
    87.85
  ],
  "BHAGALPUR": [
    25.25,
    86.9667
  ],
  "BHAGAT-KI-KO": [
    29.2333,
    75.0667
  ],
  "BHAGEGA": [
    29.5333,
    74.8667
  ],
  "BHAGIRATHPUR": [
    25.9667,
    83.9667
  ],
  "BHAGSAR": [
    31.0667,
    75.7833
  ],
  "BHAGTANWALA": [
    31.45,
    75.3667
  ],
  "BHAGUAPAL": [
    20.7333,
    76.9333
  ],
  "BHAGWANGOLA": [
    24.45,
    88.2667
  ],
  "BHAGWANPUR": [
    29.2333,
    75.0667
  ],
  "BHAGWANPUR D": [
    25.9667,
    83.9667
  ],
  "BHAGWANSAR": [
    32.7333,
    74.85
  ],
  "BHAINA H": [
    28.0667,
    76.6167
  ],
  "BHAINI KHURD": [
    30.2333,
    76.35
  ],
  "BHAINSA": [
    19.1,
    77.95
  ],
  "BHAIRABI": [
    20.35,
    85.85
  ],
  "BHAIRANAYAKA": [
    17.4333,
    76.9333
  ],
  "BHAIRONGARH": [
    24.5667,
    79.3
  ],
  "BHAIRONPUR": [
    25.4667,
    79.5333
  ],
  "BHAJERA": [
    21.9667,
    74.7667
  ],
  "BHAKARAPET": [
    11.6333,
    77.7333
  ],
  "BHAKRAULI": [
    27.9,
    77.6333
  ],
  "BHAKTINAGAR": [
    26.7,
    88.35
  ],
  "BHALEJ": [
    22.7,
    72.9667
  ],
  "BHALKI": [
    17.95,
    76.9667
  ],
  "BHALOJALA  H": [
    23.2333,
    79.9
  ],
  "BHALUA": [
    25.9667,
    84.05
  ],
  "BHALUI": [
    25.9667,
    86.05
  ],
  "BHALUKA ROAD": [
    26.4,
    90.4667
  ],
  "BHALUKMARA": [
    26.6167,
    92.6333
  ],
  "BHALUKPONG": [
    27.0167,
    92.6333
  ],
  "BHALULATA": [
    20.6167,
    85.8667
  ],
  "BHALUMASKA": [
    24.1833,
    72.2333
  ],
  "BHALWANI": [
    22.9667,
    72.4667
  ],
  "BHAMBHEWA": [
    29.2333,
    76.9667
  ],
  "BHAN KARI": [
    24.7167,
    79.0667
  ],
  "BHANAPUR": [
    24.5667,
    79.0667
  ],
  "BHANAUR": [
    31.0667,
    76.0667
  ],
  "BHANDAI": [
    26.9333,
    78.0667
  ],
  "BHANDAK": [
    20.9667,
    79.0667
  ],
  "BHANDARA BUS STAND": [
    21.1667,
    79.65
  ],
  "BHANDARA RD": [
    21.1667,
    79.0667
  ],
  "BHANDARIDAH": [
    23.9667,
    82.7833
  ],
  "BHANDARTIKUR": [
    23.9667,
    85.3
  ],
  "BHANDEWADI H": [
    18.0333,
    73.8667
  ],
  "BHANDU MOTI": [
    23.5333,
    70.7
  ],
  "BHANDUP": [
    19.1667,
    72.9333
  ],
  "BHANGA": [
    24.7833,
    92.7833
  ],
  "BHANGALA": [
    32.0333,
    74.8667
  ],
  "BHANJPUR": [
    20.5333,
    85.0667
  ],
  "BHANKALA": [
    29.45,
    79.6333
  ],
  "BHANOHAD PUN": [
    20.9667,
    79.3667
  ],
  "BHANSI": [
    21.9667,
    79.4667
  ],
  "BHANVAD": [
    21.9167,
    69.7833
  ],
  "BHANWAR TONK": [
    24.7333,
    76.0667
  ],
  "BHARAPAR BUS STAND": [
    24.5833,
    73.4667
  ],
  "BHARAT KHAND": [
    25.9667,
    84.4
  ],
  "BHARAT KUP": [
    24.6167,
    84.0167
  ],
  "BHARATGARH": [
    30.7167,
    76.2333
  ],
  "BHARATKUND": [
    25.3667,
    83.2167
  ],
  "BHARATNAGAR": [
    13.0667,
    80.2333
  ],
  "BHARATPUR JN": [
    27.2167,
    77.4833
  ],
  "BHARATWADA": [
    20.9667,
    79.35
  ],
  "BHARMAR": [
    32.35,
    75.9667
  ],
  "BHAROLI": [
    31.2333,
    76.3667
  ],
  "BHARSENDI": [
    24.6333,
    79.4667
  ],
  "BHARTHANA": [
    26.1667,
    79.5667
  ],
  "BHARUCH BUS STAND": [
    21.7,
    72.9667
  ],
  "BHARUCH JN.": [
    21.7167,
    72.9667
  ],
  "BHARUR HALT": [
    34.0833,
    74.2333
  ],
  "BHARWA-SUMER": [
    25.9667,
    83.5667
  ],
  "BHARWARI": [
    25.55,
    81.4667
  ],
  "BHASILA": [
    29.2333,
    76.0333
  ],
  "BHATAPARA": [
    21.7167,
    83.5333
  ],
  "BHATAR": [
    22.9667,
    72.8667
  ],
  "BHATASA (HAL": [
    19.0667,
    74.4667
  ],
  "BHATEL": [
    23.6333,
    68.6333
  ],
  "BHATIA": [
    23.7833,
    68.6333
  ],
  "BHATIEL": [
    24.1833,
    69.0333
  ],
  "BHATISUDA": [
    22.9667,
    72.8667
  ],
  "BHATKAL": [
    14.0333,
    74.5667
  ],
  "BHATKAL BUS STAND": [
    14.0167,
    74.5667
  ],
  "BHATNI JN.": [
    26.2167,
    84.4333
  ],
  "BHATPAR RANI": [
    26.5667,
    83.8667
  ],
  "BHATPURA": [
    27.1833,
    77.9333
  ],
  "BHATTIAN": [
    30.7167,
    75.2667
  ],
  "BHATTIPROLU": [
    16.0833,
    80.7833
  ],
  "BHATTU": [
    29.2333,
    75.0333
  ],
  "BHAUPUR": [
    25.95,
    83.5667
  ],
  "BHAVANI BUS STAND": [
    11.45,
    77.6833
  ],
  "BHAVANI NAGA": [
    11.45,
    77.6833
  ],
  "BHAVDHARI": [
    19.0667,
    74.4667
  ],
  "BHAVNAGAR BUS STAND": [
    21.7667,
    72.15
  ],
  "BHAVNAGAR PA": [
    21.7667,
    72.1333
  ],
  "BHAVNAGAR TE": [
    21.7667,
    72.1333
  ],
  "BHAWANI MAND": [
    25.9667,
    78.7833
  ],
  "BHAWANIPATNA": [
    19.9167,
    83.1667
  ],
  "BHAWANIPUR B": [
    23.2333,
    86.3167
  ],
  "BHAWANIPUR K": [
    22.5572,
    88.3639
  ],
  "BHAWI": [
    24.6032,
    72.7742
  ],
  "BHAYANDAR": [
    19.2953,
    72.8453
  ],
  "BHAYAVADAR": [
    21.7733,
    70.2333
  ],
  "BHEDIA": [
    23.5333,
    86.85
  ],
  "BHEDUASOL": [
    23.3667,
    86.3667
  ],
  "BHEEMPURA": [
    25.1333,
    75.8667
  ],
  "BHEERPUR": [
    25.45,
    79.5667
  ],
  "BHEJA": [
    29.2333,
    79.6333
  ],
  "BHENSWADI": [
    19.1,
    76.05
  ],
  "BHENSWSADI": [
    24.0667,
    72.2333
  ],
  "BHERAGHAT": [
    22.9667,
    78.6333
  ],
  "BHESLANA": [
    26.2667,
    70.9667
  ],
  "BHESTAN": [
    20.2667,
    72.8667
  ],
  "BHETAGURI": [
    26.7167,
    94.2
  ],
  "BHETASI": [
    22.7167,
    72.4333
  ],
  "BHIGVAN": [
    17.0667,
    74.4333
  ],
  "BHIKAMKOR": [
    25.9667,
    79.2
  ],
  "BHIKNUR": [
    18.7667,
    76.3
  ],
  "BHILAD": [
    20.9667,
    72.95
  ],
  "BHILAI": [
    21.2167,
    81.3667
  ],
  "BHILAI BUS STAND": [
    21.2167,
    81.3667
  ],
  "BHILAI POWER": [
    21.1833,
    81.3667
  ],
  "BHILAINAGAR": [
    21.2167,
    81.3833
  ],
  "BHILAVDI": [
    17.5333,
    75.35
  ],
  "BHILDI JN": [
    23.4667,
    72.9667
  ],
  "BHILGAON": [
    27.4333,
    80.0667
  ],
  "BHILODA BUS STAND": [
    23.55,
    73.2167
  ],
  "BHILUPUR": [
    29.4,
    78.9
  ],
  "BHILWARA": [
    25.3,
    74.6333
  ],
  "BHILWARA BUS STAND": [
    25.35,
    74.6333
  ],
  "BHIM BUS STAND": [
    27.0167,
    76.9667
  ],
  "BHIMADOLE BUS STAND": [
    17.0667,
    81.2667
  ],
  "BHIMADOLU": [
    17.5667,
    81.7667
  ],
  "BHIMAL": [
    24.7,
    73.2167
  ],
  "BHIMANA": [
    25.85,
    72.2333
  ],
  "BHIMARLAI": [
    24.7833,
    72.2333
  ],
  "BHIMASAR": [
    23.9667,
    70.2333
  ],
  "BHIMAVARAM BUS STAND": [
    16.55,
    80.65
  ],
  "BHIMAVARAM J": [
    16.5333,
    81.5333
  ],
  "BHIMAVARAM T": [
    16.55,
    81.5167
  ],
  "BHIMGARA JN.": [
    23.7333,
    86.85
  ],
  "BHIMKHOJ": [
    21.65,
    82.6333
  ],
  "BHIMNATH": [
    21.6333,
    70.75
  ],
  "BHIMRANA": [
    24.7833,
    72.2333
  ],
  "BHIMSEN": [
    25.8833,
    81.5333
  ],
  "BHIND": [
    26.5667,
    78.7833
  ],
  "BHINWALIYA": [
    25.9667,
    76.05
  ],
  "BHIRA KHERI": [
    29.2333,
    75.9667
  ],
  "BHIRINGI": [
    19.05,
    72.85
  ],
  "BHISA HALT": [
    21.3667,
    79.9667
  ],
  "BHITAURA": [
    25.5333,
    83.05
  ],
  "BHITEGAON": [
    21.9667,
    80.8
  ],
  "BHITI": [
    25.6167,
    84.45
  ],
  "BHITONI": [
    22.5667,
    78.2333
  ],
  "BHIVPURI ROA": [
    19.2833,
    73.0667
  ],
  "BHIWANDI BUS STAND": [
    19.3,
    73.0667
  ],
  "BHIWANDI ROA": [
    19.3,
    73.05
  ],
  "BHIWANI CITY": [
    28.7833,
    75.5833
  ],
  "BHIWANI JN.": [
    28.7833,
    75.5833
  ],
  "BHIWAPUR": [
    21.0333,
    79.4833
  ],
  "BHLDI JN": [
    24.6333,
    71.6333
  ],
  "BHODWAL MAJR": [
    28.6833,
    77.3167
  ],
  "BHOGPUR": [
    31.55,
    75.6167
  ],
  "BHOGPUR SIRW": [
    30.9167,
    76.3667
  ],
  "BHOJIPURA JN": [
    27.5667,
    79.5
  ],
  "BHOJO": [
    23.9167,
    86.75
  ],
  "BHOJRAS": [
    24.3667,
    72.7667
  ],
  "BHOJUDIH JN.": [
    23.6333,
    86.45
  ],
  "BHOKAR": [
    20.0333,
    75.9667
  ],
  "BHOKE": [
    18.6333,
    73.4667
  ],
  "BHOLIDIH": [
    23.6333,
    85.65
  ],
  "BHONE": [
    19.0667,
    72.8667
  ],
  "BHONGAON": [
    26.2667,
    79.1833
  ],
  "BHONGIR": [
    17.5167,
    78.9
  ],
  "BHONRA": [
    24.7833,
    79.35
  ],
  "BHOPAL": [
    23.2667,
    77.4
  ],
  "BHOPAL AIRPORT": [
    23.2833,
    77.3333
  ],
  "BHOPAL BUS STAND": [
    23.25,
    77.4167
  ],
  "BHOPALKA": [
    25.0667,
    75.8667
  ],
  "BHOPATPUR": [
    29.7833,
    77.5667
  ],
  "BHORAS BUDRU": [
    19.2,
    72.85
  ],
  "BHORTEX": [
    21.1833,
    74.7667
  ],
  "BHORTI": [
    20.4,
    76.3
  ],
  "BHOTEPATTI": [
    28.0667,
    79.5333
  ],
  "BHOWRA BH": [
    23.7833,
    86.45
  ],
  "BHOYANI": [
    21.7833,
    72.7833
  ],
  "BHRAMAVAR BUS STAND": [
    13.95,
    74.6167
  ],
  "BHUA": [
    25.0667,
    79.0667
  ],
  "BHUBANESWAR": [
    20.2667,
    85.8167
  ],
  "BHUBANESWAR AIRPORT": [
    20.25,
    85.8167
  ],
  "BHUBANESWAR BUS STAND": [
    20.2667,
    85.8333
  ],
  "BHUCHCHU": [
    30.9667,
    76.3167
  ],
  "BHUDA": [
    29.7833,
    77.5667
  ],
  "BHUDPUR": [
    25.3667,
    83.5667
  ],
  "BHUGAON": [
    23.7833,
    79.7
  ],
  "BHUJ BUS STAND": [
    23.25,
    69.6667
  ],
  "BHUJPAR BUS STAND": [
    23.2333,
    69.6833
  ],
  "BHUKARKA": [
    28.3,
    77.05
  ],
  "BHULANPUR F": [
    25.45,
    82.45
  ],
  "BHULI": [
    23.7833,
    86.4167
  ],
  "BHULON": [
    26.7833,
    80.85
  ],
  "BHUPADEOPUR": [
    22.9167,
    83.6333
  ],
  "BHUPAL SAGAR": [
    24.45,
    74.7167
  ],
  "BHUPIA MAU": [
    26.7833,
    81.05
  ],
  "BHURKUNDA": [
    23.5333,
    85.3167
  ],
  "BHUSANDPUR": [
    20.7833,
    86.45
  ],
  "BHUSAVAL JN": [
    21.0167,
    75.7833
  ],
  "BHUSAVAL JN.": [
    21.0167,
    75.7833
  ],
  "BHUSAWAL BUS STAND": [
    21.05,
    75.7833
  ],
  "BHUTESHWAR": [
    27.2172,
    77.6639
  ],
  "BHUTKIYA BHI": [
    24.6542,
    72.7742
  ],
  "BHUYAR": [
    20.7533,
    74.7033
  ],
  "BHYABLA": [
    23.2333,
    72.1833
  ],
  "BIBHUTI BHUS": [
    25.3667,
    85.5167
  ],
  "BIBINAGAR": [
    17.2667,
    78.5667
  ],
  "BICHIA": [
    24.6333,
    79.3667
  ],
  "BICHPURI": [
    26.2833,
    79.0667
  ],
  "BIDADA BUS STAND": [
    24.9553,
    70.8833
  ],
  "BIDADI": [
    12.7833,
    77.3667
  ],
  "BIDANPUR": [
    25.9667,
    84.3667
  ],
  "BIDAR": [
    17.9167,
    77.5167
  ],
  "BIDAR BUS STAND": [
    17.9203,
    77.5186
  ],
  "BIDHANNAGAR": [
    22.6167,
    88.4167
  ],
  "BIDKALKATTE BUS STAND": [
    13.0014,
    74.7992
  ],
  "BIDYADABRI": [
    24.7,
    92.7667
  ],
  "BIDYADHARPUR": [
    25.9667,
    86.7833
  ],
  "BIGGA": [
    31.2167,
    76.5833
  ],
  "BIGGABAS RAM": [
    29.2333,
    75.7
  ],
  "BIGHAPUR": [
    26.35,
    80.7167
  ],
  "BIHAIROGANJ": [
    25.9667,
    84.3667
  ],
  "BIHAR SHARIF": [
    25.2,
    85.5167
  ],
  "BIHARA": [
    25.9667,
    86.7833
  ],
  "BIHAT HALT": [
    25.3667,
    86.45
  ],
  "BIHIYA": [
    25.5667,
    84.45
  ],
  "BIHTA": [
    25.5667,
    84.8667
  ],
  "BIJAINAGAR": [
    26.1,
    75.1667
  ],
  "BIJAIPUR ROA": [
    25.9667,
    83.5667
  ],
  "BIJAPUR BUS STAND": [
    16.8253,
    75.7073
  ],
  "BIJAPUR JN": [
    16.8333,
    75.7167
  ],
  "BIJAULI": [
    25.9667,
    83.7833
  ],
  "BIJAURIA": [
    26.6333,
    79.5
  ],
  "BIJBIARA": [
    24.6333,
    79.3667
  ],
  "BIJNI": [
    26.1667,
    91.5667
  ],
  "BIJNOR": [
    29.3733,
    78.1333
  ],
  "BIJOOR": [
    16.8167,
    75.6167
  ],
  "BIJOOR BUS STAND": [
    13.8853,
    74.6403
  ],
  "BIJORA": [
    21.1667,
    76.2333
  ],
  "BIJROTHA": [
    25.9667,
    78.1833
  ],
  "BIJULI HALT": [
    26.2667,
    92.7833
  ],
  "BIJURI": [
    22.9667,
    82.35
  ],
  "BIJWASAN": [
    28.6,
    77.05
  ],
  "BIKANER BUS STAND": [
    28.0239,
    73.3161
  ],
  "BIKANER JN.": [
    28.0167,
    73.3167
  ],
  "BIKKAVOLU": [
    16.0667,
    80.6167
  ],
  "BIKNAPH": [
    20.5333,
    85.0667
  ],
  "BIKRAM GANJ": [
    25.3667,
    84.3
  ],
  "BIKRAMPUR": [
    23.7167,
    87.4333
  ],
  "BIKRAMSHILA": [
    24.9833,
    87.0333
  ],
  "BILAGI BUS STAND": [
    16.3433,
    75.6233
  ],
  "BILARA": [
    26.1833,
    73.7
  ],
  "BILASPUR JN.": [
    22.0667,
    82.1667
  ],
  "BILASPUR ROA": [
    22.0667,
    82.1667
  ],
  "BILDI": [
    24.4667,
    79.0667
  ],
  "BILESHWAR": [
    21.55,
    73.9667
  ],
  "BILGA": [
    31.3333,
    75.6167
  ],
  "BILHAR GHAT": [
    25.3667,
    83.2667
  ],
  "BILHAUR": [
    27.7833,
    79.5167
  ],
  "BILIMORA JN.": [
    20.7667,
    73.0333
  ],
  "BILKHA": [
    22.2667,
    71.3333
  ],
  "BILKHA BUS STAND": [
    21.5333,
    73.0167
  ],
  "BILLI": [
    24.55,
    79.3167
  ],
  "BILOCHPURA (": [
    28.7333,
    79.1333
  ],
  "BILPUR": [
    29.7667,
    77.5333
  ],
  "BILWAI": [
    25.2667,
    81.8667
  ],
  "BIMALGARH JN": [
    22.3667,
    84.2333
  ],
  "BIMBARI": [
    23.7,
    86.85
  ],
  "BINA": [
    24.1833,
    78.2
  ],
  "BINAIKI": [
    25.0333,
    78.2
  ],
  "BINAUR": [
    26.2667,
    83.05
  ],
  "BINDADKATTI": [
    15.7167,
    74.65
  ],
  "BINDAURA": [
    29.7167,
    77.0667
  ],
  "BINDAYAKA": [
    25.9667,
    83.9667
  ],
  "BINDKI ROAD": [
    26.3,
    79.1833
  ],
  "BINDUBASINI": [
    26.7167,
    88.25
  ],
  "BINDUKURI": [
    26.7167,
    91.4333
  ],
  "BINJHOL": [
    24.7,
    72.7833
  ],
  "BINNAGURI": [
    26.7167,
    89.05
  ],
  "BIR": [
    31.95,
    76.0333
  ],
  "BIRA": [
    24.6333,
    92.7667
  ],
  "BIRADHWAL": [
    29.9667,
    77.0667
  ],
  "BIRAHALLI": [
    14.6333,
    75.7167
  ],
  "BIRAMBAD": [
    24.7,
    72.7833
  ],
  "BIRAMDIH": [
    23.7833,
    85.2833
  ],
  "BIRANG KHERA": [
    29.2333,
    75.7
  ],
  "BIRAPATTI": [
    26.7167,
    88.25
  ],
  "BIRARAJPUR": [
    22.2333,
    86.8667
  ],
  "BIRARI": [
    24.6333,
    92.7667
  ],
  "BIRATI": [
    22.6333,
    88.4333
  ],
  "BIRAUL": [
    26.2667,
    85.9667
  ],
  "BIRBANS": [
    24.7,
    72.7833
  ],
  "BIRLANAGAR": [
    25.3667,
    83.0167
  ],
  "BIRMITRAPUR": [
    22.7333,
    84.7833
  ],
  "BIRNAGAR": [
    23.6333,
    87.2167
  ],
  "BIROHE": [
    25.9667,
    83.9667
  ],
  "BIROLIYA": [
    25.3667,
    73.3167
  ],
  "BIRPUR": [
    25.9667,
    87.3167
  ],
  "BIRPURUSOTHA": [
    24.6333,
    92.7667
  ],
  "BIRSHIBPUR": [
    23.7333,
    86.8167
  ],
  "BIRSINGHPUR": [
    23.7333,
    86.8167
  ],
  "BIRSOAL": [
    24.1833,
    84.0167
  ],
  "BIRUR JN.": [
    13.9667,
    76.0667
  ],
  "BISALPUR": [
    27.7833,
    79.5333
  ],
  "BISANATTAM": [
    11.2333,
    77.0667
  ],
  "BISHALGARH": [
    23.7,
    91.2833
  ],
  "BISHANPUR HA": [
    25.3667,
    88.2333
  ],
  "BISHARPARA-K": [
    22.65,
    88.3667
  ],
  "BISHENGARH": [
    24.7833,
    79.3
  ],
  "BISHNATH GAN": [
    26.95,
    93.7333
  ],
  "BISHNUPUR": [
    23.0667,
    85.2667
  ],
  "BISHRAMGANJ": [
    24.6167,
    92.7667
  ],
  "BISHRAMPUR": [
    24.45,
    84.3667
  ],
  "BISLAWASKALA": [
    29.2333,
    79.4667
  ],
  "BISNUPRIYA H": [
    24.6167,
    92.7667
  ],
  "BISRA": [
    22.2333,
    85.45
  ],
  "BISSAM  CUTT": [
    19.3333,
    83.6333
  ],
  "BISSAU": [
    27.9667,
    75.0667
  ],
  "BISUGIR SHAR": [
    25.3667,
    90.7
  ],
  "BISWA BRIDGE": [
    26.7833,
    80.8667
  ],
  "BISWAN": [
    27.5,
    80.35
  ],
  "BITHAULI F": [
    25.95,
    80.5333
  ],
  "BITRAGUNTA": [
    15.0667,
    79.5667
  ],
  "BITROI": [
    21.9,
    82.6333
  ],
  "BIWAI": [
    26.2833,
    76.0333
  ],
  "BIYAVRA RAJG": [
    24.9333,
    76.1667
  ],
  "BLGANUR": [
    16.1,
    80.6333
  ],
  "BLOCK HUT 'C": [
    10.2333,
    78.05
  ],
  "BLOCK HUT B": [
    23.6167,
    86.3167
  ],
  "BLOCK HUT(A)": [
    28.6439,
    77.3739
  ],
  "BMVR": [
    25.3232,
    85.2871
  ],
  "BMY A CABIN": [
    23.695,
    86.37
  ],
  "BMY C CABIN": [
    23.695,
    86.37
  ],
  "BMY D CABIN": [
    23.695,
    86.37
  ],
  "BMY G CABIN": [
    23.695,
    86.37
  ],
  "BMY H CABIN": [
    23.695,
    86.37
  ],
  "BOBAS": [
    25.3232,
    85.2871
  ],
  "BOBBILI JN.": [
    18.5733,
    83.3553
  ],
  "BOCHASAN JN.": [
    23.4833,
    72.3833
  ],
  "BODARWAR": [
    24.9667,
    76.5667
  ],
  "BODDAVARA": [
    16.4667,
    80.65
  ],
  "BODELI": [
    22.35,
    73.2167
  ],
  "BODHADI BUJR": [
    21.15,
    78.95
  ],
  "BODHAN": [
    18.0667,
    77.9
  ],
  "BODWAD": [
    20.95,
    76.9167
  ],
  "BOGINADI": [
    25.3232,
    85.2871
  ],
  "BOGOLU": [
    22.2667,
    71.7833
  ],
  "BOGRI ROAD": [
    22.2667,
    71.7833
  ],
  "BOHANI": [
    21.9333,
    85.4667
  ],
  "BOINDA": [
    20.7833,
    84.5333
  ],
  "BOISAR": [
    19.8,
    72.7667
  ],
  "BOJAWAS HALT": [
    28.0667,
    75.4667
  ],
  "BOKAJAN": [
    25.9667,
    93.7667
  ],
  "BOKARO STEEL": [
    23.7833,
    86.15
  ],
  "BOKARO THERM": [
    23.7833,
    86.15
  ],
  "BOKO": [
    25.95,
    91.2667
  ],
  "BOLAGARH ROA": [
    20.3167,
    85.5167
  ],
  "BOLAGARH TOW": [
    20.3333,
    85.5333
  ],
  "BOLAI": [
    22.2667,
    71.7833
  ],
  "BOLARUM": [
    17.45,
    78.5333
  ],
  "BOLARUM BAZA": [
    17.4462,
    78.5369
  ],
  "BOLDA": [
    23.7833,
    87.1667
  ],
  "BOLINNA DOAB": [
    32.4333,
    75.4667
  ],
  "BOLPUR": [
    23.6667,
    87.7167
  ],
  "BOLSA": [
    24.7833,
    92.7833
  ],
  "BOLWAD": [
    18.0667,
    75.9667
  ],
  "BOMADRA": [
    17.5333,
    78.3667
  ],
  "BOMMAGUNDANA": [
    15.0667,
    77.0667
  ],
  "BOMMASAMUDRA": [
    14.7667,
    76.9167
  ],
  "BOMMIDI": [
    11.7833,
    77.7667
  ],
  "BONA KALU": [
    17.0667,
    78.4667
  ],
  "BONDAMUNDA J": [
    22.2333,
    84.9
  ],
  "BONGAIGAON": [
    26.4667,
    90.5667
  ],
  "BONIDANGA": [
    24.7833,
    92.7833
  ],
  "BORABANDA": [
    17.4333,
    78.4333
  ],
  "BORADIGHI": [
    26.7,
    88.0667
  ],
  "BORAKI HALT": [
    25.4,
    87.6167
  ],
  "BORAWAR": [
    26.3667,
    73.0333
  ],
  "BORDBI ROAD": [
    20.4667,
    72.95
  ],
  "BORDHAI": [
    25.7833,
    93.1667
  ],
  "BORDI": [
    20.4333,
    72.95
  ],
  "BORDI ROAD": [
    20.4667,
    72.95
  ],
  "BORDOLANI": [
    27.2167,
    94.7
  ],
  "BORDUBI ROAD": [
    27.0333,
    95.4667
  ],
  "BORGAON": [
    21.0667,
    79.4667
  ],
  "BORHAT": [
    27.0667,
    95.2333
  ],
  "BORIBIAL": [
    19.6167,
    75.7
  ],
  "BORIDAND": [
    23.7833,
    84.95
  ],
  "BORIDRA": [
    24.7833,
    92.7833
  ],
  "BORIVLI": [
    19.2333,
    72.85
  ],
  "BORKHEDI": [
    21.15,
    79.3
  ],
  "BOROTI": [
    18.0833,
    75.9667
  ],
  "BORRAGUHALU": [
    12.9833,
    77.4667
  ],
  "BORSAD": [
    22.5333,
    72.9
  ],
  "BORTALAO": [
    24.5333,
    92.8667
  ],
  "BORVIHIR": [
    19.7167,
    74.5333
  ],
  "BOTAD": [
    22.1667,
    71.6667
  ],
  "BOTAD JN (MG": [
    22.1667,
    71.6667
  ],
  "BOTAD JN (MG)": [
    22.1667,
    71.6667
  ],
  "BOWAICHANDI": [
    23.0333,
    88.4
  ],
  "BOXIRHAT": [
    22.5333,
    88.4333
  ],
  "BRACE BRIDGE": [
    13.0833,
    80.2667
  ],
  "BRAHMAJAN": [
    20.55,
    70.9667
  ],
  "BRAHMANA GUD": [
    17.5667,
    78.3667
  ],
  "BRAHMANAGUDEM BUS STAND": [
    17.0667,
    80.8667
  ],
  "BRAHMANI": [
    22.9667,
    85.45
  ],
  "BRAHMANPALLI": [
    18.7667,
    79.5333
  ],
  "BRAHMAVARA BUS STAND": [
    13.4453,
    74.7333
  ],
  "BRAJARAJNAGA": [
    21.6333,
    83.3667
  ],
  "BRAMHPURI": [
    20.3667,
    80.0667
  ],
  "BRAR SQUARE": [
    28.6333,
    77.2167
  ],
  "BRIJ KISHOR": [
    25.3167,
    83.5667
  ],
  "BRIJ NAGAR": [
    26.3167,
    78.1333
  ],
  "BRIJMANGANJ": [
    25.5667,
    84.4
  ],
  "BRINDABANPUR": [
    23.6333,
    86.3
  ],
  "BRUNDAMAL": [
    20.6333,
    86.3
  ],
  "BUDA BHARTHA": [
    20.6333,
    80.6333
  ],
  "BUDALUR": [
    10.4667,
    79.3667
  ],
  "BUDDIREDDIPP": [
    14.4667,
    78.4667
  ],
  "BUDGAM": [
    34.0167,
    74.7333
  ],
  "BUDGE BUDGE": [
    22.3667,
    88.1667
  ],
  "BUDHA KHERA": [
    29.2333,
    75.7
  ],
  "BUDHA PUSHKA": [
    31.6333,
    75.8667
  ],
  "BUDHI": [
    31.2333,
    76.3667
  ],
  "BUDHLADA": [
    29.9333,
    75.45
  ],
  "BUDHMA": [
    25.4333,
    81.6167
  ],
  "BUDHSINGHWAL": [
    31.0667,
    75.3667
  ],
  "BUDNI": [
    23.0667,
    78.1833
  ],
  "BUDVEL": [
    17.35,
    78.5333
  ],
  "BUGGANAPALLI": [
    15.4667,
    78.0667
  ],
  "BUGIA": [
    23.5333,
    86.3667
  ],
  "BUGLANWALI": [
    29.9667,
    74.3667
  ],
  "BULANDSHAHR": [
    28.4,
    77.85
  ],
  "BULBULCHANDI": [
    24.6333,
    84.0167
  ],
  "BULDHANA BUS STAND": [
    20.5333,
    76.1667
  ],
  "BULLUANA": [
    30.2667,
    74.7667
  ],
  "BUNDI": [
    25.4333,
    75.6333
  ],
  "BUNDI BUS STAND": [
    25.4333,
    75.65
  ],
  "BUNDKI": [
    26.95,
    79.7
  ],
  "BUNIYADPUR": [
    24.7,
    88.0667
  ],
  "BURAMARA": [
    24.6167,
    87.95
  ],
  "BURGULA HALT": [
    16.5667,
    80.05
  ],
  "BURHA PANKA": [
    24.7833,
    84.2333
  ],
  "BURHANPUR": [
    21.3,
    76.2333
  ],
  "BURHAR": [
    24.2667,
    81.3667
  ],
  "BURHPURA": [
    21.3167,
    76.2333
  ],
  "BURHWAL JN.": [
    27.0167,
    80.85
  ],
  "BURMI  HALT": [
    25.7833,
    86.7833
  ],
  "BURNPUR": [
    23.6833,
    86.9667
  ],
  "BUTANA HALT": [
    29.0667,
    76.9
  ],
  "BUTARI": [
    31.2333,
    75.3667
  ],
  "BUTEWALA": [
    30.2667,
    74.7667
  ],
  "BUTI BORI JN": [
    21.0667,
    79.0667
  ],
  "BUXAR": [
    25.5667,
    83.9667
  ],
  "BYADARA HALL": [
    14.4667,
    75.0667
  ],
  "BYADGI": [
    14.6833,
    75.7167
  ],
  "BYATRAYANHAL": [
    14.5833,
    75.7167
  ],
  "BYNDOOR": [
    14.0667,
    74.6333
  ],
  "BYNDOOR BUS STAND": [
    13.8667,
    74.65
  ],
  "BYREE": [
    12.9333,
    74.9667
  ],
  "CALICUT": [
    11.2667,
    75.7833
  ],
  "CALICUT BUS STAND": [
    11.2667,
    75.7833
  ],
  "CAMPIERGANJ": [
    27.5333,
    83.25
  ],
  "CANACONA": [
    15.0167,
    74.0167
  ],
  "CANACONA BUS STAND": [
    15.0167,
    74.0167
  ],
  "CANDRABANDA": [
    18.5333,
    83.2167
  ],
  "CANNING": [
    22.3167,
    88.6667
  ],
  "CANSAULIM": [
    15.1667,
    73.95
  ],
  "CAPPER QUARR": [
    15.3833,
    74.1167
  ],
  "CARANZOL": [
    15.6333,
    73.9333
  ],
  "CARMELARAM": [
    12.9333,
    77.6333
  ],
  "CARRON": [
    24.7167,
    92.3667
  ],
  "CASTLE ROCK": [
    15.3667,
    74.3167
  ],
  "CAUVERY": [
    12.4167,
    76.65
  ],
  "CAVALRY BARR": [
    28.6833,
    77.2167
  ],
  "CHABUA": [
    27.4833,
    95.1667
  ],
  "CHACHER": [
    24.7167,
    79.5333
  ],
  "CHACHURA BIN": [
    25.3,
    76.1833
  ],
  "CHAF HALT": [
    26.2753,
    92.6753
  ],
  "CHAGALLU": [
    16.9833,
    81.65
  ],
  "CHAGALLU BUS STAND": [
    16.9667,
    81.65
  ],
  "CHAIBASA": [
    22.5667,
    85.8167
  ],
  "CHAINPUR": [
    24.0667,
    84.2333
  ],
  "CHAINWA": [
    25.5333,
    85.2333
  ],
  "CHAJLI": [
    29.85,
    76.4
  ],
  "CHAK BANWALA": [
    29.9667,
    76.35
  ],
  "CHAK PAKHEWA": [
    28.7333,
    77.05
  ],
  "CHAK SIKANDA": [
    25.9667,
    83.9667
  ],
  "CHAKAND": [
    24.7,
    84.0167
  ],
  "CHAKARADHARP": [
    22.7,
    86.1833
  ],
  "CHAKARBHATHA": [
    23.7333,
    82.7833
  ],
  "CHAKARIAPALL": [
    17.0667,
    81.6333
  ],
  "CHAKDAHA": [
    22.7333,
    88.4667
  ],
  "CHAKDAYALA": [
    25.9667,
    84.4667
  ],
  "CHAKERI": [
    25.9667,
    78.6167
  ],
  "CHAKIA": [
    26.45,
    83.9667
  ],
  "CHAKITING": [
    27.1,
    95.4667
  ],
  "CHAKKALI LAI": [
    32.0333,
    74.9
  ],
  "CHAKMAKRAND": [
    25.9667,
    83.7833
  ],
  "CHAKRA ROAD": [
    23.4,
    86.3
  ],
  "CHAKRAJ MAL": [
    28.1833,
    77.2333
  ],
  "CHAKRAKWALA": [
    29.9667,
    76.4
  ],
  "CHAKROD": [
    24.7,
    79.05
  ],
  "CHAKSAFAURA": [
    25.9667,
    83.7833
  ],
  "CHAKSU": [
    26.9,
    75.95
  ],
  "CHAKULIA": [
    22.45,
    86.7167
  ],
  "CHAKUR": [
    18.0667,
    76.9
  ],
  "CHALAKKUDI BUS STAND": [
    10.3,
    76.3167
  ],
  "CHALAKUDI": [
    10.2667,
    76.3
  ],
  "CHALAKUDY BUS STAND": [
    10.3,
    76.3167
  ],
  "CHALALA": [
    22.85,
    73.3667
  ],
  "CHALAMA": [
    24.3833,
    74.9833
  ],
  "CHALGERI": [
    14.5167,
    75.6333
  ],
  "CHALISGAO BUS STAND": [
    20.5333,
    74.5167
  ],
  "CHALISGAON BUS STAND": [
    20.4667,
    75.0167
  ],
  "CHALISGAON J": [
    20.4667,
    75.0167
  ],
  "CHALKHOWA": [
    26.7333,
    93.7833
  ],
  "CHALLAKERE": [
    14.3167,
    76.65
  ],
  "CHALLAKERE BUS STAND": [
    14.3167,
    76.65
  ],
  "CHALLAVARIPA": [
    13.4667,
    79.4667
  ],
  "CHALSA": [
    27.3667,
    88.9
  ],
  "CHALTHAN": [
    21.05,
    73.0333
  ],
  "CHAMAGRAM": [
    26.55,
    88.65
  ],
  "CHAMARAJ": [
    11.9167,
    76.95
  ],
  "CHAMARAJAPUR": [
    11.9333,
    76.95
  ],
  "CHAMARDIGHI": [
    23.7,
    87.2333
  ],
  "CHAMPA JN.": [
    22.05,
    82.65
  ],
  "CHAMPAHATI": [
    22.3667,
    88.25
  ],
  "CHAMPAJHARAN": [
    24.3667,
    88.0667
  ],
  "CHAMPANER RO": [
    22.4833,
    73.3667
  ],
  "CHAMPAPUKUR": [
    22.7167,
    88.3667
  ],
  "CHAMPION": [
    10.9667,
    76.95
  ],
  "CHAMRAJANAGA": [
    11.9333,
    76.9667
  ],
  "CHAMROLA": [
    24.7,
    79.0333
  ],
  "CHAMRU": [
    25.9667,
    84.3667
  ],
  "CHAMRUA": [
    24.7833,
    92.7833
  ],
  "CHAMUA F": [
    25.9667,
    84.3667
  ],
  "CHAMUNDA MAR": [
    24.6333,
    72.6333
  ],
  "CHANAKYAPURI": [
    28.5833,
    77.1833
  ],
  "CHANASMA JN.": [
    23.7167,
    72.1167
  ],
  "CHANCHAI": [
    24.7833,
    92.7833
  ],
  "CHANCHELAV": [
    22.6167,
    70.5
  ],
  "CHAND BHAN": [
    29.0333,
    77.0667
  ],
  "CHAND KHIRA": [
    25.9667,
    91.2333
  ],
  "CHANDAFORT": [
    15.4667,
    74.0167
  ],
  "CHANDAGIRI K": [
    12.9333,
    77.6167
  ],
  "CHANDAN": [
    24.8667,
    85.3667
  ],
  "CHANDAN NAGA": [
    22.7833,
    88.3667
  ],
  "CHANDANAGAR": [
    17.4667,
    78.2833
  ],
  "CHANDANATTOP": [
    10.0333,
    77.2333
  ],
  "CHANDANPAHAR": [
    23.6167,
    86.3667
  ],
  "CHANDANPUR": [
    23.6167,
    86.3667
  ],
  "CHANDAR": [
    25.9667,
    83.9667
  ],
  "CHANDARI": [
    25.9667,
    83.9667
  ],
  "CHANDAULI MA": [
    25.2667,
    83.2667
  ],
  "CHANDAUNA HA": [
    26.3667,
    83.0667
  ],
  "CHANDAUSI JN": [
    28.2333,
    78.7333
  ],
  "CHANDAWAL": [
    26.2333,
    79.0667
  ],
  "CHANDER NAGA": [
    29.9667,
    76.7833
  ],
  "CHANDERA HAL": [
    24.7833,
    79.3167
  ],
  "CHANDERIYA J": [
    24.7833,
    75.4667
  ],
  "CHANDI MANDI": [
    31.2333,
    76.3167
  ],
  "CHANDIA ROAD": [
    22.65,
    81.7333
  ],
  "CHANDIGARH": [
    30.7333,
    76.7833
  ],
  "CHANDIGARH AIRPORT": [
    30.6739,
    76.7883
  ],
  "CHANDIGARH BUS STAND": [
    30.7333,
    76.7833
  ],
  "CHANDIKOL BUS STAND": [
    20.8667,
    85.3333
  ],
  "CHANDIL JN": [
    22.9667,
    86.0333
  ],
  "CHANDIL JN.": [
    22.9667,
    86.0333
  ],
  "CHANDIPOSHI": [
    22.9667,
    85.7
  ],
  "CHANDISAR": [
    23.5333,
    72.3667
  ],
  "CHANDKHEDA R": [
    23.0667,
    72.5333
  ],
  "CHANDLODIYA": [
    23.0667,
    72.5333
  ],
  "CHANDLODIYA(": [
    23.0667,
    72.5333
  ],
  "CHANDNI": [
    29.9667,
    76.7833
  ],
  "CHANDOK": [
    29.9667,
    76.7833
  ],
  "CHANDPARA": [
    22.7833,
    88.3667
  ],
  "CHANDPUR SIA": [
    23.6167,
    86.3667
  ],
  "CHANDRAGIRI": [
    12.9333,
    77.6167
  ],
  "CHANDRAKONA": [
    22.4422,
    87.5239
  ],
  "CHANDRANATHP": [
    23.7333,
    86.3667
  ],
  "CHANDRANATHPUR": [
    23.7253,
    86.3753
  ],
  "CHANDRAPUR": [
    19.9583,
    79.2967
  ],
  "CHANDRAPUR (": [
    19.95,
    79.3
  ],
  "CHANDRAPUR BUS STAND": [
    19.95,
    79.3
  ],
  "CHANDRAPURA": [
    23.8667,
    85.9667
  ],
  "CHANDRESAL": [
    25.4333,
    85.5333
  ],
  "CHANDSARA HA": [
    22.9667,
    72.3667
  ],
  "CHANDSARA HALT": [
    25.0167,
    87.0667
  ],
  "CHANDUR": [
    19.7333,
    79.0667
  ],
  "CHANDUR BAZA": [
    19.7333,
    79.3333
  ],
  "CHANDUR BAZAR": [
    19.7333,
    79.0667
  ],
  "CHANERA": [
    21.9667,
    74.9667
  ],
  "CHANGANACHER": [
    10.0667,
    76.7833
  ],
  "CHANGANACHERI BUS STAND": [
    9.45,
    76.5333
  ],
  "CHANGANASERI": [
    9.45,
    76.5333
  ],
  "CHANGANASSERY BUS STAND": [
    9.45,
    76.55
  ],
  "CHANGRABANDH": [
    25.4,
    87.8667
  ],
  "CHANGRABANDHA": [
    26.4333,
    88.1333
  ],
  "CHANGSARI": [
    26.4667,
    91.0667
  ],
  "CHANNA PATNA": [
    24.6167,
    88.0667
  ],
  "CHANNANI": [
    31.6333,
    75.0333
  ],
  "CHANNARAYAPATANA BUS STAND": [
    12.9,
    76.6333
  ],
  "CHANNASANDRA": [
    13.0667,
    77.7667
  ],
  "CHANOL": [
    22.3667,
    79.0667
  ],
  "CHANPATIA": [
    26.95,
    84.55
  ],
  "CHAPAGURI": [
    26.55,
    88.8667
  ],
  "CHAPARMUKH J": [
    25.7833,
    92.7833
  ],
  "CHAPARMUKH JN": [
    25.7833,
    92.4667
  ],
  "CHAPPI": [
    24.7833,
    71.3667
  ],
  "CHAPRAKATA": [
    23.5167,
    87.2333
  ],
  "CHAPRAWAT HA": [
    28.2333,
    79.4667
  ],
  "CHAPRAWATI HALT": [
    26.6333,
    85.9667
  ],
  "CHAR BATIA": [
    20.55,
    85.8167
  ],
  "CHARALI": [
    27.0667,
    94.5667
  ],
  "CHARAMULA KU": [
    24.7833,
    92.7833
  ],
  "CHARAMULA KUSUMJORE": [
    23.55,
    86.9
  ],
  "CHARAUD": [
    29.0333,
    75.7
  ],
  "CHARBHUJA RO": [
    25.2667,
    73.4667
  ],
  "CHARBUJA ROAD": [
    24.1667,
    73.6833
  ],
  "CHARDUAR": [
    26.2667,
    92.3667
  ],
  "CHAREWAN HAL": [
    25.7833,
    84.4
  ],
  "CHAREWAN HALT": [
    25.7833,
    84.45
  ],
  "CHARGOLA": [
    24.7833,
    92.7833
  ],
  "CHARHI": [
    24.5833,
    79.0333
  ],
  "CHARKEDA KHU": [
    21.7167,
    78.7833
  ],
  "CHARKHARI RO": [
    25.5833,
    79.7333
  ],
  "CHARKHEDA": [
    21.7167,
    78.7833
  ],
  "CHARKHI DADR": [
    28.1167,
    76.2833
  ],
  "CHARLAPALLI": [
    17.6167,
    78.5333
  ],
  "CHARMAL": [
    19.6333,
    75.7167
  ],
  "CHARPOKHARI": [
    24.7833,
    84.0167
  ],
  "CHARTRAPUR C": [
    19.35,
    84.0667
  ],
  "CHAS ROAD PH": [
    23.6167,
    86.7667
  ],
  "CHATA": [
    27.1833,
    77.5167
  ],
  "CHATAUD": [
    29.2833,
    75.3667
  ],
  "CHATENI": [
    23.6167,
    86.7667
  ],
  "CHATRA": [
    24.2167,
    84.8667
  ],
  "CHATRAL BUS STAND": [
    22.9667,
    72.45
  ],
  "CHATRAPPATTI": [
    16.7,
    74.2333
  ],
  "CHATRAPUR": [
    19.35,
    84.0667
  ],
  "CHATTAR HAT": [
    25.9667,
    87.2333
  ],
  "CHAU MAHLA": [
    24.95,
    75.7833
  ],
  "CHAUBE": [
    25.9667,
    83.5667
  ],
  "CHAUBEPUR": [
    25.5667,
    83.5667
  ],
  "CHAUBISI": [
    29.45,
    79.6333
  ],
  "CHAUDHURIBAN": [
    22.95,
    87.8667
  ],
  "CHAUHANI": [
    24.7833,
    79.6333
  ],
  "CHAUK": [
    26.2333,
    83.0667
  ],
  "CHAUKHANDI": [
    26.5667,
    83.5667
  ],
  "CHAUKI MAN": [
    27.6167,
    80.0667
  ],
  "CHAUNRAH": [
    25.7833,
    84.4
  ],
  "CHAUNTRA BHA": [
    22.6167,
    75.7667
  ],
  "CHAUPALE": [
    30.3833,
    77.85
  ],
  "CHAURA BH": [
    24.7833,
    79.6333
  ],
  "CHAURADANO": [
    21.1939,
    81.3523
  ],
  "CHAURAKHERI": [
    24.5862,
    79.3231
  ],
  "CHAURE BAZAR": [
    29.4667,
    79.4667
  ],
  "CHAURI CHAUR": [
    25.9667,
    83.5667
  ],
  "CHAUSA": [
    25.2667,
    84.0667
  ],
  "CHAUTARA": [
    27.7167,
    85.3667
  ],
  "CHAVADI BUS STAND": [
    11.0167,
    76.9667
  ],
  "CHAVADIPALAY": [
    11.0167,
    76.9667
  ],
  "CHAVAJ (BLOC": [
    22.2833,
    71.0667
  ],
  "CHAVAJ (BLOC)": [
    22.7167,
    72.9667
  ],
  "CHAVALKHEDE": [
    20.5333,
    74.5333
  ],
  "CHAWAPAIL": [
    24.7833,
    79.4
  ],
  "CHAYGAON": [
    26.0667,
    91.3667
  ],
  "CHEBROL": [
    16.7833,
    81.6167
  ],
  "CHEBROLU BUS STAND": [
    16.7667,
    80.65
  ],
  "CHEDHABANNI": [
    17.0667,
    74.6
  ],
  "CHEEKATEEGAL": [
    13.0667,
    77.7667
  ],
  "CHEGRO": [
    23.7833,
    86.3
  ],
  "CHEGUNTA": [
    17.9667,
    78.9667
  ],
  "CHEMANCHERI": [
    11.1333,
    75.9333
  ],
  "CHEMBUR": [
    19.0667,
    72.8833
  ],
  "CHENGALPATTU": [
    12.6833,
    79.9833
  ],
  "CHENGANNUR": [
    9.3167,
    76.6167
  ],
  "CHENGANNUR BUS STAND": [
    9.3167,
    76.6167
  ],
  "CHENGEL": [
    10.2333,
    76.2333
  ],
  "CHENKALPET BUS STAND": [
    12.9667,
    79.3667
  ],
  "CHENNAI AIRPORT": [
    12.9811,
    80.1639
  ],
  "CHENNAI BEAC": [
    13.0833,
    80.2833
  ],
  "CHENNAI BUS STAND": [
    13.0833,
    80.2667
  ],
  "CHENNAI CENT": [
    13.0833,
    80.2667
  ],
  "CHENNAI CHET": [
    13.0833,
    80.2667
  ],
  "CHENNAI EGMO": [
    13.0667,
    80.25
  ],
  "CHENNAI FORT": [
    13.0833,
    80.2667
  ],
  "CHENNAI PARK": [
    13.0667,
    80.25
  ],
  "CHENNRAYAPAT": [
    11.7,
    79.7333
  ],
  "CHEPPAD": [
    9.2833,
    76.6833
  ],
  "CHERAGRAM BH": [
    23.7833,
    86.3
  ],
  "CHERANMAHADE": [
    11.7,
    76.7
  ],
  "CHERANMAHADEVI": [
    8.4333,
    77.6333
  ],
  "CHERIYANAD": [
    9.2833,
    76.5333
  ],
  "CHERTHALA BUS STAND": [
    9.7167,
    76.3333
  ],
  "CHERUKARA": [
    10.9667,
    76.2667
  ],
  "CHERUKARA HA": [
    10.5333,
    76.2667
  ],
  "CHERUKUVADA": [
    10.9667,
    76.2667
  ],
  "CHERUTHURUTHI BUS STAND": [
    10.7333,
    76.2667
  ],
  "CHERUVU MADH": [
    16.7833,
    80.7833
  ],
  "CHERVATTUR": [
    10.7833,
    76.0167
  ],
  "CHETAR": [
    24.6167,
    84.0667
  ],
  "CHETTINAD": [
    10.2667,
    78.9833
  ],
  "CHETTIYAPATT": [
    10.9667,
    78.3667
  ],
  "CHETTIYAPATTI": [
    9.6333,
    77.4667
  ],
  "CHHABRAGUGOR": [
    24.6333,
    84.0667
  ],
  "CHHADA": [
    24.7,
    84.0167
  ],
  "CHHAJAWA": [
    25.9667,
    76.0333
  ],
  "CHHALESAR": [
    24.7833,
    92.7833
  ],
  "CHHAN ARORIA": [
    25.9667,
    84.0167
  ],
  "CHHANDRAULI": [
    25.4,
    81.35
  ],
  "CHHANSARA": [
    21.9667,
    84.85
  ],
  "CHHANUA": [
    24.6167,
    84.0667
  ],
  "CHHAPRA JN.": [
    25.7833,
    84.7333
  ],
  "CHHAPRA KACH": [
    25.7833,
    84.7333
  ],
  "CHHAPRA KACHHRI": [
    25.7833,
    84.7333
  ],
  "CHHARODI": [
    22.9667,
    72.3667
  ],
  "CHHARRA": [
    27.9,
    76.6167
  ],
  "CHHATA-ASCHA": [
    27.4333,
    77.5667
  ],
  "CHHATARIPUT": [
    21.9667,
    84.85
  ],
  "CHHATNA": [
    23.2833,
    86.9667
  ],
  "CHHATRAL BUS STAND": [
    23.2833,
    72.45
  ],
  "CHHATRAPATI": [
    17.9667,
    75.9667
  ],
  "CHHATRAPATI SHIVAJI MAHARAJ TERMINUS": [
    18.9333,
    72.8333
  ],
  "CHHAYAPURI": [
    22.5333,
    73.1667
  ],
  "CHHEHARTA": [
    31.6333,
    75.35
  ],
  "CHHEOKI": [
    25.9667,
    84.0167
  ],
  "CHHINA": [
    31.6333,
    75.3667
  ],
  "CHHINTANWALA": [
    31.6333,
    75.35
  ],
  "CHHINWARA JN": [
    24.8833,
    76.0667
  ],
  "CHHIPADOHAR": [
    23.9333,
    85.6333
  ],
  "CHHIT MAKAND": [
    25.0333,
    84.9333
  ],
  "CHHOTA AMBAN": [
    24.7167,
    72.6333
  ],
  "CHHOTA UDEPU": [
    23.4333,
    73.1667
  ],
  "CHHOTAKI MAS": [
    25.3167,
    85.3667
  ],
  "CHHOTI KHATU": [
    27.8833,
    75.2833
  ],
  "CHHOTI ODAI": [
    25.9667,
    76.6333
  ],
  "CHHUCHHAPURA": [
    29.2333,
    75.0667
  ],
  "CHHULHA": [
    21.9667,
    81.6333
  ],
  "CHIANKI": [
    24.6333,
    84.0167
  ],
  "CHICHAKI": [
    24.4667,
    85.5667
  ],
  "CHICHOLI": [
    21.4667,
    78.7833
  ],
  "CHICHOLIBUZU": [
    21.4667,
    78.7833
  ],
  "CHICHONDA": [
    21.4667,
    79.6333
  ],
  "CHIDAMBARAM": [
    11.4,
    79.7
  ],
  "CHIDHAMBARAM BUS STAND": [
    11.4,
    79.7
  ],
  "CHIGICHERIA": [
    20.7833,
    82.7833
  ],
  "CHIHERU": [
    31.2333,
    76.0167
  ],
  "CHIKALTHAN": [
    18.7833,
    73.7833
  ],
  "CHIKASANA": [
    27.3667,
    75.1333
  ],
  "CHIKBALLAPUR": [
    13.4333,
    77.7333
  ],
  "CHIKBANAVAR": [
    17.3667,
    76.6333
  ],
  "CHIKHLI": [
    20.75,
    73.7
  ],
  "CHIKJAJUR JN": [
    14.1333,
    76.35
  ],
  "CHIKKADAVADI": [
    14.3667,
    75.2333
  ],
  "CHIKKODI BUS STAND": [
    16.4333,
    74.5833
  ],
  "CHIKMAGALURU": [
    13.3167,
    75.7833
  ],
  "CHIKNI ROAD": [
    21.05,
    79.3
  ],
  "CHIKODI BUS STAND": [
    16.4333,
    74.5833
  ],
  "CHIKODI ROAD": [
    16.4333,
    74.5833
  ],
  "CHIKSUGUR": [
    15.7167,
    75.2333
  ],
  "CHILAKALPUDI": [
    16.1,
    80.6333
  ],
  "CHILAKALURIPETA BUS STAND": [
    16.1,
    80.1667
  ],
  "CHILBILA JN": [
    25.2667,
    83.0333
  ],
  "CHILHIA": [
    24.4667,
    83.0667
  ],
  "CHILIKDARA": [
    20.4667,
    85.0667
  ],
  "CHILKA": [
    19.7333,
    85.3333
  ],
  "CHILKAHAR": [
    26.2833,
    83.8667
  ],
  "CHILO": [
    27.3167,
    77.9667
  ],
  "CHILODA BUS STAND": [
    23.0333,
    72.9667
  ],
  "CHILUVUR": [
    16.3667,
    80.6167
  ],
  "CHIMALPAHAD": [
    19.15,
    79.3667
  ],
  "CHIMIDIPALLI": [
    18.5333,
    83.8667
  ],
  "CHINCHINADA BUS STAND": [
    16.8667,
    81.3667
  ],
  "CHINCHLI": [
    17.2333,
    74.7333
  ],
  "CHINCHPADA": [
    20.6333,
    74.7
  ],
  "CHINCHVAD": [
    18.6333,
    73.7833
  ],
  "CHINDWADA BUS STAND": [
    22.0667,
    78.95
  ],
  "CHINGAVANAM": [
    10.2333,
    78.05
  ],
  "CHINNADAGUDI": [
    10.9667,
    79.4
  ],
  "CHINNAGANJAM": [
    15.6167,
    80.0667
  ],
  "CHINNAMANUR BUS STAND": [
    10.0333,
    77.6333
  ],
  "CHINNARAVURU": [
    15.6333,
    79.75
  ],
  "CHINNASALEM": [
    11.6333,
    78.85
  ],
  "CHINNE KUNTA": [
    17.4667,
    78.4667
  ],
  "CHINNNABABU": [
    14.6333,
    78.1667
  ],
  "CHINPAI": [
    23.2167,
    86.3
  ],
  "CHINTA KANI": [
    18.0167,
    83.5
  ],
  "CHINTA PARRU": [
    16.4667,
    80.4667
  ],
  "CHINTAMANI": [
    13.4,
    78.05
  ],
  "CHIPLUN": [
    17.5333,
    73.5167
  ],
  "CHIPLUN BUS STAND": [
    17.5333,
    73.5167
  ],
  "CHIPURUPALLE": [
    18.9,
    83.5667
  ],
  "CHIRAI": [
    22.9,
    72.2333
  ],
  "CHIRAILLA PA": [
    25.2833,
    81.4
  ],
  "CHIRAKKAL HA": [
    12.0333,
    75.2333
  ],
  "CHIRALA": [
    15.8167,
    80.35
  ],
  "CHIRALA BUS STAND": [
    15.8167,
    80.35
  ],
  "CHIRAWA": [
    27.2833,
    75.5667
  ],
  "CHIRAYINKIL": [
    8.8833,
    76.8667
  ],
  "CHIRGAON": [
    25.5833,
    78.6333
  ],
  "CHIRMIRI": [
    22.95,
    82.35
  ],
  "CHIT BARAGAO": [
    24.5333,
    82.9667
  ],
  "CHITAHARA": [
    24.45,
    82.7833
  ],
  "CHITAL": [
    20.5333,
    70.35
  ],
  "CHITALI": [
    19.3667,
    75.6333
  ],
  "CHITGIDDA": [
    18.9667,
    79.4667
  ],
  "CHITHARI HAL": [
    21.9667,
    79.6333
  ],
  "CHITODA": [
    21.4667,
    79.3167
  ],
  "CHITRADURG": [
    14.2333,
    76.4
  ],
  "CHITRADURGA BUS STAND": [
    14.2333,
    76.4
  ],
  "CHITRAKUTDHA": [
    25.2167,
    80.85
  ],
  "CHITRAPUR (H": [
    15.7,
    73.7667
  ],
  "CHITRAPUR (H)": [
    15.7167,
    73.85
  ],
  "CHITRASANI": [
    24.95,
    76.0167
  ],
  "CHITRAWAD": [
    24.6333,
    76.0667
  ],
  "CHITROD": [
    24.7,
    76.0333
  ],
  "CHITTA HALT": [
    25.3667,
    85.45
  ],
  "CHITTAPUR": [
    17.2167,
    76.85
  ],
  "CHITTARANJAN": [
    23.8667,
    86.8667
  ],
  "CHITTAURGARH": [
    24.8833,
    74.6333
  ],
  "CHITTAURGARH BUS STAND": [
    24.8833,
    74.6333
  ],
  "CHITTERI": [
    12.7333,
    78.2333
  ],
  "CHITTOOR": [
    13.2167,
    79.1
  ],
  "CHITTOOR BUS STAND": [
    13.2167,
    79.1
  ],
  "CHITTOR BUS STAND": [
    13.2167,
    79.1
  ],
  "CHITYALA": [
    17.3,
    78.0333
  ],
  "CHODIALA": [
    26.3667,
    74.6333
  ],
  "CHOKI SORATH": [
    21.85,
    70.0667
  ],
  "CHOLA": [
    28.5667,
    77.2333
  ],
  "CHOLANG": [
    26.3667,
    92.7
  ],
  "CHONDI": [
    19.55,
    75.3167
  ],
  "CHONGAJAN": [
    26.45,
    93.6667
  ],
  "CHOPAN": [
    24.3667,
    83.2667
  ],
  "CHORAL": [
    21.0333,
    75.95
  ],
  "CHORGHAT PIP": [
    21.6333,
    78.7667
  ],
  "CHORGI H": [
    16.7333,
    74.4667
  ],
  "CHORVAD": [
    21.0333,
    70.2333
  ],
  "CHOTILA BUS STAND": [
    22.4167,
    70.9667
  ],
  "CHOTIPADOLI": [
    24.6333,
    93.0667
  ],
  "CHOUTH-KA-BA": [
    25.9667,
    83.5333
  ],
  "CHOVVARA": [
    10.1833,
    76.2833
  ],
  "CHOWKA GHAT": [
    25.3167,
    83.0667
  ],
  "CHOWRIGACHA": [
    23.0667,
    88.4
  ],
  "CHROMEPET": [
    12.95,
    80.1333
  ],
  "CHUCHELA KAL": [
    29.2333,
    76.95
  ],
  "CHUCHURA": [
    22.8667,
    88.3833
  ],
  "CHUDA": [
    22.0167,
    71.2333
  ],
  "CHUDAWA": [
    26.3,
    92.6333
  ],
  "CHUNAR JN.": [
    25.1,
    82.6667
  ],
  "CHURAIBARI": [
    24.8667,
    92.2667
  ],
  "CHURARU TAKA": [
    24.7833,
    92.7833
  ],
  "CHURCHGATE": [
    18.9333,
    72.8167
  ],
  "CHUREB": [
    27.8667,
    95.35
  ],
  "CHURIWALA": [
    26.3667,
    92.6333
  ],
  "CHURK": [
    25.1,
    82.1667
  ],
  "CHURKI": [
    24.7,
    81.6333
  ],
  "CHURU": [
    28.3,
    75.3
  ],
  "CINNAMARA": [
    26.95,
    94.7
  ],
  "CINTALPALLI": [
    17.8667,
    83.0333
  ],
  "CLUTTERBUCKG": [
    22.5667,
    88.3667
  ],
  "COCHIN AIRPORT": [
    10.15,
    76.3833
  ],
  "COCHIN BUS STAND": [
    9.9667,
    76.2667
  ],
  "COIMBATORE": [
    11.0,
    76.9667
  ],
  "COIMBATORE BUS STAND": [
    11.0167,
    76.9667
  ],
  "COIMBATORE N": [
    11.0333,
    76.9667
  ],
  "COLONELGANJ": [
    27.1333,
    82.7167
  ],
  "COOCH BEHAR": [
    26.3167,
    89.45
  ],
  "COONOOR": [
    11.3522,
    76.7953
  ],
  "COOPERS HALT": [
    22.5739,
    88.3731
  ],
  "COORG BUS STAND": [
    12.4167,
    75.7667
  ],
  "COROMANDEL": [
    13.1333,
    80.2667
  ],
  "COSSIMBAZAR": [
    24.7333,
    87.9667
  ],
  "CST-MUMBAI": [
    18.9398,
    72.8355
  ],
  "CUDDALORE PO": [
    11.7333,
    79.75
  ],
  "CUDDAPAH": [
    14.4667,
    78.8167
  ],
  "CUDDLORE BUS STAND": [
    11.75,
    79.75
  ],
  "CUMBUM": [
    9.7333,
    77.2833
  ],
  "CUMBUM BUS STAND": [
    9.7333,
    77.2833
  ],
  "CUNOOR BUS STAND": [
    10.9667,
    76.9667
  ],
  "CUTTACK BUS STAND": [
    20.4667,
    85.8667
  ],
  "CUTTACK JN.": [
    20.4667,
    85.9167
  ],
  "D SAMUDRAVAL": [
    8.4667,
    77.2167
  ],
  "D.A.V. COLLE": [
    29.4667,
    75.0333
  ],
  "D.A.V.COLLEG": [
    29.4667,
    75.0333
  ],
  "DABHAURA": [
    25.0333,
    81.3
  ],
  "DABHOI JN.": [
    22.1753,
    73.0203
  ],
  "DABILPUR HAL": [
    17.3667,
    78.5333
  ],
  "DABIR PURA": [
    17.3667,
    78.5333
  ],
  "DABLA": [
    25.9333,
    73.6167
  ],
  "DABLI RATHAN": [
    28.0667,
    75.4667
  ],
  "DABOLIM H": [
    15.3833,
    73.8333
  ],
  "DABPAL": [
    19.0667,
    79.3667
  ],
  "DABRA": [
    25.9,
    78.3333
  ],
  "DABTARA": [
    24.9667,
    79.0167
  ],
  "DADAR": [
    19.0178,
    72.8435
  ],
  "DADHAL INAM": [
    18.0167,
    74.4667
  ],
  "DADHAPARA": [
    23.6167,
    86.0667
  ],
  "DADHDEVI": [
    22.7167,
    75.7667
  ],
  "DADPUR BH": [
    23.2333,
    72.9667
  ],
  "DADRI": [
    28.7,
    77.55
  ],
  "DAGARKHEDI": [
    21.2333,
    76.0333
  ],
  "DAGHORA": [
    24.7833,
    92.7833
  ],
  "DAGMAGPUR": [
    23.6167,
    86.0667
  ],
  "DAGORI": [
    23.2333,
    83.2667
  ],
  "DAGRU": [
    30.9333,
    76.7833
  ],
  "DAHANU ROAD": [
    19.9667,
    72.7333
  ],
  "DAHEGAON": [
    20.2333,
    78.9667
  ],
  "DAHEJ": [
    22.0667,
    72.5833
  ],
  "DAHGAON": [
    18.9833,
    74.3667
  ],
  "DAHINA-ZAINA": [
    28.0667,
    76.6167
  ],
  "DAHINSARA": [
    29.2333,
    75.2333
  ],
  "DAHISARA (GUJ) BUS STAND": [
    23.3,
    68.7
  ],
  "DAHISARA BUS STAND": [
    23.3,
    68.7
  ],
  "DAHOD": [
    22.85,
    74.2667
  ],
  "DAILWARA": [
    24.2667,
    74.4667
  ],
  "DAINHAT": [
    23.7167,
    88.3667
  ],
  "DAKANIYA TAL": [
    26.2333,
    78.0333
  ],
  "DAKHINESWAR": [
    22.65,
    88.3667
  ],
  "DAKOR": [
    22.7833,
    73.2333
  ],
  "DAKOR BUS STAND": [
    22.75,
    73.15
  ],
  "DAKSHIN BARA": [
    22.3167,
    87.8667
  ],
  "DAKSHIN DURG": [
    22.3167,
    87.8667
  ],
  "DAKSHINBARI": [
    22.3167,
    87.8667
  ],
  "DAL CHAPRA F": [
    25.7833,
    85.1833
  ],
  "DALADI": [
    19.5333,
    72.7667
  ],
  "DALAJI-KA-KH": [
    25.9667,
    83.1833
  ],
  "DALAN": [
    23.6333,
    86.35
  ],
  "DALAUDA": [
    24.9667,
    75.7
  ],
  "DALBHUMGARH": [
    22.9667,
    85.95
  ],
  "DALDALI": [
    19.5333,
    72.7667
  ],
  "DALELNAGAR": [
    25.9667,
    83.1833
  ],
  "DALGAON": [
    26.7333,
    91.9333
  ],
  "DALHOUSI ROA": [
    29.85,
    79.4167
  ],
  "DALIGANJ JN": [
    26.85,
    80.9333
  ],
  "DALIMGAON": [
    24.4667,
    92.7667
  ],
  "DALKOLHA": [
    26.5333,
    88.3667
  ],
  "DALLI-RAJHAR": [
    23.0333,
    81.0667
  ],
  "DALMAU JN.": [
    25.3667,
    83.0333
  ],
  "DALPAT SINGH": [
    24.7,
    79.3667
  ],
  "DALPATPUR": [
    29.2333,
    77.0667
  ],
  "DALSANUR": [
    17.6167,
    75.9
  ],
  "DALSINGH SAR": [
    25.3667,
    84.45
  ],
  "DALTONGANJ": [
    24.0333,
    84.0667
  ],
  "DAM DIM": [
    27.2833,
    88.6333
  ],
  "DAMALACHERUV": [
    14.0667,
    78.55
  ],
  "DAMALACHERUVU BUS STAND": [
    14.0667,
    78.55
  ],
  "DAMAN BUS STAND": [
    20.4167,
    72.8333
  ],
  "DAMAN JODI": [
    20.4,
    85.6333
  ],
  "DAMAY": [
    23.6167,
    87.2167
  ],
  "DAMCHARA": [
    20.4,
    85.6333
  ],
  "DAMNAGAR": [
    21.7,
    72.9667
  ],
  "DAMODAR JN.": [
    23.7167,
    86.7833
  ],
  "DAMOH": [
    21.8833,
    80.7833
  ],
  "DAMOH BUS STAND": [
    23.85,
    79.45
  ],
  "DAMRUGHUTU": [
    20.5333,
    85.6333
  ],
  "DANAPUR": [
    25.6167,
    85.05
  ],
  "DANAULI PHUL": [
    26.2833,
    84.65
  ],
  "DANDELI BUS STAND": [
    15.0167,
    74.6167
  ],
  "DANDHERA": [
    29.9667,
    76.7833
  ],
  "DANDI MAL": [
    20.0667,
    85.0667
  ],
  "DANDKHORA": [
    25.3667,
    85.4667
  ],
  "DANDU GOPALA": [
    17.4,
    78.55
  ],
  "DANDUPUR": [
    23.5167,
    86.3167
  ],
  "DANEA": [
    20.7833,
    86.3167
  ],
  "DANGARI": [
    23.5333,
    87.2333
  ],
  "DANGARWA": [
    24.7833,
    72.6167
  ],
  "DANGIDAHAR": [
    22.9667,
    87.2333
  ],
  "DANGOAPOSI": [
    22.2833,
    86.0833
  ],
  "DANGTAL": [
    26.0667,
    91.2333
  ],
  "DANISHPET": [
    17.4,
    78.55
  ],
  "DANIYAWAN BA": [
    25.5667,
    85.05
  ],
  "DANIYAWAN FL": [
    25.5667,
    85.05
  ],
  "DANKAUR": [
    28.35,
    77.55
  ],
  "DANKUNI JN.": [
    22.6833,
    88.3167
  ],
  "DANSI PH": [
    26.2833,
    84.65
  ],
  "DANTAN": [
    21.95,
    87.55
  ],
  "DANTE WARA": [
    19.0333,
    82.6333
  ],
  "DANTIA": [
    24.1833,
    74.1
  ],
  "DANTRA": [
    24.1833,
    74.1
  ],
  "DANWAR": [
    24.9667,
    84.65
  ],
  "DAOTUHAJA": [
    23.6167,
    86.3167
  ],
  "DAPODI": [
    18.65,
    73.8
  ],
  "DAPPER": [
    29.9667,
    76.7833
  ],
  "DAPSAURA": [
    26.2833,
    76.35
  ],
  "DARA": [
    25.9333,
    76.7667
  ],
  "DARAGANJ": [
    25.3333,
    83.0333
  ],
  "DARAMALI BUS STAND": [
    15.6167,
    74.6167
  ],
  "DARASURAM": [
    10.0667,
    78.7833
  ],
  "DARAULI": [
    26.9667,
    83.0667
  ],
  "DARAZPUR": [
    24.7833,
    92.7833
  ],
  "DARBHANGA JN": [
    26.1,
    85.9
  ],
  "DAREKASA": [
    21.0667,
    79.7833
  ],
  "DARIMETA": [
    22.1667,
    82.6333
  ],
  "DARIYAGANJ": [
    28.6333,
    77.25
  ],
  "DARJEELING": [
    27.0333,
    88.2667
  ],
  "DARLIPUT": [
    18.7167,
    83.5333
  ],
  "DAROJI": [
    15.9667,
    75.6333
  ],
  "DARRITOLA": [
    22.3167,
    82.1833
  ],
  "DARSHANNAGAR": [
    25.9667,
    84.4
  ],
  "DARYABAD": [
    26.8833,
    81.55
  ],
  "DARYAOGANJ": [
    28.6333,
    77.25
  ],
  "DARYAPUR": [
    20.9667,
    79.3
  ],
  "DASAMPATTI": [
    18.7167,
    83.5333
  ],
  "DASARA": [
    24.7833,
    92.7833
  ],
  "DASHARATHPUR": [
    25.9667,
    84.4
  ],
  "DASHNAGAR": [
    22.5667,
    88.3167
  ],
  "DASNA": [
    28.6833,
    77.5333
  ],
  "DASUA": [
    31.8167,
    75.6667
  ],
  "DATALA BUS STAND": [
    23.1833,
    72.0333
  ],
  "DATARDA KALA": [
    18.9667,
    73.2
  ],
  "DATEWAS": [
    28.3,
    75.2833
  ],
  "DATIA": [
    25.6667,
    78.4667
  ],
  "DATIVLI": [
    19.35,
    72.85
  ],
  "DATTAPUKUR": [
    22.7833,
    88.7833
  ],
  "DAUD KHAN": [
    24.7833,
    92.7833
  ],
  "DAUDPUR": [
    28.7333,
    76.7833
  ],
  "DAULATABAD": [
    19.9333,
    75.2167
  ],
  "DAULATPUR HA": [
    31.3667,
    75.9833
  ],
  "DAULTA": [
    30.9667,
    76.6333
  ],
  "DAUN KALAN": [
    30.2833,
    76.35
  ],
  "DAUND JN.": [
    18.4667,
    74.6
  ],
  "DAUNDAJ": [
    25.9667,
    83.65
  ],
  "DAURAI": [
    26.0667,
    74.6333
  ],
  "DAURALA": [
    29.7667,
    77.8667
  ],
  "DAURAM MADHE": [
    25.9667,
    83.65
  ],
  "DAUSA": [
    26.5833,
    76.3333
  ],
  "DAUSNI": [
    25.9667,
    83.65
  ],
  "DAVANGERE": [
    14.4667,
    75.9167
  ],
  "DAVANGERE BUS STAND": [
    14.4639,
    75.9244
  ],
  "DAVOL": [
    22.2333,
    71.7667
  ],
  "DAYA BASTI": [
    28.7333,
    77.1667
  ],
  "DAYANANDNAGA": [
    17.3667,
    78.4667
  ],
  "DAYAPAR BUS STAND": [
    24.6633,
    72.0167
  ],
  "DEBAGRAM": [
    23.45,
    87.45
  ],
  "DEBARI": [
    24.6333,
    73.7
  ],
  "DEBIPUR": [
    22.7167,
    88.3667
  ],
  "DEBRABANDHAU": [
    23.2333,
    86.7833
  ],
  "DEEDAR GANJ": [
    25.9667,
    84.4
  ],
  "DEEG": [
    27.4667,
    77.0667
  ],
  "DEEPNAGAR BUS STAND": [
    25.5944,
    85.1376
  ],
  "DEESA BUS STAND": [
    24.2667,
    72.1833
  ],
  "DEGANA JN.": [
    26.9,
    74.3167
  ],
  "DEHRA DUN": [
    30.3167,
    78.0333
  ],
  "DEHRADUN AIRPORT": [
    30.1856,
    78.1803
  ],
  "DEHRADUN BUS STAND": [
    30.3167,
    78.0333
  ],
  "DEHRI-ON-SON": [
    24.9,
    84.1833
  ],
  "DEHU ROAD": [
    18.7,
    73.7333
  ],
  "DEKARGAON": [
    26.7,
    93.2333
  ],
  "DELANG": [
    20.0667,
    85.0667
  ],
  "DELHI AIRPORT": [
    28.5562,
    77.1
  ],
  "DELHI BUS STAND": [
    28.7041,
    77.1025
  ],
  "DELHI CANTT": [
    28.7,
    77.1333
  ],
  "DELHI INDRAP": [
    28.6333,
    77.25
  ],
  "DELHI JN.": [
    28.6532,
    77.2279
  ],
  "DELHI-AZADPU": [
    28.7384,
    77.1633
  ],
  "DELHI-KISHAN": [
    28.7044,
    77.1356
  ],
  "DELHI-SAFDAR": [
    28.5842,
    77.2019
  ],
  "DELHI-SARAI": [
    28.6317,
    77.2439
  ],
  "DELHI-SHAHDA": [
    28.7069,
    77.2783
  ],
  "DELHIAIRPORT BUS STAND": [
    28.5502,
    77.1002
  ],
  "DELVADA": [
    20.8167,
    70.9333
  ],
  "DEMU": [
    24.5333,
    79.3167
  ],
  "DENDULURU": [
    16.7833,
    81.2333
  ],
  "DEO ROAD": [
    25.45,
    85.5333
  ],
  "DEOBAND": [
    29.7,
    77.6833
  ],
  "DEOGAN ROAD": [
    21.5333,
    83.5333
  ],
  "DEOGHAR": [
    24.4833,
    86.7
  ],
  "DEOJHAR": [
    22.7167,
    82.2333
  ],
  "DEOLI BUS STAND": [
    23.4167,
    76.7167
  ],
  "DEORAGRAM": [
    23.6167,
    87.2333
  ],
  "DEORAHA BABA": [
    26.0667,
    84.45
  ],
  "DEORAKOT": [
    25.9667,
    83.5667
  ],
  "DEORANIAN": [
    26.3167,
    83.0667
  ],
  "DEORI": [
    23.4,
    82.3
  ],
  "DEORI BUS STAND": [
    21.9,
    79.7167
  ],
  "DEORIA SADAR": [
    26.5,
    83.7833
  ],
  "DEOTALA": [
    24.7167,
    87.75
  ],
  "DEPALSAR": [
    27.8,
    75.0333
  ],
  "DEPUR PH": [
    22.7167,
    88.4
  ],
  "DERABABA NAN": [
    29.9667,
    76.3167
  ],
  "DERALAKATTE BUS STAND": [
    13.0333,
    74.8833
  ],
  "DEROL": [
    23.3,
    73.4333
  ],
  "DEROWAN PH": [
    25.9667,
    87.6167
  ],
  "DESALPAR (NAKHATRANA) BUS STAND": [
    24.0333,
    69.9667
  ],
  "DESALPAR BUS STAND": [
    23.9667,
    69.9667
  ],
  "DESANG": [
    26.9167,
    93.7333
  ],
  "DESARI": [
    25.7,
    85.9167
  ],
  "DESHAPRAN PH": [
    22.1167,
    88.2333
  ],
  "DESHNOKE": [
    27.7833,
    74.05
  ],
  "DESUR": [
    16.4333,
    74.9667
  ],
  "DESWAL  HALT": [
    25.7833,
    84.4
  ],
  "DESWAL HALT": [
    28.7167,
    77.2667
  ],
  "DET": [
    24.6167,
    79.0167
  ],
  "DETHLI": [
    28.45,
    76.2833
  ],
  "DETROJ": [
    23.2833,
    72.4667
  ],
  "DEULA": [
    20.5333,
    85.0667
  ],
  "DEULTI": [
    21.4667,
    86.9333
  ],
  "DEVAKOTTAI BUS STAND": [
    10.1667,
    78.85
  ],
  "DEVAKOTTAI R": [
    10.1667,
    78.85
  ],
  "DEVALGANAUCH": [
    18.45,
    74.0333
  ],
  "DEVAN GONTHI": [
    12.7833,
    74.8667
  ],
  "DEVANHALLI": [
    13.2333,
    77.7167
  ],
  "DEVANUR": [
    11.1,
    77.3
  ],
  "DEVAR HIPPARGI BUS STAND": [
    16.7833,
    76.0667
  ],
  "DEVARAPALLE": [
    13.4667,
    79.1833
  ],
  "DEVARAPALLI BUS STAND": [
    17.9333,
    82.0667
  ],
  "DEVARAYI": [
    17.0667,
    76.0667
  ],
  "DEVARGUDDA": [
    16.3667,
    76.5667
  ],
  "DEVARHIPPARGI BUS STAND": [
    16.7833,
    76.0667
  ],
  "DEVARKADRE": [
    17.55,
    77.0167
  ],
  "DEVBALODA CH": [
    21.9333,
    82.9667
  ],
  "DEVDURGA BUS STAND": [
    16.3667,
    76.9167
  ],
  "DEVGADH BUS STAND": [
    22.2833,
    74.2833
  ],
  "DEVGADH MADA": [
    20.4667,
    80.7333
  ],
  "DEVGAM": [
    23.3667,
    72.7667
  ],
  "DEVIPATTINAM BUS STAND": [
    9.4833,
    79.0667
  ],
  "DEVLALI": [
    19.5333,
    73.7833
  ],
  "DEVPURA": [
    25.9667,
    83.6333
  ],
  "DEVRI P.H": [
    23.7833,
    84.2333
  ],
  "DEVTHANA HAL": [
    20.55,
    78.9667
  ],
  "DEWALGAON": [
    20.0333,
    78.9333
  ],
  "DEWAN HAT": [
    26.0667,
    91.0667
  ],
  "DEWANGANJ": [
    24.1,
    84.2333
  ],
  "DEWAS": [
    23.1333,
    76.0333
  ],
  "DEWAS BUS STAND": [
    23.2333,
    76.0667
  ],
  "DHABAN": [
    29.7,
    76.9667
  ],
  "DHABLAN": [
    29.35,
    75.9667
  ],
  "DHACHNA": [
    31.1833,
    76.3167
  ],
  "DHAIPUKHURI": [
    26.7833,
    94.2167
  ],
  "DHAKIA TIWAR": [
    25.7833,
    84.4
  ],
  "DHAKURIA": [
    22.5667,
    88.3667
  ],
  "DHALAIBI": [
    20.7833,
    85.8667
  ],
  "DHALGAON": [
    23.7833,
    86.3667
  ],
  "DHAMALGAON": [
    20.7833,
    76.95
  ],
  "DHAMANGAON": [
    20.7833,
    76.95
  ],
  "DHAMARA GHAT": [
    25.9667,
    85.65
  ],
  "DHAMDHAMIA": [
    25.9667,
    85.65
  ],
  "DHAMNI HALT": [
    24.7167,
    79.3667
  ],
  "DHAMNOD BUS STAND": [
    23.7833,
    75.2333
  ],
  "DHAMORA": [
    23.2333,
    79.45
  ],
  "DHAMPUR": [
    29.3,
    78.5
  ],
  "DHAMTAN SAHI": [
    20.65,
    86.3
  ],
  "DHAMTARI": [
    20.7,
    81.55
  ],
  "DHAMUA": [
    25.0333,
    85.2333
  ],
  "DHANA KHERLI": [
    28.2333,
    77.0667
  ],
  "DHANA LADANP": [
    28.7,
    75.9667
  ],
  "DHANAKWADA": [
    19.9667,
    75.0667
  ],
  "DHANAKYA": [
    23.7833,
    79.3667
  ],
  "DHANAPUR-ORI": [
    17.7,
    78.4667
  ],
  "DHANARI": [
    29.2333,
    78.0667
  ],
  "DHANAURI": [
    24.7833,
    79.3667
  ],
  "DHANBAD JN.": [
    23.7833,
    86.45
  ],
  "DHANDARI KAL": [
    31.6333,
    75.35
  ],
  "DHANDHUKA": [
    22.3667,
    71.9833
  ],
  "DHANERA": [
    24.0167,
    71.7667
  ],
  "DHANERA BUS STAND": [
    24.0167,
    72.0333
  ],
  "DHANETA": [
    29.4667,
    75.0667
  ],
  "DHANG": [
    29.7667,
    79.0667
  ],
  "DHANGARIA PH": [
    24.7833,
    93.0667
  ],
  "DHANIACHHA": [
    25.9667,
    84.3667
  ],
  "DHANIOIAKHAL": [
    29.2333,
    79.45
  ],
  "DHANMANDAL": [
    26.3667,
    94.2
  ],
  "DHANOLI": [
    23.7833,
    79.3667
  ],
  "DHANORA (DEC": [
    19.85,
    77.9667
  ],
  "DHANPURA": [
    25.9667,
    85.3667
  ],
  "DHANSIMLA PH": [
    24.7833,
    93.0667
  ],
  "DHANSIRI": [
    25.7,
    93.15
  ],
  "DHANSU": [
    29.2333,
    75.0667
  ],
  "DHANSURA": [
    23.55,
    72.9667
  ],
  "DHANUVACHAPU": [
    15.4667,
    73.9333
  ],
  "DHANWAR": [
    24.0167,
    85.2667
  ],
  "DHAPARA DHAM": [
    26.3667,
    85.9667
  ],
  "DHAPDHAPI": [
    22.7833,
    88.4
  ],
  "DHARAKOH": [
    29.7833,
    79.0667
  ],
  "DHARAM KUNDI": [
    23.7833,
    79.3667
  ],
  "DHARAMPUR  H": [
    22.1989,
    74.3944
  ],
  "DHARAMPUR HI": [
    22.1989,
    74.3944
  ],
  "DHARAMTUL": [
    25.7833,
    89.6333
  ],
  "DHARANGAON": [
    21.3333,
    74.7
  ],
  "DHARESHWAR": [
    16.5333,
    74.4667
  ],
  "DHAREWADA": [
    18.0333,
    76.0333
  ],
  "DHARHARA": [
    25.0667,
    85.0667
  ],
  "DHARI": [
    21.3333,
    71.0333
  ],
  "DHARIWAL": [
    31.95,
    74.7833
  ],
  "DHARMABAD": [
    18.9,
    77.85
  ],
  "DHARMADAM HA": [
    22.2333,
    88.8667
  ],
  "DHARMANAGAR": [
    24.35,
    92.7667
  ],
  "DHARMAPURI": [
    12.1167,
    78.15
  ],
  "DHARMAPURI BUS STAND": [
    12.1333,
    78.1667
  ],
  "DHARMASTHALA BUS STAND": [
    12.95,
    75.3667
  ],
  "DHARMAVARAM": [
    14.4167,
    77.9667
  ],
  "DHARMINIYA": [
    24.7833,
    79.45
  ],
  "DHARNAODA": [
    22.2333,
    74.4
  ],
  "DHARODI": [
    24.7833,
    72.6167
  ],
  "DHARUADIHI": [
    23.7,
    86.45
  ],
  "DHARUR": [
    18.8167,
    76.2333
  ],
  "DHARWAD": [
    15.4667,
    75.0167
  ],
  "DHARWAD BUS STAND": [
    15.45,
    75.0167
  ],
  "DHARWADBYPASS BUS STAND": [
    15.4667,
    75.0333
  ],
  "DHASA": [
    24.35,
    72.6167
  ],
  "DHASA JN (MG": [
    25.7833,
    86.7833
  ],
  "DHASA JN (MG)": [
    24.35,
    72.6167
  ],
  "DHATRI GRAM": [
    25.7833,
    84.45
  ],
  "DHAULIMUHAN": [
    29.2333,
    79.6333
  ],
  "DHAULPUR": [
    26.7,
    77.8833
  ],
  "DHAUNI": [
    25.7833,
    84.6167
  ],
  "DHAURA": [
    26.7,
    80.7667
  ],
  "DHAURMUI JAG": [
    25.7833,
    83.45
  ],
  "DHAURSALAR H": [
    25.7833,
    83.6167
  ],
  "DHAVALAS": [
    22.2333,
    71.7833
  ],
  "DHEENA": [
    25.55,
    84.6167
  ],
  "DHEKIAJULI R": [
    26.7,
    93.7667
  ],
  "DHEKWAD": [
    21.2333,
    74.85
  ],
  "DHEMAJI": [
    27.4833,
    95.0667
  ],
  "DHENGLI PIMP": [
    19.9667,
    73.7667
  ],
  "DHENKANAL": [
    20.65,
    85.6
  ],
  "DHENKANAL BUS STAND": [
    20.65,
    85.6
  ],
  "DHIGAWARA": [
    28.2333,
    76.7833
  ],
  "DHILWAN": [
    31.0333,
    75.85
  ],
  "DHIMSIRI": [
    25.7833,
    86.45
  ],
  "DHINDA": [
    30.9667,
    76.35
  ],
  "DHINDIVANAM BUS STAND": [
    11.75,
    79.75
  ],
  "DHINDSA": [
    28.7333,
    76.7833
  ],
  "DHING": [
    26.4667,
    92.4667
  ],
  "DHING BAZAR": [
    26.4667,
    92.4667
  ],
  "DHINOJ": [
    23.2833,
    72.6333
  ],
  "DHIRERA": [
    29.0667,
    75.4667
  ],
  "DHIRGANJ": [
    27.3667,
    77.6333
  ],
  "DHIRPUR": [
    29.2333,
    75.9667
  ],
  "DHOBHI": [
    25.0667,
    85.6333
  ],
  "DHODA KHERI": [
    28.9667,
    75.9667
  ],
  "DHODHAR": [
    25.2833,
    71.7833
  ],
  "DHODRAMOHAR": [
    24.7833,
    72.7833
  ],
  "DHOKI": [
    19.9333,
    74.6333
  ],
  "DHOKI BUS STAND": [
    18.7833,
    76.0667
  ],
  "DHOLA JN": [
    22.7833,
    71.9667
  ],
  "DHOLA MAJRA": [
    30.9667,
    76.6333
  ],
  "DHOLBAZA": [
    25.0667,
    85.6333
  ],
  "DHOLI": [
    25.5333,
    85.6333
  ],
  "DHOLI (BHAL)": [
    22.3667,
    71.7833
  ],
  "DHOLIPAL": [
    26.7833,
    80.7833
  ],
  "DHOLKA": [
    22.7167,
    72.4333
  ],
  "DHOLPUR (NG)": [
    26.7,
    77.9
  ],
  "DHOLPUR BUS STAND": [
    26.7,
    77.9
  ],
  "DHONDHA DIH": [
    24.6167,
    84.0167
  ],
  "DHONDI HALT": [
    19.9333,
    74.6333
  ],
  "DHONE JN": [
    15.4333,
    77.8667
  ],
  "DHORAJI": [
    21.7333,
    70.4333
  ],
  "DHRANGADHRA": [
    24.0,
    71.4667
  ],
  "DHUANKHEDI": [
    21.6333,
    78.3667
  ],
  "DHUBRI": [
    26.0167,
    90.0167
  ],
  "DHUBULIA": [
    26.3667,
    90.5333
  ],
  "DHULE": [
    20.9,
    74.7833
  ],
  "DHULE BUS STAND": [
    20.9,
    74.7833
  ],
  "DHULIA BUS STAND": [
    20.9,
    74.7833
  ],
  "DHULIAN GANG": [
    24.5833,
    87.95
  ],
  "DHULKOT": [
    13.0667,
    80.2333
  ],
  "DHUPDHARA": [
    26.5667,
    93.2
  ],
  "DHUPGURI": [
    26.5667,
    88.9167
  ],
  "DHURANA": [
    29.2333,
    76.7833
  ],
  "DHURANT JWAS": [
    25.2833,
    76.3
  ],
  "DHURI JN.": [
    30.3667,
    75.8667
  ],
  "DHURWASIN  H": [
    24.6167,
    79.0667
  ],
  "DHUTRA": [
    23.6167,
    86.3667
  ],
  "DHUVA": [
    22.7833,
    71.9667
  ],
  "DHUWALA": [
    21.4447,
    85.4443
  ],
  "DIAMOND HARB": [
    22.2433,
    88.1933
  ],
  "DIARA": [
    25.5833,
    85.0167
  ],
  "DIBAI": [
    27.9667,
    78.2333
  ],
  "DIBNAPUR  HA": [
    23.7167,
    88.6333
  ],
  "DIBRUGARH": [
    27.4833,
    95.0167
  ],
  "DIBRUGARH TO": [
    27.4833,
    95.0167
  ],
  "DICHPALLI": [
    18.6333,
    79.3
  ],
  "DIDARGANJ RO": [
    25.3667,
    83.5667
  ],
  "DIDWANA": [
    27.4,
    74.5667
  ],
  "DIGARU": [
    26.4333,
    94.1667
  ],
  "DIGBOI": [
    27.3833,
    95.6333
  ],
  "DIGHA BRIDGE": [
    25.6333,
    85.1833
  ],
  "DIGHA FS": [
    21.6667,
    87.5167
  ],
  "DIGHA GHAT": [
    25.6333,
    85.1833
  ],
  "DIGHAL": [
    28.9667,
    76.7833
  ],
  "DIGHORI BUZU": [
    21.1833,
    79.05
  ],
  "DIGHWA DUBAU": [
    26.7167,
    83.4667
  ],
  "DIGHWARA": [
    25.7333,
    85.3667
  ],
  "DIGOD": [
    24.6333,
    76.0667
  ],
  "DIGRAS BUS STAND": [
    19.9667,
    76.1667
  ],
  "DIGSAR": [
    23.7,
    86.3167
  ],
  "DIGUVAMETTA": [
    14.0667,
    78.4667
  ],
  "DIHAKHO": [
    25.85,
    93.7667
  ],
  "DIJAOBRA": [
    26.7167,
    93.7333
  ],
  "DIKOM": [
    27.2333,
    95.4667
  ],
  "DILAWARNAGAR": [
    24.7,
    72.9667
  ],
  "DILDARNAGAR": [
    25.2333,
    83.6667
  ],
  "DILLIDEWANGA": [
    23.9667,
    86.3167
  ],
  "DILMILI": [
    22.7167,
    82.3667
  ],
  "DILWA": [
    25.0667,
    73.6
  ],
  "DIMAPUR": [
    25.9167,
    93.7333
  ],
  "DINANAGAR": [
    32.6,
    75.4667
  ],
  "DINDIGAL BUS STAND": [
    10.3667,
    77.9833
  ],
  "DINDIGUL BUS STAND": [
    10.3667,
    77.9833
  ],
  "DINDIGUL JN": [
    10.3667,
    77.95
  ],
  "DING": [
    26.7167,
    80.9333
  ],
  "DINGWAI": [
    29.35,
    75.0333
  ],
  "DINHATA": [
    26.0667,
    89.4667
  ],
  "DINHATA COLL": [
    26.0667,
    89.4667
  ],
  "DIPA": [
    23.2333,
    86.3167
  ],
  "DIPHU": [
    25.85,
    93.4333
  ],
  "DIPLANA": [
    29.3167,
    75.6
  ],
  "DIPORE": [
    23.2333,
    86.3167
  ],
  "DISA": [
    24.2667,
    72.1833
  ],
  "DITOKCHERRA": [
    25.2667,
    92.8667
  ],
  "DIU BUS STAND": [
    20.7167,
    70.9667
  ],
  "DIVA JN": [
    19.1667,
    73.0667
  ],
  "DIVINE NAGAR": [
    10.9667,
    76.9333
  ],
  "DIVITPALLI H": [
    17.35,
    78.4833
  ],
  "DIWAN KHAVAT": [
    18.0667,
    73.8667
  ],
  "DIWANA": [
    28.9667,
    76.6333
  ],
  "DIYATRA": [
    23.5333,
    86.3
  ],
  "DIYODAR": [
    24.45,
    71.7667
  ],
  "DIYURI  HALT": [
    23.3333,
    88.3333
  ],
  "DIYURI HALT": [
    19.1333,
    76.7833
  ],
  "DOBBSPET": [
    13.3167,
    77.1833
  ],
  "DODBALLAPUR": [
    13.1833,
    77.5667
  ],
  "DODBELE": [
    13.2333,
    77.0667
  ],
  "DODDAGHATTA": [
    12.9667,
    77.0667
  ],
  "DODDAMPATTI": [
    11.3667,
    77.7333
  ],
  "DODH": [
    32.7333,
    74.4667
  ],
  "DODJALA": [
    17.4667,
    78.4667
  ],
  "DOHRIGHAT": [
    25.7333,
    84.1833
  ],
  "DOHRU": [
    33.5333,
    74.95
  ],
  "DOIWALA": [
    29.7667,
    78.0667
  ],
  "DOKRA HALT": [
    24.7833,
    92.7833
  ],
  "DOKUR": [
    17.3667,
    78.4833
  ],
  "DOKWA": [
    20.0667,
    74.7833
  ],
  "DOLKALLU": [
    12.9667,
    77.0667
  ],
  "DOMBIVILI BUS STAND": [
    19.2167,
    73.1
  ],
  "DOMBIVLI": [
    19.2167,
    73.1
  ],
  "DOMBIVLI CTL": [
    19.2167,
    73.1
  ],
  "DOMINGARH": [
    23.1833,
    82.1833
  ],
  "DOMJUR": [
    22.6333,
    88.2333
  ],
  "DOMJUR ROAD": [
    22.6333,
    88.2333
  ],
  "DOMOHNI": [
    23.9,
    83.0333
  ],
  "DONAKONDA": [
    15.8333,
    79.4833
  ],
  "DONDACHIMCHI": [
    18.0667,
    73.8667
  ],
  "DONDAICHA": [
    21.1667,
    75.7
  ],
  "DONDAICHA BUS STAND": [
    21.3167,
    74.0667
  ],
  "DONGAON BUS STAND": [
    20.2667,
    76.7833
  ],
  "DONGAR GARH": [
    21.3667,
    80.75
  ],
  "DONGARGAON": [
    21.3667,
    80.75
  ],
  "DONGRIBUZURG": [
    20.0667,
    74.7833
  ],
  "DONKINAVALAS": [
    20.7833,
    77.2833
  ],
  "DONKINAVALASA": [
    18.3167,
    83.5333
  ],
  "DORAHA": [
    30.7,
    76.8167
  ],
  "DORAVARICHAT": [
    15.6333,
    78.05
  ],
  "DORNAHALLI": [
    12.9667,
    77.0667
  ],
  "DORNAKAL JN": [
    17.45,
    80.1333
  ],
  "DORNAKAL JN.": [
    21.1333,
    81.3667
  ],
  "DOSAPADU": [
    16.5983,
    80.9639
  ],
  "DOSVADA": [
    21.1667,
    81.2667
  ],
  "DR SHRI KRIS": [
    17.4133,
    78.4936
  ],
  "DRAKSHARAMA": [
    16.7833,
    82.05
  ],
  "DUAN": [
    23.6333,
    86.35
  ],
  "DUBAHA": [
    25.5333,
    85.0667
  ],
  "DUBIA": [
    24.65,
    84.7833
  ],
  "DUBRAJPUR": [
    23.7833,
    86.8167
  ],
  "DUBRIKALAN": [
    22.7167,
    81.8667
  ],
  "DUDAHI": [
    25.2833,
    83.2333
  ],
  "DUDDUKURU BUS STAND": [
    16.5833,
    80.7833
  ],
  "DUDH SAGAR": [
    23.0167,
    72.6167
  ],
  "DUDHAI BUS STAND": [
    29.7667,
    77.2833
  ],
  "DUDHANI": [
    17.7167,
    75.9667
  ],
  "DUDHAUNDA (H": [
    26.7833,
    80.7833
  ],
  "DUDHAUNDA (H)": [
    25.3667,
    83.2333
  ],
  "DUDHIA KHURD": [
    26.7167,
    82.9333
  ],
  "DUDHINAGAR": [
    23.7667,
    86.45
  ],
  "DUDHNOI": [
    25.95,
    91.6333
  ],
  "DUDHWAKHARA": [
    25.3667,
    83.2333
  ],
  "DUDIA": [
    29.7833,
    77.3
  ],
  "DUDWA": [
    27.4667,
    80.95
  ],
  "DUDWINDI": [
    23.7833,
    86.8167
  ],
  "DUGANPUR": [
    24.7,
    79.3167
  ],
  "DUGDA WASHAR": [
    23.6167,
    85.3667
  ],
  "DUGDOL HALT": [
    24.6167,
    84.0167
  ],
  "DUGGIRALA": [
    16.3667,
    80.6333
  ],
  "DUHAI": [
    28.7,
    77.35
  ],
  "DUKHERI": [
    29.7833,
    77.3
  ],
  "DULAKHAPATNA": [
    20.65,
    85.85
  ],
  "DULARIYA": [
    24.65,
    79.3167
  ],
  "DULIAJAN": [
    27.2833,
    95.3167
  ],
  "DULLABCHERRA": [
    24.2333,
    92.8667
  ],
  "DULLAHAPUR": [
    25.95,
    84.45
  ],
  "DULMERA": [
    25.3667,
    83.2333
  ],
  "DULRASAR": [
    28.7,
    75.9667
  ],
  "DUM DUM JN.": [
    22.6333,
    88.4167
  ],
  "DUM DUMA TOW": [
    27.5833,
    95.9833
  ],
  "DUMARA": [
    25.3667,
    83.2333
  ],
  "DUMARI HALT": [
    25.3667,
    85.3667
  ],
  "DUMARIYA": [
    25.3667,
    85.3667
  ],
  "DUMDANGI": [
    25.3667,
    87.2667
  ],
  "DUMDUM CANTO": [
    22.6333,
    88.4167
  ],
  "DUMETRA": [
    24.5333,
    85.0667
  ],
  "DUMKA": [
    24.2667,
    87.25
  ],
  "DUMMURIPUT": [
    18.5167,
    83.4667
  ],
  "DUMRAON": [
    25.5667,
    84.3667
  ],
  "DUMRI BIHAR": [
    24.45,
    85.6
  ],
  "DUMRI JUARA": [
    23.9667,
    85.9667
  ],
  "DUMRIKHURD": [
    24.4667,
    85.6333
  ],
  "DUMURDAHA": [
    22.9667,
    86.6333
  ],
  "DUNDARA": [
    26.7833,
    71.45
  ],
  "DUNDI": [
    25.9667,
    79.45
  ],
  "DUNDLOD MUKA": [
    28.3,
    75.9
  ],
  "DUNGAR ROAD": [
    24.7833,
    72.8833
  ],
  "DUNGARPUR BUS STAND": [
    23.85,
    73.7167
  ],
  "DUNGRI": [
    21.1833,
    70.3667
  ],
  "DUNGRIPALI": [
    21.6167,
    83.6167
  ],
  "DUPADU": [
    15.1333,
    77.3
  ],
  "DURAUNDHA JN": [
    26.1,
    84.4
  ],
  "DURG": [
    21.1833,
    81.2833
  ],
  "DURG BUS STAND": [
    21.1833,
    81.2833
  ],
  "DURGACHAK": [
    22.0667,
    88.25
  ],
  "DURGACHAK TO": [
    22.0667,
    88.25
  ],
  "DURGADA GATE": [
    17.6833,
    83.2167
  ],
  "DURGANAGAR": [
    22.6167,
    88.3667
  ],
  "DURGAPUR": [
    23.5167,
    87.3167
  ],
  "DURGAPUR BUS STAND": [
    23.5167,
    87.3167
  ],
  "DURGAPURA": [
    26.7833,
    75.7833
  ],
  "DURGAPURI": [
    25.9667,
    84.3667
  ],
  "DURGAUTI": [
    25.0667,
    85.3667
  ],
  "DUSI": [
    12.7667,
    79.7
  ],
  "DUSKHEDA": [
    21.55,
    79.3
  ],
  "DUVVADA": [
    17.6833,
    83.1333
  ],
  "DWARAPUDI": [
    16.9667,
    82.25
  ],
  "DWARKA": [
    22.2333,
    68.9667
  ],
  "DWARKA BUS STAND": [
    22.2333,
    68.9667
  ],
  "DWARKAGANJ": [
    26.7833,
    83.1
  ],
  "EDAMANN": [
    10.9667,
    76.5333
  ],
  "EDAPPAL BUS STAND": [
    10.7833,
    76.0333
  ],
  "EDAPPALLY BUS STAND": [
    10.0333,
    76.3167
  ],
  "EDAVAI": [
    11.0667,
    76.2333
  ],
  "EDDULADODDI": [
    14.4667,
    77.5667
  ],
  "EDEN GARDENS": [
    22.5667,
    88.3667
  ],
  "EENGAPUZHA BUS STAND": [
    9.65,
    76.45
  ],
  "EGATTUR": [
    12.7833,
    80.0667
  ],
  "EKAMBARAKUPP": [
    13.0667,
    79.7833
  ],
  "EKANGAR SARA": [
    25.9667,
    83.5667
  ],
  "EKCHARI": [
    24.6333,
    87.4667
  ],
  "EKDIL": [
    25.9667,
    83.5667
  ],
  "EKLAKHI": [
    24.6333,
    87.4667
  ],
  "EKMA": [
    26.7,
    84.35
  ],
  "ELAMANCHILI": [
    16.4833,
    81.8667
  ],
  "ELAMANUR": [
    10.9667,
    79.2167
  ],
  "ELATTUR": [
    11.2167,
    75.95
  ],
  "ELAVUR": [
    13.4333,
    80.0333
  ],
  "ELIMALA": [
    11.9,
    75.3667
  ],
  "ELLENABAD": [
    29.45,
    74.6333
  ],
  "ELURU": [
    16.7,
    81.1
  ],
  "ELURU BUS STAND": [
    16.7167,
    81.1
  ],
  "ELURUPADU BUS STAND": [
    16.7167,
    81.1
  ],
  "ENNORE": [
    13.2167,
    80.3167
  ],
  "ERALIGUL": [
    14.4667,
    77.5667
  ],
  "ERANDOL BUS STAND": [
    20.9167,
    75.3167
  ],
  "ERANIEL": [
    8.1833,
    77.65
  ],
  "ERATTUPETTA BUS STAND": [
    9.7,
    76.7667
  ],
  "ERICH ROAD": [
    11.2167,
    78.2333
  ],
  "ERIODU": [
    11.3,
    78.6333
  ],
  "ERNAKULAM (BY PASS) BUS STAND": [
    9.9667,
    76.2833
  ],
  "ERNAKULAM TO": [
    9.9667,
    76.2833
  ],
  "ERNAKULAM. J": [
    9.9667,
    76.2833
  ],
  "ERODE (SITHODE) BUS STAND": [
    11.3333,
    77.7167
  ],
  "ERODE BUS STAND": [
    11.3333,
    77.7167
  ],
  "ERODE JN.": [
    11.35,
    77.7167
  ],
  "ERRUPALEM": [
    16.6167,
    80.6167
  ],
  "ERUMAPATTI BUS STAND": [
    11.0667,
    77.7
  ],
  "ERUMELI BUS STAND": [
    9.4667,
    76.7667
  ],
  "ERVADI BUS STAND": [
    10.7833,
    79.5667
  ],
  "ETAH": [
    27.55,
    78.6667
  ],
  "ETAWAH": [
    26.7667,
    79.0333
  ],
  "ETMADPUR": [
    26.9667,
    78.6333
  ],
  "ETTAKKOT": [
    10.0333,
    76.7833
  ],
  "ETTAPUR ROAD": [
    11.2333,
    77.7
  ],
  "ETTIMADAI": [
    10.9333,
    76.9667
  ],
  "ETTUMANOOR BUS STAND": [
    9.65,
    76.55
  ],
  "ETTUMANUR": [
    9.65,
    76.5333
  ],
  "EZHUKONE": [
    9.0333,
    76.5667
  ],
  "EZHUPUNNA": [
    9.6333,
    76.3333
  ],
  "FAIZABAD JN.": [
    26.7833,
    82.1333
  ],
  "FAIZPUR BUS STAND": [
    20.95,
    76.0667
  ],
  "FAIZULLAPUR": [
    26.7833,
    82.1333
  ],
  "FAKHARPUR HA": [
    25.9667,
    83.5833
  ],
  "FAKHRABAD HA": [
    27.3667,
    79.5
  ],
  "FAKIRAGRAM J": [
    26.5,
    90.6333
  ],
  "FALAKATA": [
    26.5333,
    89.2
  ],
  "FALAKNUMA": [
    17.3667,
    78.4833
  ],
  "FALIMARI": [
    26.6167,
    88.7667
  ],
  "FALNA": [
    25.9667,
    72.6167
  ],
  "FAQARSAR": [
    29.7833,
    77.3
  ],
  "FARAH": [
    27.3,
    77.4667
  ],
  "FARAH TOWN": [
    27.3,
    77.4667
  ],
  "FARHANTNAGAR": [
    28.7,
    77.0667
  ],
  "FARHEDI HALT": [
    25.9667,
    83.5833
  ],
  "FARIDABAD": [
    28.4167,
    77.3167
  ],
  "FARIDABAD NE": [
    28.4167,
    77.3167
  ],
  "FARIDAHA": [
    25.9667,
    83.5833
  ],
  "FARIDKOT": [
    30.6667,
    74.75
  ],
  "FARIDKOT BUS STAND": [
    30.6667,
    74.75
  ],
  "FARRUKHABAD": [
    27.3667,
    79.5
  ],
  "FARUKHNAGAR": [
    28.7833,
    76.85
  ],
  "FATEH NAGAR": [
    28.7,
    77.0667
  ],
  "FATEH SINGHW": [
    29.7833,
    73.95
  ],
  "FATEHABAD": [
    29.5167,
    75.4667
  ],
  "FATEHABAD JN": [
    29.5167,
    75.4667
  ],
  "FATEHGARH": [
    29.9733,
    74.9458
  ],
  "FATEHGARH CH": [
    29.9733,
    74.9458
  ],
  "FATEHGARH HA": [
    29.9733,
    74.9458
  ],
  "FATEHGARH SA": [
    29.9733,
    74.9458
  ],
  "FATEHNAGAR": [
    24.8667,
    74.6333
  ],
  "FATEHNAGAR BUS STAND": [
    24.8667,
    74.6333
  ],
  "FATEHPUR": [
    25.4667,
    80.8
  ],
  "FATEHPUR CHA": [
    28.9667,
    75.9667
  ],
  "FATEHPUR-SHE": [
    25.8833,
    80.7833
  ],
  "FATEHPUR-SIK": [
    27.0833,
    77.6333
  ],
  "FATEHSINGHPU": [
    26.0667,
    76.2333
  ],
  "FATUHA": [
    25.5333,
    85.3167
  ],
  "FATUHI": [
    25.5333,
    85.3167
  ],
  "FAZALPUR": [
    29.3667,
    75.0167
  ],
  "FAZILKA BUS STAND": [
    30.4,
    74.0167
  ],
  "FAZILKA JN.": [
    30.4,
    74.0167
  ],
  "FEROK": [
    11.0167,
    76.05
  ],
  "FEROZESHAH": [
    29.2167,
    74.65
  ],
  "FEROZPUR BUS STAND": [
    30.9167,
    74.5833
  ],
  "FIROZABAD": [
    27.1667,
    78.4167
  ],
  "FIROZPUR CAN": [
    30.9167,
    74.5833
  ],
  "FIROZPUR CIT": [
    30.9167,
    74.5833
  ],
  "FORBESGANJ J": [
    26.2833,
    87.2667
  ],
  "FULESWAR": [
    22.2167,
    87.95
  ],
  "FUNGO HALT": [
    24.7833,
    93.0667
  ],
  "FURKATING JN": [
    26.8833,
    94.5167
  ],
  "FURSATGANJ": [
    26.05,
    83.2833
  ],
  "G.RAMACHANDR": [
    16.3167,
    80.4667
  ],
  "GACHHIPURA": [
    25.3167,
    85.4
  ],
  "GADADHARPUR": [
    23.5333,
    86.3
  ],
  "GADAG BUS STAND": [
    15.5333,
    75.6333
  ],
  "GADAG JN.": [
    15.4167,
    75.6167
  ],
  "GADARWARA": [
    22.9,
    79.5833
  ],
  "GADDANKERI CROSS BUS STAND": [
    20.5553,
    75.5553
  ],
  "GADHAKADA": [
    21.6333,
    80.7833
  ],
  "GADHWALA": [
    29.3667,
    75.0167
  ],
  "GADIGANURU": [
    14.7,
    75.3667
  ],
  "GADRA ROAD": [
    25.95,
    72.6167
  ],
  "GADU BUS STAND": [
    23.123,
    85.456
  ],
  "GADWAL": [
    16.2333,
    77.7833
  ],
  "GAGARIYA": [
    25.3167,
    71.3667
  ],
  "GAHLOTA": [
    28.5833,
    75.7833
  ],
  "GAHMAR": [
    25.8667,
    84.2833
  ],
  "GAHNDRAN HAL": [
    31.0667,
    76.3333
  ],
  "GAHRI BHAGI": [
    29.9667,
    76.7833
  ],
  "GAIGAON": [
    20.6333,
    74.7
  ],
  "GAIGHAT HALT": [
    26.2333,
    85.95
  ],
  "GAINJAHWA": [
    26.9667,
    83.35
  ],
  "GAINSARI JN": [
    27.3667,
    83.2667
  ],
  "GAIPURA": [
    25.9667,
    78.0667
  ],
  "GAISAL": [
    25.3667,
    87.7333
  ],
  "GAJAPATI NAG": [
    18.9667,
    84.2
  ],
  "GAJARA BAHAR": [
    24.6333,
    79.3
  ],
  "GAJJELAKONDA": [
    17.7833,
    82.9667
  ],
  "GAJNER": [
    27.3667,
    74.2833
  ],
  "GAJRAULA JN.": [
    28.85,
    78.2333
  ],
  "GAJSINGHPUR": [
    29.5333,
    74.45
  ],
  "GAJU HALT": [
    25.7833,
    85.4667
  ],
  "GAJULAGUDEN": [
    18.3167,
    83.2333
  ],
  "GAJUWAKA BUS STAND": [
    17.7333,
    83.0833
  ],
  "GAJUWALA HAL": [
    29.3667,
    75.0667
  ],
  "GALAN": [
    23.7,
    72.9667
  ],
  "GALGALIA": [
    22.55,
    86.85
  ],
  "GALSI": [
    23.4667,
    88.2167
  ],
  "GALUDIH": [
    22.7167,
    86.4667
  ],
  "GAMANI": [
    24.3667,
    72.6333
  ],
  "GAMBHIR ROAD": [
    24.6333,
    73.0667
  ],
  "GAMHARIA": [
    22.7833,
    86.0667
  ],
  "GANAUR": [
    29.0667,
    77.0167
  ],
  "GANDHIDHAM BUS STAND": [
    23.1333,
    88.7333
  ],
  "GANDHIDHAM J": [
    23.0667,
    70.1
  ],
  "GANDHIGRAM": [
    21.9667,
    71.7833
  ],
  "GANDHINAGAR": [
    23.2167,
    72.65
  ],
  "GANDHINAGAR BUS STAND": [
    23.183,
    72.533
  ],
  "GANDHIPURAM": [
    11.0167,
    76.9667
  ],
  "GANESHGANJ": [
    24.7,
    79.0667
  ],
  "GANGA KHER": [
    29.7833,
    77.35
  ],
  "GANGA YAPALL": [
    17.7833,
    83.5333
  ],
  "GANGADHARA": [
    21.65,
    73.0167
  ],
  "GANGADHARPUR": [
    20.4667,
    85.6
  ],
  "GANGADHRA": [
    23.4333,
    72.6333
  ],
  "GANGAGANJ": [
    25.9667,
    80.7
  ],
  "GANGAGARH (H": [
    25.9667,
    79.3667
  ],
  "GANGAGHAT": [
    25.95,
    84.4667
  ],
  "GANGAIKONDAN": [
    8.8833,
    77.7667
  ],
  "GANGAJHARI": [
    20.9333,
    79.0667
  ],
  "GANGAKHED BUS STAND": [
    20.2833,
    78.7833
  ],
  "GANGANAGAR BUS STAND": [
    29.2333,
    74.7333
  ],
  "GANGANIA": [
    22.9667,
    86.3667
  ],
  "GANGANPALLE": [
    14.5333,
    78.2667
  ],
  "GANGAPUR BUS STAND": [
    26.1234,
    74.789
  ],
  "GANGAPUR CIT": [
    24.7333,
    76.1667
  ],
  "GANGAPUR ROA": [
    24.7333,
    76.1833
  ],
  "GANGARAMPUR": [
    23.45,
    87.0667
  ],
  "GANGATIKURI": [
    22.9667,
    87.9667
  ],
  "GANGAULI (HA": [
    25.2333,
    85.4
  ],
  "GANGAVARAM H": [
    17.45,
    81.6333
  ],
  "GANGAWATI BUS STAND": [
    18.2333,
    76.2333
  ],
  "GANGINENI": [
    16.9667,
    80.0667
  ],
  "GANGIWARA": [
    24.7333,
    76.1833
  ],
  "GANGNAPUR": [
    19.8833,
    75.5833
  ],
  "GANGOLLI BUS STAND": [
    13.7333,
    74.7333
  ],
  "GANGPUR": [
    20.5667,
    80.5167
  ],
  "GANGRAR": [
    24.4,
    74.9333
  ],
  "GANGRAUL HAL": [
    26.4667,
    79.4
  ],
  "GANGSAR JAIT": [
    31.2333,
    75.9667
  ],
  "GANGUWADA": [
    18.4667,
    83.3667
  ],
  "GANGWA PUR (": [
    26.4667,
    83.0667
  ],
  "GANI DHAM HA": [
    23.2333,
    69.7667
  ],
  "GANJ  KHWAJA": [
    26.4667,
    80.3333
  ],
  "GANJ BASODA": [
    23.5333,
    77.7833
  ],
  "GANJ DUNDWAR": [
    25.9667,
    83.2333
  ],
  "GANJ MURADAB": [
    28.2833,
    79.0667
  ],
  "GANJAM": [
    19.3833,
    85.0667
  ],
  "GANKAR": [
    24.6167,
    92.7833
  ],
  "GANKHERA HAL": [
    18.4667,
    74.5667
  ],
  "GANNAVARAM": [
    16.6333,
    80.8
  ],
  "GANNAVARAM BUS STAND": [
    16.3333,
    80.7833
  ],
  "GANPATIPULE BUS STAND": [
    17.2833,
    73.2833
  ],
  "GANTALKATTE BUS STAND": [
    13.2833,
    74.7833
  ],
  "GARAHANI": [
    24.7,
    84.1333
  ],
  "GARBETA": [
    22.8667,
    86.95
  ],
  "GAREA BIHAR": [
    25.3667,
    87.6167
  ],
  "GARH BANALI": [
    29.3667,
    75.7
  ],
  "GARH-DHRUBBE": [
    29.3667,
    75.7
  ],
  "GARHA": [
    23.7833,
    79.4667
  ],
  "GARHA GOODS": [
    23.7833,
    79.4667
  ],
  "GARHARA": [
    25.3667,
    85.4
  ],
  "GARHI HARSAR": [
    28.2167,
    77.05
  ],
  "GARHI MANIKP": [
    27.0333,
    77.95
  ],
  "GARHI SANDRA": [
    29.75,
    76.4
  ],
  "GARHMAU": [
    26.3667,
    82.5333
  ],
  "GARHMUKTESAR": [
    28.7833,
    77.4333
  ],
  "GARHNOKHA": [
    25.4333,
    85.5
  ],
  "GARHSHANKAR": [
    31.05,
    76.1333
  ],
  "GARHWA": [
    24.1667,
    83.7833
  ],
  "GARIA": [
    22.3667,
    88.3667
  ],
  "GARIFA": [
    22.7333,
    88.3667
  ],
  "GARIVIDI": [
    18.05,
    83.3667
  ],
  "GARJAIPUR": [
    25.6,
    84.6167
  ],
  "GARKHA F": [
    25.95,
    84.7
  ],
  "GARLA": [
    18.0333,
    81.0667
  ],
  "GARLADINNE": [
    14.7667,
    78.1333
  ],
  "GARMADI": [
    15.7167,
    75.7
  ],
  "GARNA SAHIB": [
    31.7167,
    75.0333
  ],
  "GAROPARA HAL": [
    23.7,
    88.45
  ],
  "GAROTH": [
    24.1667,
    75.65
  ],
  "GARPOS": [
    23.6167,
    86.3
  ],
  "GARRA": [
    23.85,
    84.6167
  ],
  "GARUDABILLI": [
    18.3667,
    82.8667
  ],
  "GARWA ROAD J": [
    24.1667,
    83.7833
  ],
  "GATORA": [
    24.7833,
    79.4
  ],
  "GATRA HALT": [
    26.2333,
    91.65
  ],
  "GAUCHHARI": [
    24.4,
    92.75
  ],
  "GAUDGAON": [
    26.9,
    80.75
  ],
  "GAUNTRA": [
    22.6167,
    82.0333
  ],
  "GAUR": [
    26.5667,
    83.2667
  ],
  "GAURA": [
    25.3667,
    84.7833
  ],
  "GAURI BAZAR": [
    26.5667,
    83.2667
  ],
  "GAURI SHRI R": [
    29.05,
    79.1
  ],
  "GAURIBIDANUR": [
    13.6167,
    77.4667
  ],
  "GAURIGANJ": [
    26.2,
    82.6667
  ],
  "GAURIPUR": [
    26.0667,
    90.9667
  ],
  "GAURIYAMAU": [
    27.6,
    80.45
  ],
  "GAUSHALA F": [
    25.3667,
    85.4
  ],
  "GAUTAM STHAN": [
    27.7,
    80.65
  ],
  "GAUTAMDHARA": [
    29.2333,
    79.6333
  ],
  "GAUTAMPURA R": [
    23.2333,
    72.9667
  ],
  "GAYA BUS STAND": [
    24.1833,
    82.2333
  ],
  "GAYA JN.": [
    24.7833,
    85.0
  ],
  "GAYABARI": [
    24.7833,
    87.7833
  ],
  "GAZOLE": [
    25.2167,
    88.1833
  ],
  "GAZULAPALLI": [
    16.7,
    80.85
  ],
  "GEDE": [
    23.4333,
    88.1333
  ],
  "GEGAL AKHRI": [
    27.5333,
    74.0667
  ],
  "GEONG  HALT": [
    18.2333,
    76.2333
  ],
  "GEONG HALT": [
    26.3667,
    92.7667
  ],
  "GERATPUR": [
    23.3667,
    72.65
  ],
  "GETOR JAGATP": [
    24.6333,
    79.0333
  ],
  "GEVRA-ROAD": [
    22.6167,
    82.65
  ],
  "GHAGGHAR": [
    29.45,
    75.05
  ],
  "GHAGHARA GHA": [
    25.9667,
    84.1833
  ],
  "GHAGWAL": [
    32.6167,
    75.0333
  ],
  "GHAL KALAN": [
    31.2333,
    76.3167
  ],
  "GHANAULI": [
    31.2333,
    76.3167
  ],
  "GHANDHI SMRU": [
    25.9667,
    83.2167
  ],
  "GHANPUR": [
    18.0333,
    79.5333
  ],
  "GHANTIKAL NI": [
    17.0667,
    78.4667
  ],
  "GHARAUNDA": [
    29.9667,
    77.05
  ],
  "GHASARA HALT": [
    25.7833,
    85.9667
  ],
  "GHASO": [
    24.7833,
    84.7833
  ],
  "GHAT KOPAR": [
    19.2333,
    72.85
  ],
  "GHATALA": [
    18.9667,
    73.3
  ],
  "GHATAMPUR": [
    26.1333,
    79.5667
  ],
  "GHATERA": [
    24.6333,
    79.0333
  ],
  "GHATIGAON": [
    24.6333,
    79.0333
  ],
  "GHATKAVARANA": [
    21.2333,
    79.05
  ],
  "GHATKESAR": [
    17.5833,
    78.6833
  ],
  "GHATNANDUR": [
    19.55,
    78.3167
  ],
  "GHATPINDRAI": [
    21.6167,
    78.2167
  ],
  "GHATPRABHA": [
    16.5667,
    74.95
  ],
  "GHATPURI": [
    20.0667,
    78.4667
  ],
  "GHATSILA": [
    22.6,
    86.4667
  ],
  "GHATWAD": [
    20.6167,
    76.0333
  ],
  "GHAUSGANJ": [
    26.1167,
    82.0667
  ],
  "GHAZIABAD JN": [
    28.6667,
    77.4167
  ],
  "GHAZIPUR CIT": [
    25.5667,
    83.5667
  ],
  "GHAZIPUR GHA": [
    25.5667,
    83.5667
  ],
  "GHEVRA": [
    28.7,
    77.05
  ],
  "GHIALA": [
    31.2333,
    76.3167
  ],
  "GHOGHA": [
    21.6333,
    72.2833
  ],
  "GHOGI BARIAR": [
    24.7833,
    84.7833
  ],
  "GHOGRAPAR": [
    26.7833,
    92.7833
  ],
  "GHOKSADANGA": [
    26.4833,
    89.5333
  ],
  "GHOLVAD": [
    20.0833,
    72.7833
  ],
  "GHONSOR": [
    22.3167,
    78.6333
  ],
  "GHORADONGRI": [
    22.2167,
    78.7667
  ],
  "GHORAGHAT HAL": [
    23.0667,
    87.2333
  ],
  "GHORAGHATA": [
    23.0667,
    87.2333
  ],
  "GHORASAHAN": [
    26.9667,
    84.8667
  ],
  "GHORAWADI": [
    19.0667,
    73.8667
  ],
  "GHORGHAT HAL": [
    21.1333,
    82.7333
  ],
  "GHORI  HALT": [
    23.4442,
    74.4442
  ],
  "GHORI HALT": [
    25.9667,
    83.6333
  ],
  "GHORMARA": [
    24.7833,
    87.6333
  ],
  "GHORPURI": [
    18.5333,
    73.8667
  ],
  "GHOSHAWAR": [
    25.3667,
    83.5667
  ],
  "GHOSI": [
    26.1167,
    83.5333
  ],
  "GHOSIPURA": [
    25.7833,
    84.0667
  ],
  "GHOSRANA": [
    24.7833,
    87.6333
  ],
  "GHOSUNDA": [
    24.7833,
    87.6333
  ],
  "GHOTI": [
    19.7167,
    73.6167
  ],
  "GHOVARASH GH": [
    25.7833,
    84.0667
  ],
  "GHUGHULI": [
    25.7833,
    84.0667
  ],
  "GHUM": [
    27.3667,
    88.2667
  ],
  "GHUNAS HALT": [
    25.7833,
    84.0667
  ],
  "GHUNDANKHAPA": [
    21.7833,
    80.7833
  ],
  "GHUNGHUTI": [
    24.7833,
    87.6333
  ],
  "GHUSIA HALT": [
    25.7833,
    84.0667
  ],
  "GHUTAI": [
    25.7833,
    84.0667
  ],
  "GHUTIARI SHA": [
    22.3667,
    88.3667
  ],
  "GHUTKU": [
    23.3667,
    84.7833
  ],
  "GIANI ZAIL S": [
    31.0667,
    75.9667
  ],
  "GIDAM": [
    19.3667,
    81.3667
  ],
  "GIDANAHALLI": [
    14.7833,
    75.7833
  ],
  "GIDARPINDI": [
    31.0667,
    75.9667
  ],
  "GIDDALUR": [
    15.3667,
    78.9333
  ],
  "GIDDALUR BUS STAND": [
    15.7833,
    79.2833
  ],
  "GIDDARBAHA": [
    30.2,
    74.65
  ],
  "GIDHAUR": [
    25.7833,
    84.0667
  ],
  "GIDHNI": [
    23.7833,
    84.7833
  ],
  "GILL": [
    30.3667,
    75.5667
  ],
  "GINIGERA": [
    16.2167,
    76.6333
  ],
  "GIR GADHADA": [
    21.6333,
    70.6
  ],
  "GIR GADHARA": [
    21.6333,
    70.6
  ],
  "GIRDHARPUR": [
    29.7833,
    76.7833
  ],
  "GIRDIH": [
    24.0167,
    86.3
  ],
  "GIRI MAIDAN": [
    25.7833,
    85.5333
  ],
  "GIRWAR": [
    24.7167,
    84.0167
  ],
  "GOA AIRPORT": [
    15.3833,
    73.9833
  ],
  "GOA BUS STAND": [
    15.5,
    73.8167
  ],
  "GOA-MADGAON BUS STAND": [
    15.4333,
    73.8833
  ],
  "GOA-MAPUSA BUS STAND": [
    15.6233,
    73.8464
  ],
  "GOA-PANJIM BUS STAND": [
    15.4833,
    73.8333
  ],
  "GOALDIH": [
    23.7333,
    86.4667
  ],
  "GOALPARA  TO": [
    26.1667,
    90.6167
  ],
  "GOAMADGAON BUS STAND": [
    15.3833,
    73.9833
  ],
  "GOAMAPUSA BUS STAND": [
    15.6833,
    73.8833
  ],
  "GOAPANJIM BUS STAND": [
    15.5233,
    73.8464
  ],
  "GOBARDANGA": [
    22.8667,
    88.7333
  ],
  "GOBERWAHI": [
    24.0667,
    84.4667
  ],
  "GOBI BUS STAND": [
    11.2833,
    77.2833
  ],
  "GOBICHETTIPALAYAM BUS STAND": [
    11.0667,
    77.3333
  ],
  "GOBINDPUR DU": [
    23.8167,
    86.5167
  ],
  "GOBRA": [
    24.7833,
    92.7833
  ],
  "GOCHARAN": [
    22.8667,
    88.6333
  ],
  "GODAMGURA": [
    20.6333,
    79.2333
  ],
  "GODAPEASAL": [
    19.6333,
    79.2333
  ],
  "GODAVRI": [
    19.45,
    79.2833
  ],
  "GODBHAGA": [
    23.65,
    86.35
  ],
  "GODHA": [
    25.45,
    83.5667
  ],
  "GODHANI": [
    21.2333,
    79.45
  ],
  "GODHNESHWAR": [
    20.6333,
    78.6333
  ],
  "GODHRA (AMBE DHAM) BUS STAND": [
    22.7833,
    73.7833
  ],
  "GODHRA BUS STAND": [
    22.7833,
    73.7833
  ],
  "GODHRA JN.": [
    22.75,
    73.6167
  ],
  "GOGAMERI": [
    29.35,
    75.0167
  ],
  "GOGAMUKH": [
    27.7833,
    95.35
  ],
  "GOGI POTHIA": [
    25.7833,
    86.0667
  ],
  "GOGUNDA BUS STAND": [
    24.7833,
    73.7333
  ],
  "GOHAD ROAD H": [
    26.4333,
    78.4333
  ],
  "GOHANA": [
    29.1333,
    76.7
  ],
  "GOHPUR": [
    23.9,
    86.0667
  ],
  "GOILKERA": [
    22.6167,
    85.4667
  ],
  "GOINDWAL SAH": [
    31.3667,
    75.6
  ],
  "GOKAK BUS STAND": [
    16.1667,
    74.8167
  ],
  "GOKAK ROAD": [
    16.1833,
    74.7833
  ],
  "GOKARNA BUS STAND": [
    14.7833,
    74.1833
  ],
  "GOKARNA CROSS BUS STAND": [
    14.4833,
    74.2833
  ],
  "GOKARNA ROAD": [
    14.55,
    74.3167
  ],
  "GOKARNACROSS BUS STAND": [
    14.7833,
    74.2833
  ],
  "GOKULGARH": [
    28.7333,
    76.2833
  ],
  "GOKULPUR": [
    24.7833,
    92.7833
  ],
  "GOLA ROAD": [
    25.1667,
    83.2
  ],
  "GOLABAI": [
    20.6333,
    79.2333
  ],
  "GOLAGHAT": [
    26.5167,
    93.9667
  ],
  "GOLAKGANJ": [
    26.0667,
    90.6167
  ],
  "GOLANA  HALT": [
    24.7833,
    92.7833
  ],
  "GOLANTHRA": [
    19.6333,
    79.2333
  ],
  "GOLAPATTI": [
    26.5167,
    93.9667
  ],
  "GOLDEENGANJ": [
    24.7833,
    92.7833
  ],
  "GOLE": [
    29.2333,
    75.0167
  ],
  "GOLEHWALA": [
    30.0667,
    74.2833
  ],
  "GOLHALLI": [
    13.7833,
    75.6333
  ],
  "GOLIANGADI BUS STAND": [
    22.5333,
    72.7333
  ],
  "GOLLAPALLI": [
    17.0667,
    78.2833
  ],
  "GOLLAPROLU": [
    17.3667,
    82.4667
  ],
  "GOLLAPUDI BUS STAND": [
    17.7833,
    78.2833
  ],
  "GOLSAR": [
    25.1833,
    70.2333
  ],
  "GOMANGALAM": [
    10.7667,
    78.8667
  ],
  "GOMTA": [
    24.7833,
    84.0667
  ],
  "GOMTINAGAR F": [
    26.7833,
    80.9667
  ],
  "GOND UMRI": [
    20.4667,
    79.7667
  ],
  "GONDA JN.": [
    27.1333,
    81.9667
  ],
  "GONDA KACHAH": [
    27.1333,
    81.9667
  ],
  "GONDAL": [
    22.0333,
    70.7833
  ],
  "GONDIA BUS STAND": [
    21.4333,
    80.2333
  ],
  "GONDIA JN.": [
    21.4667,
    80.2
  ],
  "GONGALI": [
    17.0667,
    78.2833
  ],
  "GONIANA": [
    29.3667,
    74.8833
  ],
  "GOONDA (BIHA": [
    16.111,
    82.111
  ],
  "GOONDA (BIHA)": [
    25.5333,
    85.2
  ],
  "GOOTY BUS STAND": [
    15.2833,
    77.2833
  ],
  "GOOTY JN.": [
    15.1333,
    77.6333
  ],
  "GOP JAM": [
    24.7833,
    72.6167
  ],
  "GOPAL NAGAR": [
    23.7833,
    86.45
  ],
  "GOPALAPURAM BUS STAND": [
    13.0833,
    80.2833
  ],
  "GOPALGANJ": [
    26.4667,
    84.55
  ],
  "GOPALPUR BAL": [
    19.3667,
    84.9167
  ],
  "GOPICHETTYPALYAM BUS STAND": [
    12.3333,
    76.3333
  ],
  "GOPINATHJEW": [
    23.7833,
    86.45
  ],
  "GOPINATHPUR": [
    22.6167,
    88.4
  ],
  "GORAKHNATH": [
    26.7667,
    83.3667
  ],
  "GORAKHPUR BUS STAND": [
    26.7333,
    83.3667
  ],
  "GORAKHPUR CA": [
    26.7667,
    83.3667
  ],
  "GORAKHPUR JN": [
    26.7667,
    83.3667
  ],
  "GORAM GHAT": [
    25.3667,
    87.6333
  ],
  "GORAPUR": [
    23.7833,
    86.45
  ],
  "GORAUL": [
    26.1,
    84.6167
  ],
  "GORAYA": [
    30.7,
    75.7667
  ],
  "GOREGAON ROA": [
    19.1667,
    72.85
  ],
  "GORESWAR": [
    26.7667,
    93.6167
  ],
  "GORINJA": [
    20.4667,
    85.8667
  ],
  "GORPHAR": [
    23.7833,
    86.45
  ],
  "GORUMAHISANI": [
    22.3667,
    86.0667
  ],
  "GOSAI GAON H": [
    26.7833,
    94.5333
  ],
  "GOSAINGRAM": [
    26.7833,
    94.5333
  ],
  "GOSALPUR": [
    24.7833,
    79.7667
  ],
  "GOSHAINGANJ": [
    26.5667,
    82.3667
  ],
  "GOT (HALT)": [
    24.7833,
    72.6167
  ],
  "GOTAN": [
    26.7333,
    73.8167
  ],
  "GOTHAJ": [
    23.6,
    72.4667
  ],
  "GOTHAN GAM": [
    23.2333,
    72.0333
  ],
  "GOTLAM": [
    21.9667,
    81.6333
  ],
  "GOTRA": [
    24.7833,
    76.1667
  ],
  "GOUR MALDA": [
    24.7833,
    87.95
  ],
  "GOURDAHA (HA": [
    25.4,
    87.55
  ],
  "GOURINATHDHA": [
    25.9667,
    87.1167
  ],
  "GOVERDHAN": [
    27.5167,
    77.4667
  ],
  "GOVINDGARH": [
    24.35,
    79.9
  ],
  "GOVINDGARH K": [
    24.3833,
    79.9
  ],
  "GOVINDI MARW": [
    25.45,
    76.0333
  ],
  "GOVINDNAGAR": [
    26.7833,
    80.95
  ],
  "GOVINDPUR PH": [
    23.7333,
    86.45
  ],
  "GOVINDPUR RO": [
    23.7333,
    86.45
  ],
  "GOVINDPURI": [
    25.3167,
    83.0167
  ],
  "GOWDAVALLI H": [
    13.0667,
    77.65
  ],
  "GRAM KHARIKA": [
    24.7833,
    84.0167
  ],
  "GRAM MASAGRA": [
    24.7833,
    84.0167
  ],
  "GRAMDADPUR": [
    25.7833,
    84.45
  ],
  "GUA": [
    22.2167,
    85.3667
  ],
  "GUAGACHHA": [
    22.7,
    88.4
  ],
  "GUBBI": [
    13.3167,
    76.9333
  ],
  "GUD MARKET": [
    17.4,
    78.4833
  ],
  "GUDAPARTI": [
    18.05,
    83.5333
  ],
  "GUDDA": [
    25.9667,
    76.45
  ],
  "GUDGERI": [
    15.6333,
    74.6167
  ],
  "GUDIATTAM": [
    12.9333,
    78.95
  ],
  "GUDIMETTA HA": [
    17.9667,
    83.3667
  ],
  "GUDIPUDI": [
    16.45,
    80.05
  ],
  "GUDIVADA JN.": [
    16.4333,
    80.6167
  ],
  "GUDIWADA BUS STAND": [
    16.2833,
    80.7833
  ],
  "GUDLAVALLERU": [
    16.3667,
    80.65
  ],
  "GUDMA": [
    21.9667,
    81.6333
  ],
  "GUDUM": [
    18.0667,
    83.2
  ],
  "GUDUPALLI": [
    17.0667,
    78.3667
  ],
  "GUDUR ( BYPASS ) BUS STAND": [
    14.7833,
    79.7333
  ],
  "GUDUR BUS STAND": [
    14.2833,
    79.7833
  ],
  "GUDUR JN.": [
    14.1333,
    79.85
  ],
  "GUDUVANCHERI": [
    12.95,
    79.7167
  ],
  "GUGALWA KIRT": [
    29.7833,
    76.7833
  ],
  "GUINDY": [
    13.0167,
    80.2167
  ],
  "GUIR SARANG": [
    23.7833,
    86.3667
  ],
  "GUJHANDI": [
    24.7833,
    84.0167
  ],
  "GUJRAN-BALWA": [
    25.7833,
    84.45
  ],
  "GULABGANJ": [
    23.2333,
    76.2333
  ],
  "GULABPURA": [
    23.2833,
    74.2833
  ],
  "GULABPURA BUS STAND": [
    24.2833,
    76.2833
  ],
  "GULAOTHI": [
    28.6433,
    77.7833
  ],
  "GULAPALAYAMU": [
    16.2833,
    77.2833
  ],
  "GULARBHOJ": [
    21.7833,
    74.1667
  ],
  "GULBARGA": [
    17.3333,
    76.0667
  ],
  "GULBARGA BUS STAND": [
    17.3333,
    76.7833
  ],
  "GULDHAR": [
    26.7333,
    88.4667
  ],
  "GULEDAGUDDA": [
    17.3333,
    76.3333
  ],
  "GULEDGUDDA BUS STAND": [
    16.05,
    75.7833
  ],
  "GULER": [
    22.7833,
    88.7833
  ],
  "GULLAGUDA": [
    17.4442,
    76.4442
  ],
  "GULLIPADU": [
    16.2833,
    80.2833
  ],
  "GULMA": [
    24.7833,
    87.2833
  ],
  "GULZARBAGH": [
    25.9333,
    85.9333
  ],
  "GUMA": [
    22.5333,
    72.5333
  ],
  "GUMADA": [
    17.4442,
    78.4442
  ],
  "GUMANDEV": [
    25.633,
    85.133
  ],
  "GUMANI": [
    23.7833,
    85.7833
  ],
  "GUMANIHAT": [
    26.1333,
    91.9667
  ],
  "GUMGAON": [
    16.9833,
    73.2833
  ],
  "GUMIA": [
    24.2833,
    82.2333
  ],
  "GUMMAN": [
    24.9333,
    91.9667
  ],
  "GUMMIDIPUNDI": [
    13.2833,
    80.2833
  ],
  "GUMTALI": [
    21.7833,
    79.2833
  ],
  "GUMTHAL": [
    30.5333,
    76.3667
  ],
  "GUMTO": [
    25.633,
    85.133
  ],
  "GUNA": [
    24.666,
    77.333
  ],
  "GUNA BUS STAND": [
    24.5833,
    77.3333
  ],
  "GUNDARDEHI": [
    24.2833,
    91.2833
  ],
  "GUNDLA POCHA": [
    17.2833,
    78.3667
  ],
  "GUNDLAKAMMA": [
    15.9667,
    75.3667
  ],
  "GUNDRATIMADU": [
    16.3333,
    80.7333
  ],
  "GUNERU BAMOR": [
    24.7833,
    91.9333
  ],
  "GUNJARIA": [
    23.7833,
    85.2833
  ],
  "GUNJI": [
    15.7833,
    76.2833
  ],
  "GUNRAJPUR DH": [
    24.7833,
    83.7833
  ],
  "GUNTAKAL BUS STAND": [
    15.9833,
    77.2833
  ],
  "GUNTAKAL JN.": [
    15.2833,
    76.45
  ],
  "GUNTAKODURU": [
    21.7833,
    78.2833
  ],
  "GUNTUR BUS STAND": [
    16.3173,
    80.4443
  ],
  "GUNTUR JN.": [
    16.2833,
    80.4667
  ],
  "GUNUPUR": [
    19.2833,
    84.2833
  ],
  "GUPTIPARA": [
    20.7333,
    72.9833
  ],
  "GURAMKHEDI": [
    20.9559,
    75.4443
  ],
  "GURAP": [
    21.5333,
    85.7333
  ],
  "GURARU": [
    26.45,
    79.05
  ],
  "GURDASPUR": [
    21.4333,
    71.1833
  ],
  "GURGAON": [
    28.4667,
    77.0333
  ],
  "GURGAON BUS STAND": [
    28.4667,
    77.0333
  ],
  "GURHA KEMLA": [
    24.4442,
    82.4442
  ],
  "GURIYA": [
    18.1333,
    79.7333
  ],
  "GURLA": [
    22.3333,
    80.3333
  ],
  "GURLI RAMGAR": [
    22.4447,
    86.4447
  ],
  "GURMURA": [
    24.7833,
    84.05
  ],
  "GURNAY": [
    14.4333,
    75.8333
  ],
  "GURPA": [
    22.4447,
    73.4447
  ],
  "GURRA": [
    18.1333,
    79.7333
  ],
  "GURSAHAIGANJ": [
    25.3333,
    83.3333
  ],
  "GURTHURI": [
    17.6333,
    78.3667
  ],
  "GURU HARSAHA": [
    24.9333,
    91.9667
  ],
  "GURUDAS NAGA": [
    22.7833,
    88.2833
  ],
  "GURUDIJHATIA": [
    25.2833,
    85.2833
  ],
  "GURUJALA": [
    17.6333,
    78.9833
  ],
  "GURUPURA BUS STAND": [
    12.9833,
    74.7833
  ],
  "GURUSAR SEHN": [
    23.7833,
    72.7833
  ],
  "GURUVAYANKERE BUS STAND": [
    13.3833,
    75.9833
  ],
  "GURUVAYOOR BUS STAND": [
    10.9667,
    75.8833
  ],
  "GURUVAYUR": [
    10.0773,
    75.8543
  ],
  "GUSKARA": [
    23.2333,
    87.2333
  ],
  "GUWAHATI": [
    26.2089,
    91.7673
  ],
  "GUWAHATI AIRPORT": [
    26.2833,
    91.7833
  ],
  "GUWARI GHAT": [
    23.3333,
    77.3333
  ],
  "GWALIOR (NG)": [
    26.2333,
    78.2333
  ],
  "GWALIOR BUS STAND": [
    26.2333,
    78.2333
  ],
  "GWALIOR JN": [
    26.2833,
    78.2833
  ],
  "GWL AIRPORT": [
    26.7333,
    78.2333
  ],
  "GYANPUR ROAD": [
    26.1333,
    81.1333
  ],
  "HABAIPUR": [
    24.7833,
    87.7833
  ],
  "HABANGHATTA": [
    22.5333,
    83.3667
  ],
  "HABIBGANJ": [
    21.1333,
    78.9333
  ],
  "HABIBPUR": [
    20.9559,
    75.4443
  ],
  "HABIBWALA": [
    23.7833,
    85.7833
  ],
  "HABRA": [
    22.4444,
    88.4444
  ],
  "HADALA BHAL": [
    24.9333,
    91.9667
  ],
  "HADAPSAR": [
    18.4833,
    73.9167
  ],
  "HADDINGAUNDU": [
    32.111,
    98.111
  ],
  "HADGAON ROAD": [
    18.3833,
    77.3833
  ],
  "HADIAYA": [
    22.3333,
    88.3333
  ],
  "HADMADIYA": [
    21.456,
    73.234
  ],
  "HADMATIYA": [
    21.7333,
    72.9667
  ],
  "HADOBHANGI P": [
    21.4444,
    81.4444
  ],
  "HADYAL": [
    31.7833,
    75.7833
  ],
  "HAFIZPETA": [
    20.7333,
    78.3667
  ],
  "HAFIZPUR": [
    31.7833,
    74.7833
  ],
  "HAGARI": [
    21.4447,
    85.4443
  ],
  "HAIAGHAT": [
    22.6553,
    88.3947
  ],
  "HAIBARGAON": [
    26.7833,
    91.7833
  ],
  "HAIDARNAGAR": [
    29.7833,
    76.3667
  ],
  "HAIDERGARH": [
    28.3333,
    80.0667
  ],
  "HAILAKANDI": [
    24.7333,
    92.3833
  ],
  "HAJIGARH": [
    24.4447,
    83.4447
  ],
  "HAJIPUR BUS STAND": [
    25.6553,
    85.2833
  ],
  "HAJIPUR JN.": [
    25.6333,
    85.3667
  ],
  "HAKIMPUR": [
    29.0667,
    77.5667
  ],
  "HALADI BUS STAND": [
    17.4447,
    77.4447
  ],
  "HALADY BUS STAND": [
    14.8833,
    74.7833
  ],
  "HALAKATTA": [
    14.2333,
    75.8333
  ],
  "HALBARGA": [
    25.7833,
    92.2833
  ],
  "HALDAUR": [
    28.7333,
    78.0667
  ],
  "HALDHARPUR F": [
    26.8553,
    77.4443
  ],
  "HALDI ROAD": [
    24.9333,
    91.9667
  ],
  "HALDIA": [
    21.7833,
    88.2833
  ],
  "HALDIA BIHAR": [
    24.7833,
    87.7833
  ],
  "HALDIBARI": [
    26.9333,
    88.3667
  ],
  "HALDIPADA": [
    24.1333,
    72.7333
  ],
  "HALDWANI": [
    29.05,
    79.55
  ],
  "HALEANGADY BUS STAND": [
    14.7833,
    74.7833
  ],
  "HALISAHAR": [
    22.7833,
    88.2833
  ],
  "HALIYAL BUS STAND": [
    15.7833,
    74.2833
  ],
  "HALIYURU": [
    13.7833,
    77.2833
  ],
  "HALLIKHED": [
    21.4442,
    85.4442
  ],
  "HALLIKHERK": [
    16.1333,
    74.7333
  ],
  "HALOL BUS STAND": [
    22.3333,
    72.3333
  ],
  "HALUDPUKUR": [
    22.9833,
    88.7833
  ],
  "HALVAD": [
    23.2833,
    72.7833
  ],
  "HAMARAPUR": [
    20.7833,
    85.7833
  ],
  "HAMILTONGANJ": [
    25.1833,
    87.7833
  ],
  "HAMIR GARH": [
    25.7833,
    82.2833
  ],
  "HAMIRA": [
    31.8667,
    75.4667
  ],
  "HAMIRATTI PH": [
    23.3667,
    82.7833
  ],
  "HAMIRPUR ROA": [
    31.7833,
    76.2333
  ],
  "HAMPAPURA": [
    23.2333,
    72.3667
  ],
  "HAMPI BUS STAND": [
    15.2833,
    76.4333
  ],
  "HAMRE": [
    22.7833,
    72.7833
  ],
  "HAMSAVARAM": [
    15.0333,
    80.6333
  ],
  "HANAKERE": [
    13.7833,
    74.7833
  ],
  "HANDAPA": [
    21.4447,
    78.4447
  ],
  "HANDIA KHAS": [
    25.7833,
    83.7833
  ],
  "HANSARA": [
    22.666,
    79.777
  ],
  "HANSDIHA": [
    22.7833,
    86.7833
  ],
  "HANSI": [
    29.9333,
    76.2333
  ],
  "HANSPURA": [
    23.2833,
    72.7833
  ],
  "HANUMAN CIRC": [
    26.7833,
    80.2333
  ],
  "HANUMAN JUNCTION BUS STAND": [
    16.7833,
    81.2833
  ],
  "HANUMANAHALL": [
    14.7833,
    75.7833
  ],
  "HANUMANGARH": [
    29.5333,
    74.9333
  ],
  "HANUMANJUNCTION BUS STAND": [
    18.7333,
    79.2333
  ],
  "HANWANT": [
    24.7833,
    76.2833
  ],
  "HAPA": [
    21.2833,
    70.2833
  ],
  "HAPUR JN.": [
    28.7833,
    77.7833
  ],
  "HARANGUL": [
    23.0833,
    72.7833
  ],
  "HARAUNI": [
    20.2833,
    75.2833
  ],
  "HARCHANDPUR": [
    25.6333,
    81.0667
  ],
  "HARDA": [
    22.3333,
    77.1
  ],
  "HARDAS BIGHA": [
    22.222,
    79.333
  ],
  "HARDATTPUR F": [
    24.2833,
    76.2833
  ],
  "HARDOI": [
    27.2833,
    80.7833
  ],
  "HARDORAWAL": [
    26.2833,
    82.2833
  ],
  "HARDUA": [
    24.55,
    88.45
  ],
  "HARDUAGANJ": [
    23.1333,
    88.7333
  ],
  "HARHAR FATEH": [
    12.7833,
    77.7833
  ],
  "HARI PAL": [
    29.7833,
    76.3667
  ],
  "HARI SHANKAR": [
    25.7833,
    86.7833
  ],
  "HARICHANDANP": [
    22.4444,
    91.4444
  ],
  "HARIDAS PUR": [
    29.6333,
    76.3833
  ],
  "HARIDWAR BUS STAND": [
    29.9667,
    78.0667
  ],
  "HARIDWAR JN": [
    29.9333,
    78.2333
  ],
  "HARIHAR BUS STAND": [
    14.3333,
    75.2333
  ],
  "HARIHAR JN.": [
    15.2833,
    75.7833
  ],
  "HARINAGAR": [
    28.2833,
    76.2833
  ],
  "HARIPAD": [
    8.7333,
    76.7333
  ],
  "HARIPAD BUS STAND": [
    9.1333,
    76.6333
  ],
  "HARIPUR": [
    30.1333,
    72.7333
  ],
  "HARIPUR GRAM": [
    26.7833,
    80.7833
  ],
  "HARISCHANDRA": [
    24.9333,
    91.9667
  ],
  "HARISH NAGAR": [
    28.3833,
    77.3833
  ],
  "HARISHCHANDR": [
    22.123,
    72.456
  ],
  "HARISHDADPUR": [
    24.7833,
    84.0167
  ],
  "HARISING": [
    22.2833,
    73.2833
  ],
  "HARISINGA": [
    21.5333,
    74.7333
  ],
  "HARKIA KHAL": [
    23.1333,
    72.9667
  ],
  "HARLA PUR": [
    21.4447,
    70.4447
  ],
  "HARMANNU BUS STAND": [
    16.7833,
    76.3333
  ],
  "HARMUTI": [
    26.2833,
    82.2833
  ],
  "HARNAUT": [
    26.3667,
    79.2833
  ],
  "HARPALGANJ": [
    21.777,
    78.777
  ],
  "HARPALPUR": [
    27.7833,
    77.7833
  ],
  "HARPALU": [
    28.2333,
    76.2333
  ],
  "HARPUR BOCHA": [
    23.2833,
    84.2833
  ],
  "HARPUR NAG": [
    25.7833,
    86.7833
  ],
  "HARRAD": [
    21.4442,
    85.4442
  ],
  "HARRAWALA": [
    30.2167,
    77.8167
  ],
  "HARRI": [
    15.1333,
    76.5333
  ],
  "HARSANA KALA": [
    23.2833,
    77.2833
  ],
  "HARSAR DEHRI": [
    25.4447,
    83.4447
  ],
  "HARSAULI": [
    26.7833,
    77.7833
  ],
  "HARSINGHPUR": [
    26.7833,
    75.7833
  ],
  "HARTHALA": [
    20.9833,
    78.9833
  ],
  "HARUA ROAD": [
    20.7833,
    83.2833
  ],
  "HARUBERA": [
    22.4444,
    72.4444
  ],
  "HARWADA": [
    26.9012,
    75.4456
  ],
  "HASANABAD": [
    29.7833,
    77.7833
  ],
  "HASANBAZAR H": [
    24.2333,
    72.2333
  ],
  "HASANPARTI R": [
    16.3833,
    80.3833
  ],
  "HASANPUR ROA": [
    26.2833,
    88.2833
  ],
  "HASIMARA": [
    26.7833,
    88.7833
  ],
  "HASSAN JN.": [
    13.2333,
    75.2333
  ],
  "HASTAVARAMU": [
    16.2167,
    80.6167
  ],
  "HATHBANDH": [
    22.0333,
    83.45
  ],
  "HATHIDAH JN": [
    25.2667,
    86.2333
  ],
  "HATHIGADH": [
    23.6333,
    72.9667
  ],
  "HATHRAS CITY": [
    27.6,
    78.05
  ],
  "HATHRAS JN.": [
    27.6,
    78.05
  ],
  "HATHRAS QILA": [
    27.6,
    78.05
  ],
  "HATHRAS ROAD": [
    27.6,
    78.05
  ],
  "HATHUA": [
    26.2833,
    84.65
  ],
  "HATHURAN": [
    24.45,
    79.2833
  ],
  "HATI": [
    23.0667,
    75.7333
  ],
  "HATIA": [
    23.2833,
    85.3167
  ],
  "HATIBARI": [
    23.4,
    86.7833
  ],
  "HATIKHALI": [
    25.9667,
    92.2
  ],
  "HATKANANGALE": [
    16.9667,
    74.3167
  ],
  "HATKHAMBA BUS STAND": [
    24.0667,
    92.9667
  ],
  "HATNAPUR": [
    21.0167,
    79.35
  ],
  "HATPURAINI H": [
    25.9667,
    87.7833
  ],
  "HATTA ROAD": [
    24.7167,
    79.7333
  ],
  "HATTI BUS STAND": [
    15.7833,
    73.7833
  ],
  "HATUNDI": [
    23.4,
    86.7833
  ],
  "HATWAR": [
    24.7167,
    79.7333
  ],
  "HAUR": [
    22.7167,
    88.5333
  ],
  "HAVERI": [
    14.7833,
    75.4
  ],
  "HAVERI BUS STAND": [
    14.7833,
    75.2833
  ],
  "HAZARIBAGH BUS STAND": [
    23.7833,
    85.7833
  ],
  "HAZARIBAGH R": [
    23.9833,
    85.3667
  ],
  "HAZARIBAGH T": [
    23.9833,
    85.3667
  ],
  "HAZRAT NIZAM": [
    28.6333,
    77.2167
  ],
  "HAZRATNAGAR": [
    25.9667,
    83.5333
  ],
  "HBL NAGAR H": [
    17.45,
    78.5333
  ],
  "HBX AIRPORT": [
    25.4333,
    81.7667
  ],
  "HEBBAL": [
    13.0333,
    77.6
  ],
  "HEBRI BUS STAND": [
    14.7833,
    74.7833
  ],
  "HEBSUR": [
    15.55,
    75.7333
  ],
  "HEELALIGE": [
    13.3667,
    77.0167
  ],
  "HEGGERE": [
    13.3667,
    77.0167
  ],
  "HEHEGARA HAL": [
    14.7833,
    75.4
  ],
  "HEJJALA": [
    13.0333,
    77.6
  ],
  "HELAK": [
    22.7167,
    88.5333
  ],
  "HELEM": [
    25.9667,
    92.2
  ],
  "HEMMADI BUS STAND": [
    13.222,
    74.333
  ],
  "HEMPUR": [
    26.2833,
    84.65
  ],
  "HENDEGIR": [
    14.7833,
    75.4
  ],
  "HER": [
    28.6333,
    77.2167
  ],
  "HERIA PH": [
    22.7167,
    88.5333
  ],
  "HESALONG  FS": [
    22.7833,
    88.7833
  ],
  "HETAMPUR": [
    27.7833,
    78.7833
  ],
  "HIJLI": [
    22.2333,
    87.2333
  ],
  "HILARA": [
    19.333,
    75.667
  ],
  "HILLAR SHAHA": [
    23.6833,
    82.2333
  ],
  "HILSA BLOCK": [
    24.7333,
    92.2333
  ],
  "HIMAYATNAGAR": [
    17.3833,
    78.3833
  ],
  "HIMGIR": [
    16.2833,
    74.7833
  ],
  "HIMMATANA": [
    24.8333,
    72.7333
  ],
  "HIMMATNAGAR BUS STAND": [
    23.2167,
    73.2167
  ],
  "HIMMATPURA": [
    23.2333,
    74.6333
  ],
  "HIND": [
    19.076,
    72.8777
  ],
  "HINDAUN CITY": [
    26.3333,
    75.7833
  ],
  "HINDMOTOR": [
    24.1333,
    72.9667
  ],
  "HINDOL ROAD": [
    21.2833,
    76.2833
  ],
  "HINDU COLLEG": [
    14.2333,
    75.7333
  ],
  "HINDUMALKOTE": [
    26.7833,
    85.2833
  ],
  "HINDUPUR": [
    13.2833,
    77.2833
  ],
  "HINGANGHAT": [
    20.7833,
    77.2833
  ],
  "HINGOLI BUS STAND": [
    19.6333,
    77.0667
  ],
  "HINGOLI(DECC": [
    20.7833,
    77.7833
  ],
  "HINOTA RAMBA": [
    21.7833,
    74.7833
  ],
  "HINOTIA-PIPA": [
    22.555,
    79.666
  ],
  "HIRA NAGAR": [
    17.7167,
    83.2833
  ],
  "HIRAKUND": [
    21.1333,
    83.7333
  ],
  "HIRANGAON": [
    24.7833,
    92.7833
  ],
  "HIRAPUR": [
    21.2833,
    81.2833
  ],
  "HIRDAGARH": [
    18.2333,
    75.2333
  ],
  "HIRDAMALI": [
    19.2833,
    84.2833
  ],
  "HIREHALLI": [
    14.3333,
    75.3333
  ],
  "HIRENANDURU": [
    16.6333,
    76.6333
  ],
  "HIRISAVE": [
    14.7833,
    75.2833
  ],
  "HIRIYADKA BUS STAND": [
    13.9667,
    74.7333
  ],
  "HIRIYUR BUS STAND": [
    14.3333,
    76.6667
  ],
  "HIRNAWALI": [
    21.4442,
    85.4442
  ],
  "HIRNODA": [
    21.0333,
    75.6333
  ],
  "HIRODIH": [
    24.45,
    86.0333
  ],
  "HISAR JN": [
    29.5333,
    75.6333
  ],
  "HISVAHAL": [
    18.3333,
    76.3333
  ],
  "HITECH CITY": [
    17.4447,
    78.4167
  ],
  "HITNAL H": [
    13.2833,
    74.2833
  ],
  "HODAL": [
    28.2833,
    77.0833
  ],
  "HOGLAHALT E": [
    17.2833,
    78.2833
  ],
  "HOJAI": [
    26.2833,
    93.3667
  ],
  "HOL": [
    23.4442,
    86.4442
  ],
  "HOLALKERE": [
    13.7833,
    75.7833
  ],
  "HOLAMBI KALA": [
    24.3667,
    82.3667
  ],
  "HOLDING LINE": [
    17.3667,
    81.9667
  ],
  "HOLE-ALUR": [
    14.2833,
    75.7833
  ],
  "HOLENARSIPUR": [
    18.3333,
    76.3333
  ],
  "HOMBAL": [
    15.7833,
    75.2833
  ],
  "HONAGANAHALL": [
    13.7833,
    74.7833
  ],
  "HONNAVALLI R": [
    17.2833,
    77.4833
  ],
  "HONNAVAR": [
    14.7833,
    74.5833
  ],
  "HONNAVAR BUS STAND": [
    14.2833,
    74.45
  ],
  "HOODI": [
    14.7833,
    76.2833
  ],
  "HOOGHLY": [
    22.9333,
    88.3333
  ],
  "HOOGHLY GHAT": [
    22.9333,
    88.7333
  ],
  "HOSA AGRAHAR": [
    13.0333,
    77.0333
  ],
  "HOSANGADI BUS STAND": [
    12.3333,
    75.3333
  ],
  "HOSDURGA ROA": [
    14.2353,
    75.9934
  ],
  "HOSHANGABAD": [
    22.8333,
    78.2333
  ],
  "HOSHIARPUR": [
    31.8833,
    75.7833
  ],
  "HOSPET BUS STAND": [
    15.2833,
    76.2833
  ],
  "HOSPET JN.": [
    15.3333,
    76.6667
  ],
  "HOSUR": [
    12.7333,
    77.7833
  ],
  "HOSUR BUS STAND": [
    12.7333,
    77.7333
  ],
  "HOTAR": [
    24.7833,
    76.7833
  ],
  "HOTGI JN.": [
    21.2833,
    78.2833
  ],
  "HOWRAH JN.": [
    22.5833,
    88.3833
  ],
  "HRIDAYPUR": [
    22.2833,
    88.2833
  ],
  "HUBLI BUS STAND": [
    15.35,
    75.1333
  ],
  "HUBLI JN": [
    15.4447,
    75.4447
  ],
  "HUBLI JN.": [
    15.3519,
    75.1353
  ],
  "HUGRAJULI": [
    26.7333,
    88.7333
  ],
  "HULKOTI": [
    15.7833,
    75.0667
  ],
  "HUMCHA BUS STAND": [
    14.7833,
    75.2833
  ],
  "HUMMA": [
    15.7833,
    65.7833
  ],
  "HUMNABAD": [
    18.3333,
    76.3333
  ],
  "HUNGUND BUS STAND": [
    15.7833,
    75.2333
  ],
  "HUNSENAHALLI": [
    12.95,
    77.55
  ],
  "HUNSIHADGIL": [
    26.9833,
    75.6333
  ],
  "HUPPUGUDA": [
    17.3833,
    78.4833
  ],
  "HURMUJPUR (H": [
    24.73,
    91.73
  ],
  "HUSAINPUR": [
    26.7833,
    81.7833
  ],
  "HYDERABAD AIRPORT": [
    17.2833,
    78.4833
  ],
  "HYDERABAD BUS STAND": [
    17.3833,
    78.4833
  ],
  "HYDERABAD DE": [
    17.3667,
    78.4667
  ],
  "IB": [
    20.2833,
    75.2333
  ],
  "IBRAHIMPATNAM BUS STAND": [
    17.7333,
    79.2333
  ],
  "IBRAHIMPUR H": [
    24.333,
    72.667
  ],
  "ICHALKARANJI BUS STAND": [
    16.6333,
    74.7333
  ],
  "ICHAULI": [
    21.5333,
    71.2833
  ],
  "ICHCHA PURAM": [
    16.7833,
    81.7833
  ],
  "ICHCHANGADU": [
    22.2833,
    74.2833
  ],
  "ICHHAPUR": [
    17.9833,
    78.9833
  ],
  "IDALHOND H": [
    23.2345,
    78.5678
  ],
  "IDAPPALLI": [
    13.2333,
    77.2333
  ],
  "IDAR BUS STAND": [
    23.9333,
    73.7333
  ],
  "IDGAH": [
    21.3333,
    82.0667
  ],
  "IGATPURI": [
    19.7833,
    73.2833
  ],
  "IKDORI": [
    28.7333,
    77.2333
  ],
  "IKKAR HALT": [
    23.0323,
    72.5333
  ],
  "IKLEHRA": [
    24.2833,
    77.2833
  ],
  "IKRAN": [
    28.4442,
    77.1119
  ],
  "ILKAL BUS STAND": [
    16.2833,
    76.2833
  ],
  "ILLAYANGUDI BUS STAND": [
    9.7833,
    78.2833
  ],
  "ILLOO": [
    25.9667,
    83.9667
  ],
  "IMLI": [
    24.7833,
    86.2833
  ],
  "IMPHAL AIRPORT": [
    24.2833,
    93.9833
  ],
  "INCHHAPURI": [
    22.7833,
    88.7833
  ],
  "INDALVAI": [
    20.7333,
    75.7333
  ],
  "INDAPUR": [
    17.7833,
    75.7833
  ],
  "INDARA JN.": [
    24.7833,
    82.7833
  ],
  "INDAS PH": [
    25.6333,
    85.6333
  ],
  "INDEMAU": [
    20.9333,
    72.9333
  ],
  "INDI ROAD": [
    16.7833,
    81.2833
  ],
  "INDIA PAPER": [
    20.9333,
    72.9333
  ],
  "INDORE AIRPORT": [
    22.7833,
    75.7833
  ],
  "INDORE BG": [
    22.7333,
    75.8833
  ],
  "INDORE BUS STAND": [
    22.7167,
    75.8667
  ],
  "INDRABIL": [
    23.7833,
    86.7833
  ],
  "INDRAGARH SU": [
    22.4447,
    73.4447
  ],
  "INDUPALLI": [
    18.3333,
    83.3333
  ],
  "INGORALA": [
    17.4667,
    78.3667
  ],
  "INGUR": [
    18.7833,
    76.2833
  ],
  "INKOLLU BUS STAND": [
    23.7833,
    82.2833
  ],
  "INNANJE": [
    13.1333,
    75.3667
  ],
  "INTEKANNE": [
    17.3667,
    78.0667
  ],
  "INTIYATHOK": [
    26.2833,
    79.2833
  ],
  "IQBAL GADH": [
    18.4447,
    79.4443
  ],
  "IQBALPUR": [
    28.5833,
    77.1833
  ],
  "IRADATGANJ": [
    25.7333,
    82.2333
  ],
  "IRANAGALU": [
    13.0833,
    80.2833
  ],
  "IRAVIPURAM H": [
    24.234,
    89.456
  ],
  "IRGAON P.H.": [
    23.1117,
    72.4443
  ],
  "IRINGAL HALT": [
    12.2333,
    75.7333
  ],
  "IRINJALAKUDA": [
    10.0667,
    76.3667
  ],
  "IRINJALAKUDA BUS STAND": [
    10.7833,
    76.2833
  ],
  "IRITTY BUS STAND": [
    12.2333,
    75.2333
  ],
  "IRUGUR": [
    17.4442,
    76.4442
  ],
  "ISAND": [
    22.5333,
    88.7333
  ],
  "ISARDA": [
    28.7333,
    78.0667
  ],
  "ISARWARA": [
    26.4447,
    72.4447
  ],
  "ISHANAGAR": [
    23.2833,
    77.2833
  ],
  "ISHAPUR KHER": [
    22.2833,
    88.2833
  ],
  "ISHARDASPUR": [
    30.6333,
    75.1333
  ],
  "ISIVI": [
    21.1333,
    79.2333
  ],
  "ISK AIRPORT": [
    23.2833,
    72.7833
  ],
  "ISLAMPUR": [
    24.7833,
    87.2833
  ],
  "ISLAMPUR BUS STAND": [
    24.4447,
    88.4447
  ],
  "ISMAILA HARY": [
    21.4442,
    85.4442
  ],
  "ISMAILPUR": [
    24.6333,
    82.2333
  ],
  "ISRANA HALT": [
    24.1333,
    72.7333
  ],
  "ITARSI": [
    22.3333,
    77.6667
  ],
  "ITEHAR": [
    28.9333,
    77.2333
  ],
  "ITIKYALA": [
    17.4447,
    78.1113
  ],
  "ITKY PH": [
    23.3333,
    88.3333
  ],
  "ITOLA": [
    22.9667,
    72.9667
  ],
  "ITWARI JN.": [
    21.2833,
    77.2833
  ],
  "IXA AIRPORT": [
    25.3333,
    92.8333
  ],
  "IZZATNAGAR J": [
    28.0667,
    79.35
  ],
  "JABALPUR": [
    23.2833,
    79.9833
  ],
  "JABALPUR BUS STAND": [
    23.1933,
    79.9333
  ],
  "JABRI": [
    21.4447,
    85.4443
  ],
  "JABUGAM": [
    18.4447,
    75.1113
  ],
  "JADABPUR": [
    22.5333,
    88.3833
  ],
  "JADARAMA KUN": [
    16.7833,
    81.2833
  ],
  "JADCHARLA": [
    17.4442,
    78.4442
  ],
  "JADKAL BUS STAND": [
    17.2833,
    76.7833
  ],
  "JADOLI KA BA": [
    24.2833,
    82.2833
  ],
  "JAFARGANJ": [
    26.2833,
    90.2833
  ],
  "JAGADAL": [
    23.4442,
    86.4442
  ],
  "JAGADALPUR": [
    19.1333,
    82.9333
  ],
  "JAGADALPUR BUS STAND": [
    19.0667,
    82.3667
  ],
  "JAGADHRI WOR": [
    30.5333,
    76.7667
  ],
  "JAGADISPUR": [
    22.1333,
    77.7333
  ],
  "JAGAN NATHAP": [
    21.2833,
    71.0333
  ],
  "JAGANNATH JI": [
    24.4442,
    81.4442
  ],
  "JAGANNATH TE": [
    24.1333,
    72.7333
  ],
  "JAGATBELA": [
    23.9333,
    82.2333
  ],
  "JAGDEVWALA": [
    21.2833,
    82.2833
  ],
  "JAGDISHPUR": [
    26.2833,
    91.2833
  ],
  "JAGESHARGANJ": [
    23.5678,
    86.0012
  ],
  "JAGGAMBHOTLA": [
    15.9333,
    78.2833
  ],
  "JAGGAMPETA BUS STAND": [
    17.2833,
    82.2833
  ],
  "JAGI ROAD": [
    20.7833,
    83.2833
  ],
  "JAGITYAL": [
    18.7833,
    79.7833
  ],
  "JAGITYAL BUS STAND": [
    18.6333,
    78.7333
  ],
  "JAGJVAN HALT": [
    23.3833,
    85.3833
  ],
  "JAGRAON": [
    30.9833,
    75.2833
  ],
  "JAGUDAN": [
    20.7833,
    73.7833
  ],
  "JAHANABAD  C": [
    24.7833,
    85.2833
  ],
  "JAHANABAD C": [
    17.4442,
    76.4442
  ],
  "JAHANGIRABAD": [
    21.2333,
    75.2333
  ],
  "JAHANIKHERA": [
    20.9833,
    78.9833
  ],
  "JAI JAI WANT": [
    20.9333,
    72.9333
  ],
  "JAIJON DOABA": [
    31.1333,
    76.2833
  ],
  "JAINTIPURA": [
    26.2833,
    88.2833
  ],
  "JAIPUR AIRPORT": [
    26.7073,
    75.8683
  ],
  "JAIPUR BUS STAND": [
    26.9333,
    75.7873
  ],
  "JAIPUR JN.": [
    26.9159,
    75.8234
  ],
  "JAIRAMNAGAR": [
    16.7833,
    76.3667
  ],
  "JAIS": [
    31.7833,
    75.7833
  ],
  "JAISALMER": [
    26.9072,
    70.9072
  ],
  "JAISINDER": [
    29.4447,
    75.4447
  ],
  "JAISINGHPUR BUS STAND": [
    26.7833,
    80.7833
  ],
  "JAITHARI": [
    29.1333,
    76.2333
  ],
  "JAITIPUR": [
    26.7833,
    88.2833
  ],
  "JAITPUR KALA": [
    26.2833,
    80.2833
  ],
  "JAITPURA": [
    26.456,
    75.234
  ],
  "JAITSAR": [
    29.2333,
    75.7333
  ],
  "JAITWAR": [
    22.6553,
    88.3947
  ],
  "JAJANPATTI": [
    26.8553,
    77.4443
  ],
  "JAJAU": [
    24.2833,
    83.2833
  ],
  "JAJIWAL": [
    30.2833,
    75.2833
  ],
  "JAJPUR KEONJ": [
    20.7833,
    86.2333
  ],
  "JAKHAL JN.": [
    29.7833,
    76.0833
  ],
  "JAKHALABANDH": [
    20.6333,
    78.6333
  ],
  "JAKHANIAN": [
    21.4447,
    78.4447
  ],
  "JAKHAPURA JN": [
    20.85,
    86.2167
  ],
  "JAKHAURA": [
    26.7333,
    81.2333
  ],
  "JAKHIM": [
    22.1913,
    72.6464
  ],
  "JAKHLAUN": [
    20.9333,
    74.2333
  ],
  "JAKHOD KHERA": [
    27.2833,
    78.2833
  ],
  "JAKHVADA": [
    22.7833,
    72.2833
  ],
  "JAKKALACHERU": [
    14.4667,
    77.5667
  ],
  "JAKKARAM BUS STAND": [
    17.5333,
    81.7333
  ],
  "JAKLAIR": [
    21.3667,
    83.3667
  ],
  "JAKOLARI": [
    21.5333,
    74.7333
  ],
  "JAKPUR": [
    22.2833,
    88.7833
  ],
  "JAKSI": [
    21.4443,
    72.4443
  ],
  "JALAHALLI (DEVADURGA)": [
    15.9833,
    76.7833
  ],
  "JALAHALLI (DEVADURGA) BUS STAND": [
    16.4442,
    76.4442
  ],
  "JALAHALLI BUS STAND": [
    13.0,
    77.5
  ],
  "JALALABAD": [
    23.1333,
    84.9667
  ],
  "JALALGANJ": [
    25.9333,
    82.7333
  ],
  "JALALGARH": [
    23.2833,
    75.2833
  ],
  "JALALKHALI H": [
    17.5333,
    81.7333
  ],
  "JALALPUR": [
    24.7833,
    92.7833
  ],
  "JALALPUR-DHA": [
    24.4447,
    85.4447
  ],
  "JALALPUR-PAN": [
    24.2833,
    81.2833
  ],
  "JALALSI PH": [
    25.7833,
    85.7833
  ],
  "JALAMB JN.": [
    21.4447,
    72.9833
  ],
  "JALANDHAR BUS STAND": [
    31.3333,
    75.5833
  ],
  "JALANDHAR CA": [
    31.3333,
    75.5833
  ],
  "JALANDHAR CI": [
    31.3222,
    75.579
  ],
  "JALESAR CITY": [
    30.111,
    96.111
  ],
  "JALESAR ROAD": [
    26.4447,
    91.1113
  ],
  "JALESWAR": [
    26.9667,
    92.7667
  ],
  "JALGAON BUS STAND": [
    20.9333,
    75.5333
  ],
  "JALGAON JN.": [
    21.0333,
    75.6333
  ],
  "JALIADEWANI": [
    23.3333,
    74.3333
  ],
  "JALILA ROAD": [
    13.3333,
    75.5667
  ],
  "JALINDRI": [
    25.7833,
    86.7833
  ],
  "JALIYA": [
    17.5333,
    81.7333
  ],
  "JALNA": [
    19.8333,
    75.7333
  ],
  "JALNA BUS STAND": [
    19.9833,
    75.9833
  ],
  "JALOR": [
    25.2833,
    70.2833
  ],
  "JALPAIGURI": [
    26.7833,
    88.7833
  ],
  "JALPAIGURI R": [
    26.7333,
    88.3667
  ],
  "JALPUR  HALT": [
    24.3333,
    81.3333
  ],
  "JALSU": [
    26.2833,
    75.7833
  ],
  "JALSU NANAK": [
    24.8333,
    72.7333
  ],
  "JAM JODHPUR": [
    26.1333,
    82.7333
  ],
  "JAMA": [
    23.0833,
    72.7833
  ],
  "JAMADOBA PH": [
    22.3333,
    82.3333
  ],
  "JAMAI-OSMANI": [
    24.7833,
    72.7833
  ],
  "JAMALPUR JN.": [
    24.7833,
    86.2833
  ],
  "JAMALPUR SHA": [
    21.4444,
    81.4444
  ],
  "JAMBARA": [
    22.1333,
    72.9667
  ],
  "JAMBHALI  HA": [
    21.7833,
    74.2333
  ],
  "JAMBUR": [
    20.6333,
    78.6333
  ],
  "JAMDHA": [
    21.3667,
    71.0667
  ],
  "JAMES STREET": [
    22.3333,
    82.3333
  ],
  "JAMGA": [
    20.2333,
    75.2333
  ],
  "JAMGURI": [
    18.2833,
    73.2833
  ],
  "JAMIKUNTA": [
    21.3667,
    71.0667
  ],
  "JAMIRA": [
    16.7833,
    80.7833
  ],
  "JAMIRA HALT": [
    25.4333,
    85.5333
  ],
  "JAMIRGHATA": [
    24.6333,
    87.8667
  ],
  "JAMKHAMBHADIA BUS STAND": [
    21.2833,
    70.7833
  ],
  "JAMKHANDI BUS STAND": [
    16.7833,
    75.2833
  ],
  "JAMMALAMADUG": [
    14.8667,
    78.3667
  ],
  "JAMMU BUS STAND": [
    32.7833,
    74.7833
  ],
  "JAMMU TAWI": [
    32.7167,
    74.8667
  ],
  "JAMMULAPALEM BUS STAND": [
    16.5333,
    80.7333
  ],
  "JAMNAGAR": [
    22.4667,
    70.0667
  ],
  "JAMNAGAR BUS STAND": [
    22.4694,
    70.3833
  ],
  "JAMSAR": [
    29.2333,
    75.8167
  ],
  "JAMSHEDPURTATA BUS STAND": [
    22.7833,
    86.0833
  ],
  "JAMTARA": [
    23.9667,
    86.8
  ],
  "JAMUA": [
    24.2833,
    86.2333
  ],
  "JAMUI": [
    24.95,
    86.2167
  ],
  "JAMUNAMUKH": [
    26.5833,
    92.4333
  ],
  "JAMUNIATANR": [
    24.4,
    84.2667
  ],
  "JAMWALA": [
    29.3667,
    75.0333
  ],
  "JAMWANTHALI": [
    22.9667,
    71.7833
  ],
  "JANAI ROAD": [
    22.9667,
    71.7833
  ],
  "JANAKINAGAR": [
    26.7833,
    80.95
  ],
  "JANAKPUR ROA": [
    26.75,
    85.9167
  ],
  "JANDIALA": [
    31.1667,
    75.6167
  ],
  "JANDRAPETA H": [
    17.7,
    78.4667
  ],
  "JANGAON": [
    17.7,
    78.9667
  ],
  "JANGAREDDYGUDEM BUS STAND": [
    16.7833,
    81.7833
  ],
  "JANGHAI JN.": [
    25.4333,
    82.5667
  ],
  "JANGIGANJ": [
    25.3333,
    83.3333
  ],
  "JANGIPUR ROA": [
    24.4667,
    88.0667
  ],
  "JANIYANA": [
    30.1,
    76.7833
  ],
  "JANKAMPET JN": [
    18.0667,
    79.7333
  ],
  "JANKIDAIPUR": [
    20.7333,
    86.4167
  ],
  "JANNAGHATTA": [
    14.6167,
    75.7167
  ],
  "JANWAL": [
    25.95,
    83.1833
  ],
  "JAPLA": [
    25.0333,
    84.2333
  ],
  "JARAIKELA": [
    22.7,
    85.3667
  ],
  "JARANDESHWAR": [
    17.7,
    74.9667
  ],
  "JARANGDIH": [
    23.55,
    84.3667
  ],
  "JARAPADA": [
    20.7333,
    86.4167
  ],
  "JARATI": [
    23.6167,
    86.3
  ],
  "JARAUDA NARA": [
    29.3667,
    75.0333
  ],
  "JARAUNA": [
    25.6167,
    83.5667
  ],
  "JARGAON": [
    27.1833,
    79.7
  ],
  "JARI": [
    22.9667,
    71.7833
  ],
  "JAROLI": [
    30.3667,
    77.85
  ],
  "JARWAL ROAD": [
    27.1667,
    81.55
  ],
  "JASAI": [
    24.6333,
    72.6333
  ],
  "JASALI": [
    21.9333,
    72.7333
  ],
  "JASHAPUR": [
    18.9333,
    80.7333
  ],
  "JASIA  HALT": [
    25.6333,
    85.6333
  ],
  "JASIDIH JN.": [
    24.7833,
    86.7833
  ],
  "JASODA": [
    22.3333,
    70.3333
  ],
  "JASRA": [
    25.7833,
    82.0833
  ],
  "JASSOWAL HAL": [
    25.633,
    85.133
  ],
  "JASWANTNAGAR": [
    26.9667,
    92.7667
  ],
  "JATAULA JORI": [
    19.3833,
    77.9833
  ],
  "JATDUMRI HAL": [
    23.7833,
    85.2833
  ],
  "JATH ROAD": [
    17.3333,
    75.7833
  ],
  "JATINGA": [
    24.9333,
    91.9667
  ],
  "JATKANHAR": [
    23.0333,
    85.6333
  ],
  "JATUSANA": [
    24.7833,
    81.7333
  ],
  "JATWARA": [
    25.7833,
    81.2833
  ],
  "JAUGRAM": [
    25.7833,
    86.7833
  ],
  "JAULKA HALT": [
    24.7333,
    82.2333
  ],
  "JAULKHERA": [
    22.7833,
    74.2833
  ],
  "JAUNPUR CITY": [
    25.7833,
    82.2833
  ],
  "JAUNPUR JN.": [
    25.5333,
    82.6833
  ],
  "JAVALE": [
    17.7833,
    76.2833
  ],
  "JAWAD ROAD": [
    24.1333,
    74.2333
  ],
  "JAWAHAR NAGA": [
    26.7833,
    91.9833
  ],
  "JAWAHARPUR K": [
    25.7833,
    79.2833
  ],
  "JAWAI BANDH": [
    25.9833,
    74.9833
  ],
  "JAWALAMUKHI": [
    32.2333,
    76.2333
  ],
  "JAWALI": [
    20.2833,
    75.2833
  ],
  "JAWANWALA SH": [
    31.7833,
    74.2833
  ],
  "JAYASINGPUR": [
    18.7833,
    76.7833
  ],
  "JAYNAGAR": [
    25.7333,
    85.9333
  ],
  "JAYNAGAR MAJ": [
    25.0333,
    86.6333
  ],
  "JAYSINGPUR BUS STAND": [
    16.7833,
    74.5667
  ],
  "JEHANABAD": [
    24.4444,
    82.4444
  ],
  "JEJURI": [
    18.3833,
    74.0833
  ],
  "JEKOT": [
    17.3333,
    76.3333
  ],
  "JENAL": [
    21.3333,
    75.3333
  ],
  "JENAPUR": [
    16.2833,
    76.2833
  ],
  "JENAPUR ROAD": [
    23.7833,
    86.7833
  ],
  "JEONARA": [
    22.1333,
    73.7333
  ],
  "JEONATHPUR": [
    24.4447,
    84.4447
  ],
  "JERTHI DADHI": [
    23.4443,
    88.4443
  ],
  "JERUWAKHERA": [
    23.6667,
    86.7333
  ],
  "JETALSAR JN": [
    22.9553,
    75.8553
  ],
  "JETALVAD": [
    21.7833,
    76.7833
  ],
  "JETHA CHANDA": [
    24.7833,
    82.0667
  ],
  "JETHA HALT": [
    25.6333,
    85.3833
  ],
  "JETHI": [
    32.2833,
    76.2833
  ],
  "JETHIAN": [
    24.333,
    72.667
  ],
  "JETHUKE": [
    21.233,
    80.233
  ],
  "JETPUR": [
    24.3333,
    92.3333
  ],
  "JETPUR BUS STAND": [
    21.7553,
    70.6167
  ],
  "JEUR": [
    20.2833,
    78.2833
  ],
  "JEVARGI BUS STAND": [
    17.4447,
    76.4447
  ],
  "JEWARGI BUS STAND": [
    17.2833,
    76.2833
  ],
  "JEYPORE (ORI": [
    18.8333,
    83.3333
  ],
  "JEYPORE (ORI)": [
    18.7833,
    82.7833
  ],
  "JHABELWALI": [
    16.7833,
    80.7833
  ],
  "JHABUA BUS STAND": [
    21.7833,
    74.1667
  ],
  "JHADUPUDI": [
    9.7833,
    78.2833
  ],
  "JHAGADIYA JN": [
    21.7833,
    73.7333
  ],
  "JHAJHA": [
    23.2345,
    86.789
  ],
  "JHALAWAR BUS STAND": [
    24.3333,
    76.3333
  ],
  "JHALAWAR CIT": [
    24.8833,
    82.2833
  ],
  "JHALAWAR ROA": [
    24.3833,
    76.1333
  ],
  "JHALIDA": [
    23.2333,
    85.2333
  ],
  "JHALRA  HALT": [
    26.7333,
    92.7333
  ],
  "JHALRAPATAN BUS STAND": [
    25.8333,
    74.2333
  ],
  "JHALUARBAR": [
    21.4447,
    85.4443
  ],
  "JHALWARA": [
    24.2833,
    76.2833
  ],
  "JHAMAT (HALT": [
    16.2833,
    76.2833
  ],
  "JHAMATPUR BA": [
    21.7833,
    83.2833
  ],
  "JHANKAD SARA": [
    16.7833,
    74.7833
  ],
  "JHANSI A CAB": [
    24.8333,
    78.5333
  ],
  "JHANSI BUS STAND": [
    25.4333,
    78.5833
  ],
  "JHANSI JN": [
    24.7833,
    78.5833
  ],
  "JHANTIPAHARI": [
    23.2833,
    86.7833
  ],
  "JHAPANDANGA": [
    23.123,
    73.456
  ],
  "JHAPATERDHAL": [
    23.4443,
    88.4443
  ],
  "JHARGRAM": [
    22.2833,
    86.7833
  ],
  "JHARKHANDI F": [
    23.7833,
    86.2833
  ],
  "JHARLI": [
    28.3333,
    76.6667
  ],
  "JHAROKHAS": [
    23.7833,
    72.7333
  ],
  "JHARRADIH": [
    23.7833,
    86.2333
  ],
  "JHARSUGUDA J": [
    21.9333,
    83.7333
  ],
  "JHARSUGUDA R": [
    21.7833,
    83.7833
  ],
  "JHARWASA": [
    17.4442,
    76.4442
  ],
  "JHAUA": [
    23.123,
    85.456
  ],
  "JHAWAR HALT": [
    22.6333,
    88.3667
  ],
  "JHEJHAR": [
    30.7833,
    76.7833
  ],
  "JHILAHI": [
    22.4444,
    91.4444
  ],
  "JHILO": [
    25.7833,
    86.7833
  ],
  "JHIMRI": [
    25.3667,
    82.3667
  ],
  "JHINGURA": [
    21.4447,
    85.4443
  ],
  "JHINJHAK": [
    25.2833,
    81.2833
  ],
  "JHINKPANI": [
    22.4447,
    73.4447
  ],
  "JHIR": [
    26.7333,
    92.7333
  ],
  "JHITKIA": [
    26.2833,
    92.2833
  ],
  "JHOK TAHAL S": [
    23.1333,
    88.7333
  ],
  "JHULASAN": [
    23.2333,
    72.3667
  ],
  "JHUNJUNU": [
    28.0333,
    76.2833
  ],
  "JHUNPA": [
    21.1333,
    74.2333
  ],
  "JHUSI": [
    26.7333,
    92.7333
  ],
  "JIADHAL": [
    26.7333,
    92.7333
  ],
  "JIAGANJ": [
    25.7833,
    88.2833
  ],
  "JIBANTI": [
    24.0333,
    91.2333
  ],
  "JIGNA": [
    24.2833,
    73.2833
  ],
  "JIGNI KHAS (": [
    26.6333,
    84.0833
  ],
  "JIMIDIPETA": [
    18.7833,
    83.7833
  ],
  "JIND CITY": [
    18.012,
    82.234
  ],
  "JIND JN": [
    29.7833,
    76.7833
  ],
  "JINDAL CO. (MUNDRA) BUS STAND": [
    22.7833,
    69.7833
  ],
  "JINDALCO. BUS STAND": [
    21.6333,
    72.2333
  ],
  "JINTI ROAD": [
    17.0333,
    75.6333
  ],
  "JINTUR BUS STAND": [
    19.3667,
    76.3667
  ],
  "JIRA ROAD": [
    22.5333,
    83.3667
  ],
  "JIRADEI": [
    19.1333,
    76.7833
  ],
  "JIRAT": [
    23.0333,
    85.7833
  ],
  "JIRIBAM": [
    24.7833,
    93.7833
  ],
  "JIRIGHAT": [
    25.2833,
    93.3667
  ],
  "JIRINIA": [
    22.0333,
    85.6333
  ],
  "JIRON": [
    14.3667,
    74.7333
  ],
  "JIRONA HALT": [
    23.7833,
    86.7833
  ],
  "JITA KHERI": [
    26.4447,
    80.4447
  ],
  "JITE": [
    22.7833,
    70.9833
  ],
  "JIWA ARAIN": [
    21.1333,
    74.2333
  ],
  "JIWDHARA": [
    24.7333,
    85.2333
  ],
  "JIYAPURAM HA": [
    17.3333,
    78.3333
  ],
  "JLR AIRPORT": [
    24.7833,
    76.2333
  ],
  "JMTRA PARASW": [
    23.2833,
    88.2833
  ],
  "JNANA BHARAT": [
    17.3833,
    78.3833
  ],
  "JOARA": [
    24.2833,
    72.7833
  ],
  "JOBA": [
    16.7833,
    80.7833
  ],
  "JODHKA": [
    28.0667,
    76.7833
  ],
  "JODHPUR AIRPORT": [
    26.2333,
    73.0333
  ],
  "JODHPUR BUS STAND": [
    26.2833,
    73.0333
  ],
  "JODHPUR CANT": [
    26.2667,
    72.8333
  ],
  "JODHPUR JN.": [
    26.2667,
    72.8333
  ],
  "JOGAL": [
    14.9333,
    76.2333
  ],
  "JOGBANI": [
    25.4444,
    88.4444
  ],
  "JOGENDRA NAG": [
    21.2333,
    79.9667
  ],
  "JOGESWAR BIH": [
    25.4447,
    83.1119
  ],
  "JOGIARA": [
    28.0833,
    76.2333
  ],
  "JOGIDIH": [
    23.9667,
    86.3667
  ],
  "JOGIGHOPA": [
    24.2333,
    72.2333
  ],
  "JOGIMAGRA": [
    21.9667,
    76.3667
  ],
  "JOGINDER NAG": [
    31.4443,
    75.4443
  ],
  "JOGIWALA": [
    24.7833,
    74.7833
  ],
  "JOHNA": [
    22.4447,
    73.4447
  ],
  "JOJWA": [
    17.2833,
    76.2833
  ],
  "JOLARPETTAI": [
    14.0833,
    79.2333
  ],
  "JONEKARANG H": [
    18.7833,
    76.7833
  ],
  "JORA ALAPUR": [
    12.2317,
    77.0114
  ],
  "JORAI": [
    26.2833,
    91.2833
  ],
  "JORAMOW": [
    31.2833,
    74.2833
  ],
  "JORANDA ROAD": [
    28.6553,
    77.1119
  ],
  "JORAVARNAGAR": [
    20.7833,
    83.2833
  ],
  "JORAWASAN": [
    28.4442,
    77.1119
  ],
  "JORHAT TOWN": [
    26.7833,
    91.7833
  ],
  "JORKIAN": [
    17.3667,
    81.9667
  ],
  "JOTANA": [
    24.3667,
    72.3667
  ],
  "JOYCHANDI PA": [
    26.4442,
    86.4442
  ],
  "JUBBASAHANI": [
    27.0833,
    78.2333
  ],
  "JUCHANDRA": [
    19.5333,
    72.7833
  ],
  "JUGAUR": [
    26.3833,
    79.3833
  ],
  "JUGIJAN": [
    17.4447,
    77.4447
  ],
  "JUGPURA PH": [
    17.3667,
    78.0667
  ],
  "JUHARPURA": [
    21.9333,
    72.3667
  ],
  "JUJOMURA": [
    25.7833,
    82.0667
  ],
  "JUKEHI": [
    20.7833,
    77.2833
  ],
  "JULANA": [
    28.7833,
    77.2833
  ],
  "JULGAON(DECC": [
    20.7833,
    75.7833
  ],
  "JULMI": [
    17.7833,
    78.7833
  ],
  "JULWANIA BUS STAND": [
    23.2167,
    74.2167
  ],
  "JULWANIYA BUS STAND": [
    21.7833,
    70.2833
  ],
  "JUMNAL": [
    24.7833,
    91.2833
  ],
  "JUNA RAJUVAD": [
    26.4447,
    92.4447
  ],
  "JUNAGADH BUS STAND": [
    21.4447,
    70.4447
  ],
  "JUNAGADH JN": [
    21.7333,
    70.9667
  ],
  "JUNAGARH ROA": [
    21.1333,
    78.9667
  ],
  "JUNETA": [
    16.2833,
    76.2833
  ],
  "JUNG BAHADUR": [
    16.7833,
    81.4167
  ],
  "JUNICHAVAND": [
    20.2833,
    82.2833
  ],
  "JUNNORDEO": [
    25.3333,
    82.0667
  ],
  "JUNONA HALT": [
    22.6553,
    88.3947
  ],
  "JURIAGAON": [
    26.7333,
    92.7333
  ],
  "JUTOGH": [
    26.2833,
    76.2833
  ],
  "JUTURU": [
    16.7833,
    81.7833
  ],
  "JUVVALAPALEM BUS STAND": [
    16.7333,
    80.7333
  ],
  "JWALAPUR": [
    26.5333,
    76.2333
  ],
  "K-CABIN BNDM": [
    23.4443,
    88.4443
  ],
  "K.R. NAGAR BUS STAND": [
    12.8333,
    76.3333
  ],
  "KABAKA PUTTU": [
    14.1333,
    75.2333
  ],
  "KABRAI": [
    24.2833,
    72.7833
  ],
  "KACHCHANAVIL": [
    11.2333,
    76.2333
  ],
  "KACHEGUDA": [
    17.3833,
    78.4833
  ],
  "KACHERA": [
    26.4442,
    86.4442
  ],
  "KACHEWANI": [
    21.1553,
    88.3943
  ],
  "KACHHLA": [
    26.2833,
    92.2833
  ],
  "KACHHLA BRID": [
    21.7833,
    74.7833
  ],
  "KACHHWA ROAD": [
    21.1333,
    78.9667
  ],
  "KACHNA": [
    13.3333,
    79.2333
  ],
  "KACHNARA": [
    17.2333,
    79.2333
  ],
  "KACHUJOR  FL": [
    26.95,
    88.1833
  ],
  "KACHUJOR FL": [
    17.4442,
    76.4442
  ],
  "KADABARI HAT": [
    26.7333,
    92.7333
  ],
  "KADAKAVUR": [
    11.2833,
    78.2833
  ],
  "KADAKOLA": [
    15.9667,
    75.3667
  ],
  "KADALUNDI": [
    20.4567,
    77.8901
  ],
  "KADAMBATTUR": [
    13.0833,
    79.7833
  ],
  "KADAMBUR": [
    22.9553,
    75.8553
  ],
  "KADAPA BUS STAND": [
    14.4667,
    79.2833
  ],
  "KADAVAKUDURU": [
    14.7833,
    79.7833
  ],
  "KADAYANALLUR": [
    10.7833,
    76.7833
  ],
  "KADAYANALLUR BUS STAND": [
    8.7833,
    77.2833
  ],
  "KADETHAN": [
    17.2833,
    76.2833
  ],
  "KADI": [
    23.2167,
    72.5333
  ],
  "KADIPUR": [
    21.7833,
    74.9667
  ],
  "KADIRI": [
    14.1333,
    78.0667
  ],
  "KADIRI BUS STAND": [
    14.7333,
    77.2333
  ],
  "KADIYAM": [
    17.5333,
    81.7333
  ],
  "KADLIMATTI H": [
    15.3333,
    75.3333
  ],
  "KADRA BUS STAND": [
    17.4447,
    77.4447
  ],
  "KADUR": [
    13.2833,
    76.2833
  ],
  "KADUTURUTTY": [
    24.9333,
    91.9667
  ],
  "KAFURPUR": [
    26.7833,
    88.7833
  ],
  "KAGANKARAI": [
    10.9667,
    78.0667
  ],
  "KAHALGAON": [
    25.1833,
    87.2333
  ],
  "KAHANGARH HA": [
    29.1333,
    75.45
  ],
  "KAHER": [
    19.7167,
    75.0667
  ],
  "KAHILIA": [
    25.3667,
    83.6167
  ],
  "KAICHAR": [
    23.5333,
    87.0667
  ],
  "KAIGA BUS STAND": [
    14.7833,
    74.7833
  ],
  "KAIKALA": [
    23.0167,
    88.5333
  ],
  "KAIKALUR": [
    16.5667,
    80.8667
  ],
  "KAIKALURU BUS STAND": [
    16.5333,
    80.9333
  ],
  "KAIKAMBA BUS STAND": [
    15.7833,
    75.3667
  ],
  "KAIKARAM BUS STAND": [
    17.4447,
    77.4447
  ],
  "KAIKORAM": [
    25.3667,
    83.6167
  ],
  "KAILAHAT": [
    24.65,
    84.0167
  ],
  "KAILARAS": [
    25.6333,
    77.6167
  ],
  "KAILASAPURAM": [
    10.0667,
    78.75
  ],
  "KAILI": [
    24.7167,
    84.1833
  ],
  "KAILSA": [
    25.3667,
    83.6167
  ],
  "KAIMA": [
    25.3667,
    83.6167
  ],
  "KAIMARAKALAN": [
    11.1333,
    76.9667
  ],
  "KAIMGANJ": [
    27.5667,
    79.2833
  ],
  "KAIPADAR ROA": [
    20.7167,
    86.4
  ],
  "KAIRLA": [
    22.0333,
    82.8667
  ],
  "KAITHAL": [
    29.4,
    76.3833
  ],
  "KAITHALKUCHI": [
    26.5833,
    92.3667
  ],
  "KAIYAR PH": [
    25.3667,
    83.6167
  ],
  "KAJGAON": [
    21.6333,
    72.8667
  ],
  "KAJGAON TERH": [
    20.65,
    72.2333
  ],
  "KAJORA GRAM": [
    22.7167,
    75.8667
  ],
  "KAJRA": [
    25.2833,
    85.3667
  ],
  "KAJRAT NAWAD": [
    25.3667,
    85.3667
  ],
  "KAJRI": [
    23.6167,
    86.3167
  ],
  "KAKANI BUS STAND": [
    23.0333,
    72.7333
  ],
  "KAKAPORA": [
    33.9667,
    74.8667
  ],
  "KAKARGHATTI": [
    25.3667,
    83.6167
  ],
  "KAKBARA": [
    24.7833,
    92.7833
  ],
  "KAKINADA BUS STAND": [
    16.9667,
    82.2833
  ],
  "KAKINADA POR": [
    16.9667,
    82.2333
  ],
  "KAKINADA TOW": [
    16.9667,
    82.2333
  ],
  "KAKLUR": [
    20.7833,
    78.7833
  ],
  "KAKORI": [
    26.95,
    80.4667
  ],
  "KAKRAHA REST": [
    27.2,
    79.45
  ],
  "KAKRALA HALT": [
    27.2167,
    79.4667
  ],
  "KAKRI GUMA": [
    29.7833,
    77.3
  ],
  "KAKROLI BUS STAND": [
    23.1333,
    74.2333
  ],
  "KAKUMANU BUS STAND": [
    14.5833,
    79.2833
  ],
  "KALA AKHAR": [
    29.7833,
    77.3
  ],
  "KALA BAKRA": [
    31.2333,
    75.7
  ],
  "KALA KUND": [
    23.7833,
    86.2833
  ],
  "KALA PIPAL": [
    24.7833,
    76.35
  ],
  "KALACHAND": [
    11.111,
    76.111
  ],
  "KALADEHI": [
    23.7833,
    86.7833
  ],
  "KALADY BUS STAND": [
    10.0667,
    76.3667
  ],
  "KALAIKUNDA": [
    16.783,
    81.083
  ],
  "KALAMALLA": [
    18.3667,
    82.3667
  ],
  "KALAMASSERI": [
    14.7833,
    75.2833
  ],
  "KALAMASSERY BUS STAND": [
    10.0333,
    76.2333
  ],
  "KALAMB ROAD": [
    19.2833,
    74.2833
  ],
  "KALAMBHA": [
    19.7833,
    74.2833
  ],
  "KALAMBOLI": [
    19.0667,
    73.0833
  ],
  "KALANAD HALT": [
    24.4447,
    87.4447
  ],
  "KALANAUR KAL": [
    24.5833,
    82.2333
  ],
  "KALANGANI": [
    22.2833,
    88.7833
  ],
  "KALANOUR": [
    21.111,
    78.111
  ],
  "KALANWALI": [
    17.4667,
    78.3667
  ],
  "KALAS": [
    21.2345,
    81.4567
  ],
  "KALASAMUDRAM": [
    14.2833,
    79.2833
  ],
  "KALAVUR H.": [
    8.9667,
    76.7167
  ],
  "KALAYARKOIL BUS STAND": [
    9.7833,
    78.2833
  ],
  "KALAYAT": [
    23.3667,
    75.3667
  ],
  "KALCHINI": [
    26.2833,
    89.7833
  ],
  "KALDHARI": [
    20.2833,
    75.2333
  ],
  "KALEM": [
    16.9833,
    73.2833
  ],
  "KALGHATGI BUS STAND": [
    15.2833,
    75.7833
  ],
  "KALGUPUR": [
    22.9553,
    75.8553
  ],
  "KALHAR": [
    24.7833,
    85.7833
  ],
  "KALI PAHARI": [
    17.5333,
    81.7333
  ],
  "KALIAN CHAK": [
    25.9333,
    88.2333
  ],
  "KALIANPUR": [
    18.4333,
    79.3667
  ],
  "KALIDINDI BUS STAND": [
    16.7833,
    81.2833
  ],
  "KALIJAI": [
    24.6,
    88.5
  ],
  "KALIKAPUR": [
    24.7833,
    88.2833
  ],
  "KALIKIRI": [
    18.2833,
    78.2833
  ],
  "KALIKKAVILAI BUS STAND": [
    8.2833,
    77.2833
  ],
  "KALINAGAR": [
    22.2333,
    88.2333
  ],
  "KALINARAYANP": [
    26.7833,
    85.7833
  ],
  "KALISEN PH": [
    23.1117,
    72.4443
  ],
  "KALISINDH": [
    23.8333,
    82.2333
  ],
  "KALITALAVADI": [
    11.0667,
    76.9667
  ],
  "KALIYAGANJ": [
    26.1333,
    88.1333
  ],
  "KALIYAKKAVILAI BUS STAND": [
    8.7333,
    77.2333
  ],
  "KALKA": [
    30.4443,
    76.4443
  ],
  "KALKALIGHAT": [
    22.6553,
    88.3947
  ],
  "KALLA BUS STAND": [
    25.3833,
    69.0833
  ],
  "KALLADKA BUS STAND": [
    12.7833,
    75.2833
  ],
  "KALLAGAM": [
    10.7333,
    78.2333
  ],
  "KALLAKKUDI-P": [
    10.7833,
    78.7833
  ],
  "KALLAL": [
    24.7833,
    72.7833
  ],
  "KALLAL BUS STAND": [
    8.9833,
    76.9833
  ],
  "KALLAYI": [
    14.4447,
    75.4447
  ],
  "KALLIDAIKURU": [
    14.7833,
    75.2833
  ],
  "KALLIGUDI": [
    10.0667,
    76.4667
  ],
  "KALLUR YEDAH": [
    16.7833,
    81.0833
  ],
  "KALLURU": [
    22.567,
    72.901
  ],
  "KALLURU BUS STAND": [
    15.7333,
    76.2333
  ],
  "KALMESHWAR": [
    22.6553,
    88.3947
  ],
  "KALMITAR": [
    29.9833,
    77.5333
  ],
  "KALOL": [
    23.2833,
    72.6333
  ],
  "KALOL BUS STAND": [
    23.0333,
    72.6333
  ],
  "KALPATTICHAT": [
    11.2333,
    76.2333
  ],
  "KALPETTA BUS STAND": [
    11.8333,
    76.3333
  ],
  "KALPI": [
    26.4447,
    91.1113
  ],
  "KALSUR": [
    23.2833,
    81.2833
  ],
  "KALUBATHAN": [
    8.0833,
    77.2333
  ],
  "KALUMNA": [
    23.7833,
    92.9333
  ],
  "KALUNGA": [
    17.3667,
    78.0667
  ],
  "KALUPARA GHA": [
    22.5333,
    88.9667
  ],
  "KALVA": [
    19.4447,
    72.4447
  ],
  "KALWAN HALT": [
    19.2667,
    73.4333
  ],
  "KALYAN BUS STAND": [
    19.2167,
    73.1333
  ],
  "KALYAN JN": [
    19.2433,
    73.1305
  ],
  "KALYANI GHOS": [
    21.1333,
    74.2333
  ],
  "KALYANI JN.": [
    22.9333,
    88.3833
  ],
  "KALYANI SILP": [
    23.1333,
    88.7333
  ],
  "KALYANI SIMA": [
    22.5833,
    88.3833
  ],
  "KALYANKOT  H": [
    17.3667,
    81.9667
  ],
  "KALYANPUR": [
    21.4447,
    72.9833
  ],
  "KALYANPUR RO": [
    26.6333,
    82.2333
  ],
  "KALYANPURA BUS STAND": [
    24.2833,
    76.2833
  ],
  "KAMAKHYA JN": [
    26.2333,
    91.2333
  ],
  "KAMAKHYAGURI": [
    26.7333,
    91.3833
  ],
  "KAMALAPUR": [
    26.4442,
    86.4442
  ],
  "KAMALAPURAM": [
    22.3333,
    82.3333
  ],
  "KAMALGANJ": [
    25.3667,
    81.3667
  ],
  "KAMALNAGAR": [
    26.7333,
    92.7333
  ],
  "KAMALPUR": [
    26.8553,
    77.4443
  ],
  "KAMALPUR HAL": [
    21.1333,
    82.7333
  ],
  "KAMALUR": [
    10.3667,
    79.3667
  ],
  "KAMAN": [
    20.9559,
    75.4443
  ],
  "KAMARBANDHA": [
    20.2833,
    85.2833
  ],
  "KAMAREDDI": [
    18.1333,
    77.9667
  ],
  "KAMARGANJ": [
    24.8333,
    82.6333
  ],
  "KAMARKUNDU H": [
    23.6333,
    88.2333
  ],
  "KAMARKUNDU J": [
    22.7833,
    88.2833
  ],
  "KAMASAMUDRAM": [
    11.6333,
    78.6333
  ],
  "KAMATHE": [
    23.012,
    73.345
  ],
  "KAMBADAKONE BUS STAND": [
    13.0667,
    74.9667
  ],
  "KAMBARGANVI": [
    17.2333,
    75.2333
  ],
  "KAMLI": [
    26.1333,
    91.9667
  ],
  "KAMMARPALLY BUS STAND": [
    17.5833,
    78.2333
  ],
  "KAMNARA": [
    23.3667,
    85.3667
  ],
  "KAMOTHE BUS STAND": [
    19.0333,
    73.1333
  ],
  "KAMPIL ROAD": [
    18.3833,
    78.3833
  ],
  "KAMPTEE": [
    20.4447,
    78.1113
  ],
  "KAMPUR": [
    22.9553,
    75.8553
  ],
  "KAMRANGA": [
    22.4444,
    88.4444
  ],
  "KAMREJ BUS STAND": [
    21.4447,
    72.9833
  ],
  "KAMRUP KHETR": [
    26.2667,
    91.7833
  ],
  "KAMRUP KHETRI": [
    26.2833,
    91.2833
  ],
  "KAMSHET": [
    18.5833,
    73.7333
  ],
  "KAMTAUL": [
    23.2333,
    86.2333
  ],
  "KANAD": [
    24.1333,
    85.3667
  ],
  "KANAIBAZAR": [
    25.9667,
    74.9667
  ],
  "KANAKPURA": [
    26.4447,
    91.1113
  ],
  "KANALUS": [
    17.5333,
    81.7333
  ],
  "KANAMALEPALL": [
    14.7833,
    79.7833
  ],
  "KANANUR": [
    10.7833,
    76.9833
  ],
  "KANAROAN": [
    22.2333,
    73.2333
  ],
  "KANAS ROAD": [
    16.9833,
    73.2833
  ],
  "KANASAR": [
    10.2833,
    76.2833
  ],
  "KANASAR NAWA": [
    23.0333,
    76.0333
  ],
  "KANAUTA": [
    33.111,
    99.111
  ],
  "KANCHANPUR R": [
    25.7833,
    85.7833
  ],
  "KANCHAUSI": [
    22.2833,
    72.7833
  ],
  "KANCHIPURAM": [
    12.9833,
    79.7833
  ],
  "KANCHIPURAM BUS STAND": [
    12.8833,
    79.7333
  ],
  "KANCHRAPARA": [
    22.9833,
    88.3833
  ],
  "KANDAGHAT": [
    23.1333,
    88.7333
  ],
  "KANDALA": [
    16.3667,
    80.4667
  ],
  "KANDAMBAKKAM": [
    12.8167,
    79.7167
  ],
  "KANDARPUR": [
    21.4447,
    85.4447
  ],
  "KANDEL ROAD": [
    18.7833,
    73.0833
  ],
  "KANDHARAN HA": [
    29.05,
    76.3
  ],
  "KANDHLA": [
    21.1333,
    74.2333
  ],
  "KANDRA": [
    21.0833,
    79.0833
  ],
  "KANDRORI": [
    22.9553,
    75.8553
  ],
  "KANDWAL": [
    28.0833,
    76.2333
  ],
  "KANG KHURD": [
    23.4442,
    74.4442
  ],
  "KANGINHAL": [
    15.6333,
    75.7167
  ],
  "KANGRA": [
    32.1333,
    76.3333
  ],
  "KANGRA MANDI": [
    31.9333,
    76.6333
  ],
  "KANHADGAON": [
    20.3333,
    75.3333
  ],
  "KANHAIPUR": [
    23.3667,
    85.3667
  ],
  "KANHAN JN.": [
    21.333,
    78.333
  ],
  "KANHANGAD": [
    12.3333,
    75.3333
  ],
  "KANHARGAON N": [
    21.2333,
    78.2333
  ],
  "KANHE": [
    16.3333,
    80.7333
  ],
  "KANHEGAON": [
    20.7333,
    78.2333
  ],
  "KANIJ": [
    24.7833,
    82.7833
  ],
  "KANIMAHULI P": [
    27.4447,
    95.4447
  ],
  "KANINA KHAS": [
    22.4444,
    91.4444
  ],
  "KANIYAMBADI": [
    12.7833,
    79.7833
  ],
  "KANIYAPURAM": [
    13.2833,
    79.2833
  ],
  "KANIYURU": [
    17.4447,
    78.4447
  ],
  "KANJARI BORI": [
    21.4442,
    85.4442
  ],
  "KANJIA": [
    22.5333,
    72.7333
  ],
  "KANJIKODE": [
    11.0833,
    76.0833
  ],
  "KANJIKODE BUS STAND": [
    11.0833,
    76.0833
  ],
  "KANJIRAMMITA": [
    10.783,
    76.456
  ],
  "KANJIRAPALLY BUS STAND": [
    9.7833,
    76.7833
  ],
  "KANKAHA": [
    22.2333,
    73.2333
  ],
  "KANKATHER": [
    16.7833,
    76.3667
  ],
  "KANKAVALI": [
    15.7333,
    74.7333
  ],
  "KANKAVALI BUS STAND": [
    16.2833,
    73.7833
  ],
  "KANKAVLI BUS STAND": [
    16.7333,
    73.7333
  ],
  "KANKI": [
    24.1333,
    83.2333
  ],
  "KANKINARA": [
    16.7333,
    81.6333
  ],
  "KANKOT": [
    16.7333,
    81.6333
  ],
  "KANKRA MIRZA": [
    28.7833,
    84.9833
  ],
  "KANKROLI": [
    25.7833,
    72.7833
  ],
  "KANKROLI BUS STAND": [
    24.8333,
    74.6333
  ],
  "KANKURGACHHI": [
    22.4444,
    88.4444
  ],
  "KANNAMANGALA": [
    12.9367,
    77.5553
  ],
  "KANNAPURAM": [
    11.2333,
    76.2333
  ],
  "KANNAUJ": [
    27.0333,
    79.3667
  ],
  "KANNAUJ CITY": [
    27.0833,
    79.2333
  ],
  "KANNIYAKUMAR": [
    8.2833,
    77.2833
  ],
  "KANNJARA HAL": [
    23.0322,
    72.5333
  ],
  "KANNUR": [
    11.9833,
    75.2833
  ],
  "KANNUR BUS STAND": [
    11.7833,
    75.3833
  ],
  "KANNUR SOUTH": [
    11.7833,
    75.3833
  ],
  "KANOH": [
    23.7833,
    85.2833
  ],
  "KANPUR AIRPORT": [
    26.4333,
    80.2833
  ],
  "KANPUR ANWAR": [
    26.4333,
    80.3333
  ],
  "KANPUR BRIDG": [
    26.45,
    80.35
  ],
  "KANPUR BUS STAND": [
    26.4573,
    80.3423
  ],
  "KANPUR CENTR": [
    26.4667,
    80.3333
  ],
  "KANPUR GOODS": [
    26.3333,
    80.3333
  ],
  "KANSBAHAL": [
    22.2833,
    86.0667
  ],
  "KANSIYA NES": [
    24.8333,
    72.7333
  ],
  "KANSPUR GUGA": [
    25.2833,
    82.2833
  ],
  "KANSRAO": [
    21.1333,
    74.2333
  ],
  "KANSUDHI": [
    16.1333,
    74.7333
  ],
  "KANTABANJI": [
    20.7833,
    83.2833
  ],
  "KANTADIH": [
    23.0833,
    72.7833
  ],
  "KANTAKAPALLE": [
    15.2833,
    76.7833
  ],
  "KANTAKOSH HA": [
    22.7833,
    86.7833
  ],
  "KANTH": [
    24.7833,
    84.2833
  ],
  "KANTHALIYA R": [
    24.4447,
    87.4447
  ],
  "KANTHI FS": [
    22.3333,
    88.3333
  ],
  "KANTI": [
    25.9333,
    86.2333
  ],
  "KANWALPURA": [
    25.7833,
    92.7833
  ],
  "KANWAT": [
    26.2833,
    74.2833
  ],
  "KANYAKUMARI BUS STAND": [
    8.0833,
    77.5333
  ],
  "KAOTHA": [
    21.4447,
    85.4443
  ],
  "KAPADVANJ": [
    22.7333,
    74.3333
  ],
  "KAPALI ROAD": [
    23.7833,
    86.7833
  ],
  "KAPAN  HALT": [
    28.6333,
    77.2333
  ],
  "KAPARPURA": [
    26.2833,
    72.2833
  ],
  "KAPASAN": [
    22.7333,
    71.2333
  ],
  "KAPASAN BUS STAND": [
    24.7833,
    74.3667
  ],
  "KAPILAS ROAD": [
    21.7833,
    86.0667
  ],
  "KAPPIL": [
    8.7833,
    76.7833
  ],
  "KAPREN": [
    24.9,
    76.9667
  ],
  "KAPSETHI": [
    19.1333,
    72.9333
  ],
  "KAPTANGANJ J": [
    26.1333,
    82.7333
  ],
  "KAPU (KARNATAKA) BUS STAND": [
    13.7833,
    74.7833
  ],
  "KAPU BUS STAND": [
    15.2833,
    80.2833
  ],
  "KAPURTHALA": [
    31.2833,
    75.2833
  ],
  "KARAD": [
    17.2833,
    74.2833
  ],
  "KARAD (BYE PASS) BUS STAND": [
    17.2833,
    74.2833
  ],
  "KARAD BUS STAND": [
    17.5333,
    74.2333
  ],
  "KARAGOLA ROA": [
    22.4444,
    91.4444
  ],
  "KARAHIYA HAL": [
    24.3456,
    85.8901
  ],
  "KARAI MADAI": [
    10.7833,
    79.7833
  ],
  "KARAIKAL": [
    11.0833,
    79.8333
  ],
  "KARAIKAL BUS STAND": [
    10.9333,
    79.9333
  ],
  "KARAIKKUDI": [
    9.9333,
    76.6333
  ],
  "KARAIKKURICH": [
    10.3833,
    79.3833
  ],
  "KARAIKUDI BUS STAND": [
    10.0667,
    78.8333
  ],
  "KARAILA ROAD": [
    16.7833,
    80.9833
  ],
  "KARAINTHI": [
    10.789,
    76.456
  ],
  "KARAJGI": [
    17.7833,
    75.7833
  ],
  "KARAKAD": [
    17.3667,
    81.9667
  ],
  "KARAKAVALASA": [
    18.4447,
    83.4447
  ],
  "KARAKBEL": [
    18.0333,
    81.6333
  ],
  "KARAMBELI": [
    24.3333,
    92.3333
  ],
  "KARAMCHEDU BUS STAND": [
    16.7333,
    80.3833
  ],
  "KARAMNASA": [
    22.2333,
    73.4667
  ],
  "KARAMSAD": [
    18.3667,
    73.3667
  ],
  "KARAMTOLLA": [
    24.8333,
    72.7333
  ],
  "KARANJA BUS STAND": [
    19.1333,
    76.2333
  ],
  "KARANJADI": [
    21.1433,
    78.9556
  ],
  "KARANJALI": [
    24.4444,
    92.4444
  ],
  "KARANJGOAN": [
    23.4333,
    77.4333
  ],
  "KARANPURA": [
    17.789,
    82.012
  ],
  "KARANPURATO": [
    20.7833,
    78.7833
  ],
  "KARAPA BUS STAND": [
    14.7333,
    79.9667
  ],
  "KARAPGAON": [
    22.2833,
    88.7833
  ],
  "KARARI": [
    26.2833,
    79.2833
  ],
  "KARAUNDHANA": [
    26.4447,
    76.4447
  ],
  "KARAUTA": [
    24.1333,
    72.9667
  ],
  "KARAVADI": [
    14.2333,
    76.7333
  ],
  "KARBIGWAN": [
    27.0833,
    78.2333
  ],
  "KARCHANA": [
    25.7833,
    81.9833
  ],
  "KARCHHA": [
    24.9333,
    91.9667
  ],
  "KARCHHUE HAL": [
    23.3333,
    72.3333
  ],
  "KARCHIYA YAR": [
    24.3333,
    92.3333
  ],
  "KARDI": [
    16.2833,
    76.2833
  ],
  "KAREA KADAMB": [
    29.7833,
    85.9833
  ],
  "KARELI": [
    24.5333,
    82.6333
  ],
  "KARENGI": [
    24.7833,
    86.7833
  ],
  "KAREPALLI JN": [
    14.7833,
    79.7833
  ],
  "KAREPUR HALT": [
    25.7833,
    85.7833
  ],
  "KARGAON HALT": [
    21.1333,
    75.9667
  ],
  "KARGI ROAD": [
    21.3333,
    75.3333
  ],
  "KARHIYA BHAD": [
    26.4447,
    91.1113
  ],
  "KARIGANURU": [
    25.9333,
    82.7333
  ],
  "KARIHA HALT": [
    22.4447,
    86.4447
  ],
  "KARIM NAGAR": [
    18.4447,
    79.4447
  ],
  "KARIMGANJ JN": [
    24.7833,
    92.7833
  ],
  "KARIMUDDINPU": [
    16.7833,
    76.7833
  ],
  "KARISATH": [
    18.3333,
    76.3333
  ],
  "KARJANA": [
    21.4447,
    85.4443
  ],
  "KARJANA GRAM": [
    11.111,
    76.111
  ],
  "KARJARA": [
    16.7333,
    74.3667
  ],
  "KARJAT": [
    18.7333,
    73.1333
  ],
  "KARJHAUSA": [
    21.2351,
    81.4575
  ],
  "KARJODA": [
    21.1333,
    75.7333
  ],
  "KARKALA BUS STAND": [
    14.1333,
    74.7333
  ],
  "KARKATTA": [
    24.7833,
    84.0833
  ],
  "KARKELI": [
    22.4667,
    78.2333
  ],
  "KARKEND PH": [
    24.7833,
    84.0833
  ],
  "KARKHELI": [
    22.4667,
    78.2333
  ],
  "KARMABAD": [
    19.9667,
    75.2333
  ],
  "KARMAD": [
    19.9667,
    75.2333
  ],
  "KARMAHAT": [
    25.0667,
    85.3667
  ],
  "KARMALI": [
    15.3833,
    74.1167
  ],
  "KARNA": [
    26.4667,
    80.7667
  ],
  "KARNA SUBARN": [
    23.6167,
    86.8667
  ],
  "KARNAL": [
    29.6833,
    76.9833
  ],
  "KARONA HALT": [
    24.7833,
    84.0833
  ],
  "KARONDA": [
    23.4667,
    79.0667
  ],
  "KARONJI": [
    19.9667,
    75.2333
  ],
  "KAROTA PATRI": [
    25.0667,
    85.3667
  ],
  "KARPOORIGRAM": [
    25.0667,
    85.3667
  ],
  "KARRA": [
    23.2333,
    79.7333
  ],
  "KARSINDHU HA": [
    23.6167,
    72.9667
  ],
  "KARTARPUR": [
    31.4333,
    75.9833
  ],
  "KARTARPUR (HA": [
    31.4333,
    75.9833
  ],
  "KARTAULI (HA": [
    24.7833,
    92.7833
  ],
  "KARUKHIRHARN": [
    10.0667,
    78.2333
  ],
  "KARUKUTTY": [
    10.2333,
    76.3333
  ],
  "KARUNAGAPILLY BUS STAND": [
    9.0583,
    76.5419
  ],
  "KARUNAGAPPAL": [
    9.0667,
    76.5333
  ],
  "KARUNGUZHI": [
    11.2333,
    79.7833
  ],
  "KARUPPUR": [
    11.7333,
    79.7333
  ],
  "KARUR BUS STAND": [
    10.9553,
    78.0758
  ],
  "KARUR JN.": [
    10.9667,
    78.0667
  ],
  "KARUVALLI": [
    10.9667,
    78.0667
  ],
  "KARUVATTA H.": [
    9.2333,
    76.5333
  ],
  "KARWANDIYA": [
    24.7833,
    84.0833
  ],
  "KARWAR BUS STAND": [
    14.8142,
    74.1249
  ],
  "KASARA": [
    19.6333,
    73.4667
  ],
  "KASARAGOD": [
    12.5,
    75.0
  ],
  "KASARGOD BUS STAND": [
    12.5053,
    74.9843
  ],
  "KASARWADI": [
    18.5333,
    73.8667
  ],
  "KASBA": [
    17.7,
    74.2
  ],
  "KASBE SUKENE": [
    17.7,
    74.2
  ],
  "KASEETAR": [
    29.6833,
    76.9833
  ],
  "KASGANJ CITY": [
    27.8167,
    78.65
  ],
  "KASGANJ JN.": [
    27.8167,
    78.65
  ],
  "KASHI": [
    25.3167,
    83.0167
  ],
  "KASHI CHAK": [
    25.3167,
    83.0167
  ],
  "KASHIABARI": [
    25.3167,
    83.0167
  ],
  "KASHINAGAR P": [
    26.6333,
    76.0833
  ],
  "KASHINAGAR-H": [
    26.4447,
    92.4447
  ],
  "KASHIPUR JN": [
    29.1333,
    78.9667
  ],
  "KASHIPURA": [
    23.4447,
    86.4447
  ],
  "KASHIPURA SA": [
    23.7833,
    84.2833
  ],
  "KASHTI": [
    24.2333,
    87.2333
  ],
  "KASIM KOTA": [
    20.2833,
    75.2333
  ],
  "KASIMPUR HAL": [
    28.7833,
    77.7833
  ],
  "KASTHA": [
    18.7833,
    79.2833
  ],
  "KASTLA-KASMA": [
    21.4447,
    85.4447
  ],
  "KASTURI (HAL": [
    22.7833,
    88.7833
  ],
  "KASU": [
    19.7833,
    77.7833
  ],
  "KASU BEGU": [
    21.3333,
    82.0667
  ],
  "KATA ROAD": [
    26.9333,
    92.7333
  ],
  "KATAHRI": [
    23.7833,
    86.9833
  ],
  "KATAIYA DAND": [
    24.4447,
    87.4447
  ],
  "KATAKHAL JN.": [
    23.3333,
    72.3333
  ],
  "KATALPUR (HA": [
    21.4447,
    85.4443
  ],
  "KATANGI": [
    26.4447,
    91.1113
  ],
  "KATANGI KHUR": [
    24.2833,
    83.2833
  ],
  "KATAPADY BUS STAND": [
    13.0608,
    74.8833
  ],
  "KATAR SINGH": [
    25.7833,
    80.9833
  ],
  "KATAREAH": [
    24.2333,
    72.2333
  ],
  "KATEEL BUS STAND": [
    13.0667,
    74.8833
  ],
  "KATEPURNA": [
    26.7333,
    92.7333
  ],
  "KATGHAR": [
    25.2833,
    83.2833
  ],
  "KATH KUIYAN": [
    24.4447,
    87.4447
  ],
  "KATHA JORI": [
    23.7431,
    86.3739
  ],
  "KATHALPUKHUR": [
    23.456,
    73.234
  ],
  "KATHANA": [
    25.6333,
    75.1333
  ],
  "KATHARA ROAD": [
    16.7333,
    81.9667
  ],
  "KATHAUTIA": [
    20.9333,
    76.9333
  ],
  "KATHGODAM": [
    29.7833,
    78.7833
  ],
  "KATHIVAKKAM": [
    13.0833,
    80.2833
  ],
  "KATHLAL": [
    24.2833,
    92.3667
  ],
  "KATHLEEGHAT": [
    24.8833,
    82.2833
  ],
  "KATHOLA (HAL": [
    23.7833,
    86.2333
  ],
  "KATHUA": [
    32.7833,
    75.7833
  ],
  "KATHUNANGAL": [
    22.1333,
    77.7333
  ],
  "KATHUWAS": [
    23.6789,
    75.1123
  ],
  "KATIHAR JN.": [
    25.61,
    85.13
  ],
  "KATKA": [
    20.2833,
    76.2833
  ],
  "KATKAMASANDI": [
    22.2833,
    88.7833
  ],
  "KATKOLA": [
    21.4447,
    75.4447
  ],
  "KATLICHERA": [
    12.7833,
    77.7833
  ],
  "KATLICHERRA": [
    24.7833,
    92.7833
  ],
  "KATNI": [
    23.1333,
    79.9667
  ],
  "KATNI BUS STAND": [
    23.8278,
    80.3942
  ],
  "KATNI MURWAR": [
    22.3667,
    80.3667
  ],
  "KATNI SOUTH": [
    23.6333,
    80.2333
  ],
  "KATOGHAN": [
    10.3667,
    77.3667
  ],
  "KATOL": [
    21.1333,
    78.9333
  ],
  "KATORA": [
    25.9833,
    85.0833
  ],
  "KATORIYA": [
    12.2317,
    77.0114
  ],
  "KATPADI BUS STAND": [
    13.0053,
    79.1319
  ],
  "KATPADI JN": [
    12.7833,
    79.2833
  ],
  "KATPHAL": [
    24.9833,
    76.9833
  ],
  "KATRA": [
    32.5678,
    74.8901
  ],
  "KATRA BUS STAND": [
    32.9917,
    74.9014
  ],
  "KATTANGULATH": [
    21.5333,
    85.7333
  ],
  "KATTAPPANA BUS STAND": [
    9.9333,
    77.0667
  ],
  "KATTUMAVADI BUS STAND": [
    10.9667,
    76.6333
  ],
  "KATWA JN.": [
    23.65,
    88.1333
  ],
  "KAUKUNTLA": [
    17.3667,
    78.0667
  ],
  "KAULI": [
    26.7833,
    77.7833
  ],
  "KAULSERI": [
    24.2833,
    75.2833
  ],
  "KAUP BUS STAND": [
    13.2167,
    74.7333
  ],
  "KAURAH": [
    24.1333,
    72.9667
  ],
  "KAURARA": [
    20.7833,
    78.7833
  ],
  "KAURIA JUNGL": [
    25.7833,
    82.7833
  ],
  "KAUWAPUR": [
    16.2833,
    77.2833
  ],
  "KAVALANDE": [
    11.7833,
    76.7833
  ],
  "KAVALI": [
    14.7833,
    79.9333
  ],
  "KAVALI BUS STAND": [
    14.9167,
    79.9833
  ],
  "KAVALKINAR BUS STAND": [
    8.1833,
    77.2333
  ],
  "KAVANUR": [
    11.7833,
    76.2833
  ],
  "KAVARAIPPETT": [
    11.3333,
    78.2333
  ],
  "KAVAS": [
    21.236,
    81.4587
  ],
  "KAVATHE MAHA": [
    16.2833,
    75.2833
  ],
  "KAVOOR BUS STAND": [
    12.8333,
    74.8833
  ],
  "KAVUTARAM": [
    16.7333,
    81.6333
  ],
  "KAWAR": [
    19.3833,
    78.3833
  ],
  "KAWARGAON": [
    22.9553,
    75.8553
  ],
  "KAWR": [
    15.456,
    79.789
  ],
  "KAYALPATNAM BUS STAND": [
    9.7333,
    79.15
  ],
  "KAYALPATTINA": [
    14.2333,
    80.2333
  ],
  "KAYAMKULAM BUS STAND": [
    9.1833,
    76.5
  ],
  "KAYAMSAR": [
    20.9559,
    75.4443
  ],
  "KAYANKULAM J": [
    9.0833,
    76.4833
  ],
  "KAYAR": [
    14.2333,
    75.7333
  ],
  "KAYASTHAGRAM": [
    22.456,
    72.321
  ],
  "KAYDI HALT": [
    23.6333,
    77.6333
  ],
  "KAZHAKOOTTAM BUS STAND": [
    8.5667,
    76.8833
  ],
  "KAZHAKUTTAM": [
    8.5333,
    76.7833
  ],
  "KAZHUGUMALAI BUS STAND": [
    8.9667,
    77.7
  ],
  "KAZIPARA  HA": [
    22.7833,
    88.7333
  ],
  "KAZIPARA HA": [
    17.0393,
    78.5253
  ],
  "KAZIPARA HAL": [
    17.0393,
    78.5253
  ],
  "KAZIPET E CA": [
    17.9764,
    79.4764
  ],
  "KAZIPET F CA": [
    17.9764,
    79.4764
  ],
  "KAZIPET JN.": [
    17.9764,
    79.4764
  ],
  "KECHKI": [
    23.4333,
    87.2333
  ],
  "KEDGAON": [
    19.1833,
    74.7167
  ],
  "KEERANUR": [
    10.7667,
    78.0667
  ],
  "KEERANUR BUS STAND": [
    10.6,
    78.95
  ],
  "KEKATUMAR": [
    22.2333,
    82.6333
  ],
  "KELA DEVI": [
    26.8667,
    77.2333
  ],
  "KELAMANGALAM": [
    11.6333,
    77.7167
  ],
  "KELANPUR": [
    25.9667,
    83.6333
  ],
  "KELVE ROAD": [
    19.6167,
    72.7667
  ],
  "KELZHAR": [
    21.95,
    74.4833
  ],
  "KEM": [
    15.3667,
    73.9333
  ],
  "KEMPALSAD HA": [
    22.2333,
    88.4
  ],
  "KEMRI (HALT)": [
    28.7833,
    77.35
  ],
  "KENCHANALU": [
    14.3667,
    75.3667
  ],
  "KENDPOSI": [
    22.0667,
    86.6333
  ],
  "KENDRAPADA BUS STAND": [
    20.5333,
    86.4667
  ],
  "KENDRAPARA R": [
    20.5333,
    86.4667
  ],
  "KENDRI": [
    23.6333,
    86.3
  ],
  "KENDUAPADA": [
    20.5333,
    86.4667
  ],
  "KENDUJHAR": [
    21.6333,
    85.6
  ],
  "KENDUKANA": [
    19.1833,
    84.6333
  ],
  "KENGERI": [
    12.9833,
    77.2833
  ],
  "KENGRI": [
    12.9667,
    77.5333
  ],
  "KERA BUS STAND": [
    22.7167,
    72.9667
  ],
  "KERAKAT (HAL": [
    25.5333,
    84.8
  ],
  "KEREJANGA": [
    20.5333,
    86.4667
  ],
  "KERUR BUS STAND": [
    14.7833,
    75.2333
  ],
  "KESAMUDRAM": [
    17.5769,
    79.4483
  ],
  "KESARGADDI KARKALA BUS STAND": [
    13.2167,
    74.9833
  ],
  "KESAVARAM HA": [
    17.1919,
    78.2964
  ],
  "KESHABPUR": [
    23.6333,
    87.2333
  ],
  "KESHARIYAJI BUS STAND": [
    24.6167,
    73.7167
  ],
  "KESHAV GANJ": [
    28.0667,
    79.0667
  ],
  "KESHOD": [
    21.3,
    70.2333
  ],
  "KESHOD BUS STAND": [
    21.3,
    70.2333
  ],
  "KESHOLI": [
    28.0667,
    76.6333
  ],
  "KESHORAI PAT": [
    25.2333,
    76.0667
  ],
  "KESHWARI BH": [
    24.7833,
    85.4
  ],
  "KESINGA": [
    20.1833,
    83.2167
  ],
  "KESRI": [
    25.3,
    85.5333
  ],
  "KESRI SINGHP": [
    25.6167,
    84.4
  ],
  "KETO HALLI H": [
    13.0333,
    77.6333
  ],
  "KETOSAN ROAD": [
    23.6333,
    86.3
  ],
  "KETTANDAPATT": [
    10.7833,
    78.7833
  ],
  "KETTANDAPATTI": [
    11.3733,
    77.7133
  ],
  "KETTI": [
    11.3833,
    76.7167
  ],
  "KEUTIGUA": [
    22.7833,
    86.7833
  ],
  "KHABRA KALAN": [
    29.8167,
    75.2833
  ],
  "KHACHROD": [
    23.9667,
    75.2833
  ],
  "KHADA": [
    29.5333,
    76.9667
  ],
  "KHADAPA": [
    17.9667,
    79.5833
  ],
  "KHADARPETT": [
    17.6333,
    82.1333
  ],
  "KHADAVALI": [
    19.4333,
    72.85
  ],
  "KHADKI": [
    18.5667,
    73.85
  ],
  "KHADKI BAZAR": [
    18.5667,
    73.85
  ],
  "KHADUR  SAHI": [
    31.2333,
    75.9833
  ],
  "KHADUR SAHI": [
    31.0333,
    75.45
  ],
  "KHAGA": [
    25.8667,
    79.5333
  ],
  "KHAGARIA JN.": [
    25.45,
    86.55
  ],
  "KHAGRAGHAT R": [
    24.45,
    88.0333
  ],
  "KHAI PHEMEKI": [
    21.4447,
    85.4443
  ],
  "KHAIGAON": [
    26.2333,
    91.6
  ],
  "KHAIRADIH HA": [
    21.1553,
    88.3943
  ],
  "KHAIRAH": [
    24.55,
    79.7333
  ],
  "KHAIRAHI": [
    25.9667,
    80.35
  ],
  "KHAIRAR JN.": [
    25.9667,
    80.35
  ],
  "KHAIRATABAD": [
    17.4,
    78.4667
  ],
  "KHAIRATIYA B": [
    20.9333,
    74.2333
  ],
  "KHAIRTHAL": [
    27.3667,
    76.65
  ],
  "KHAJAULI": [
    26.2333,
    85.5333
  ],
  "KHAJAURAHO": [
    24.7833,
    79.2833
  ],
  "KHAJRAHA": [
    23.7833,
    88.2833
  ],
  "KHAJURAHO": [
    24.85,
    79.9333
  ],
  "KHAJURHAT": [
    25.9667,
    87.65
  ],
  "KHAJURI": [
    25.3667,
    83.2
  ],
  "KHAJWANA": [
    26.0333,
    73.3667
  ],
  "KHAKHARIYA": [
    16.7833,
    66.7833
  ],
  "KHAKHRALA RO": [
    24.4444,
    82.4444
  ],
  "KHALARI": [
    23.6333,
    85.3667
  ],
  "KHALGHAT BUS STAND": [
    22.7,
    75.45
  ],
  "KHALIAPALI": [
    21.9667,
    84.2333
  ],
  "KHALILABAD": [
    26.7833,
    83.0667
  ],
  "KHALILPUR": [
    29.7167,
    77.0667
  ],
  "KHALISPUR": [
    25.3667,
    83.2
  ],
  "KHALLIKOT": [
    19.6,
    85.0667
  ],
  "KHALTIPUR": [
    24.7833,
    92.0167
  ],
  "KHAMARGACHHI": [
    22.9667,
    88.3667
  ],
  "KHAMBALIA BUS STAND": [
    22.2167,
    69.65
  ],
  "KHAMBHALIYA": [
    22.2167,
    69.6667
  ],
  "KHAMBHAT": [
    22.3167,
    72.7167
  ],
  "KHAMBHEL": [
    24.6333,
    72.8667
  ],
  "KHAMGAON BUS STAND": [
    20.7,
    76.5667
  ],
  "KHAMIL GHAT": [
    21.2333,
    74.85
  ],
  "KHAMKHED": [
    20.6833,
    76.05
  ],
  "KHAMMAM": [
    17.2333,
    80.15
  ],
  "KHANA JN.": [
    23.5333,
    87.05
  ],
  "KHANAPUR": [
    15.6333,
    74.3667
  ],
  "KHANDAL": [
    26.9333,
    75.4667
  ],
  "KHANDALA BUS STAND": [
    18.7667,
    73.3667
  ],
  "KHANDARI HAL": [
    17.4,
    78.4667
  ],
  "KHANDBARA": [
    20.65,
    76.9333
  ],
  "KHANDEL": [
    17.4667,
    78.3667
  ],
  "KHANDHERI": [
    24.7833,
    72.9667
  ],
  "KHANDIKAR": [
    25.3167,
    83.5667
  ],
  "KHANDIP": [
    23.2333,
    72.1
  ],
  "KHANDRAWALI": [
    28.7333,
    76.9667
  ],
  "KHANDWA BUS STAND": [
    21.8333,
    76.35
  ],
  "KHANDWA JN.": [
    21.8333,
    76.35
  ],
  "KHANJA HALT": [
    25.9667,
    87.75
  ],
  "KHANNA": [
    30.7,
    76.2
  ],
  "KHANNA BANJA": [
    31.0667,
    76.0667
  ],
  "KHANODIH": [
    24.0667,
    84.4667
  ],
  "KHANPUR AHIR": [
    27.05,
    77.0667
  ],
  "KHANTAPARA": [
    22.6167,
    88.4
  ],
  "KHANYAN": [
    22.9667,
    88.3667
  ],
  "KHAPRI": [
    21.4667,
    79.3
  ],
  "KHARA": [
    29.85,
    76.9667
  ],
  "KHARA-KAMERI": [
    25.9667,
    83.95
  ],
  "KHARAGPUR": [
    22.3167,
    87.3167
  ],
  "KHARAHAT": [
    23.7833,
    86.05
  ],
  "KHARAK": [
    29.8167,
    76.9667
  ],
  "KHARAR": [
    30.7333,
    76.65
  ],
  "KHARAWAR": [
    24.7833,
    79.0667
  ],
  "KHARBAO": [
    20.0667,
    72.8667
  ],
  "KHARDAHA": [
    22.7167,
    88.3667
  ],
  "KHARDI": [
    19.7667,
    73.4667
  ],
  "KHARGAPUR": [
    24.7833,
    79.0667
  ],
  "KHARGHAR BUS STAND": [
    19.0333,
    73.0667
  ],
  "KHARI - JHAL": [
    25.7667,
    72.8667
  ],
  "KHARIA KHANG": [
    23.7833,
    84.0167
  ],
  "KHARIAPIPRA": [
    23.7833,
    74.7833
  ],
  "KHARIAR ROAD": [
    20.95,
    82.5667
  ],
  "KHARIK": [
    25.2667,
    85.0333
  ],
  "KHARIKATIA": [
    22.4447,
    73.4447
  ],
  "KHARIO PH": [
    25.2833,
    85.2833
  ],
  "KHARKHARI": [
    26.7833,
    88.2833
  ],
  "KHARKHAUDA": [
    11.111,
    76.111
  ],
  "KHARPOKHRA": [
    24.2333,
    83.2333
  ],
  "KHARSALIYA": [
    23.2833,
    72.2833
  ],
  "KHARSIA": [
    22.2333,
    83.7333
  ],
  "KHARWA": [
    23.7833,
    86.2833
  ],
  "KHASA": [
    28.4442,
    77.1119
  ],
  "KHAT": [
    20.9333,
    74.2333
  ],
  "KHATAULI": [
    25.7833,
    81.9333
  ],
  "KHATGAON": [
    21.0667,
    75.7833
  ],
  "KHATIPURA": [
    25.4333,
    78.5833
  ],
  "KHATKAR KALA": [
    26.4447,
    76.4447
  ],
  "KHATKURA PH": [
    22.345,
    72.678
  ],
  "KHATU": [
    27.7833,
    78.2833
  ],
  "KHED": [
    18.4447,
    73.4447
  ],
  "KHED TEMPLE": [
    17.7333,
    74.6333
  ],
  "KHEDULI": [
    25.2333,
    85.2333
  ],
  "KHEKRA": [
    23.111,
    80.222
  ],
  "KHEM KARAN": [
    20.7833,
    78.7833
  ],
  "KHEMASULI PH": [
    23.6667,
    86.7333
  ],
  "KHEMLI": [
    24.7833,
    72.2833
  ],
  "KHERA KALAN": [
    26.9667,
    92.7667
  ],
  "KHERA SANDHA": [
    28.4442,
    77.1119
  ],
  "KHERI SALWA": [
    24.7833,
    74.7833
  ],
  "KHERLI": [
    27.4447,
    78.4447
  ],
  "KHERVADI": [
    16.7833,
    74.7833
  ],
  "KHERWARA BUS STAND": [
    24.2333,
    73.5833
  ],
  "KHETA SARAI": [
    28.5833,
    77.2833
  ],
  "KHETIA": [
    24.1333,
    85.2333
  ],
  "KHIDIRPUR": [
    28.4442,
    77.1119
  ],
  "KHIJADIYA JN": [
    22.7833,
    72.7833
  ],
  "KHILERIYAN": [
    24.7833,
    79.5667
  ],
  "KHIMEL": [
    17.3333,
    78.3333
  ],
  "KHINANIYAN": [
    25.9667,
    71.4667
  ],
  "KHIRAI": [
    21.7333,
    72.2333
  ],
  "KHIRASDOH JN": [
    20.9333,
    79.2333
  ],
  "KHIRIA KHURD": [
    21.1123,
    77.789
  ],
  "KHIRKIYA": [
    21.1333,
    74.2333
  ],
  "KHODIYAR": [
    21.7833,
    72.2833
  ],
  "KHODIYAR MAN": [
    23.8833,
    72.7667
  ],
  "KHODRI": [
    24.6333,
    79.4333
  ],
  "KHODSEONI": [
    21.6333,
    79.6333
  ],
  "KHOH": [
    24.6333,
    79.4333
  ],
  "KHOHANA": [
    28.0667,
    76.9667
  ],
  "KHOHARI": [
    24.6333,
    79.4333
  ],
  "KHOIRABARI": [
    26.55,
    91.7
  ],
  "KHOJEEPURA": [
    25.9667,
    83.5333
  ],
  "KHOJEWALA": [
    29.3667,
    75.0667
  ],
  "KHONGSARA": [
    22.3167,
    82.6333
  ],
  "KHONKAR": [
    30.5333,
    76.3667
  ],
  "KHORANA": [
    23.2333,
    87.2333
  ],
  "KHORASON ROA": [
    24.6333,
    79.4333
  ],
  "KHORI": [
    28.3667,
    77.0667
  ],
  "KHOTKHOTI": [
    28.6667,
    77.0667
  ],
  "KHOWANG": [
    27.0167,
    94.7
  ],
  "KHUDAGANJ": [
    26.95,
    80.9333
  ],
  "KHUDDA KORAL": [
    32.9833,
    74.4667
  ],
  "KHUDIRAM BOS": [
    23.65,
    87.2333
  ],
  "KHUDLAPUR F": [
    29.3667,
    75.0667
  ],
  "KHUI KHERA": [
    29.3667,
    75.0667
  ],
  "KHUKRANA HAL": [
    29.3667,
    75.0667
  ],
  "KHULDIL ROAD": [
    25.9667,
    83.5333
  ],
  "KHUMBARAJ": [
    25.9667,
    83.5333
  ],
  "KHUMGAON BUR": [
    20.6333,
    78.6333
  ],
  "KHUMTAI": [
    26.6167,
    94.2
  ],
  "KHUNDAUR": [
    25.9667,
    83.5333
  ],
  "KHUNKHUNA": [
    25.9667,
    83.5333
  ],
  "KHURAHAT": [
    25.9667,
    83.5333
  ],
  "KHURAI": [
    24.05,
    78.3167
  ],
  "KHURDA ROAD": [
    20.1833,
    85.6333
  ],
  "KHURDA TOWN": [
    20.1833,
    85.6333
  ],
  "KHURDPUR": [
    29.3667,
    75.0667
  ],
  "KHURHAND": [
    25.9667,
    83.5333
  ],
  "KHURIAL": [
    25.9667,
    83.5333
  ],
  "KHURJA CITY": [
    28.25,
    77.85
  ],
  "KHURJA JN": [
    28.25,
    77.85
  ],
  "KHURMABAD RO": [
    19.0667,
    72.9167
  ],
  "KHUSHAL NAGA": [
    24.6333,
    79.4333
  ],
  "KHUSROPUR": [
    25.5333,
    85.3667
  ],
  "KHUTBAV": [
    19.0667,
    72.9167
  ],
  "KHUTHA": [
    24.6333,
    79.4333
  ],
  "KICHHA": [
    29.2833,
    79.3667
  ],
  "KIDIYA NAGAR": [
    19.1333,
    76.7833
  ],
  "KIKAKUI ROAD": [
    24.4444,
    82.4444
  ],
  "KILA RAIPUR": [
    25.7833,
    81.9833
  ],
  "KILA ZAFARGA": [
    24.1333,
    72.9667
  ],
  "KILAKADAIYAM": [
    8.7833,
    77.2833
  ],
  "KILANWALI PU": [
    25.4447,
    83.1119
  ],
  "KILIKOLLUR": [
    9.1667,
    76.5333
  ],
  "KILLE": [
    17.4447,
    78.4447
  ],
  "KIM": [
    21.3333,
    81.3333
  ],
  "KINANA": [
    23.0833,
    72.7833
  ],
  "KINATHUKADAVU BUS STAND": [
    10.7833,
    76.9667
  ],
  "KINNIGOLI BUS STAND": [
    13.0333,
    74.9
  ],
  "KINWAT": [
    26.2833,
    72.2833
  ],
  "KIRANDUL": [
    18.3667,
    81.3667
  ],
  "KIRAOLI": [
    25.6333,
    85.6333
  ],
  "KIRATGARH": [
    26.333,
    75.667
  ],
  "KIRATPUR SAH": [
    31.4443,
    75.4443
  ],
  "KIRIHARAPUR": [
    18.3333,
    76.3333
  ],
  "KIRIMANJESWAR BUS STAND": [
    13.3667,
    74.9
  ],
  "KIRLOSKAR WA": [
    20.7333,
    72.9833
  ],
  "KIRMITI MEND": [
    13.6333,
    78.6333
  ],
  "KIRODA": [
    22.3333,
    82.3333
  ],
  "KIRODIMALNAG": [
    22.2833,
    82.2833
  ],
  "KIRTINAGAR H": [
    23.7833,
    85.2833
  ],
  "KIRTYANAND N": [
    24.8333,
    72.7333
  ],
  "KISHAN-MANPU": [
    25.4447,
    83.1119
  ],
  "KISHANGADH BUS STAND": [
    25.15,
    73.9667
  ],
  "KISHANGANJ": [
    25.6667,
    88.3667
  ],
  "KISHANGARH": [
    26.4447,
    74.6333
  ],
  "KISHANGARH B": [
    26.7833,
    75.3667
  ],
  "KISHANPUR": [
    17.3667,
    78.0667
  ],
  "KISONI": [
    18.7833,
    76.7833
  ],
  "KISTAMASETTI": [
    14.8333,
    75.2833
  ],
  "KITA": [
    24.1333,
    92.3667
  ],
  "KITHAM": [
    17.4667,
    78.3667
  ],
  "KIUL JN": [
    24.7833,
    86.2833
  ],
  "KIUL JN.": [
    24.4447,
    87.4447
  ],
  "KIVARLI": [
    20.3833,
    81.3833
  ],
  "KIZHA AMBUR": [
    22.4447,
    86.4447
  ],
  "KIZHA PULIYU": [
    11.2333,
    78.2333
  ],
  "KIZHVELUR": [
    10.4447,
    79.4447
  ],
  "KOCHEWAHI": [
    16.7333,
    81.6333
  ],
  "KOCHUVELI": [
    11.7833,
    75.7833
  ],
  "KODAGANUR": [
    12.7333,
    76.2333
  ],
  "KODAIKANAL BUS STAND": [
    10.2333,
    77.5
  ],
  "KODAIKKANAL": [
    10.2333,
    77.2833
  ],
  "KODAKARA BUS STAND": [
    10.3667,
    76.3
  ],
  "KODAMBAKKAM": [
    13.0833,
    80.2833
  ],
  "KODAVALURU": [
    14.2333,
    79.9833
  ],
  "KODAY BUS STAND": [
    8.9667,
    76.7
  ],
  "KODERMA": [
    24.2833,
    85.2833
  ],
  "KODERMA TOWN": [
    24.2833,
    85.7833
  ],
  "KODI": [
    18.3333,
    76.3333
  ],
  "KODIGEHALLI": [
    15.7833,
    76.2333
  ],
  "KODIMBALA": [
    13.3667,
    74.7333
  ],
  "KODINAR": [
    21.2333,
    73.2333
  ],
  "KODINAR BUS STAND": [
    20.8833,
    70.7833
  ],
  "KODUMUDI": [
    24.7833,
    87.2833
  ],
  "KODUMUNDA HA": [
    11.2833,
    76.2833
  ],
  "KODUNGALLUR BUS STAND": [
    10.2167,
    76.2167
  ],
  "KODURU": [
    18.3833,
    78.3833
  ],
  "KOELWAR": [
    24.9333,
    82.2333
  ],
  "KOHAND HALT": [
    21.1333,
    82.7333
  ],
  "KOHAR SINGH": [
    30.9333,
    76.2333
  ],
  "KOHDAD": [
    16.7833,
    80.7833
  ],
  "KOHIR(DECCAN": [
    21.4447,
    70.4447
  ],
  "KOHLI": [
    20.9333,
    72.9333
  ],
  "KOILAKUNTLA": [
    15.9833,
    78.3167
  ],
  "KOIRIPUR": [
    25.7833,
    83.2833
  ],
  "KOKA": [
    17.5333,
    78.2333
  ],
  "KOKKARNE BUS STAND": [
    15.7167,
    73.8833
  ],
  "KOKPARA": [
    23.7833,
    86.7833
  ],
  "KOKRAJHAR": [
    26.2833,
    90.2833
  ],
  "KOLAD": [
    18.3667,
    73.3667
  ],
  "KOLAGHAT": [
    22.2833,
    88.2833
  ],
  "KOLAIGRAM": [
    18.7833,
    82.7833
  ],
  "KOLAKALUR HA": [
    15.2833,
    76.7833
  ],
  "KOLANUKONDA": [
    16.783,
    81.083
  ],
  "KOLAR": [
    12.7833,
    78.1833
  ],
  "KOLARAS": [
    24.4447,
    85.4447
  ],
  "KOLATUR": [
    16.6333,
    76.2333
  ],
  "KOLAYAT": [
    25.2833,
    71.2833
  ],
  "KOLDE": [
    16.2333,
    75.2333
  ],
  "KOLE": [
    22.3833,
    84.3833
  ],
  "KOLHADI": [
    17.3667,
    74.2833
  ],
  "KOLHAPUR BUS STAND": [
    16.6833,
    74.2333
  ],
  "KOLKATA": [
    22.5708,
    88.3639
  ],
  "KOLKATA AIRPORT": [
    22.6333,
    88.4333
  ],
  "KOLKATA BUS STAND": [
    22.5667,
    88.3667
  ],
  "KOLLAM BUS STAND": [
    8.8833,
    76.5833
  ],
  "KOLLENGODE": [
    10.7833,
    76.45
  ],
  "KOLLIDAM": [
    10.8333,
    79.3333
  ],
  "KOLLIKHUTHA": [
    11.2833,
    77.2833
  ],
  "KOLLUR BUS STAND": [
    13.8667,
    74.6167
  ],
  "KOLLURU BUS STAND": [
    14.2333,
    74.7833
  ],
  "KOLNUR": [
    16.7833,
    80.7833
  ],
  "KOLVAGRAM": [
    22.4333,
    87.7667
  ],
  "KOMAKHAN": [
    19.5333,
    84.2333
  ],
  "KOMALI": [
    18.2833,
    83.5333
  ],
  "KOMATIPALLI": [
    18.3,
    83.7667
  ],
  "KOMMURU BUS STAND": [
    16.6333,
    80.6333
  ],
  "KONA PH": [
    22.5667,
    88.2667
  ],
  "KONAJE BUS STAND": [
    12.85,
    74.85
  ],
  "KONCH": [
    25.9833,
    79.1333
  ],
  "KONDAGUNTA": [
    16.55,
    80.5
  ],
  "KONDAPALLI": [
    16.6333,
    80.5667
  ],
  "KONDAPURAM": [
    15.4333,
    78.0333
  ],
  "KONDOTTI BUS STAND": [
    11.1333,
    76.05
  ],
  "KONNAGAR": [
    22.7,
    88.2667
  ],
  "KONNI BUS STAND": [
    9.2333,
    76.8833
  ],
  "KONNUR BUS STAND": [
    16.2,
    74.75
  ],
  "KONNUR HALT": [
    16.8167,
    75.8667
  ],
  "KOOTHATUKULAM BUS STAND": [
    9.95,
    76.75
  ],
  "KOPA SAMHOTA": [
    25.9667,
    84.2
  ],
  "KOPAGANJ HAL": [
    25.9667,
    84.2
  ],
  "KOPAI": [
    23.7333,
    86.95
  ],
  "KOPAR": [
    19.75,
    72.8667
  ],
  "KOPARGAON": [
    19.8833,
    75.5667
  ],
  "KOPARGAON BUS STAND": [
    19.8833,
    74.8833
  ],
  "KOPARIA": [
    24.7833,
    84.7833
  ],
  "KOPARLAHAR": [
    24.7833,
    84.7833
  ],
  "KOPPAL": [
    15.35,
    76.15
  ],
  "KOPPAL BUS STAND": [
    15.35,
    76.15
  ],
  "KORADACHERI": [
    11.2,
    79.7833
  ],
  "KORAHIA": [
    26.2333,
    85.4667
  ],
  "KORAI HALT": [
    20.6167,
    85.8667
  ],
  "KORAPUT JN.": [
    18.8167,
    82.7167
  ],
  "KORARI": [
    25.2833,
    81.6333
  ],
  "KORATLA": [
    18.8167,
    78.7167
  ],
  "KORATTI ANGA": [
    10.1833,
    76.5333
  ],
  "KORATTUR": [
    13.1333,
    80.1833
  ],
  "KORATTY BUS STAND": [
    10.2333,
    76.3333
  ],
  "KORBA": [
    22.35,
    82.6833
  ],
  "KOREGAON": [
    18.6333,
    73.8667
  ],
  "KORNAHALLI": [
    14.4667,
    75.2333
  ],
  "KORU KONDA": [
    18.3,
    82.7
  ],
  "KORUKKUPET": [
    13.0833,
    80.2667
  ],
  "KORUKOLU BUS STAND": [
    17.0667,
    81.6333
  ],
  "KORUTLA BUS STAND": [
    18.8167,
    78.7167
  ],
  "KOSAD": [
    21.2333,
    72.85
  ],
  "KOSAI": [
    24.7833,
    84.7833
  ],
  "KOSAMBA JN.": [
    21.55,
    72.95
  ],
  "KOSGI": [
    17.2333,
    77.5667
  ],
  "KOSI KALAN": [
    27.7833,
    77.4667
  ],
  "KOSIARA": [
    25.9667,
    84.2
  ],
  "KOSLI": [
    28.4,
    76.3167
  ],
  "KOSMA": [
    24.7833,
    84.7833
  ],
  "KOT FATEH": [
    24.1333,
    72.7333
  ],
  "KOT KAPURA J": [
    31.2333,
    75.2333
  ],
  "KOTA": [
    24.8333,
    75.8333
  ],
  "KOTA BUS STAND": [
    25.1667,
    75.85
  ],
  "KOTA KARNATAKA BUS STAND": [
    14.6167,
    75.7333
  ],
  "KOTABOMMALI": [
    24.1333,
    72.7333
  ],
  "KOTAKADRA HA": [
    23.789,
    72.456
  ],
  "KOTAKARNATAKA BUS STAND": [
    17.3667,
    78.5167
  ],
  "KOTALA HALT": [
    24.2833,
    83.2833
  ],
  "KOTALPUKUR": [
    22.7833,
    88.2833
  ],
  "KOTAPAR ROAD": [
    19.5333,
    82.7833
  ],
  "KOTARLIA": [
    22.9553,
    75.8553
  ],
  "KOTDWARA": [
    29.75,
    78.5333
  ],
  "KOTESHWARA BUS STAND": [
    13.0167,
    74.95
  ],
  "KOTGAON HALT": [
    24.1333,
    72.9667
  ],
  "KOTHA PAKKI": [
    15.9333,
    78.2833
  ],
  "KOTHAPETA BUS STAND": [
    16.45,
    80.6333
  ],
  "KOTHAR": [
    24.7833,
    76.7833
  ],
  "KOTHARA BUS STAND": [
    23.7333,
    68.95
  ],
  "KOTHARI ROAD": [
    26.7333,
    92.7333
  ],
  "KOTHARIYA": [
    24.1333,
    73.3667
  ],
  "KOTHGANGAD": [
    20.7833,
    78.7833
  ],
  "KOTHURU BUS STAND": [
    17.6333,
    83.2167
  ],
  "KOTI": [
    22.9333,
    88.7333
  ],
  "KOTIPALLI": [
    15.3333,
    76.3333
  ],
  "KOTKAPURA BUS STAND": [
    30.5833,
    74.7833
  ],
  "KOTLA": [
    22.6553,
    88.3947
  ],
  "KOTLA GUJRAN": [
    30.2333,
    76.2333
  ],
  "KOTLI KALAN": [
    21.1333,
    78.9667
  ],
  "KOTMA": [
    22.2833,
    81.2833
  ],
  "KOTMI SONAR": [
    24.7833,
    81.7833
  ],
  "KOTRA": [
    26.2833,
    76.2833
  ],
  "KOTSHILA": [
    23.4447,
    86.4447
  ],
  "KOTTA PANDIL": [
    17.3333,
    78.3333
  ],
  "KOTTAGUDEM BUS STAND": [
    17.0333,
    80.6333
  ],
  "KOTTAIYUR": [
    13.0833,
    80.2833
  ],
  "KOTTAKAL BUS STAND": [
    10.9833,
    76.1833
  ],
  "KOTTAPALLI H": [
    16.7833,
    77.2833
  ],
  "KOTTAPATTINAM BUS STAND": [
    10.95,
    79.3833
  ],
  "KOTTARAKARA BUS STAND": [
    9.0333,
    76.7833
  ],
  "KOTTARAKKARA": [
    8.1778,
    77.4444
  ],
  "KOTTAVALASA": [
    21.5333,
    71.2833
  ],
  "KOTTAYAM": [
    9.6333,
    76.5333
  ],
  "KOTTAYAM BUS STAND": [
    9.5833,
    76.5167
  ],
  "KOTTIKULAM": [
    8.783,
    77.083
  ],
  "KOTTUR HALT": [
    12.2833,
    77.2833
  ],
  "KOVILAPTTI BYPASS BUS STAND": [
    8.4667,
    77.7833
  ],
  "KOVILPATI BUS STAND": [
    8.4667,
    77.7833
  ],
  "KOVILPATTI": [
    8.2833,
    77.2833
  ],
  "KOVVADA HALT": [
    17.3667,
    81.9667
  ],
  "KOVVUR": [
    16.2833,
    81.2833
  ],
  "KOVVURU BUS STAND": [
    16.9833,
    81.15
  ],
  "KOYILVENNI H": [
    10.7833,
    76.2833
  ],
  "KOYYALAGUDEM BUS STAND": [
    17.2333,
    81.55
  ],
  "KOZHENCHERY BUS STAND": [
    9.3333,
    76.7
  ],
  "KOZHIKODE BUS STAND": [
    11.25,
    75.7667
  ],
  "KRANTIVIRA S": [
    13.3333,
    79.2333
  ],
  "KRAPPA HALT": [
    25.7833,
    82.7833
  ],
  "KREC BUS STAND": [
    15.7833,
    74.7833
  ],
  "KREC-NITK BUS STAND": [
    13.0143,
    74.7878
  ],
  "KRISHAN JANM": [
    27.5014,
    77.6705
  ],
  "KRISHANA CAN": [
    17.385,
    78.4867
  ],
  "KRISHNA": [
    16.7742,
    80.8553
  ],
  "KRISHNA BALL": [
    14.4667,
    74.3167
  ],
  "KRISHNA CHAN": [
    16.1033,
    80.8569
  ],
  "KRISHNA DEVA": [
    16.5333,
    80.7833
  ],
  "KRISHNA MAKO": [
    17.0667,
    82.2167
  ],
  "KRISHNA NAGA": [
    15.6333,
    80.9333
  ],
  "KRISHNA NAGAR BUS STAND": [
    22.5667,
    88.3667
  ],
  "KRISHNA RAJA": [
    12.3056,
    76.6944
  ],
  "KRISHNAGIRI BUS STAND": [
    12.3333,
    78.2167
  ],
  "KRISHNAI": [
    25.3667,
    85.3667
  ],
  "KRISHNAMOHAN": [
    22.5667,
    88.3667
  ],
  "KRISHNANAGAR BUS STAND": [
    22.9553,
    75.8553
  ],
  "KRISHNAPUR": [
    23.7333,
    86.7833
  ],
  "KRISHNAPURAM": [
    10.9667,
    79.7333
  ],
  "KRISHNARAJSA": [
    11.6667,
    76.6833
  ],
  "KRISHNASHILA": [
    25.3667,
    83.2833
  ],
  "KUAKHERA HAL": [
    28.6333,
    77.2167
  ],
  "KUARMUNDA": [
    22.8667,
    84.9333
  ],
  "KUBERPUR": [
    25.3667,
    83.0167
  ],
  "KUCHAMAN CIT": [
    26.8833,
    75.8167
  ],
  "KUCHAVARAM H": [
    13.0667,
    80.2333
  ],
  "KUCHESAR ROA": [
    28.7333,
    77.55
  ],
  "KUCHMAN": [
    24.7833,
    79.0167
  ],
  "KUDACHI": [
    16.6333,
    74.85
  ],
  "KUDAL": [
    15.9667,
    73.7333
  ],
  "KUDAL BUS STAND": [
    16.2333,
    73.8333
  ],
  "KUDALA SANGA": [
    18.9667,
    73.3667
  ],
  "KUDALNAGAR": [
    20.0667,
    74.75
  ],
  "KUDATINI": [
    16.3667,
    75.2333
  ],
  "KUDGI H": [
    16.6333,
    75.2333
  ],
  "KUDIKADU": [
    10.9667,
    79.7333
  ],
  "KUDNI": [
    24.7833,
    79.0167
  ],
  "KUDRA": [
    24.7833,
    84.0167
  ],
  "KUDSAD": [
    21.15,
    79.4667
  ],
  "KUHI": [
    20.0667,
    74.75
  ],
  "KUHURI": [
    19.9667,
    76.0333
  ],
  "KUJU": [
    23.7333,
    85.5
  ],
  "KUKAVAV": [
    22.25,
    71.3
  ],
  "KUKKE SUBRAMANYA BUS STAND": [
    12.7333,
    75.2333
  ],
  "KUKKESUBRAMANYA BUS STAND": [
    12.7333,
    75.2333
  ],
  "KUKMA": [
    23.1333,
    69.6667
  ],
  "KUKNUR BUS STAND": [
    16.2833,
    76.2833
  ],
  "KULAI BUS STAND": [
    13.7833,
    74.7833
  ],
  "KULALI": [
    15.3667,
    74.6167
  ],
  "KULAPULLI BUS STAND": [
    8.7833,
    76.7833
  ],
  "KULASEKARAM BUS STAND": [
    8.2833,
    77.2833
  ],
  "KULDIHA": [
    22.5667,
    86.7833
  ],
  "KULEM": [
    15.7833,
    74.9333
  ],
  "KULGACHIA": [
    22.3667,
    88.4667
  ],
  "KULGERI CROSS BUS STAND": [
    17.2833,
    77.2833
  ],
  "KULGERICROSS BUS STAND": [
    17.4833,
    77.2833
  ],
  "KULHA HALT": [
    26.7833,
    80.7833
  ],
  "KULHARIA": [
    18.1117,
    74.1117
  ],
  "KULIKARAI": [
    9.7833,
    78.2833
  ],
  "KULITALAI": [
    28.4442,
    77.1119
  ],
  "KULITTURAI": [
    10.234,
    76.456
  ],
  "KULITTURAI W": [
    9.7833,
    78.2833
  ],
  "KULLU BUS STAND": [
    31.9833,
    77.1833
  ],
  "KULPAHAR": [
    26.3833,
    86.3833
  ],
  "KULPI-FLAG": [
    22.4447,
    88.4447
  ],
  "KULTHAM ABDU": [
    29.2333,
    76.9667
  ],
  "KULTI": [
    17.3667,
    81.9667
  ],
  "KULUKALUR HA": [
    14.7833,
    79.2833
  ],
  "KULWA": [
    24.1333,
    72.7333
  ],
  "KUMAHU": [
    24.7833,
    83.7833
  ],
  "KUMAR DUBI": [
    13.123,
    79.456
  ],
  "KUMAR MARANG": [
    17.3667,
    81.9667
  ],
  "KUMAR SODRA": [
    26.9833,
    75.6333
  ],
  "KUMARAMANGAL": [
    17.4442,
    76.4442
  ],
  "KUMARANALLUR": [
    10.7833,
    78.7833
  ],
  "KUMARBAGH": [
    23.1333,
    74.2333
  ],
  "KUMARGANJ": [
    25.7833,
    89.2833
  ],
  "KUMARGHAT": [
    23.2833,
    92.2833
  ],
  "KUMARHATTI D": [
    26.2333,
    87.2333
  ],
  "KUMARIPUR HA": [
    25.7833,
    86.7833
  ],
  "KUMBAKONAM": [
    10.9833,
    79.2833
  ],
  "KUMBAKONAM BUS STAND": [
    10.9667,
    79.4167
  ],
  "KUMBALAM": [
    16.9833,
    73.2833
  ],
  "KUMBANAD BUS STAND": [
    9.1333,
    76.7333
  ],
  "KUMBASHI ANEGUDDE BUS STAND": [
    13.7333,
    74.7333
  ],
  "KUMBASHIANEGUDDE BUS STAND": [
    13.7833,
    74.7833
  ],
  "KUMBHASHI BUS STAND": [
    11.4444,
    76.8889
  ],
  "KUMBHAWAS MU": [
    22.7833,
    70.9833
  ],
  "KUMBLA": [
    14.8333,
    74.7333
  ],
  "KUMEDPUR": [
    24.8333,
    72.7333
  ],
  "KUMENDI": [
    21.1333,
    78.9667
  ],
  "KUMHARI": [
    24.2833,
    72.7833
  ],
  "KUMILY BUS STAND": [
    9.4833,
    77.7833
  ],
  "KUMRABAD ROH": [
    20.3456,
    74.789
  ],
  "KUMRADOL": [
    24.2833,
    83.2833
  ],
  "KUMRUI PH": [
    24.7333,
    86.2333
  ],
  "KUMTA": [
    14.456,
    74.321
  ],
  "KUMTA BUS STAND": [
    14.7833,
    74.2833
  ],
  "KUMTHA KHURD": [
    25.4447,
    72.4447
  ],
  "KUNARIYA": [
    23.7833,
    72.4667
  ],
  "KUND": [
    23.7833,
    86.7833
  ],
  "KUNDA HARNAM": [
    21.2833,
    79.2833
  ],
  "KUNDANGANJ": [
    25.4267,
    83.2833
  ],
  "KUNDAPURA": [
    13.6333,
    74.6833
  ],
  "KUNDAPURA BUS STAND": [
    13.7833,
    74.7833
  ],
  "KUNDARA": [
    8.9667,
    76.7833
  ],
  "KUNDARA EAST": [
    8.9667,
    76.7833
  ],
  "KUNDARKHI": [
    24.7833,
    83.05
  ],
  "KUNDGOL": [
    15.2333,
    75.2333
  ],
  "KUNDHELA": [
    25.45,
    83.2667
  ],
  "KUNDLI": [
    28.9667,
    77.0667
  ],
  "KUNDURU": [
    16.3,
    80.7833
  ],
  "KUNDWA CHAIN": [
    22.9667,
    72.3667
  ],
  "KUNERU": [
    18.9667,
    83.4667
  ],
  "KUNIGAL": [
    13.0167,
    77.0333
  ],
  "KUNJALU BUS STAND": [
    18.7833,
    77.2833
  ],
  "KUNKI BH": [
    22.9667,
    72.3667
  ],
  "KUNNAMANGALAM BUS STAND": [
    11.2833,
    76.2833
  ],
  "KUNNATHUR HA": [
    10.9667,
    76.9667
  ],
  "KUNTIGHAT": [
    23.4667,
    86.7833
  ],
  "KUNURI": [
    17.7833,
    78.3667
  ],
  "KUNWAR": [
    25.7833,
    84.3667
  ],
  "KUP": [
    15.6167,
    75.6833
  ],
  "KUPGAL": [
    16.7833,
    77.1833
  ],
  "KUPPAM": [
    12.7333,
    78.3333
  ],
  "KUPPAM BUS STAND": [
    13.6333,
    78.9833
  ],
  "KURALI": [
    30.8667,
    76.5333
  ],
  "KURAM": [
    17.7833,
    78.3667
  ],
  "KURASTI KALA": [
    27.7833,
    79.3667
  ],
  "KURAVILAGAD BUS STAND": [
    11.9333,
    75.7333
  ],
  "KURBALAKOTA": [
    15.3167,
    75.9833
  ],
  "KURBHAR": [
    19.7833,
    75.0667
  ],
  "KURDUVADI JN": [
    18.0833,
    75.0667
  ],
  "KURETHA": [
    26.7833,
    83.3667
  ],
  "KURGUNTA": [
    16.7833,
    77.3667
  ],
  "KURHAGADA": [
    19.7833,
    75.0667
  ],
  "KURHANI": [
    26.7833,
    84.3667
  ],
  "KURI": [
    29.7833,
    76.9667
  ],
  "KURICHEDU": [
    15.3667,
    79.0667
  ],
  "KURIKAD": [
    10.0667,
    76.2833
  ],
  "KURINJIPADI": [
    11.5333,
    79.3667
  ],
  "KURKURA": [
    23.7833,
    86.3667
  ],
  "KURLA": [
    19.0667,
    72.8833
  ],
  "KURLASI": [
    21.7833,
    74.7833
  ],
  "KURMAHAT": [
    24.7833,
    86.3667
  ],
  "KURNOOL BUS STAND": [
    15.7833,
    78.2833
  ],
  "KURNOOL TOWN": [
    15.7833,
    78.0333
  ],
  "KURRAIYA": [
    25.7833,
    84.3667
  ],
  "KURSELA": [
    22.1333,
    72.9667
  ],
  "KURSEONG": [
    26.7833,
    88.7333
  ],
  "KURUD": [
    22.234,
    72.345
  ],
  "KURUKSHETRA": [
    29.9833,
    76.9833
  ],
  "KURUMBUR": [
    20.7333,
    78.3667
  ],
  "KURUMURTHI": [
    23.2833,
    72.2833
  ],
  "KURUPPANTARA": [
    25.7833,
    86.7833
  ],
  "KURUSI": [
    10.2833,
    78.2833
  ],
  "KURUVILANGADU BUS STAND": [
    8.5333,
    76.7333
  ],
  "KURVA": [
    16.2333,
    80.2333
  ],
  "KURWAI KETHO": [
    21.9667,
    78.9667
  ],
  "KUSHAL NAGAR BUS STAND": [
    16.9333,
    75.2333
  ],
  "KUSHALNAGAR BUS STAND": [
    12.9833,
    74.7833
  ],
  "KUSHALPURA": [
    25.4333,
    83.9667
  ],
  "KUSHTAGI BUS STAND": [
    15.3333,
    76.2333
  ],
  "KUSHTALA": [
    13.7833,
    80.7833
  ],
  "KUSIARGAON": [
    23.1333,
    88.7333
  ],
  "KUSMHI": [
    24.7333,
    85.7333
  ],
  "KUSTAUR": [
    16.3667,
    80.9667
  ],
  "KUSUGAL": [
    15.7833,
    74.7833
  ],
  "KUSUMBHI": [
    21.9667,
    78.9667
  ],
  "KUSUMKASA": [
    23.4443,
    88.4443
  ],
  "KUSWA HALT": [
    29.9833,
    77.5333
  ],
  "KUTRALAM": [
    8.9333,
    77.2333
  ],
  "KUTTAKUDI": [
    10.9333,
    79.7333
  ],
  "KUTTIPPURAM": [
    10.3333,
    76.3333
  ],
  "KUTURUKHAMAR": [
    16.1333,
    74.7333
  ],
  "KUWARCHINTAW": [
    21.4447,
    72.9833
  ],
  "KWAKDWIP": [
    22.4443,
    88.4443
  ],
  "KYARKOP": [
    26.7833,
    82.9833
  ],
  "KYATANAKERI": [
    23.4442,
    86.4442
  ],
  "KYATSANDRA": [
    12.9833,
    76.9833
  ],
  "LABAN": [
    16.7833,
    81.2833
  ],
  "LABHA": [
    24.3333,
    92.3333
  ],
  "LACHHMANGARH": [
    26.7833,
    80.7833
  ],
  "LACHHMANPUR": [
    25.3667,
    85.3667
  ],
  "LACHMIPUR HA": [
    24.4444,
    82.4444
  ],
  "LACHYAN": [
    23.4443,
    88.4443
  ],
  "LAD KARANJA BUS STAND": [
    21.1933,
    78.7833
  ],
  "LADDA": [
    20.7833,
    70.7833
  ],
  "LADDIVADI": [
    29.9833,
    77.5333
  ],
  "LADERMER": [
    24.2333,
    83.2333
  ],
  "LADHOWAL": [
    25.7333,
    82.3833
  ],
  "LADHUKA": [
    22.4447,
    86.4447
  ],
  "LADKARANJA BUS STAND": [
    21.1933,
    78.7833
  ],
  "LADNUN": [
    23.1333,
    74.2333
  ],
  "LADPURA": [
    24.7833,
    76.9833
  ],
  "LAGARGAWAN": [
    23.4442,
    86.4442
  ],
  "LAHABON HALT": [
    25.7833,
    82.0833
  ],
  "LAHAVIT": [
    16.7833,
    81.0667
  ],
  "LAHERIA SARA": [
    23.6667,
    86.7333
  ],
  "LAHING": [
    19.2833,
    85.2833
  ],
  "LAHLI": [
    24.1333,
    72.9667
  ],
  "LAHOAL": [
    26.2833,
    92.2833
  ],
  "LAIBURWA HAL": [
    28.4444,
    76.4444
  ],
  "LAILAKH MAMA": [
    24.7333,
    92.2333
  ],
  "LAIMEKURI": [
    22.3667,
    82.3667
  ],
  "LAIN BAZAR": [
    16.7333,
    81.6333
  ],
  "LAJPAT NAGAR": [
    28.456,
    77.234
  ],
  "LAKDI KA PUL": [
    17.3833,
    78.4833
  ],
  "LAKDIYA": [
    26.9667,
    92.7667
  ],
  "LAKE GARDENS": [
    17.5333,
    81.7333
  ],
  "LAKHABAVAL": [
    24.2833,
    72.7833
  ],
  "LAKHAKERA": [
    24.7833,
    72.7833
  ],
  "LAKHAMANCHI": [
    17.5333,
    82.7333
  ],
  "LAKHANWARA": [
    23.7833,
    76.2833
  ],
  "LAKHERI": [
    21.1333,
    78.9667
  ],
  "LAKHEWALI": [
    8.7833,
    76.7833
  ],
  "LAKHMAPUR": [
    20.7833,
    85.7833
  ],
  "LAKHMINIA": [
    23.1333,
    88.7333
  ],
  "LAKHNA": [
    26.8553,
    80.9333
  ],
  "LAKHO": [
    21.7833,
    71.7833
  ],
  "LAKHOLI": [
    21.7833,
    72.7833
  ],
  "LAKHPAT": [
    28.5833,
    76.7833
  ],
  "LAKHPAT NAGA": [
    28.7833,
    77.7833
  ],
  "LAKHTAR": [
    23.1333,
    79.9667
  ],
  "LAKKAVARAPUK": [
    22.3333,
    82.3333
  ],
  "LAKKITI": [
    17.7833,
    82.2833
  ],
  "LAKODARA": [
    21.4447,
    70.4447
  ],
  "LAKSAR JN.": [
    29.2833,
    78.2833
  ],
  "LAKSHANNATH": [
    26.7833,
    85.7833
  ],
  "LAKSHMANGUDI BUS STAND": [
    10.4442,
    77.4442
  ],
  "LAKSHMANPUR": [
    24.7333,
    85.7333
  ],
  "LAKSHMIGANJ": [
    22.2333,
    72.2333
  ],
  "LAKSHMIKANTA": [
    19.7833,
    85.7833
  ],
  "LAKSHMINARAY": [
    14.7833,
    75.2833
  ],
  "LAKSHMIPUR": [
    24.0333,
    92.6333
  ],
  "LAKSHMIPUR B": [
    22.4444,
    91.4444
  ],
  "LAKSHMIPUR R": [
    24.7333,
    92.2333
  ],
  "LAKWA": [
    16.012,
    80.234
  ],
  "LAL KALAN": [
    20.7333,
    72.9833
  ],
  "LALABAZAR": [
    17.6953,
    83.1933
  ],
  "LALAGUDA GAT": [
    22.7833,
    88.7833
  ],
  "LALAPET": [
    17.3833,
    78.3833
  ],
  "LALAURI KHER": [
    21.7833,
    82.7833
  ],
  "LALAWADI": [
    22.321,
    72.456
  ],
  "LALBAGH": [
    12.7833,
    77.2833
  ],
  "LALBAGH COUR": [
    12.9716,
    77.5946
  ],
  "LALGANJ": [
    24.1333,
    72.7333
  ],
  "LALGARH JN.": [
    27.111,
    93.111
  ],
  "LALGOLA": [
    24.2333,
    88.2667
  ],
  "LALGOPALGANJ": [
    26.3333,
    74.3333
  ],
  "LALGUDI": [
    26.4447,
    91.1113
  ],
  "LALIT KHERA": [
    28.7833,
    77.2833
  ],
  "LALIT LACHMI": [
    26.2833,
    79.2833
  ],
  "LALITPUR": [
    26.4443,
    85.4443
  ],
  "LALKUA JN.": [
    26.7833,
    92.7833
  ],
  "LALPUR": [
    24.7833,
    76.2833
  ],
  "LALPUR BUS STAND": [
    23.7833,
    79.9833
  ],
  "LALPUR JAM": [
    20.3333,
    75.3333
  ],
  "LALPUR UMRIL": [
    24.7333,
    82.2333
  ],
  "LALRU": [
    30.7833,
    76.2833
  ],
  "LAMBHUA": [
    24.8333,
    82.6333
  ],
  "LAMBIYA": [
    27.0123,
    75.5567
  ],
  "LAMSAKHANG": [
    24.7833,
    92.7833
  ],
  "LANDAURA": [
    28.2833,
    76.2833
  ],
  "LANGARPETH": [
    17.3333,
    78.3333
  ],
  "LANGCHOLIET": [
    22.4444,
    72.4444
  ],
  "LANGTING": [
    22.2833,
    92.2833
  ],
  "LANJI GARH R": [
    21.4443,
    76.4443
  ],
  "LANKA": [
    16.7833,
    81.2833
  ],
  "LANKALAKODER": [
    15.2833,
    76.2833
  ],
  "LAOPANI": [
    26.6333,
    84.1333
  ],
  "LAPANGA": [
    26.7333,
    91.3833
  ],
  "LAR ROAD": [
    24.7833,
    72.2833
  ],
  "LARABAD BH": [
    23.2833,
    72.2833
  ],
  "LASAL GAON": [
    27.2833,
    78.7833
  ],
  "LASERI  HALT": [
    24.2833,
    72.5833
  ],
  "LASERI HALT": [
    21.111,
    72.222
  ],
  "LASUR": [
    19.9833,
    75.4667
  ],
  "LATABOR": [
    22.0667,
    84.0667
  ],
  "LATAGURI JN": [
    26.7167,
    88.7667
  ],
  "LATEHER": [
    23.4667,
    84.0667
  ],
  "LATEMDA": [
    22.9667,
    85.4667
  ],
  "LATH HALT": [
    25.0667,
    85.4667
  ],
  "LATHI": [
    21.7167,
    70.7667
  ],
  "LATHIDAD": [
    23.4667,
    84.0667
  ],
  "LATHIKATA": [
    22.5833,
    86.4667
  ],
  "LATTERI": [
    23.2833,
    79.9667
  ],
  "LATUR": [
    18.4167,
    76.5833
  ],
  "LATUR BUS STAND": [
    18.333,
    76.667
  ],
  "LATUR ROAD": [
    18.4167,
    76.5833
  ],
  "LAUL": [
    25.9667,
    87.0667
  ],
  "LAVAN SATYAG": [
    24.6333,
    79.7667
  ],
  "LAWA SARDARG": [
    25.9667,
    72.1667
  ],
  "LAXMIBAINAGA": [
    18.2333,
    74.4667
  ],
  "LAYABAD": [
    24.6333,
    79.7667
  ],
  "LEBUTALA": [
    24.6333,
    92.7667
  ],
  "LEDO": [
    27.3,
    95.7333
  ],
  "LEHRA F": [
    29.9333,
    75.0333
  ],
  "LEHRA GAGA": [
    29.9333,
    75.0333
  ],
  "LEHRA MUHABB": [
    29.9333,
    75.0333
  ],
  "LELIGUMMA": [
    18.8667,
    83.2333
  ],
  "LEPETKATA": [
    27.2667,
    95.7
  ],
  "LIDHORA": [
    21.45,
    78.9333
  ],
  "LIHURI PH": [
    20.7667,
    79.5667
  ],
  "LILABARI": [
    27.2833,
    94.0833
  ],
  "LILAPURROAD": [
    24.6333,
    72.1667
  ],
  "LILIYA MOTA": [
    21.7167,
    70.7667
  ],
  "LILUAH": [
    22.6333,
    88.3667
  ],
  "LIMBDI BUS STAND": [
    23.7833,
    71.2833
  ],
  "LIMBGAON": [
    19.9667,
    73.7833
  ],
  "LIMDI": [
    22.5667,
    71.8
  ],
  "LIMKHERA": [
    23.6333,
    71.6333
  ],
  "LINCH": [
    20.8667,
    70.6333
  ],
  "LINGAM GUNTL": [
    15.7833,
    78.05
  ],
  "LINGAMPALLI": [
    17.4167,
    78.2833
  ],
  "LINGANENIDOD": [
    16.2167,
    80.6333
  ],
  "LINGARAJ TEM": [
    20.2667,
    85.8333
  ],
  "LINGIRI": [
    14.3667,
    75.2333
  ],
  "LINGSUGUR BUS STAND": [
    16.1667,
    76.5167
  ],
  "LINGTI": [
    23.6333,
    86.3167
  ],
  "LINK C-CABIN": [
    22.1913,
    72.6464
  ],
  "LINK JN CABI": [
    21.4447,
    85.4447
  ],
  "LNGOHTA": [
    23.0322,
    72.5333
  ],
  "LODHMA": [
    23.3333,
    72.3333
  ],
  "LODI COLONY": [
    28.2833,
    77.2833
  ],
  "LODIPUR BISH": [
    26.9667,
    92.7667
  ],
  "LOHA   HALT": [
    25.7833,
    86.2833
  ],
  "LOHA BUS STAND": [
    21.233,
    80.233
  ],
  "LOHAPUR": [
    17.5333,
    81.7333
  ],
  "LOHARDAGA  B": [
    23.2833,
    84.7833
  ],
  "LOHARPURWA": [
    16.4447,
    75.4447
  ],
  "LOHARPURWA (": [
    26.7833,
    79.7833
  ],
  "LOHARU JN": [
    29.7833,
    74.7833
  ],
  "LOHGARA": [
    24.2333,
    72.3667
  ],
  "LOHIAN KHAS": [
    30.9333,
    75.2333
  ],
  "LOHOGAD": [
    19.2833,
    73.7833
  ],
  "LOHTA": [
    34.1333,
    74.7333
  ],
  "LOISINGHA": [
    20.7333,
    84.2333
  ],
  "LOK VIDYAPIT": [
    25.7333,
    74.2833
  ],
  "LOKAPUR BUS STAND": [
    16.7833,
    81.2833
  ],
  "LOKKADKOT": [
    23.7833,
    75.7333
  ],
  "LOKMANYA NAG": [
    17.4442,
    78.4442
  ],
  "LOKMANYA TIL": [
    19.076,
    72.8777
  ],
  "LOKNATH": [
    21.3667,
    83.3667
  ],
  "LOKUR": [
    26.2833,
    91.2833
  ],
  "LOLIEM": [
    15.9333,
    75.9333
  ],
  "LOLIYA": [
    22.5,
    88.5
  ],
  "LONAND": [
    17.7833,
    74.7833
  ],
  "LONAVALA BUS STAND": [
    18.4447,
    73.4447
  ],
  "LONAVLA": [
    18.7333,
    73.2333
  ],
  "LONDA JN.": [
    21.1333,
    78.9667
  ],
  "LONGAI": [
    26.2833,
    91.7833
  ],
  "LONGPATIA": [
    20.7833,
    83.2833
  ],
  "LONI": [
    28.6667,
    77.0667
  ],
  "LONI BUS STAND": [
    19.7833,
    77.2833
  ],
  "LORHA": [
    26.6333,
    82.1333
  ],
  "LORWADA": [
    21.4447,
    78.4447
  ],
  "LOTANA": [
    21.111,
    72.222
  ],
  "LOTAPAHAR": [
    23.9012,
    79.3345
  ],
  "LOTHAL BHURK": [
    23.2833,
    72.7833
  ],
  "LOTTEGOLLAHA": [
    20.6333,
    76.2333
  ],
  "LOVEDALE": [
    11.7833,
    76.7833
  ],
  "LUCKEESARAI": [
    25.2833,
    85.7833
  ],
  "LUCKNOW (DIK": [
    26.8467,
    80.9333
  ],
  "LUCKNOW (DIK)": [
    26.9833,
    80.9833
  ],
  "LUCKNOW AIRPORT": [
    26.85,
    80.85
  ],
  "LUCKNOW BUS STAND": [
    26.85,
    80.93
  ],
  "LUCKNOW CITY": [
    26.85,
    80.95
  ],
  "LUCKNOW JN.": [
    26.8389,
    80.9349
  ],
  "LUCKNOW WEST": [
    26.7833,
    80.7833
  ],
  "LUDHIANA BUS STAND": [
    30.9167,
    75.85
  ],
  "LUDHIANA JN.": [
    30.9167,
    75.9167
  ],
  "LUKWASA": [
    21.1333,
    72.7333
  ],
  "LUMDING JN.": [
    25.3667,
    92.4667
  ],
  "LUN RICHHA": [
    23.456,
    72.789
  ],
  "LUNI JN.": [
    26.2833,
    72.2833
  ],
  "LUNIDHAR": [
    24.7833,
    92.7333
  ],
  "LUNKARANSAR": [
    28.1117,
    74.1117
  ],
  "LUNSERIYA": [
    21.0012,
    77.6789
  ],
  "LUNSU  HALT": [
    21.7833,
    70.9833
  ],
  "LUSA": [
    15.4444,
    76.4444
  ],
  "LUSHALA": [
    25.7833,
    82.9833
  ],
  "MABAN": [
    24.5833,
    73.6667
  ],
  "MABBI HALT": [
    26.7833,
    74.7833
  ],
  "MABUKALA BUS STAND": [
    13.1333,
    75.3667
  ],
  "MACHAPUR": [
    21.3667,
    71.0667
  ],
  "MACHARYA": [
    24.4667,
    88.3667
  ],
  "MACHAVARAM BUS STAND": [
    14.7833,
    79.2333
  ],
  "MACHAVARAM H": [
    14.2833,
    79.2833
  ],
  "MACHERLA": [
    16.7833,
    80.9833
  ],
  "MACHHAKUNDA": [
    20.2833,
    75.2333
  ],
  "MACHHALANDAP": [
    23.7833,
    86.7833
  ],
  "MACHHRAULI": [
    26.4447,
    91.1113
  ],
  "MACHILIPATNA": [
    16.9833,
    81.9833
  ],
  "MADANA PALLE": [
    14.7833,
    79.2333
  ],
  "MADANAPALLI BUS STAND": [
    13.6333,
    78.6333
  ],
  "MADANAPUR HA": [
    24.7833,
    87.2833
  ],
  "MADANKATA": [
    23.3667,
    85.3667
  ],
  "MADANMAHAL": [
    22.6603,
    75.7714
  ],
  "MADANPUR": [
    28.7034,
    77.1356
  ],
  "MADAR JN": [
    26.4631,
    78.0139
  ],
  "MADARAHA": [
    24.6439,
    92.7833
  ],
  "MADARIHAT": [
    26.7333,
    89.2667
  ],
  "MADATHUKULAM BUS STAND": [
    17.111,
    83.111
  ],
  "MADDIKERA": [
    14.8667,
    77.0167
  ],
  "MADDUR": [
    12.5833,
    77.0333
  ],
  "MADDURU": [
    12.6167,
    76.95
  ],
  "MADDURU BUS STAND": [
    14.7833,
    75.7833
  ],
  "MADGOAN JN.": [
    15.3953,
    73.9903
  ],
  "MADHA": [
    19.0333,
    74.4333
  ],
  "MADHABPUR": [
    24.0167,
    87.7833
  ],
  "MADHADA": [
    22.7833,
    72.9667
  ],
  "MADHAPAR BUS STAND": [
    23.1333,
    74.2333
  ],
  "MADHAVNAGAR": [
    21.2333,
    79.05
  ],
  "MADHAVPUR BUS STAND": [
    20.7833,
    70.7833
  ],
  "MADHAVPUR(GAD) BUS STAND": [
    20.9833,
    70.2333
  ],
  "MADHI": [
    21.1833,
    72.85
  ],
  "MADHIRA": [
    16.9167,
    79.85
  ],
  "MADHOGANJ": [
    27.4333,
    79.2333
  ],
  "MADHOPUR PUN": [
    25.0333,
    85.0333
  ],
  "MADHOSINGH": [
    25.85,
    84.45
  ],
  "MADHRANAGAR": [
    22.2667,
    71.7833
  ],
  "MADHUBANI": [
    26.3667,
    86.7667
  ],
  "MADHUKUNDA": [
    23.7,
    87.2333
  ],
  "MADHUPUR JN.": [
    24.2667,
    87.6333
  ],
  "MADHUSUDANPU": [
    22.7,
    88.3667
  ],
  "MADHYAM GRAM": [
    22.7,
    88.4
  ],
  "MADHYAMPUR": [
    24.6333,
    92.7833
  ],
  "MADIKERI BUS STAND": [
    12.4167,
    75.7333
  ],
  "MADIMANGALAM": [
    12.6333,
    79.9667
  ],
  "MADLAUDA": [
    29.2833,
    76.9833
  ],
  "MADPUR": [
    22.6167,
    88.3167
  ],
  "MADUKARAI": [
    10.95,
    76.9667
  ],
  "MADURAI BUS STAND": [
    9.7833,
    78.7833
  ],
  "MADURAI EAST": [
    9.9333,
    78.1
  ],
  "MADURAI JN": [
    9.9167,
    78.1
  ],
  "MADURANTAKAM": [
    12.7333,
    79.8667
  ],
  "MADURE (H)": [
    8.1,
    77.2333
  ],
  "MADWARANI": [
    21.2333,
    79.05
  ],
  "MADWAS GRAM": [
    24.85,
    79.0167
  ],
  "MAEL": [
    24.4667,
    79.35
  ],
  "MAGARDAHA": [
    22.9667,
    88.3667
  ],
  "MAGARDOH": [
    24.4667,
    79.35
  ],
  "MAGARPUR": [
    24.6333,
    79.3667
  ],
  "MAGARWARA": [
    25.3667,
    83.5667
  ],
  "MAGHAR": [
    23.7833,
    86.7833
  ],
  "MAGRA": [
    16.9667,
    81.9667
  ],
  "MAGRAHAT": [
    22.2833,
    88.2833
  ],
  "MAGUDANCHAVA": [
    24.7833,
    76.2333
  ],
  "MAHABALESHWAR BUS STAND": [
    17.5427,
    73.6983
  ],
  "MAHABLESHWAR PANCHAGANI BUS STAND": [
    17.5833,
    73.6333
  ],
  "MAHABUANG": [
    10.7833,
    99.7833
  ],
  "MAHADANAPURA": [
    11.111,
    76.111
  ],
  "MAHADEO KHED": [
    24.8833,
    82.2833
  ],
  "MAHADEVA  BU": [
    23.3333,
    72.3333
  ],
  "MAHADEVASAL": [
    15.2333,
    76.2333
  ],
  "MAHADIA PH": [
    25.7833,
    83.3667
  ],
  "MAHADIYA": [
    24.3333,
    72.3333
  ],
  "MAHAJAN": [
    12.7833,
    77.7833
  ],
  "MAHALAM": [
    15.789,
    80.012
  ],
  "MAHALI MARUP": [
    22.4444,
    72.4444
  ],
  "MAHALINGPUR BUS STAND": [
    16.2833,
    75.7833
  ],
  "MAHAMADPUR-A": [
    24.2333,
    82.2333
  ],
  "MAHAMANDIR": [
    23.4442,
    74.4442
  ],
  "MAHANADI": [
    21.2333,
    82.2333
  ],
  "MAHANAGAR": [
    28.7833,
    77.7833
  ],
  "MAHANANDA BR": [
    24.7833,
    92.7833
  ],
  "MAHANGARWAL": [
    23.4443,
    88.4443
  ],
  "MAHANSAR": [
    26.7833,
    75.7833
  ],
  "MAHARAJA CHH": [
    23.3667,
    72.3667
  ],
  "MAHARAJGANJ": [
    26.9833,
    84.2333
  ],
  "MAHARANI PAC": [
    23.2833,
    86.2833
  ],
  "MAHASAMUND": [
    21.4447,
    82.2167
  ],
  "MAHAWAN KHOR": [
    24.2833,
    83.2833
  ],
  "MAHBUB NAGAR": [
    17.234,
    78.456
  ],
  "MAHBUBABAD": [
    18.4444,
    79.4444
  ],
  "MAHBUBNAGAR": [
    16.7667,
    78.0667
  ],
  "MAHE": [
    11.2345,
    75.8901
  ],
  "MAHEJI": [
    26.7333,
    92.7333
  ],
  "MAHEMADAVAD": [
    20.9333,
    76.9333
  ],
  "MAHENDRAGARH": [
    27.2833,
    76.2833
  ],
  "MAHENDRALALN": [
    23.55,
    87.2333
  ],
  "MAHENDRANATH": [
    24.7833,
    72.2833
  ],
  "MAHENDRAVADI": [
    17.5333,
    82.7333
  ],
  "MAHESANA BUS STAND": [
    23.6333,
    72.5333
  ],
  "MAHESANA JN": [
    23.3833,
    72.2833
  ],
  "MAHESH KHUNT": [
    24.2333,
    72.2333
  ],
  "MAHESHA MUND": [
    16.2833,
    76.2833
  ],
  "MAHESHI": [
    17.5333,
    74.7333
  ],
  "MAHESHPUR 'A": [
    24.7833,
    82.7833
  ],
  "MAHESHRI SAN": [
    21.2833,
    75.2833
  ],
  "MAHESRA": [
    25.2333,
    75.7333
  ],
  "MAHGAWAN HAL": [
    18.3667,
    76.0667
  ],
  "MAHIMBA": [
    21.1333,
    72.7333
  ],
  "MAHIPAL  HAL": [
    22.7833,
    74.2833
  ],
  "MAHIPAL ROAD": [
    23.7833,
    72.7833
  ],
  "MAHIPALACHERUVU BUS STAND": [
    17.1333,
    79.6333
  ],
  "MAHISADAL": [
    13.6333,
    78.6333
  ],
  "MAHISHADAHAR": [
    26.2833,
    88.2833
  ],
  "MAHIYARPUR": [
    21.4444,
    81.4444
  ],
  "MAHKEPAR ROA": [
    22.3333,
    82.3333
  ],
  "MAHMUDABAD (": [
    25.4447,
    83.1119
  ],
  "MAHOBA": [
    25.7833,
    79.7833
  ],
  "MAHOLI": [
    26.7833,
    91.7833
  ],
  "MAHPUR": [
    25.2333,
    81.7333
  ],
  "MAHRAULI": [
    28.555,
    77.666
  ],
  "MAHRAWAL": [
    15.1333,
    80.0667
  ],
  "MAHROI": [
    24.7833,
    92.7833
  ],
  "MAHTHA BAZAR": [
    20.2833,
    75.2333
  ],
  "MAHUAMILAN": [
    23.7833,
    86.2833
  ],
  "MAHUARIYA": [
    24.3333,
    76.3333
  ],
  "MAHUAWA KHUR": [
    23.4442,
    74.4442
  ],
  "MAHUDHA": [
    20.7833,
    78.7833
  ],
  "MAHUGARA": [
    21.3333,
    81.3333
  ],
  "MAHULI HALT": [
    21.1553,
    88.3943
  ],
  "MAHUR": [
    22.2833,
    72.2833
  ],
  "MAHUTGAON": [
    20.9333,
    76.9333
  ],
  "MAHUVA": [
    21.0833,
    71.7833
  ],
  "MAHUVA BUS STAND": [
    21.1,
    71.7833
  ],
  "MAHUWALA HAL": [
    26.8553,
    77.4443
  ],
  "MAHWA": [
    23.3333,
    84.6667
  ],
  "MAHWAL": [
    28.7833,
    76.2833
  ],
  "MAI HALT": [
    22.3333,
    82.3333
  ],
  "MAIBANG": [
    25.2833,
    92.2833
  ],
  "MAIHAR": [
    24.4447,
    80.4447
  ],
  "MAIJAPUR": [
    25.5333,
    85.3667
  ],
  "MAIKALGANJ": [
    27.2833,
    80.2833
  ],
  "MAILAM": [
    12.2833,
    78.2833
  ],
  "MAILANI JN.": [
    28.2333,
    79.4667
  ],
  "MAILARAM": [
    17.3333,
    78.3333
  ],
  "MAINPURI": [
    27.2333,
    79.0333
  ],
  "MAINPURI KAC": [
    27.2333,
    79.0333
  ],
  "MAIRABARI": [
    26.6333,
    93.0333
  ],
  "MAIRWA": [
    26.2333,
    84.15
  ],
  "MAISAR KHANA": [
    25.9667,
    84.4667
  ],
  "MAISHASHAN": [
    23.7667,
    86.3
  ],
  "MAITHA": [
    25.9667,
    80.85
  ],
  "MAIVADIROAD": [
    19.9667,
    73.7667
  ],
  "MAJBAT": [
    26.55,
    91.7333
  ],
  "MAJERHAT": [
    22.5333,
    88.2667
  ],
  "MAJGAON-ASSA": [
    21.9667,
    83.0667
  ],
  "MAJHAIRAN HI": [
    25.9667,
    84.4667
  ],
  "MAJHAULA HAL": [
    26.2333,
    84.15
  ],
  "MAJHAULI": [
    26.3,
    83.9333
  ],
  "MAJHDIA": [
    23.45,
    88.7
  ],
  "MAJHERGRAM": [
    23.0667,
    87.05
  ],
  "MAJHGAWAN": [
    24.6333,
    84.0167
  ],
  "MAJHGAWAN PH": [
    24.6333,
    84.0167
  ],
  "MAJHIARI": [
    24.7,
    83.2833
  ],
  "MAJHOLA PAKA": [
    29.7667,
    79.4667
  ],
  "MAJHOWALIA": [
    27.0667,
    84.2333
  ],
  "MAJITHA": [
    31.7667,
    75.3667
  ],
  "MAJNUPUR NAW": [
    25.9667,
    84.4667
  ],
  "MAJORDE JN.": [
    18.0333,
    74.4667
  ],
  "MAJRI JN.": [
    29.4,
    76.9667
  ],
  "MAJRI NANGAL": [
    30.3667,
    76.3667
  ],
  "MAJRIKHADAN": [
    29.7667,
    76.3
  ],
  "MAJU (PH)": [
    25.9667,
    84.4667
  ],
  "MAKALI DURGA": [
    17.4,
    78.4667
  ],
  "MAKANSAR": [
    27.8,
    74.9667
  ],
  "MAKARDAHA": [
    22.7833,
    88.35
  ],
  "MAKARPURA": [
    22.3,
    71.7833
  ],
  "MAKARWADI HA": [
    19.9667,
    73.7667
  ],
  "MAKHDUMPUR G": [
    25.0667,
    85.6167
  ],
  "MAKHI": [
    29.15,
    75.15
  ],
  "MAKHU": [
    31.1,
    75.4333
  ],
  "MAKKAJIPALLI": [
    16.4667,
    80.8667
  ],
  "MAKKHANPUR": [
    26.6333,
    80.3667
  ],
  "MAKRANA JN.": [
    26.8833,
    74.7333
  ],
  "MAKRANDPUR": [
    28.2667,
    77.5333
  ],
  "MAKRAULI": [
    24.7833,
    84.2833
  ],
  "MAKRERA": [
    22.567,
    72.789
  ],
  "MAKRONIA": [
    22.7833,
    88.7833
  ],
  "MAKSI BUS STAND": [
    23.2667,
    76.0333
  ],
  "MAKSI JN": [
    25.3833,
    81.3833
  ],
  "MAKUDI": [
    14.5333,
    75.6333
  ],
  "MAKUM JN.": [
    26.3333,
    92.3333
  ],
  "MAL BAZAR": [
    24.7833,
    92.7833
  ],
  "MALA": [
    11.2833,
    76.2833
  ],
  "MALADGAON": [
    21.1333,
    74.2333
  ],
  "MALAHAR": [
    22.2833,
    73.2833
  ],
  "MALAKA VEMAL": [
    14.7833,
    80.7833
  ],
  "MALAKHERA": [
    26.9667,
    92.7667
  ],
  "MALAKOLI BUS STAND": [
    22.5333,
    87.7333
  ],
  "MALAKPET": [
    17.3667,
    78.4833
  ],
  "MALANCHA": [
    26.2833,
    72.2833
  ],
  "MALANPUR": [
    24.789,
    74.3345
  ],
  "MALAPURAM BUS STAND": [
    11.4443,
    75.4443
  ],
  "MALAR": [
    16.3333,
    80.7333
  ],
  "MALARNA": [
    22.5333,
    88.3833
  ],
  "MALASA": [
    14.2833,
    74.7833
  ],
  "MALATI PUR": [
    22.0333,
    83.6333
  ],
  "MALATIPATPUR": [
    21.2354,
    81.4579
  ],
  "MALAUT BUS STAND": [
    30.2833,
    75.2833
  ],
  "MALAVLI": [
    23.3456,
    78.6789
  ],
  "MALDA BUS STAND": [
    24.9833,
    88.2833
  ],
  "MALDA COURT": [
    25.2833,
    88.2833
  ],
  "MALDA TOWN": [
    25.1333,
    88.2333
  ],
  "MALEGAON (DHULIA) BUS STAND": [
    20.9833,
    74.7833
  ],
  "MALEGAON BUS STAND": [
    20.4833,
    75.2833
  ],
  "MALERKOTLA": [
    24.5833,
    88.4833
  ],
  "MALETHU KANA": [
    23.6667,
    86.7333
  ],
  "MALHARGARH": [
    16.9833,
    73.2833
  ],
  "MALHOUR": [
    26.7683,
    83.0473
  ],
  "MALIGURA": [
    22.6333,
    72.6333
  ],
  "MALIHABAD": [
    27.4447,
    79.4447
  ],
  "MALIHATI TAL": [
    17.3667,
    81.9667
  ],
  "MALIKPETH": [
    20.9667,
    75.7833
  ],
  "MALIKPUR (HA": [
    21.234,
    75.567
  ],
  "MALIPUR": [
    22.55,
    88.35
  ],
  "MALIYA": [
    23.9833,
    70.9833
  ],
  "MALIYA BUS STAND": [
    21.0667,
    70.3667
  ],
  "MALIYA HATIN": [
    22.9553,
    75.8553
  ],
  "MALIYA MIYAN": [
    24.3667,
    91.4667
  ],
  "MALKAJGIRI": [
    17.3333,
    78.3333
  ],
  "MALKAPUR": [
    22.3333,
    82.3333
  ],
  "MALKAPUR BUS STAND": [
    20.6333,
    76.6333
  ],
  "MALKAPUR ROA": [
    21.7833,
    76.7833
  ],
  "MALKAPURAM": [
    22.5333,
    83.3667
  ],
  "MALKERA JN": [
    25.7833,
    77.7833
  ],
  "MALKHAID ROA": [
    23.1333,
    74.2333
  ],
  "MALKHED": [
    17.5333,
    81.7333
  ],
  "MALKHEDI": [
    24.1333,
    92.3667
  ],
  "MALKISAR": [
    24.2833,
    72.2833
  ],
  "MALLAN NAGAR": [
    26.9333,
    75.7333
  ],
  "MALLANWALA K": [
    31.2333,
    74.9667
  ],
  "MALLANWAN": [
    16.7833,
    80.7833
  ],
  "MALLAPA GATE": [
    23.7833,
    88.4833
  ],
  "MALLAPUR": [
    22.9333,
    88.7333
  ],
  "MALLAPUR BUS STAND": [
    17.2833,
    78.7833
  ],
  "MALLARPUR": [
    23.7833,
    86.7833
  ],
  "MALLASANDRA": [
    13.2333,
    77.0667
  ],
  "MALLEMADUGU": [
    17.95,
    80.8667
  ],
  "MALLESWARAM": [
    13.4447,
    77.4447
  ],
  "MALLICKPURHA": [
    24.1333,
    92.3667
  ],
  "MALLIKPUR": [
    21.3667,
    71.0667
  ],
  "MALLIPATTINAM BUS STAND": [
    10.7833,
    79.7333
  ],
  "MALLIVIDU": [
    7.2833,
    80.7833
  ],
  "MALLIYALA": [
    12.9833,
    76.9833
  ],
  "MALLIYAM": [
    8.7833,
    76.4833
  ],
  "MALLUR": [
    12.2333,
    76.3833
  ],
  "MALOUT": [
    30.1333,
    74.7333
  ],
  "MALSAILU HAL": [
    16.7833,
    76.7833
  ],
  "MALSIAN SHAH": [
    20.4447,
    71.4447
  ],
  "MALTEKDI": [
    23.7833,
    86.7833
  ],
  "MALTHAN": [
    16.2833,
    76.2833
  ],
  "MALUGUR": [
    17.4447,
    78.4447
  ],
  "MALUKA": [
    21.2833,
    75.2833
  ],
  "MALUPOTA": [
    24.9333,
    92.7333
  ],
  "MALUR": [
    13.2833,
    77.7833
  ],
  "MALWAN": [
    20.7833,
    75.7833
  ],
  "MALWARA": [
    24.5833,
    73.7167
  ],
  "MAMAN": [
    25.6333,
    85.1333
  ],
  "MAMANDURU": [
    25.4333,
    78.5833
  ],
  "MAMBALAM": [
    13.0667,
    80.2167
  ],
  "MAMBALAPPATT": [
    12.9833,
    77.7833
  ],
  "MANA": [
    23.3667,
    85.3667
  ],
  "MANABAR": [
    19.111,
    85.111
  ],
  "MANAK NAGAR": [
    24.7833,
    92.7833
  ],
  "MANAKSAR": [
    24.3667,
    72.3667
  ],
  "MANALI BUS STAND": [
    13.6333,
    78.6333
  ],
  "MANAMADURAI": [
    9.2833,
    78.2833
  ],
  "MANAMELKUDI BUS STAND": [
    9.3833,
    78.3833
  ],
  "MANANI": [
    13.8667,
    74.9333
  ],
  "MANANPUR": [
    25.7833,
    82.7833
  ],
  "MANANTHAVAADI BUS STAND": [
    11.7833,
    76.0833
  ],
  "MANANWALA": [
    24.1333,
    72.9667
  ],
  "MANAPARAI": [
    9.7333,
    78.2333
  ],
  "MANAURI": [
    23.4447,
    86.4447
  ],
  "MANAVUR": [
    20.7333,
    78.3667
  ],
  "MANCHESWAR": [
    20.2833,
    85.7833
  ],
  "MANCHILI": [
    18.7333,
    83.3667
  ],
  "MANCHIRYAL": [
    18.1333,
    79.7333
  ],
  "MANDA PADU": [
    17.7833,
    82.7833
  ],
  "MANDA ROAD": [
    22.456,
    72.456
  ],
  "MANDAGERE": [
    15.9333,
    75.7333
  ],
  "MANDAL": [
    21.3667,
    78.3667
  ],
  "MANDALGARH": [
    23.1333,
    88.7333
  ],
  "MANDALGHAT": [
    22.4447,
    88.4447
  ],
  "MANDAMARI": [
    24.2333,
    88.2333
  ],
  "MANDAPAM": [
    9.6333,
    79.2333
  ],
  "MANDAPAM CAM": [
    9.9333,
    79.2333
  ],
  "MANDAPETA BUS STAND": [
    16.7833,
    81.2833
  ],
  "MANDAR HILL": [
    22.4447,
    88.4447
  ],
  "MANDAR VIDYA": [
    21.2333,
    70.9833
  ],
  "MANDASA ROAD": [
    18.7833,
    83.2833
  ],
  "MANDAVALLI": [
    13.0464,
    77.5553
  ],
  "MANDAVALLI BUS STAND": [
    14.2833,
    79.2833
  ],
  "MANDAWALI CH": [
    28.456,
    77.321
  ],
  "MANDAWAR MAH": [
    28.1833,
    76.7833
  ],
  "MANDERDISA": [
    18.3333,
    76.3333
  ],
  "MANDHALI": [
    21.4443,
    72.4443
  ],
  "MANDHANA JN": [
    24.5333,
    80.0667
  ],
  "MANDHAR": [
    21.7333,
    85.6333
  ],
  "MANDHARTHI BUS STAND": [
    20.2333,
    75.9833
  ],
  "MANDI ADAMPU": [
    17.3833,
    76.3833
  ],
  "MANDI BAMORA": [
    24.4444,
    82.4444
  ],
  "MANDI DABWAL": [
    30.2333,
    76.2333
  ],
  "MANDI DHANAU": [
    25.9333,
    85.7833
  ],
  "MANDI GOBIND": [
    29.9333,
    76.2333
  ],
  "MANDIDEEP": [
    21.2351,
    81.4575
  ],
  "MANDIR HASAU": [
    28.1117,
    74.1117
  ],
  "MANDOR": [
    26.3333,
    74.3333
  ],
  "MANDPIYA": [
    29.9833,
    77.5333
  ],
  "MANDRAK": [
    15.7833,
    76.7833
  ],
  "MANDSOR": [
    23.111,
    89.111
  ],
  "MANDU HALT": [
    24.0833,
    82.2333
  ],
  "MANDUADIH": [
    25.2833,
    83.1333
  ],
  "MANDURA": [
    25.3456,
    78.8901
  ],
  "MANDURAI HAL": [
    8.9833,
    78.0833
  ],
  "MANDVA": [
    20.7833,
    72.7833
  ],
  "MANDVI BUS STAND": [
    22.7833,
    69.7833
  ],
  "MANDYA": [
    12.5333,
    76.9167
  ],
  "MANDYA BUS STAND": [
    12.5833,
    76.7833
  ],
  "MANENDRAGARH": [
    22.7833,
    81.2833
  ],
  "MANESWAR": [
    21.233,
    80.233
  ],
  "MANGALA GIRI": [
    28.6667,
    77.0667
  ],
  "MANGALAGIRI BUS STAND": [
    16.3333,
    80.6333
  ],
  "MANGALAMPETA": [
    16.2333,
    80.2333
  ],
  "MANGALIYAWAS": [
    26.7833,
    74.7833
  ],
  "MANGALMAUDI": [
    24.2833,
    72.7833
  ],
  "MANGALORE BUS STAND": [
    12.9333,
    74.8833
  ],
  "MANGALORE CE": [
    12.9333,
    74.9333
  ],
  "MANGALORE JN": [
    12.9333,
    74.8833
  ],
  "MANGANALLUR": [
    12.2833,
    75.2833
  ],
  "MANGAON": [
    17.2333,
    73.7333
  ],
  "MANGAPATNAM": [
    18.3833,
    76.9833
  ],
  "MANGARPATTI": [
    21.7833,
    86.0667
  ],
  "MANGIAKAMI": [
    20.2333,
    85.2333
  ],
  "MANGLI HALT": [
    16.7833,
    76.7833
  ],
  "MANGLIYAGAON": [
    24.7833,
    92.7833
  ],
  "MANGOLPURI": [
    28.2345,
    77.6789
  ],
  "MANGRA": [
    17.9843,
    77.4753
  ],
  "MANGROL BUS STAND": [
    20.7833,
    72.9833
  ],
  "MANGROLIA": [
    19.9012,
    74.6789
  ],
  "MANGRUL PIR BUS STAND": [
    24.2833,
    83.2833
  ],
  "MANGRULPIR BUS STAND": [
    20.9333,
    76.9333
  ],
  "MANGULI CHOW": [
    26.7333,
    92.7333
  ],
  "MANGURJAN": [
    26.9667,
    92.7667
  ],
  "MANGVANA BUS STAND": [
    24.1333,
    92.3667
  ],
  "MANHERU": [
    21.4447,
    72.9833
  ],
  "MANI HALT": [
    23.3333,
    86.3333
  ],
  "MANI MAU": [
    25.4447,
    83.1119
  ],
  "MANIA": [
    21.7833,
    86.7333
  ],
  "MANIGRAM": [
    22.4447,
    73.4447
  ],
  "MANIHARI": [
    26.7333,
    92.7333
  ],
  "MANIK CHAURI": [
    24.7833,
    82.7833
  ],
  "MANIKALAN HA": [
    25.7833,
    82.2333
  ],
  "MANIKGARH JN": [
    20.7333,
    72.9833
  ],
  "MANIKPUR JN.": [
    24.7333,
    82.3667
  ],
  "MANIKPURA": [
    24.7833,
    72.7833
  ],
  "MANIKUI": [
    18.3333,
    76.3333
  ],
  "MANINAGAR": [
    23.2833,
    72.7833
  ],
  "MANIPAL BUS STAND": [
    13.6667,
    74.8333
  ],
  "MANIPUR BAGA": [
    26.7333,
    91.2333
  ],
  "MANIRAM": [
    21.4444,
    81.4444
  ],
  "MANISINGH KA": [
    24.2833,
    75.2833
  ],
  "MANIYAN": [
    24.1333,
    72.9667
  ],
  "MANJARI BUDR": [
    20.9333,
    76.9333
  ],
  "MANJATTIDAL": [
    13.123,
    79.456
  ],
  "MANJESHWAR": [
    12.7167,
    74.8833
  ],
  "MANJHAGARH": [
    21.3333,
    77.3333
  ],
  "MANJHAULI GR": [
    23.7833,
    86.7833
  ],
  "MANJHI F": [
    24.4444,
    82.4444
  ],
  "MANJHLEPUR": [
    25.7833,
    82.0667
  ],
  "MANJHRA PURA": [
    24.7833,
    87.2833
  ],
  "MANJUR GADI": [
    21.1333,
    78.9333
  ],
  "MANJURI ROAD": [
    20.7833,
    77.2833
  ],
  "MANKAPUR JN.": [
    26.7833,
    82.7833
  ],
  "MANKAR": [
    26.2333,
    85.4333
  ],
  "MANKARAI": [
    24.9833,
    75.9833
  ],
  "MANKATHA": [
    23.4567,
    78.789
  ],
  "MANKHURD": [
    19.789,
    72.4567
  ],
  "MANKI": [
    23.3667,
    82.3667
  ],
  "MANKI BUS STAND": [
    23.3333,
    85.6667
  ],
  "MANKUNDU": [
    22.9833,
    88.4833
  ],
  "MANKUVA BUS STAND": [
    8.5333,
    76.7333
  ],
  "MANMAD BUS STAND": [
    20.2167,
    74.6167
  ],
  "MANMAD JN.": [
    19.5333,
    74.7333
  ],
  "MANNANUR": [
    10.2333,
    77.2333
  ],
  "MANNARGUDI": [
    10.0833,
    79.7833
  ],
  "MANNARGUDI BUS STAND": [
    10.0833,
    79.7333
  ],
  "MANNARKKAD BUS STAND": [
    10.9833,
    76.4667
  ],
  "MANOHARABAD": [
    17.4442,
    78.4442
  ],
  "MANOHARGANJ": [
    25.2833,
    82.2833
  ],
  "MANOHARPUR": [
    24.5678,
    74.1123
  ],
  "MANOOR BUS STAND": [
    17.7833,
    80.7833
  ],
  "MANOPAD": [
    15.2833,
    74.7833
  ],
  "MANPUR JN.": [
    24.5333,
    83.2333
  ],
  "MANPUR NAGAR": [
    20.7833,
    78.7833
  ],
  "MANSA": [
    29.2833,
    74.7833
  ],
  "MANSA BUS STAND": [
    30.2833,
    75.2833
  ],
  "MANSHAHI": [
    24.4447,
    72.4447
  ],
  "MANSI JN.": [
    17.4667,
    78.3667
  ],
  "MANSURPUR": [
    21.222,
    78.222
  ],
  "MANTAPAMPALL": [
    18.4447,
    79.4443
  ],
  "MANTATTI": [
    17.1333,
    76.3667
  ],
  "MANTHRALAYAM": [
    15.7833,
    76.7833
  ],
  "MANU": [
    24.1333,
    92.7333
  ],
  "MANUBOLU": [
    16.7333,
    81.6333
  ],
  "MANUGURU": [
    18.3333,
    79.6667
  ],
  "MANUGURU BUS STAND": [
    17.4833,
    80.2833
  ],
  "MANUR BUS STAND": [
    10.7833,
    76.2833
  ],
  "MANVI BUS STAND": [
    15.6233,
    73.8464
  ],
  "MANWAL": [
    17.4447,
    77.4447
  ],
  "MANWALA KOT": [
    32.1333,
    75.7333
  ],
  "MANWATH ROAD": [
    18.0833,
    76.7333
  ],
  "MANYAM KONDA": [
    18.2833,
    83.2833
  ],
  "MAONDA": [
    26.9667,
    92.7667
  ],
  "MARADANGA": [
    23.1333,
    74.2333
  ],
  "MARAHRA": [
    24.2333,
    85.2333
  ],
  "MARALAHALLI": [
    12.3667,
    76.4667
  ],
  "MARAM PALLI": [
    17.9667,
    82.9667
  ],
  "MARAMJHIRI": [
    21.4447,
    85.4443
  ],
  "MARANDAHALLI": [
    13.2333,
    75.2333
  ],
  "MARARIKULAM": [
    8.3333,
    76.3333
  ],
  "MARAUDA": [
    24.2833,
    76.2833
  ],
  "MARAYUR BUS STAND": [
    10.2333,
    76.2333
  ],
  "MARGHERITA": [
    27.2833,
    95.6833
  ],
  "MARGOA BUS STAND": [
    15.2333,
    73.7333
  ],
  "MARHAURA": [
    25.6333,
    84.6333
  ],
  "MARIAHU": [
    16.2833,
    76.2833
  ],
  "MARIAMMN KOV": [
    28.6667,
    77.0667
  ],
  "MARIANI JN": [
    23.6333,
    82.2333
  ],
  "MARIANI JN.": [
    26.6667,
    94.3333
  ],
  "MARICHETHAL": [
    21.3333,
    71.0833
  ],
  "MARIKAL": [
    20.2345,
    74.6789
  ],
  "MARIKUPPAM": [
    10.234,
    76.456
  ],
  "MARIPAT": [
    21.1333,
    72.9667
  ],
  "MARKADHANA": [
    26.4442,
    86.4442
  ],
  "MARKAPUR ROA": [
    20.9559,
    75.4443
  ],
  "MARKAPURAM BUS STAND": [
    15.7833,
    79.2833
  ],
  "MARKONA": [
    23.3667,
    85.3667
  ],
  "MARKUNDI": [
    23.7833,
    86.2833
  ],
  "MAROLI": [
    20.5553,
    75.5553
  ],
  "MARPALLI": [
    15.2833,
    76.2833
  ],
  "MARRI PALEM.": [
    16.7833,
    81.2833
  ],
  "MARSUL": [
    19.2833,
    84.2833
  ],
  "MARTHANDAM BUS STAND": [
    8.7333,
    77.2833
  ],
  "MARTUR": [
    19.1333,
    76.7833
  ],
  "MARTUR BUS STAND": [
    15.2833,
    76.2833
  ],
  "MARUDUR HALT": [
    9.733,
    76.444
  ],
  "MARWAR BAGRA": [
    25.2833,
    73.0667
  ],
  "MARWAR BHINM": [
    25.3667,
    72.3667
  ],
  "MARWAR BITHR": [
    20.7333,
    72.9833
  ],
  "MARWAR CHHAP": [
    25.2333,
    71.2333
  ],
  "MARWAR JN.": [
    25.7833,
    73.2833
  ],
  "MARWAR KHARA": [
    25.7833,
    72.7833
  ],
  "MARWAR KORI": [
    24.7833,
    72.2833
  ],
  "MARWAR LOHAW": [
    25.7833,
    72.4833
  ],
  "MARWAR MATHA": [
    23.1333,
    74.2333
  ],
  "MARWAR MUNDW": [
    24.1333,
    72.7333
  ],
  "MARWAR RANAW": [
    25.7833,
    73.7833
  ],
  "MARWAR RATAN": [
    24.9113,
    72.5333
  ],
  "MARWAR- BALI": [
    19.7833,
    69.7833
  ],
  "MASAGRAM": [
    24.1333,
    86.2333
  ],
  "MASAIPET": [
    17.7833,
    78.3333
  ],
  "MASANGAON": [
    23.0833,
    72.7833
  ],
  "MASANI": [
    22.2833,
    72.2833
  ],
  "MASANIWALA": [
    22.321,
    72.789
  ],
  "MASARAHALLI": [
    14.2833,
    75.2833
  ],
  "MASIT": [
    18.3833,
    78.3833
  ],
  "MASKANWA": [
    22.4444,
    82.4444
  ],
  "MASKI BUS STAND": [
    16.333,
    76.444
  ],
  "MASNADIH": [
    23.2333,
    87.2333
  ],
  "MASODHA": [
    24.3333,
    72.3333
  ],
  "MASRAKH": [
    25.7833,
    82.0667
  ],
  "MASUDAN": [
    21.233,
    80.233
  ],
  "MASUR": [
    26.5333,
    88.2333
  ],
  "MATALKUNTA": [
    17.4447,
    78.4447
  ],
  "MATANOMADH BUS STAND": [
    24.2333,
    72.6333
  ],
  "MATARI": [
    26.4447,
    91.1113
  ],
  "MATATILA": [
    24.2833,
    84.2833
  ],
  "MATAUNDH": [
    21.2333,
    81.2333
  ],
  "MATERA": [
    17.4447,
    77.4447
  ],
  "MATHABHANGA": [
    25.7833,
    88.7833
  ],
  "MATHELA": [
    19.1333,
    82.7333
  ],
  "MATHIA BARGH": [
    24.2833,
    82.2833
  ],
  "MATHNANHIPUR": [
    19.4447,
    85.4447
  ],
  "MATHUR": [
    27.1333,
    77.7333
  ],
  "MATHURA CANT": [
    27.3833,
    77.6833
  ],
  "MATHURA JN.": [
    27.4167,
    77.3833
  ],
  "MATHURA PUR": [
    27.4442,
    77.4167
  ],
  "MATHURAPUR R": [
    22.2333,
    88.2333
  ],
  "MATIGARA": [
    26.2333,
    88.2333
  ],
  "MATLABPUR": [
    22.1333,
    77.7333
  ],
  "MATMARI": [
    26.4447,
    91.1113
  ],
  "MATODA": [
    25.1333,
    85.9667
  ],
  "MATTAGAJPUR": [
    17.7333,
    76.2333
  ],
  "MATTANUR BUS STAND": [
    11.7833,
    75.5833
  ],
  "MAU AIMMA": [
    25.2333,
    82.2333
  ],
  "MAU JN.": [
    25.2333,
    82.2333
  ],
  "MAU RANIPUR": [
    26.456,
    82.234
  ],
  "MAUHARI": [
    24.4447,
    85.4447
  ],
  "MAULA ALI": [
    22.9553,
    75.8553
  ],
  "MAUR": [
    26.4447,
    91.1113
  ],
  "MAURIGRAM": [
    22.4447,
    86.4447
  ],
  "MAVAL": [
    18.5333,
    74.2333
  ],
  "MAVELIKARA": [
    9.2833,
    76.5833
  ],
  "MAVELIPALAIY": [
    10.7833,
    79.2833
  ],
  "MAVINGUNDI BUS STAND": [
    21.2333,
    72.7333
  ],
  "MAVINKERE": [
    14.7833,
    75.2833
  ],
  "MAVLI BUS STAND": [
    25.2333,
    73.5333
  ],
  "MAVLI JN.": [
    25.2333,
    74.9667
  ],
  "MAWAI": [
    25.0667,
    82.5667
  ],
  "MAYAKONDA": [
    22.7333,
    86.2333
  ],
  "MAYANOOR": [
    12.2833,
    76.2833
  ],
  "MAYAPUR": [
    22.2833,
    90.2833
  ],
  "MAYAR": [
    17.4667,
    78.3667
  ],
  "MAYILADUTHURAI BUS STAND": [
    11.0,
    79.7333
  ],
  "MAYILADUTURA": [
    10.4333,
    79.9333
  ],
  "MAYURHAT": [
    26.6333,
    92.2333
  ],
  "MAYYANAD": [
    16.7333,
    81.9667
  ],
  "MAZHOM": [
    25.2833,
    92.2833
  ],
  "MCCLUSKIEGAN": [
    24.1333,
    72.9667
  ],
  "MCCLUSKIEGANJ": [
    24.6533,
    84.0133
  ],
  "MECHEDA": [
    22.2333,
    88.2333
  ],
  "MECHERI ROAD": [
    22.333,
    79.444
  ],
  "MEDAPADU": [
    13.2333,
    75.9667
  ],
  "MEDCHAL": [
    17.2833,
    78.2833
  ],
  "MEDHARAMETLA BUS STAND": [
    16.2833,
    80.2833
  ],
  "MEENAPUR": [
    22.6333,
    88.3833
  ],
  "MEERUT CANT": [
    28.9833,
    77.65
  ],
  "MEERUT CITY": [
    28.9833,
    77.6833
  ],
  "MEGHNAGAR": [
    23.0123,
    74.4567
  ],
  "MEGHPUR TITO": [
    24.4444,
    82.4444
  ],
  "MEGHRAJPURA": [
    26.2833,
    75.2833
  ],
  "MEHIDPUR ROA": [
    17.567,
    81.789
  ],
  "MEHKAR BUS STAND": [
    20.7333,
    76.2333
  ],
  "MEHNAR ROAD": [
    25.633,
    85.133
  ],
  "MEHSI": [
    20.2833,
    75.2833
  ],
  "MEJA ROAD": [
    24.7833,
    81.7833
  ],
  "MEKKUDI HALT": [
    16.3333,
    80.7333
  ],
  "MELAKKONNAKK": [
    10.0667,
    76.4667
  ],
  "MELALATHUR": [
    13.2833,
    79.2833
  ],
  "MELAPPALAYAM": [
    10.7333,
    76.7333
  ],
  "MELATUR HALT": [
    12.2833,
    76.2833
  ],
  "MELKAR BUS STAND": [
    12.9719,
    74.8437
  ],
  "MELMARUVATHU": [
    10.7833,
    79.7833
  ],
  "MELNARIYAPPA": [
    15.2833,
    76.2833
  ],
  "MELPATTAMBAK": [
    12.7833,
    75.7833
  ],
  "MELPATTI": [
    8.5333,
    76.9333
  ],
  "MELUSAR": [
    24.7833,
    75.7833
  ],
  "MEMARI": [
    26.3833,
    68.0833
  ],
  "MEMRA MEMRAK": [
    22.2833,
    72.2833
  ],
  "MENDIPATHAR": [
    25.9333,
    90.9667
  ],
  "MENDU (HALT)": [
    17.4442,
    78.4442
  ],
  "MEPPULIYUR": [
    12.7833,
    80.7833
  ],
  "MERALGRAM": [
    22.9553,
    75.8553
  ],
  "MERAMANDOLI": [
    22.9333,
    88.3333
  ],
  "MERIYANA": [
    22.5333,
    72.7333
  ],
  "MERTA CITY": [
    26.45,
    74.7833
  ],
  "MERTA ROAD J": [
    24.3833,
    76.1333
  ],
  "MERTALA PHAL": [
    20.7333,
    78.3667
  ],
  "METHAI F": [
    24.2333,
    72.7333
  ],
  "METHI TIKUR": [
    22.2833,
    79.2833
  ],
  "METPALLI": [
    16.7833,
    80.9833
  ],
  "METPALLY BUS STAND": [
    18.7833,
    79.2833
  ],
  "METPANJRA": [
    21.1333,
    72.7333
  ],
  "METTUPALAIYA": [
    8.5333,
    77.7333
  ],
  "METTUPALAYAM BUS STAND": [
    11.0333,
    76.6333
  ],
  "METTUR": [
    11.2833,
    77.6833
  ],
  "METTUR BUS STAND": [
    11.6333,
    78.6333
  ],
  "METTUR DAM": [
    11.4447,
    77.4447
  ],
  "METYAL SAHAR": [
    23.3667,
    85.3667
  ],
  "MEWA NAWADA": [
    19.1333,
    76.7833
  ],
  "MEZENGA": [
    21.111,
    72.222
  ],
  "MHASAVAD": [
    20.3667,
    73.3667
  ],
  "MHASOBA DONG": [
    20.9333,
    76.9333
  ],
  "MHOW": [
    22.6469,
    75.5553
  ],
  "MHOW BUS STAND": [
    22.7233,
    75.5555
  ],
  "MIANGRAM": [
    26.2333,
    91.2333
  ],
  "MIANPUR": [
    24.9333,
    91.9667
  ],
  "MIDNAPORE": [
    22.7833,
    87.7833
  ],
  "MIGHAUNA (HA": [
    24.7833,
    81.7833
  ],
  "MIGRENDISA": [
    23.7333,
    86.3333
  ],
  "MIHINPURWA": [
    26.4442,
    86.4442
  ],
  "MIHRAWAN": [
    26.2833,
    81.2833
  ],
  "MILAK": [
    16.9833,
    73.2833
  ],
  "MILANGARH": [
    24.2833,
    83.2833
  ],
  "MILAVALI HAL": [
    17.4444,
    74.3333
  ],
  "MILAVITTAN": [
    8.7833,
    76.7833
  ],
  "MIMISAL BUS STAND": [
    9.9333,
    76.2833
  ],
  "MINAMBAKKAM": [
    13.0833,
    80.2833
  ],
  "MINATCHIPURA": [
    12.2833,
    76.3667
  ],
  "MINCHNAL": [
    15.3667,
    74.85
  ],
  "MINDALA": [
    19.0333,
    75.6333
  ],
  "MINDHA": [
    22.3333,
    82.3333
  ],
  "MINJUR": [
    22.444,
    79.555
  ],
  "MINNAMPALLI": [
    12.2333,
    76.4667
  ],
  "MIRAJ BUS STAND": [
    16.8833,
    74.7833
  ],
  "MIRAJ JN.": [
    16.8333,
    74.6333
  ],
  "MIRANPUR KAT": [
    25.2333,
    82.2333
  ],
  "MIRCHADHORHI": [
    25.1833,
    79.45
  ],
  "MIRHAKUR": [
    26.4447,
    91.1113
  ],
  "MIRJAN BUS STAND": [
    14.3333,
    74.3333
  ],
  "MIRKHAL": [
    24.7833,
    76.2833
  ],
  "MIRTHAL": [
    21.3333,
    82.0667
  ],
  "MIRYALAGUDA": [
    18.2833,
    79.2833
  ],
  "MIRZA": [
    26.2833,
    88.2833
  ],
  "MIRZA-CHEUKI": [
    22.3333,
    72.3333
  ],
  "MIRZAPALI": [
    24.7833,
    86.2833
  ],
  "MIRZAPUR": [
    25.2333,
    81.2333
  ],
  "MIRZAPUR BAC": [
    25.2833,
    82.7833
  ],
  "MIRZAPUR BAN": [
    25.2833,
    82.7833
  ],
  "MISAMARI": [
    26.2733,
    91.5333
  ],
  "MISHRAULI": [
    26.4573,
    80.3423
  ],
  "MISRIKH TIRA": [
    26.8553,
    77.4443
  ],
  "MISROD": [
    11.7833,
    61.7833
  ],
  "MITAWAL": [
    27.5964,
    77.2973
  ],
  "MITEWANI PH": [
    20.6333,
    70.9833
  ],
  "MITHA": [
    23.2833,
    85.2833
  ],
  "MITHAPUR": [
    21.4447,
    85.4447
  ],
  "MITHAPUR BUS STAND": [
    21.5333,
    70.7333
  ],
  "MIYAGAM KARJ": [
    23.4442,
    74.4442
  ],
  "MIYANA": [
    19.2833,
    84.2833
  ],
  "MIYON KA BAR": [
    24.2833,
    83.2833
  ],
  "MODASA": [
    23.2333,
    73.2333
  ],
  "MODELGRAM": [
    28.7833,
    77.3667
  ],
  "MODINAGAR": [
    28.0333,
    77.7333
  ],
  "MODLIMB": [
    21.7833,
    76.7833
  ],
  "MODPUR": [
    18.3667,
    76.0667
  ],
  "MODRAN": [
    22.8333,
    74.4333
  ],
  "MODUKURU HAL": [
    18.234,
    82.456
  ],
  "MOGA": [
    30.8167,
    75.1667
  ],
  "MOGA BUS STAND": [
    30.7833,
    75.2833
  ],
  "MOHADI PRAGA": [
    22.2833,
    72.7833
  ],
  "MOHAN NAGAR": [
    28.7333,
    77.3833
  ],
  "MOHANA": [
    20.7333,
    72.9667
  ],
  "MOHANA HARYA": [
    24.2833,
    72.7833
  ],
  "MOHANLALGANJ": [
    25.2833,
    81.2833
  ],
  "MOHANPUR": [
    28.0833,
    76.2333
  ],
  "MOHANPURA HA": [
    16.2833,
    76.2833
  ],
  "MOHANUR": [
    11.0667,
    78.1667
  ],
  "MOHARAJPUR": [
    24.5667,
    88.4667
  ],
  "MOHARI": [
    23.2833,
    88.2833
  ],
  "MOHASA": [
    24.6333,
    73.2333
  ],
  "MOHD KHEDA": [
    21.1333,
    82.7333
  ],
  "MOHDARA HALT": [
    19.0833,
    73.2833
  ],
  "MOHITNAGAR": [
    16.7833,
    81.2833
  ],
  "MOHIUDDINNAG": [
    21.2333,
    79.2833
  ],
  "MOHIUDDINPUR": [
    28.7035,
    77.0534
  ],
  "MOHKHUTI": [
    21.4447,
    85.4447
  ],
  "MOHOL": [
    17.0333,
    75.6333
  ],
  "MOHOPE": [
    20.7833,
    83.2833
  ],
  "MOHRI": [
    25.7833,
    82.0833
  ],
  "MOHUDA": [
    18.3833,
    78.3833
  ],
  "MOINARBAND": [
    25.2833,
    85.2833
  ],
  "MOKALSAR": [
    21.1333,
    74.2333
  ],
  "MOKAMA JN.": [
    25.0833,
    86.2333
  ],
  "MOKHAMPURA": [
    24.2333,
    72.2333
  ],
  "MOKHASA KALA": [
    20.555,
    80.666
  ],
  "MOKHOLI": [
    20.2333,
    75.2333
  ],
  "MOLAGAVALLI": [
    12.7833,
    79.7833
  ],
  "MOLAKALMURU": [
    14.7833,
    75.3833
  ],
  "MOLIROAD": [
    26.4442,
    86.4442
  ],
  "MOLISAR": [
    23.3667,
    85.3667
  ],
  "MONABARI": [
    26.3333,
    92.7833
  ],
  "MONACHERRA": [
    24.2333,
    72.2333
  ],
  "MONDH": [
    21.1333,
    74.2333
  ],
  "MONGHYR": [
    25.7833,
    83.9833
  ],
  "MONGLAJHORA": [
    22.7833,
    86.7833
  ],
  "MONIPALLI BUS STAND": [
    18.1119,
    83.3333
  ],
  "MOODBIDRI BUS STAND": [
    12.9667,
    75.0667
  ],
  "MOONUPEEDIKA BUS STAND": [
    10.5333,
    76.2167
  ],
  "MOOR MARKET": [
    23.456,
    73.901
  ],
  "MOOVATTUPUZHA BUS STAND": [
    9.9333,
    76.6333
  ],
  "MOR": [
    24.234,
    72.456
  ],
  "MORA": [
    24.7833,
    92.7833
  ],
  "MORADABAD JN": [
    28.8333,
    78.7833
  ],
  "MORAIYA": [
    23.2333,
    72.9833
  ],
  "MORAK": [
    18.1117,
    74.1117
  ],
  "MORAN": [
    23.7833,
    86.7833
  ],
  "MORANHAT": [
    20.7333,
    72.9833
  ],
  "MORAPPUR": [
    11.7333,
    78.3833
  ],
  "MORDAD TANDA": [
    22.9553,
    75.8553
  ],
  "MORENA": [
    26.3333,
    77.3333
  ],
  "MORENA BUS STAND": [
    26.6333,
    78.0333
  ],
  "MORGRAM": [
    16.7833,
    80.7833
  ],
  "MORI BERA": [
    31.9333,
    76.6333
  ],
  "MORIDHAL": [
    27.2333,
    86.2333
  ],
  "MORINDA": [
    26.3333,
    92.3333
  ],
  "MORSHI": [
    23.7833,
    86.7833
  ],
  "MORTAD": [
    22.2833,
    91.2833
  ],
  "MORTHALA": [
    24.7833,
    72.9667
  ],
  "MORVI": [
    23.7833,
    86.2833
  ],
  "MORWANI": [
    21.2833,
    72.7833
  ],
  "MOSUR": [
    26.2833,
    88.2833
  ],
  "MOTA": [
    21.4443,
    72.4443
  ],
  "MOTA JADRA": [
    22.5333,
    83.3667
  ],
  "MOTA SURKA": [
    22.7833,
    72.7833
  ],
  "MOTALA BUS STAND": [
    21.4443,
    72.4443
  ],
  "MOTARI HALT": [
    24.3667,
    88.3667
  ],
  "MOTERJHAR": [
    25.2333,
    86.2333
  ],
  "MOTH": [
    17.4444,
    81.9333
  ],
  "MOTHARA BUS STAND": [
    20.7833,
    72.7833
  ],
  "MOTICHUR": [
    17.5333,
    78.7333
  ],
  "MOTIGANJ": [
    26.6333,
    84.0833
  ],
  "MOTIHARI BUS STAND": [
    26.5333,
    84.7333
  ],
  "MOTIHARI COU": [
    26.4447,
    84.4447
  ],
  "MOTIJHEEL": [
    22.5667,
    88.4333
  ],
  "MOTIPUR": [
    21.1553,
    88.3943
  ],
  "MOTIPURA CHA": [
    23.5667,
    72.9667
  ],
  "MOTUMARI JN.": [
    17.3333,
    78.3333
  ],
  "MOTURU": [
    16.7833,
    80.65
  ],
  "MOUBUND": [
    24.4447,
    87.4447
  ],
  "MOWAD": [
    21.0667,
    78.9333
  ],
  "MUAZZAMPUR N": [
    21.4444,
    81.4444
  ],
  "MUDALUR BUS STAND": [
    11.2333,
    76.9333
  ],
  "MUDARANGADI BUS STAND": [
    13.1333,
    74.8333
  ],
  "MUDARIA": [
    24.7833,
    76.2833
  ],
  "MUDDALINGANA": [
    13.2333,
    75.4667
  ],
  "MUDDANURU": [
    14.0333,
    79.6333
  ],
  "MUDDEBIHAL BUS STAND": [
    16.7833,
    76.2833
  ],
  "MUDHOL BUS STAND": [
    16.35,
    75.2833
  ],
  "MUDIGUBBA": [
    14.3833,
    76.3833
  ],
  "MUDINEPALLI BUS STAND": [
    16.7333,
    80.7333
  ],
  "MUDIPU BUS STAND": [
    13.4443,
    75.4443
  ],
  "MUDKHED JN.": [
    18.7833,
    77.2833
  ],
  "MUDLANA": [
    20.111,
    86.111
  ],
  "MUFTIGANJ": [
    25.321,
    89.789
  ],
  "MUGAD": [
    17.4667,
    77.4667
  ],
  "MUGAIYUR HAL": [
    11.45,
    79.2833
  ],
  "MUGAT": [
    21.7833,
    74.7833
  ],
  "MUGHAL SARAI": [
    25.2333,
    83.2333
  ],
  "MUGLOLLI": [
    20.7833,
    83.2833
  ],
  "MUGMA": [
    22.6333,
    88.7333
  ],
  "MUHAMMADABAD": [
    21.1333,
    74.2333
  ],
  "MUHAMMADGANJ": [
    25.2833,
    83.2833
  ],
  "MUHAMMADPUR": [
    23.7833,
    86.2833
  ],
  "MUIRPUR ROAD": [
    22.9553,
    75.8553
  ],
  "MUJNAI": [
    17.4444,
    78.3333
  ],
  "MUKERIAN": [
    31.65,
    75.65
  ],
  "MUKETASHWAR": [
    22.5333,
    83.3667
  ],
  "MUKHASA PARU": [
    21.3833,
    71.1333
  ],
  "MUKHATSAR BUS STAND": [
    24.7833,
    72.7833
  ],
  "MUKHTRIARA B": [
    18.111,
    84.111
  ],
  "MUKKA BUS STAND": [
    12.9333,
    74.8833
  ],
  "MUKKALI HALT": [
    11.1333,
    75.7333
  ],
  "MUKKAMALA BUS STAND": [
    16.7833,
    81.2833
  ],
  "MUKTAINAGAR BUS STAND": [
    21.1333,
    77.1333
  ],
  "MUKTAPUR": [
    25.7833,
    86.7833
  ],
  "MUKTSAR": [
    30.6333,
    74.2333
  ],
  "MUKUNDARAYAP": [
    14.7833,
    75.3833
  ],
  "MUKUNDWADI H": [
    19.6333,
    73.1333
  ],
  "MUKURIA": [
    22.1667,
    88.1667
  ],
  "MULACALA CHE": [
    17.7833,
    83.7833
  ],
  "MULAGUNNATHU": [
    8.6333,
    77.0333
  ],
  "MULANTURUTTI": [
    8.4442,
    76.8553
  ],
  "MULANUR": [
    12.7333,
    76.7333
  ],
  "MULEWAL KHAI": [
    29.5333,
    74.7333
  ],
  "MULKI": [
    26.3333,
    74.3333
  ],
  "MULKI BUS STAND": [
    13.2833,
    74.7833
  ],
  "MULKY BUS STAND": [
    13.1333,
    74.7333
  ],
  "MULLANPUR": [
    30.85,
    76.45
  ],
  "MULLIKATTE BUS STAND": [
    14.8333,
    74.7333
  ],
  "MULLURCARAI": [
    10.7833,
    76.2833
  ],
  "MULMARORA": [
    22.7833,
    72.2833
  ],
  "MULOOR BUS STAND": [
    10.234,
    76.456
  ],
  "MULTAI": [
    21.8333,
    78.2333
  ],
  "MULUND": [
    19.0833,
    72.9333
  ],
  "MULVAD": [
    16.1333,
    74.3667
  ],
  "MUMBAI (BYCU": [
    19.0833,
    72.8833
  ],
  "MUMBAI (CHIN": [
    19.0833,
    72.9333
  ],
  "MUMBAI (MASJ": [
    19.0833,
    72.9833
  ],
  "MUMBAI (MASJID)": [
    18.9478,
    72.8392
  ],
  "MUMBAI (MATU": [
    19.0833,
    72.9167
  ],
  "MUMBAI - VASHI BUS STAND": [
    19.0333,
    73.0667
  ],
  "MUMBAI AIRPORT": [
    19.0896,
    72.8656
  ],
  "MUMBAI BUS STAND": [
    19.0759,
    72.8777
  ],
  "MUMBAI CENTR": [
    19.0178,
    72.8777
  ],
  "MUMBAI CURRE": [
    19.0833,
    72.9167
  ],
  "MUMBAI SANDH": [
    19.0833,
    72.8833
  ],
  "MUMBAI VADAL": [
    19.0833,
    72.9167
  ],
  "MUMBAI(PAREL": [
    19.0333,
    72.8833
  ],
  "MUMBAIVASHI BUS STAND": [
    19.0333,
    73.0833
  ],
  "MUMBRA": [
    19.7833,
    72.7833
  ],
  "MUMMIDIVARAM BUS STAND": [
    16.5333,
    81.2333
  ],
  "MUNABAO": [
    24.4444,
    82.4444
  ],
  "MUNAVALI BUS STAND": [
    21.1333,
    78.9667
  ],
  "MUNDA GOPAL": [
    16.7333,
    81.6333
  ],
  "MUNDERWA": [
    23.1333,
    79.9667
  ],
  "MUNDHA PANDE": [
    27.4447,
    95.4447
  ],
  "MUNDHEWADI": [
    19.7833,
    73.7833
  ],
  "MUNDIAMPAKKA": [
    12.9833,
    74.7833
  ],
  "MUNDIKOTA": [
    15.7333,
    76.3667
  ],
  "MUNDKA HALT": [
    28.6333,
    77.0667
  ],
  "MUNDKUR BUS STAND": [
    13.333,
    74.444
  ],
  "MUNDRA BUS STAND": [
    22.0219,
    70.0353
  ],
  "MUNDRA(SAMUDRA TOWNSHIP) BUS STAND": [
    22.9333,
    69.7833
  ],
  "MUNGANDA BUS STAND": [
    15.7833,
    74.7833
  ],
  "MUNGAOLI": [
    25.2833,
    81.2833
  ],
  "MUNGILIPATTU": [
    11.0667,
    79.2333
  ],
  "MUNIGUDA": [
    21.4447,
    85.4443
  ],
  "MUNIRABAD": [
    16.9833,
    73.2833
  ],
  "MUNIRABAD BUS STAND": [
    15.7833,
    76.7833
  ],
  "MUNNAR BUS STAND": [
    10.7833,
    77.7833
  ],
  "MUNROTURUTTU": [
    11.2833,
    76.7833
  ],
  "MUNSIRHAT PH": [
    24.2833,
    92.2833
  ],
  "MUNUMAKA": [
    16.7333,
    81.2333
  ],
  "MUPA": [
    14.2833,
    80.3667
  ],
  "MURADI": [
    21.9667,
    77.9667
  ],
  "MURADNAGAR": [
    27.0333,
    88.2833
  ],
  "MURADPUR (HA": [
    20.1333,
    75.2333
  ],
  "MURAGACHHA": [
    22.7833,
    88.7833
  ],
  "MURAHARA": [
    23.4442,
    74.4442
  ],
  "MURAITHA  HA": [
    22.4447,
    77.4447
  ],
  "MURAMALLA BUS STAND": [
    17.3667,
    78.0667
  ],
  "MURARAI": [
    24.4444,
    82.4444
  ],
  "MURARPUR HAL": [
    31.2333,
    74.9667
  ],
  "MURATHANGADI BUS STAND": [
    14.2833,
    74.5833
  ],
  "MURDESHWAR": [
    14.2833,
    74.7833
  ],
  "MURGA-MAHADE": [
    24.2833,
    83.2833
  ],
  "MURHESI RAMP": [
    25.7833,
    86.7833
  ],
  "MURHIPAR": [
    21.5333,
    85.7333
  ],
  "MURI": [
    23.6333,
    85.9833
  ],
  "MURI BAHAL": [
    22.6553,
    88.3947
  ],
  "MURKEONG SEL": [
    26.4447,
    92.4447
  ],
  "MURLIGANJ": [
    16.3667,
    76.3667
  ],
  "MURNADU BUS STAND": [
    15.8333,
    76.7833
  ],
  "MURSAN": [
    20.7833,
    78.7833
  ],
  "MURSHADPUR": [
    23.1117,
    72.4443
  ],
  "MURSHIDABAD": [
    24.1933,
    88.3333
  ],
  "MURTAJAPUR J": [
    21.9333,
    72.7333
  ],
  "MURTHIPALAYA": [
    11.0333,
    75.7333
  ],
  "MURTI HALT": [
    24.6333,
    87.8667
  ],
  "MURTIHA": [
    20.9333,
    76.9333
  ],
  "MURTUJAPUR BUS STAND": [
    20.3833,
    75.3833
  ],
  "MURUD": [
    18.7333,
    73.3667
  ],
  "MURUD BUS STAND": [
    18.1117,
    73.4443
  ],
  "MURUDESHWAR BUS STAND": [
    14.0833,
    74.45
  ],
  "MURUKKAMPUZH": [
    8.7833,
    76.7833
  ],
  "MUSAFIRKHANA": [
    20.7833,
    78.7833
  ],
  "MUSHARWA   H": [
    23.5678,
    78.8901
  ],
  "MUSRA": [
    24.7833,
    83.7833
  ],
  "MUSTABADA": [
    24.5333,
    82.2333
  ],
  "MUSTAFABAD": [
    21.9333,
    72.7333
  ],
  "MUSTRA": [
    24.7833,
    74.7833
  ],
  "MUTHALAMADA": [
    8.7833,
    76.9833
  ],
  "MUTHANI": [
    16.2333,
    74.2333
  ],
  "MUTTAMPATTI": [
    10.6333,
    76.6333
  ],
  "MUTTARASANAL": [
    22.1333,
    73.7333
  ],
  "MUTTHUPETTAI BUS STAND": [
    9.5333,
    78.7333
  ],
  "MUVATTUPUZHA BUS STAND": [
    9.9333,
    76.6333
  ],
  "MUZAFFARNAGA": [
    25.7833,
    82.0833
  ],
  "MUZAFFARPUR": [
    26.2345,
    85.5678
  ],
  "MUZAFFARPUR BUS STAND": [
    26.1833,
    85.3833
  ],
  "MYNAGURI RD": [
    26.2833,
    91.7833
  ],
  "MYSORE BUS STAND": [
    12.3056,
    76.6832
  ],
  "MYSORE JN.": [
    12.2972,
    76.6394
  ],
  "N.PANAKUDI": [
    18.6333,
    77.3667
  ],
  "NABA GRAM KA": [
    16.7833,
    76.7833
  ],
  "NABA RAYNAGA": [
    22.2833,
    88.2833
  ],
  "NABADWIP DHA": [
    23.7833,
    88.7833
  ],
  "NABAGRAM": [
    22.4447,
    86.4447
  ],
  "NABHA": [
    30.4333,
    76.2333
  ],
  "NABINAGAR RO": [
    18.4333,
    79.3667
  ],
  "NABIPUR": [
    23.3333,
    85.3333
  ],
  "NACHINDA PH": [
    17.2833,
    77.2833
  ],
  "NADAPURAM RO": [
    11.7833,
    75.7833
  ],
  "NADAUL": [
    25.9833,
    85.0833
  ],
  "NADBAI": [
    23.3333,
    72.3333
  ],
  "NADIAD BUS STAND": [
    22.7833,
    72.7833
  ],
  "NADIAD JN.": [
    22.7833,
    72.7833
  ],
  "NADIAPUR": [
    20.2345,
    72.6789
  ],
  "NADIKUDE JN.": [
    14.2333,
    77.2333
  ],
  "NADWAN": [
    24.789,
    75.2234
  ],
  "NAGAL": [
    22.7333,
    83.2333
  ],
  "NAGALAPALLE": [
    14.7833,
    79.2833
  ],
  "NAGALWANCHA": [
    21.2333,
    75.7333
  ],
  "NAGANAHALLI": [
    16.678,
    80.901
  ],
  "NAGANSUR": [
    22.2333,
    88.2333
  ],
  "NAGAON": [
    26.3333,
    92.3333
  ],
  "NAGAPATNAM BUS STAND": [
    16.3667,
    80.9667
  ],
  "NAGAPATTINAM BUS STAND": [
    10.7833,
    79.9833
  ],
  "NAGAPPATTINA": [
    12.1333,
    76.3667
  ],
  "NAGAR": [
    19.2833,
    84.2833
  ],
  "NAGAR BUS STAND": [
    21.2333,
    77.2833
  ],
  "NAGAR NABI": [
    24.8333,
    82.6333
  ],
  "NAGARA BUS STAND": [
    24.1333,
    92.3667
  ],
  "NAGARDEVLA": [
    21.7833,
    75.2833
  ],
  "NAGARGALI": [
    17.4447,
    76.8553
  ],
  "NAGARI": [
    21.4444,
    81.4444
  ],
  "NAGARIA SADA": [
    25.7833,
    82.7833
  ],
  "NAGARSOL": [
    25.345,
    90.567
  ],
  "NAGARUNTARI": [
    17.4442,
    78.4442
  ],
  "NAGARUR": [
    13.0333,
    77.7333
  ],
  "NAGASAMUDRAM": [
    14.7833,
    80.2833
  ],
  "NAGAUR": [
    26.9333,
    73.8333
  ],
  "NAGAVANGALA": [
    12.9833,
    75.7833
  ],
  "NAGBHIR": [
    21.3333,
    79.3333
  ],
  "NAGBHIR JN.": [
    21.2833,
    79.2833
  ],
  "NAGDA JN": [
    23.2333,
    74.2333
  ],
  "NAGERCOIL BUS STAND": [
    8.1778,
    77.4444
  ],
  "NAGERCOIL JN": [
    8.2333,
    77.2333
  ],
  "NAGERCOIL TO": [
    8.183,
    77.083
  ],
  "NAGESHWADI H": [
    23.4447,
    79.4447
  ],
  "NAGINA": [
    28.7833,
    77.2833
  ],
  "NAGIREDDIPAL": [
    21.5333,
    74.7333
  ],
  "NAGJUA FS": [
    17.3667,
    78.0667
  ],
  "NAGLA TULA": [
    26.7333,
    80.7333
  ],
  "NAGOOR BUS STAND": [
    10.7833,
    78.7833
  ],
  "NAGORE": [
    20.2333,
    75.2333
  ],
  "NAGORE BUS STAND": [
    10.9667,
    79.85
  ],
  "NAGOTHANE": [
    18.9333,
    72.9333
  ],
  "NAGPUR AIRPORT": [
    21.0833,
    79.0333
  ],
  "NAGPUR BUS STAND": [
    21.0833,
    79.0833
  ],
  "NAGPUR JN.(C": [
    21.15,
    79.05
  ],
  "NAGPUR ROAD": [
    21.1333,
    78.9667
  ],
  "NAGRA DHAM P": [
    31.6333,
    75.6333
  ],
  "NAGRAKATA": [
    23.9333,
    87.3833
  ],
  "NAGRI": [
    22.4447,
    73.4447
  ],
  "NAGROTA": [
    33.7333,
    74.9333
  ],
  "NAGROTA SURI": [
    23.3667,
    86.3667
  ],
  "NAGSAR HALT": [
    20.7833,
    72.9833
  ],
  "NAGURU BUS STAND": [
    24.4444,
    82.4444
  ],
  "NAHARKATIYA": [
    27.7833,
    96.7833
  ],
  "NAHARLAGUN": [
    27.1333,
    93.6333
  ],
  "NAHUR": [
    19.333,
    75.667
  ],
  "NAI KHERI": [
    29.2333,
    76.9667
  ],
  "NAIHATI JN.": [
    22.9833,
    88.3833
  ],
  "NAIKOT F": [
    17.3667,
    81.9667
  ],
  "NAILA": [
    22.2833,
    72.2833
  ],
  "NAILALUNG": [
    25.4447,
    92.4447
  ],
  "NAIMISHARANY": [
    25.3333,
    82.0667
  ],
  "NAINI JN.": [
    25.4333,
    81.7667
  ],
  "NAINITAL BUS STAND": [
    29.3333,
    79.3833
  ],
  "NAINPUR JN.": [
    23.3667,
    85.3667
  ],
  "NAJIBABAD JN": [
    28.2333,
    78.2333
  ],
  "NAKACHARI": [
    22.3333,
    82.3333
  ],
  "NAKAHA JUNGL": [
    25.3333,
    83.3333
  ],
  "NAKATI SEMRA": [
    24.2833,
    92.2833
  ],
  "NAKHATRANA BUS STAND": [
    23.4442,
    69.4442
  ],
  "NAKKANADODDI": [
    16.7333,
    80.3833
  ],
  "NAKKAPALLI BUS STAND": [
    18.3667,
    83.0667
  ],
  "NAKODAR JN.": [
    31.1333,
    75.4667
  ],
  "NAKSALBARI": [
    24.9333,
    92.7333
  ],
  "NAL HALT": [
    21.1333,
    78.9667
  ],
  "NALANDA": [
    25.2333,
    85.3833
  ],
  "NALBARI": [
    26.5333,
    91.2333
  ],
  "NALGONDA": [
    17.1333,
    79.1333
  ],
  "NALHATI JN.": [
    23.4443,
    88.4443
  ],
  "NALIKUL": [
    22.7167,
    88.3667
  ],
  "NALIYA BUS STAND": [
    23.2333,
    69.2333
  ],
  "NALKATA": [
    23.4442,
    72.4442
  ],
  "NALLA PADU J": [
    17.6333,
    78.2333
  ],
  "NALLA-SOPARA": [
    22.456,
    72.789
  ],
  "NALLACHERUVU": [
    14.7333,
    80.2333
  ],
  "NALLAPADU BUS STAND": [
    15.9333,
    79.7333
  ],
  "NALOI BARWA": [
    23.2333,
    74.6333
  ],
  "NALPUR": [
    24.7833,
    88.7833
  ],
  "NALWAR": [
    22.9553,
    75.8553
  ],
  "NAMAGIRIPET BUS STAND": [
    13.0833,
    79.7333
  ],
  "NAMAKKAL": [
    11.2833,
    78.2833
  ],
  "NAMAKKAL BUS STAND": [
    11.1667,
    78.0833
  ],
  "NAMANASAMUDR": [
    21.7833,
    70.9833
  ],
  "NAMBURU": [
    17.1667,
    81.9667
  ],
  "NAMKHANA": [
    22.2833,
    88.2833
  ],
  "NAMKOM": [
    26.6333,
    94.2333
  ],
  "NAMLI": [
    25.2833,
    72.2833
  ],
  "NAMRUP": [
    26.789,
    93.4567
  ],
  "NAMTIALI": [
    27.7167,
    95.3667
  ],
  "NANA": [
    20.9333,
    72.9333
  ],
  "NANAKSAR": [
    31.7833,
    74.7833
  ],
  "NANAUTA": [
    25.7833,
    83.3667
  ],
  "NANCHERLA": [
    16.9667,
    80.7333
  ],
  "NANDAIGAJAN": [
    26.1333,
    93.7333
  ],
  "NANDALUR": [
    14.7333,
    76.1333
  ],
  "NANDANI LAGU": [
    16.7333,
    81.3667
  ],
  "NANDAPUR": [
    18.7833,
    79.2833
  ],
  "NANDED": [
    19.1833,
    77.2833
  ],
  "NANDED BUS STAND": [
    19.1833,
    77.2833
  ],
  "NANDESARI": [
    22.7833,
    72.9833
  ],
  "NANDGANJ": [
    29.3833,
    65.0833
  ],
  "NANDGAON": [
    26.9667,
    92.7667
  ],
  "NANDHAKUMARP": [
    14.6333,
    75.6333
  ],
  "NANDI": [
    17.2833,
    74.7833
  ],
  "NANDIKOOR": [
    13.9333,
    74.7333
  ],
  "NANDIYAMBAKK": [
    11.2833,
    76.7833
  ],
  "NANDKHAS": [
    24.7833,
    92.2833
  ],
  "NANDPUR BHAT": [
    23.8901,
    79.2234
  ],
  "NANDRE": [
    17.6333,
    74.8333
  ],
  "NANDURA": [
    21.3333,
    78.3333
  ],
  "NANDURA BUS STAND": [
    21.2333,
    76.2333
  ],
  "NANDURBAR": [
    21.1667,
    74.2833
  ],
  "NANDURBAR BUS STAND": [
    21.2833,
    74.2833
  ],
  "NANDYAL": [
    15.9333,
    78.2833
  ],
  "NANDYALA BUS STAND": [
    15.3667,
    76.3667
  ],
  "NANGAL DAM": [
    31.1333,
    76.2833
  ],
  "NANGAL DEGRO": [
    31.2833,
    75.2833
  ],
  "NANGAL MUNDI": [
    30.7833,
    76.2833
  ],
  "NANGAL PATHA": [
    24.4447,
    87.4447
  ],
  "NANGI": [
    21.4447,
    85.4447
  ],
  "NANGLOI": [
    28.4447,
    77.4447
  ],
  "NANGUNERI": [
    8.4833,
    77.65
  ],
  "NANJANGUD TO": [
    12.2833,
    76.7833
  ],
  "NANNILAM": [
    11.3333,
    79.3333
  ],
  "NANOGAON ROA": [
    21.1333,
    78.9667
  ],
  "NANPARA JN.": [
    22.6333,
    72.1333
  ],
  "NANWAN HALT": [
    22.3833,
    83.3833
  ],
  "NAOJAN": [
    21.4447,
    85.4443
  ],
  "NAPASAR": [
    23.6789,
    79.0012
  ],
  "NAR TOWN": [
    24.7333,
    92.2333
  ],
  "NARA HALT": [
    24.7833,
    91.7833
  ],
  "NARAGUND BUS STAND": [
    15.4447,
    75.4447
  ],
  "NARAIKKINAR": [
    10.0667,
    77.5667
  ],
  "NARAINA": [
    28.6439,
    77.1933
  ],
  "NARAINA VIHA": [
    28.2333,
    77.2333
  ],
  "NARAJ MARATH": [
    25.7333,
    74.2833
  ],
  "NARAKODURU BUS STAND": [
    14.2333,
    80.2333
  ],
  "NARANGI": [
    25.111,
    91.111
  ],
  "NARANJIPUR": [
    22.4447,
    89.4447
  ],
  "NARANPAR BUS STAND": [
    23.7833,
    72.2833
  ],
  "NARANPUR": [
    21.7833,
    71.2833
  ],
  "NARASAMBUDHI": [
    23.0833,
    72.7833
  ],
  "NARASAPUR": [
    17.3667,
    81.3667
  ],
  "NARASAPURAM BUS STAND": [
    16.7833,
    81.2333
  ],
  "NARASAPURAPU": [
    16.7833,
    80.9833
  ],
  "NARASARAOPET": [
    15.5833,
    79.2333
  ],
  "NARASARAOPETA BUS STAND": [
    15.9333,
    78.2833
  ],
  "NARASIMHAPUR": [
    19.4447,
    78.4447
  ],
  "NARASINGANPE": [
    18.2833,
    76.7833
  ],
  "NARASINGAPAL": [
    21.1667,
    85.1667
  ],
  "NARAYAN PAKU": [
    17.3667,
    81.9667
  ],
  "NARAYANAPPAV": [
    15.7833,
    76.7833
  ],
  "NARAYANAPURA": [
    20.2833,
    75.2333
  ],
  "NARAYANAPURAM BUS STAND": [
    13.2833,
    79.2833
  ],
  "NARAYANGARH": [
    24.7833,
    92.2833
  ],
  "NARAYANPUR": [
    23.3333,
    72.3333
  ],
  "NARAYANPUR A": [
    23.2345,
    85.6789
  ],
  "NARAYANPUR T": [
    26.45,
    79.05
  ],
  "NARDANA": [
    20.7833,
    75.7833
  ],
  "NARELA": [
    28.7833,
    77.2833
  ],
  "NARENDRAPUR": [
    22.5333,
    88.5333
  ],
  "NARGANJO HAL": [
    26.2833,
    79.2833
  ],
  "NARI-KHETRI": [
    26.2833,
    82.2833
  ],
  "NARIAOLI": [
    22.2833,
    88.2833
  ],
  "NARIKKUDI": [
    9.7833,
    78.3833
  ],
  "NARIMOGARU": [
    16.321,
    80.789
  ],
  "NARINDARPURA": [
    17.7833,
    67.7833
  ],
  "NARIYAR  HAL": [
    21.666,
    81.777
  ],
  "NARKATIA BAZ": [
    16.7333,
    81.6333
  ],
  "NARKATIAGANJ": [
    26.5333,
    84.0667
  ],
  "NARKHER": [
    21.4447,
    78.4447
  ],
  "NARKOPI FS": [
    12.7833,
    77.7833
  ],
  "NARNAUL": [
    28.0833,
    76.2333
  ],
  "NARSANNAPETA BUS STAND": [
    18.2833,
    83.2833
  ],
  "NARSINGHPUR": [
    23.2833,
    79.2833
  ],
  "NARSIPATNAM": [
    17.7833,
    82.7833
  ],
  "NARSIPURAM": [
    16.7333,
    81.7333
  ],
  "NARTHAR (HAL": [
    22.3667,
    74.3667
  ],
  "NARWANA JN.": [
    29.7333,
    76.2333
  ],
  "NARWASI": [
    22.2833,
    73.2833
  ],
  "NASIBPUR": [
    22.888,
    80.0
  ],
  "NASIK BUS STAND": [
    20.0167,
    73.7833
  ],
  "NASIK ROAD": [
    19.9333,
    73.7833
  ],
  "NASIRABAD": [
    13.123,
    79.456
  ],
  "NASIRABAD BUS STAND": [
    24.7833,
    75.7833
  ],
  "NASRALA": [
    21.9333,
    83.6333
  ],
  "NATH GANJ": [
    26.7167,
    90.2833
  ],
  "NATHAPETTAI": [
    12.7833,
    79.7833
  ],
  "NATHDWARA": [
    23.4447,
    74.4447
  ],
  "NATHDWARA BUS STAND": [
    24.8333,
    74.6333
  ],
  "NATHDWARA(SHRINATHJI) BUS STAND": [
    24.9333,
    74.6333
  ],
  "NATHNAGAR": [
    26.4447,
    91.1113
  ],
  "NATHU KHEDI": [
    24.9833,
    74.9833
  ],
  "NATHWANA": [
    25.1333,
    72.6333
  ],
  "NATIONAL THE": [
    28.6333,
    77.2167
  ],
  "NATURE CURE": [
    16.2833,
    76.2833
  ],
  "NAUGACHIA": [
    25.5333,
    87.2833
  ],
  "NAUGANWAN": [
    26.2333,
    80.2333
  ],
  "NAUGARH": [
    21.7833,
    86.0667
  ],
  "NAUKHA BUS STAND": [
    18.3333,
    76.3333
  ],
  "NAULTHA": [
    28.9833,
    76.3833
  ],
  "NAUPADA JN.": [
    19.7833,
    85.0833
  ],
  "NAUTANWA": [
    26.7333,
    81.3833
  ],
  "NAVABPALEM": [
    16.3667,
    80.9667
  ],
  "NAVADE ROAD": [
    16.5667,
    73.7833
  ],
  "NAVAGADH": [
    21.0333,
    76.6333
  ],
  "NAVAL GUND R": [
    17.4447,
    78.1113
  ],
  "NAVALGOAN": [
    20.3333,
    73.3333
  ],
  "NAVALGUND BUS STAND": [
    15.4447,
    75.4447
  ],
  "NAVALUR": [
    23.0333,
    72.7333
  ],
  "NAVAPUR": [
    21.2833,
    82.2833
  ],
  "NAVAPUR BUS STAND": [
    21.2833,
    74.7833
  ],
  "NAVIPET": [
    19.6333,
    78.2333
  ],
  "NAVSARI": [
    20.6789,
    72.3456
  ],
  "NAVSARI BUS STAND": [
    20.8833,
    72.9833
  ],
  "NAVUNDA BUS STAND": [
    16.7333,
    75.9667
  ],
  "NAWA CITY": [
    22.5333,
    88.9667
  ],
  "NAWABGANJ(GO": [
    24.4447,
    87.4447
  ],
  "NAWADAH": [
    24.9833,
    85.2333
  ],
  "NAWADIH": [
    23.7833,
    86.2833
  ],
  "NAWAGAON": [
    21.3667,
    78.3667
  ],
  "NAWAL SAHI H": [
    26.7833,
    88.7833
  ],
  "NAWALGARH": [
    28.7333,
    75.4667
  ],
  "NAWAN": [
    28.7333,
    78.0667
  ],
  "NAWANDGI": [
    16.9333,
    81.5667
  ],
  "NAWAPARA ROA": [
    20.7833,
    85.7833
  ],
  "NAWASHAHR DO": [
    25.3333,
    72.3333
  ],
  "NAWEGAON": [
    20.7833,
    75.7833
  ],
  "NAYA BHAGIRA": [
    23.3333,
    85.3333
  ],
  "NAYA GHAZIAB": [
    25.7833,
    85.7833
  ],
  "NAYA KHARDIA": [
    22.7833,
    74.2833
  ],
  "NAYA NAGAR": [
    23.7833,
    88.2833
  ],
  "NAYA NANGAL": [
    17.4447,
    77.4447
  ],
  "NAYAGAON": [
    23.6667,
    86.7333
  ],
  "NAYAGARH": [
    19.2833,
    85.2833
  ],
  "NAYAGARHTOWN": [
    10.9833,
    76.7833
  ],
  "NAYAK DIH HA": [
    24.7833,
    84.0167
  ],
  "NAYANDAHALLI": [
    15.7833,
    76.7833
  ],
  "NAYARHAT": [
    22.7333,
    88.4333
  ],
  "NAYATOLA": [
    22.1333,
    73.7333
  ],
  "NAYDONGRI": [
    20.7333,
    72.9833
  ],
  "NAYUDUPETA": [
    14.7333,
    79.7333
  ],
  "NAZARBAG": [
    17.3667,
    78.0667
  ],
  "NAZARETH": [
    16.7833,
    81.2833
  ],
  "NAZARETH BUS STAND": [
    16.1667,
    80.8333
  ],
  "NAZIRA": [
    27.0667,
    94.7333
  ],
  "NAZIRGANJ": [
    12.7833,
    77.7833
  ],
  "NDC AIRPORT": [
    17.2333,
    78.4667
  ],
  "NDLS": [
    28.644,
    77.221
  ],
  "NECKLACE ROA": [
    24.2833,
    91.2833
  ],
  "NEDUGANDAM BUS STAND": [
    10.7833,
    77.2833
  ],
  "NEGUN": [
    17.4447,
    77.4447
  ],
  "NEKONDA": [
    21.4447,
    85.4443
  ],
  "NELAMANGALA": [
    13.0833,
    77.2833
  ],
  "NELAMANGALA BUS STAND": [
    13.0333,
    77.2833
  ],
  "NELLAYI": [
    16.2833,
    80.2833
  ],
  "NELLIKUPPAM": [
    12.9833,
    80.0667
  ],
  "NELLIMARLA": [
    20.7833,
    83.2833
  ],
  "NELLORE": [
    14.4333,
    79.9667
  ],
  "NELLORE BUS STAND": [
    14.4167,
    79.9333
  ],
  "NELLORE SOUT": [
    14.6333,
    79.2333
  ],
  "NEMA HALT": [
    23.123,
    85.456
  ],
  "NEMAKALLU": [
    14.2333,
    76.2333
  ],
  "NEMAM": [
    22.4444,
    88.4444
  ],
  "NENPUR": [
    23.1333,
    88.7333
  ],
  "NEORA": [
    26.7833,
    88.7833
  ],
  "NEORANADI": [
    24.3833,
    70.0833
  ],
  "NEPA NAGAR": [
    21.2833,
    75.2833
  ],
  "NEPALGANJ RO": [
    23.3333,
    82.6667
  ],
  "NER BUS STAND": [
    20.9833,
    72.9833
  ],
  "NER HALT": [
    21.2333,
    79.9667
  ],
  "NERAL": [
    19.2833,
    73.2833
  ],
  "NERALAKATTE": [
    13.2833,
    74.7333
  ],
  "NERALAKATTE BUS STAND": [
    12.9333,
    74.9333
  ],
  "NERGUNDI JN.": [
    16.3333,
    80.7333
  ],
  "NERI": [
    16.7833,
    80.7833
  ],
  "NERUL": [
    19.0333,
    73.0167
  ],
  "NETAWAL": [
    16.9833,
    75.9833
  ],
  "NETHRAVATHI": [
    14.3333,
    77.3333
  ],
  "NETRA": [
    22.3333,
    82.3333
  ],
  "NEVASAPHATA BUS STAND": [
    19.2833,
    74.2833
  ],
  "NEW ALIPUR (": [
    23.3667,
    85.3667
  ],
  "NEW ALIPURDU": [
    20.7333,
    72.9833
  ],
  "NEW AMRAVATI": [
    21.1833,
    77.2833
  ],
  "NEW BALRAMPU": [
    21.2333,
    83.2333
  ],
  "NEW BANESWAR": [
    21.1553,
    88.3943
  ],
  "NEW BARRACKP": [
    22.4447,
    86.4447
  ],
  "NEW BHUJ": [
    23.2333,
    69.2333
  ],
  "NEW BONGAIGA": [
    24.7833,
    92.7833
  ],
  "NEW CHANGRAB": [
    14.2333,
    76.2333
  ],
  "NEW COOCH BE": [
    26.2833,
    90.0667
  ],
  "NEW DELHI": [
    28.644,
    77.221
  ],
  "NEW DOMOHANI": [
    26.8553,
    77.4443
  ],
  "NEW FARAKKA": [
    25.7833,
    88.0833
  ],
  "NEW GARH MAD": [
    25.3333,
    72.3333
  ],
  "NEW GITALDAH": [
    21.4444,
    81.4444
  ],
  "NEW GUMANDEV": [
    20.9333,
    74.2333
  ],
  "NEW GUNTUR": [
    16.2833,
    80.7833
  ],
  "NEW HALFLONG": [
    25.0333,
    92.6333
  ],
  "NEW HARANGAJ": [
    12.111,
    78.111
  ],
  "NEW JALPAIGU": [
    25.456,
    89.321
  ],
  "NEW KATNI JU": [
    23.0333,
    80.2833
  ],
  "NEW MADANPUR": [
    22.5333,
    88.3833
  ],
  "NEW MAL JN.": [
    26.7833,
    88.2833
  ],
  "NEW MAYNAGUR": [
    24.7167,
    88.0667
  ],
  "NEW MISAMARI": [
    27.2833,
    94.7833
  ],
  "NEW MORINDA": [
    25.7833,
    88.7833
  ],
  "NEW NAWADIH": [
    24.7833,
    85.2333
  ],
  "NEW RUNNISAI": [
    23.3333,
    72.3333
  ],
  "NEW SILCHAR": [
    24.7833,
    92.7833
  ],
  "NEW TINSUKIA": [
    27.3833,
    95.7833
  ],
  "NEW WEST BLO": [
    26.7833,
    80.2833
  ],
  "NEW WEST CAB": [
    22.7833,
    72.2833
  ],
  "NEWAI BUS STAND": [
    25.6333,
    75.2333
  ],
  "NEYAMATPUR H": [
    25.9553,
    87.7348
  ],
  "NEYVELI": [
    11.7333,
    79.7333
  ],
  "NEYVELI BUS STAND": [
    11.7333,
    79.6333
  ],
  "NEYYATTINKAR": [
    9.733,
    76.444
  ],
  "NEYYATTINKARA BUS STAND": [
    8.7333,
    77.2333
  ],
  "NIBHAPUR": [
    28.4442,
    77.1119
  ],
  "NIBKARORI": [
    23.3333,
    86.3333
  ],
  "NICHITPUR": [
    24.8333,
    82.6333
  ],
  "NIDADAVOLU BUS STAND": [
    16.6333,
    81.7333
  ],
  "NIDADAVOLU J": [
    16.7833,
    81.65
  ],
  "NIDAGHATTA H": [
    20.9333,
    72.9333
  ],
  "NIDAGUNDI BUS STAND": [
    15.7833,
    75.2833
  ],
  "NIDAMANGALAM": [
    11.3667,
    76.7833
  ],
  "NIDAMANURU": [
    24.5167,
    88.4167
  ],
  "NIDHANI": [
    14.7333,
    75.9333
  ],
  "NIDI": [
    16.1333,
    74.7333
  ],
  "NIDIGALU": [
    31.7833,
    87.9833
  ],
  "NIDUBROLU": [
    15.3333,
    79.6667
  ],
  "NIDUR": [
    22.2333,
    73.2333
  ],
  "NIDVANDA": [
    22.456,
    72.321
  ],
  "NIGATPUR F": [
    12.2317,
    77.0114
  ],
  "NIGAURA": [
    26.2333,
    91.7833
  ],
  "NIGOHAN": [
    21.4447,
    78.4447
  ],
  "NIGOHI": [
    20.3456,
    76.789
  ],
  "NIHALGARH": [
    25.833,
    92.667
  ],
  "NIHASTA HALT": [
    22.456,
    88.234
  ],
  "NIJBARI": [
    25.7833,
    86.7833
  ],
  "NIKURSINI": [
    23.123,
    85.456
  ],
  "NILAKANTHEWA": [
    14.7833,
    75.2833
  ],
  "NILAMBAZAR": [
    13.3333,
    79.2333
  ],
  "NILAMBUR ROA": [
    11.0833,
    76.0833
  ],
  "NILESHWAR": [
    12.7833,
    74.9833
  ],
  "NILGIRI ROAD": [
    11.2833,
    76.7833
  ],
  "NILJE": [
    22.4447,
    77.4447
  ],
  "NILOKHERI": [
    21.1333,
    78.9667
  ],
  "NIM-KA-THANA": [
    23.1117,
    72.4443
  ],
  "NIMACH": [
    24.7833,
    74.7833
  ],
  "NIMACH BUS STAND": [
    24.3833,
    74.7833
  ],
  "NIMBAHEDA BUS STAND": [
    24.4442,
    74.4442
  ],
  "NIMBAHERA": [
    22.7833,
    72.7833
  ],
  "NIMBAHERA BUS STAND": [
    24.5333,
    74.5333
  ],
  "NIMBAL": [
    17.2833,
    75.2833
  ],
  "NIMBHORA": [
    26.7333,
    91.2333
  ],
  "NIMDANRI": [
    21.2348,
    81.4571
  ],
  "NIMDIH": [
    23.45,
    86.3667
  ],
  "NIMIAGHAT": [
    26.2333,
    91.7833
  ],
  "NIMKANA": [
    14.7833,
    75.2833
  ],
  "NIMO": [
    24.7833,
    72.7833
  ],
  "NIMODA": [
    22.1333,
    77.7333
  ],
  "NIMPURATHROU": [
    17.4442,
    76.4442
  ],
  "NIMSHIRGAON": [
    22.789,
    72.456
  ],
  "NIMTITA": [
    22.2833,
    88.2833
  ],
  "NINGALA": [
    17.3667,
    78.0667
  ],
  "NIPANI BUS STAND": [
    16.7833,
    74.7833
  ],
  "NIPANI VADGA": [
    16.2833,
    75.7833
  ],
  "NIPANIA": [
    28.2833,
    77.2833
  ],
  "NIPHAD": [
    20.234,
    74.567
  ],
  "NIRA": [
    22.3333,
    72.3333
  ],
  "NIRAKARPUR": [
    20.6333,
    85.6333
  ],
  "NISCHINDAPUR": [
    21.233,
    80.233
  ],
  "NISHANGARA": [
    22.1333,
    73.7333
  ],
  "NISOI": [
    23.1117,
    72.4443
  ],
  "NITTUR": [
    12.7833,
    76.7833
  ],
  "NITTUR BUS STAND": [
    14.7833,
    75.2833
  ],
  "NIVASAR": [
    20.2833,
    74.7833
  ],
  "NIWAI BUS STAND": [
    26.3333,
    75.7833
  ],
  "NIWAR": [
    24.7833,
    76.7833
  ],
  "NIWARI": [
    27.2833,
    78.7833
  ],
  "NIWAS ROAD": [
    22.4447,
    72.4447
  ],
  "NIYALISHPARA": [
    25.7833,
    82.0833
  ],
  "NIYAZIPUR HA": [
    24.2333,
    82.7333
  ],
  "NIZ-SARIHA": [
    23.1117,
    72.4443
  ],
  "NIZAMABAD": [
    18.6833,
    78.0833
  ],
  "NIZAMABAD BUS STAND": [
    18.6833,
    78.0833
  ],
  "NIZAMPUR": [
    24.2333,
    88.2333
  ],
  "NIZBARGANJ": [
    23.7833,
    79.7833
  ],
  "NIZCHATIA": [
    22.7333,
    72.7333
  ],
  "NLACHRVURU E": [
    16.2833,
    76.2833
  ],
  "NOADAR DHAL": [
    24.7333,
    87.2333
  ],
  "NOAMUNDI": [
    17.3667,
    78.0667
  ],
  "NOAPARA MAHI": [
    23.1333,
    88.7333
  ],
  "NOBANDA PH": [
    18.7833,
    76.7833
  ],
  "NOGANWAN": [
    16.234,
    80.456
  ],
  "NOHAR": [
    29.7833,
    74.3667
  ],
  "NOHBACHHAMAD": [
    17.4447,
    78.4447
  ],
  "NOKHA": [
    27.1333,
    75.6333
  ],
  "NOKHRA": [
    22.789,
    72.456
  ],
  "NOLBARI": [
    26.2833,
    91.2833
  ],
  "NOLI": [
    22.2833,
    71.2833
  ],
  "NONAPAR F": [
    23.1234,
    78.4567
  ],
  "NONAR HALT": [
    17.4667,
    78.3667
  ],
  "NONERA": [
    23.4443,
    88.4443
  ],
  "NONIHAT": [
    26.1333,
    91.9667
  ],
  "NORLA  ROAD": [
    24.7833,
    82.2333
  ],
  "NORLA ROAD": [
    21.1333,
    74.2333
  ],
  "NORTH LAKHIM": [
    21.4447,
    72.9833
  ],
  "NOSARIA  HAL": [
    24.2333,
    81.2333
  ],
  "NOSSAM": [
    21.1333,
    78.9667
  ],
  "NOWROZABAD": [
    21.2833,
    75.2833
  ],
  "NPA SIVARAMP": [
    21.4447,
    85.4443
  ],
  "NSC BOSE J G": [
    22.2833,
    88.2833
  ],
  "NUA": [
    18.4444,
    73.3333
  ],
  "NUAGAON-MAYU": [
    20.7833,
    85.7833
  ],
  "NUDURUPADU": [
    17.3667,
    78.0667
  ],
  "NUJELLA": [
    14.7833,
    79.7833
  ],
  "NULENURU": [
    23.0322,
    72.5333
  ],
  "NUMALIGARH R": [
    26.9667,
    92.7667
  ],
  "NUNGAMBAKKAM": [
    13.0833,
    80.2833
  ],
  "NUNKHAR": [
    25.7333,
    91.2333
  ],
  "NURABAD": [
    18.2333,
    76.2333
  ],
  "NURMAHAL": [
    31.4443,
    75.4443
  ],
  "NURNAGAR  HA": [
    22.6333,
    88.3667
  ],
  "NURPUR ROAD": [
    32.7833,
    76.7833
  ],
  "NURPURA HALT": [
    21.2167,
    75.7833
  ],
  "NUSRATABAD K": [
    17.7833,
    76.7833
  ],
  "NUZVID": [
    16.5333,
    80.6667
  ],
  "NUZVID BUS STAND": [
    16.7333,
    80.9333
  ],
  "NYOLIKALAN": [
    25.9333,
    82.7333
  ],
  "NYORIYA HUSE": [
    23.3456,
    75.6789
  ],
  "OATING": [
    19.1333,
    75.2333
  ],
  "OBAIDULLA GA": [
    17.4447,
    76.8553
  ],
  "OBLAPURAM": [
    16.5333,
    80.7333
  ],
  "OBRADAM": [
    17.6333,
    78.2333
  ],
  "OBULAVARIPAL": [
    17.2333,
    81.2333
  ],
  "OCHIRA": [
    8.7833,
    76.9833
  ],
  "ODANIYA CHAC": [
    24.333,
    72.667
  ],
  "ODDANCHATRAM": [
    17.7833,
    73.7833
  ],
  "ODDARA HALLI": [
    16.8833,
    81.5167
  ],
  "ODE": [
    21.2333,
    79.7333
  ],
  "ODELA": [
    18.45,
    79.35
  ],
  "ODHA": [
    24.7833,
    85.7833
  ],
  "ODUR": [
    10.7833,
    76.9833
  ],
  "OHAN CABIN": [
    20.9333,
    72.9333
  ],
  "OKHA": [
    22.2833,
    69.2833
  ],
  "OKHAMADHI": [
    21.2833,
    77.2833
  ],
  "OKHLA": [
    28.5833,
    77.2833
  ],
  "OLAKUR": [
    11.7833,
    76.7833
  ],
  "OLAPUR": [
    22.9553,
    75.8553
  ],
  "OLD MALDA": [
    24.7833,
    88.2833
  ],
  "OLD SACHIVAL": [
    22.7833,
    88.7833
  ],
  "OLLUR": [
    10.7833,
    76.7333
  ],
  "OMALUR": [
    11.7833,
    78.2833
  ],
  "OMKARESHWAR": [
    22.2833,
    74.9833
  ],
  "ONDAGRARM": [
    23.7833,
    86.2833
  ],
  "ONGOLE": [
    15.123,
    79.456
  ],
  "ONGOLE BUS STAND": [
    15.2333,
    80.2333
  ],
  "ONTIMITTA": [
    23.2833,
    92.2833
  ],
  "OODLABARI": [
    20.7333,
    72.9833
  ],
  "OORGAUM": [
    13.2833,
    74.7833
  ],
  "OOTWARD": [
    21.4447,
    85.4443
  ],
  "OOTY BUS STAND": [
    11.3833,
    76.6333
  ],
  "ORAI": [
    26.7833,
    78.2833
  ],
  "ORAI BUS STAND": [
    26.45,
    79.05
  ],
  "ORCHHA": [
    23.7833,
    80.1333
  ],
  "ORDI": [
    22.6333,
    85.3833
  ],
  "ORE HALT": [
    17.4667,
    78.3667
  ],
  "ORGA": [
    13.2833,
    74.7833
  ],
  "ORKI HALT": [
    26.4567,
    85.789
  ],
  "ORR": [
    19.1333,
    76.7833
  ],
  "ORWARA": [
    20.7833,
    73.6333
  ],
  "OSIYAN": [
    21.4447,
    85.4443
  ],
  "OSMANABAD BUS STAND": [
    18.2167,
    75.5333
  ],
  "OSRA": [
    23.7333,
    72.2333
  ],
  "OTTAKOVIL": [
    8.4447,
    77.4447
  ],
  "OTTANCHATTRAM BUS STAND": [
    19.1333,
    76.7833
  ],
  "OTTAPAALAM BUS STAND": [
    10.7333,
    76.7333
  ],
  "OTTAPPALAM": [
    10.7833,
    76.3333
  ],
  "OTTIVAKKAM": [
    13.0833,
    80.2833
  ],
  "P VELUR BUS STAND": [
    11.0333,
    76.9333
  ],
  "PABAI": [
    8.9333,
    77.7333
  ],
  "PABLI KHAS": [
    31.2833,
    75.3667
  ],
  "PABNAWAJAS M": [
    24.7833,
    87.2833
  ],
  "PACHAR MALIK": [
    25.7833,
    82.0833
  ],
  "PACHAWAN": [
    26.4447,
    91.1113
  ],
  "PACHCHAKUPPA": [
    15.9667,
    75.3667
  ],
  "PACHHAPUR": [
    20.9333,
    77.2333
  ],
  "PACHOR ROAD": [
    22.5333,
    88.3833
  ],
  "PACHORA JN.": [
    21.999,
    79.0
  ],
  "PACHPERWA": [
    20.9833,
    78.9833
  ],
  "PACHRUKHI": [
    22.5333,
    83.3667
  ],
  "PADADHARI": [
    22.2833,
    87.2833
  ],
  "PADAMPUR": [
    21.3667,
    83.3667
  ],
  "PADAPAHAR": [
    22.7833,
    88.9333
  ],
  "PADAPANAMBUR BUS STAND": [
    13.7833,
    75.7833
  ],
  "PADHEGAON": [
    20.3333,
    73.3333
  ],
  "PADIYA NAGLA": [
    26.7333,
    80.2333
  ],
  "PADLI": [
    18.2833,
    76.2833
  ],
  "PADMA": [
    24.7833,
    86.2833
  ],
  "PADMAPUKUR": [
    22.9553,
    75.8553
  ],
  "PADNUR H": [
    16.0333,
    76.6333
  ],
  "PADRAUNA": [
    25.7833,
    82.7833
  ],
  "PADSE": [
    20.7333,
    78.3667
  ],
  "PADUA": [
    16.7833,
    75.9833
  ],
  "PADUBIDRE BUS STAND": [
    13.333,
    74.444
  ],
  "PADUBIDRI": [
    13.2833,
    74.7833
  ],
  "PADUGUPADU": [
    16.4447,
    80.4443
  ],
  "PADUKONE BUS STAND": [
    12.9833,
    75.2833
  ],
  "PADYARABETTU BUS STAND": [
    13.1333,
    77.7333
  ],
  "PAGARA": [
    14.4444,
    75.3333
  ],
  "PAGDHAL": [
    21.4444,
    81.4444
  ],
  "PAGLA CHANDI": [
    23.4442,
    86.4442
  ],
  "PAHALEJA": [
    23.4443,
    88.4443
  ],
  "PAHARA": [
    23.7833,
    85.2833
  ],
  "PAHARJAGANGA": [
    25.7833,
    82.0667
  ],
  "PAHARPUR": [
    25.7833,
    85.7833
  ],
  "PAHARSAR": [
    22.4447,
    86.4447
  ],
  "PAHLEJAGHAT": [
    23.7333,
    80.2333
  ],
  "PAHUR BUS STAND": [
    20.6333,
    74.2333
  ],
  "PAINTEPUR F": [
    24.234,
    72.456
  ],
  "PAJIAN": [
    12.2833,
    75.2833
  ],
  "PAKALA JN.": [
    17.4442,
    78.4442
  ],
  "PAKARIYA ROA": [
    23.1333,
    88.7333
  ],
  "PAKHAJAN": [
    25.2833,
    85.2833
  ],
  "PAKHNA": [
    16.7333,
    80.7333
  ],
  "PAKHRAULI": [
    26.2833,
    79.2833
  ],
  "PAKKI": [
    30.7833,
    75.7833
  ],
  "PAKNI": [
    21.2833,
    75.2833
  ],
  "PAKRA": [
    26.7333,
    91.2333
  ],
  "PAKUR": [
    24.4447,
    87.4447
  ],
  "PALA": [
    8.7833,
    76.9833
  ],
  "PALACHAURI": [
    23.7833,
    86.7833
  ],
  "PALAKKAD BUS STAND": [
    10.7742,
    76.6563
  ],
  "PALAKKAD BY PASS BUS STAND": [
    10.7833,
    76.65
  ],
  "PALAKKAD JN": [
    10.7833,
    76.2833
  ],
  "PALAKKADBYPASS BUS STAND": [
    16.7333,
    81.6333
  ],
  "PALAKKODU": [
    11.2333,
    76.7833
  ],
  "PALAKOLLU": [
    16.7833,
    81.2833
  ],
  "PALAKOLLU BUS STAND": [
    16.3667,
    81.3667
  ],
  "PALAM": [
    28.5833,
    77.0833
  ],
  "PALAM BUS STAND": [
    28.5833,
    77.2833
  ],
  "PALAMANERU BUS STAND": [
    14.1333,
    78.7333
  ],
  "PALAMPUR HIM": [
    32.2333,
    76.2333
  ],
  "PALANA": [
    21.111,
    72.222
  ],
  "PALANI": [
    10.2333,
    77.2333
  ],
  "PALANPUR BUS STAND": [
    24.2833,
    72.7833
  ],
  "PALANPUR JN": [
    29.111,
    95.111
  ],
  "PALAPPURAM H": [
    8.7833,
    76.7833
  ],
  "PALASA": [
    18.1333,
    83.7333
  ],
  "PALASDARI": [
    21.5333,
    74.7333
  ],
  "PALASINGI": [
    16.783,
    81.083
  ],
  "PALASNER": [
    19.2833,
    84.2833
  ],
  "PALATPOTARAM": [
    17.2833,
    73.7833
  ],
  "PALAVANCHA BUS STAND": [
    18.2833,
    80.4833
  ],
  "PALAVANTHANG": [
    16.7833,
    76.7833
  ],
  "PALAYAKAYAL BUS STAND": [
    9.7833,
    79.0667
  ],
  "PALAYAM": [
    11.3333,
    76.3333
  ],
  "PALAYAMKOTTA": [
    8.7833,
    76.7833
  ],
  "PALAYASIVARA": [
    21.2234,
    77.8901
  ],
  "PALDHI": [
    21.9333,
    72.7333
  ],
  "PALEJ": [
    20.3333,
    73.3333
  ],
  "PALGHAR": [
    19.9333,
    72.9333
  ],
  "PALGHAT TOWN": [
    10.7833,
    76.7333
  ],
  "PALGHAT(PALAKKAD) BUS STAND": [
    10.7833,
    76.7333
  ],
  "PALHAWAS": [
    24.2833,
    72.2833
  ],
  "PALI BUS STAND": [
    25.7833,
    73.2833
  ],
  "PALI MARWAR": [
    25.7833,
    73.2833
  ],
  "PALIA": [
    23.1333,
    88.7333
  ],
  "PALIA KALAN": [
    28.2833,
    79.7833
  ],
  "PALIBA": [
    26.3667,
    79.7833
  ],
  "PALIGARH (HA": [
    22.4447,
    88.4447
  ],
  "PALITANA": [
    21.4333,
    70.9833
  ],
  "PALITANA BUS STAND": [
    21.8833,
    71.8167
  ],
  "PALLA ROAD": [
    18.2333,
    83.2333
  ],
  "PALLADAM BUS STAND": [
    10.7833,
    76.9833
  ],
  "PALLAVARAM": [
    12.9833,
    80.1833
  ],
  "PALLEVADA": [
    23.0,
    80.111
  ],
  "PALLIKERI HA": [
    21.1333,
    78.9667
  ],
  "PALLIKONA HA": [
    14.2333,
    80.2333
  ],
  "PALLIPPURAM": [
    22.789,
    73.123
  ],
  "PALLIYADI H.": [
    12.3333,
    75.2833
  ],
  "PALPARA": [
    23.1117,
    72.4443
  ],
  "PALSI": [
    22.2333,
    73.4667
  ],
  "PALSIT": [
    21.4447,
    78.4447
  ],
  "PALSORAMKDN": [
    22.1333,
    73.7333
  ],
  "PALTA": [
    26.5,
    92.5
  ],
  "PALUR": [
    14.7833,
    79.2833
  ],
  "PALWAL": [
    28.0667,
    77.0667
  ],
  "PAMAN": [
    25.7333,
    74.2833
  ],
  "PAMBAKOVIL S": [
    8.7333,
    76.7333
  ],
  "PAMBAN": [
    9.7333,
    79.2333
  ],
  "PAMIDI": [
    15.7833,
    76.7833
  ],
  "PAMPORA": [
    34.0333,
    74.7333
  ],
  "PANA GARH": [
    22.2333,
    73.2333
  ],
  "PANAGARH BUS STAND": [
    23.6667,
    86.7333
  ],
  "PANAMBUR BUS STAND": [
    12.9333,
    74.8333
  ],
  "PANANGUDI": [
    10.0667,
    78.7833
  ],
  "PANAPAKAM": [
    11.2833,
    79.2833
  ],
  "PANBARI": [
    24.7833,
    92.7333
  ],
  "PANCH RUKHI": [
    21.7833,
    76.2333
  ],
  "PANCHBHERIA": [
    20.7333,
    72.9833
  ],
  "PANCHGANI BUS STAND": [
    17.9333,
    73.7833
  ],
  "PANCHGRAM": [
    23.7833,
    86.7833
  ],
  "PANCHOT": [
    21.1333,
    78.9667
  ],
  "PANCHPATIA D": [
    23.2833,
    85.2833
  ],
  "PANCHRA": [
    25.7833,
    75.7833
  ],
  "PANCHRATNA": [
    22.2833,
    72.2833
  ],
  "PANCHTALAVAD": [
    21.5333,
    85.7333
  ],
  "PANDABESWAR": [
    24.111,
    90.111
  ],
  "PANDALAM BUS STAND": [
    9.2167,
    76.6667
  ],
  "PANDARAVADAI": [
    10.3667,
    77.3667
  ],
  "PANDAUL": [
    21.1333,
    75.7333
  ],
  "PANDAVAPURA": [
    12.2833,
    76.2833
  ],
  "PANDETOLA": [
    24.7833,
    83.9667
  ],
  "PANDHARPUR": [
    17.7333,
    75.7833
  ],
  "PANDHURNA": [
    20.7833,
    79.7833
  ],
  "PANDILLAPALL": [
    17.2833,
    81.2833
  ],
  "PANDOLI": [
    22.9667,
    72.7833
  ],
  "PANDORI": [
    20.7833,
    78.7833
  ],
  "PANDRASALI": [
    17.2833,
    73.7833
  ],
  "PANDU PINDAR": [
    26.8553,
    77.4443
  ],
  "PANDURANGA P": [
    16.3667,
    80.3667
  ],
  "PANDURANGA S": [
    15.2833,
    76.7833
  ],
  "PANELI MOTI": [
    20.2833,
    77.2833
  ],
  "PANEVADI": [
    20.7333,
    75.7333
  ],
  "PANGALA BUS STAND": [
    15.8333,
    74.7833
  ],
  "PANGAON": [
    20.9833,
    78.9833
  ],
  "PANGARSHINDE": [
    25.7833,
    86.7833
  ],
  "PANGIDI BUS STAND": [
    16.3667,
    80.9667
  ],
  "PANGRI": [
    31.9333,
    76.6333
  ],
  "PANHAI": [
    17.4447,
    77.4447
  ],
  "PANIA JOB": [
    23.0322,
    72.5333
  ],
  "PANIARA HALT": [
    24.2833,
    80.2833
  ],
  "PANIHAR": [
    20.2833,
    75.2333
  ],
  "PANIKHAITI": [
    19.2833,
    84.2833
  ],
  "PANIPAT JN.": [
    29.3833,
    76.9833
  ],
  "PANISAGAR": [
    21.6333,
    74.2333
  ],
  "PANITOLA": [
    17.3667,
    78.0667
  ],
  "PANIYAHAWA": [
    16.7333,
    81.9667
  ],
  "PANJ-KOSI": [
    21.4447,
    70.4447
  ],
  "PANJGAM": [
    34.0667,
    74.7333
  ],
  "PANJHAN": [
    24.2333,
    72.3667
  ],
  "PANJIPARA": [
    26.1667,
    91.1667
  ],
  "PANJWARA ROA": [
    21.3333,
    82.0667
  ],
  "PANKI": [
    20.9559,
    75.4443
  ],
  "PANOH": [
    20.2833,
    75.2833
  ],
  "PANOLI": [
    20.7833,
    72.7833
  ],
  "PANPALI  PH": [
    22.2333,
    74.2333
  ],
  "PANPANA PH": [
    23.6667,
    86.7333
  ],
  "PANPOSH": [
    23.9012,
    91.6789
  ],
  "PANRUTI": [
    11.7333,
    79.7333
  ],
  "PANRUTTY BUS STAND": [
    11.3333,
    76.3333
  ],
  "PANSAR": [
    23.7833,
    75.3667
  ],
  "PANSKURA": [
    22.5333,
    87.7333
  ],
  "PANTIHAL PH": [
    20.7833,
    75.7833
  ],
  "PANTNAGAR": [
    29.0833,
    79.2833
  ],
  "PANVEL": [
    18.9833,
    72.9833
  ],
  "PANVEL BUS STAND": [
    18.9833,
    72.9833
  ],
  "PANYAM": [
    20.7333,
    78.3667
  ],
  "PAPANASAM": [
    10.9333,
    79.2833
  ],
  "PAPARERA": [
    17.3667,
    81.9667
  ],
  "PAPATAPALLI": [
    16.7333,
    81.9667
  ],
  "PAPINAYAKANA": [
    16.7833,
    76.3667
  ],
  "PAPPINISSERI": [
    12.2833,
    75.2833
  ],
  "PAPRAKUND": [
    24.4447,
    72.4447
  ],
  "PARA KHEDA": [
    22.6333,
    72.6333
  ],
  "PARADEEP": [
    19.1333,
    86.7333
  ],
  "PARADEEP BUS STAND": [
    20.2333,
    86.2333
  ],
  "PARADGAON HA": [
    20.7833,
    72.9833
  ],
  "PARADOL": [
    20.9333,
    70.7333
  ],
  "PARAIYA": [
    23.7833,
    86.7833
  ],
  "PARAJ": [
    23.123,
    72.456
  ],
  "PARAKANHATTI": [
    8.7833,
    77.7833
  ],
  "PARAMAKKUDI": [
    9.7833,
    78.2833
  ],
  "PARAMAKUDI BUS STAND": [
    9.2833,
    78.2833
  ],
  "PARAMANKURUCHI BUS STAND": [
    24.4444,
    82.4444
  ],
  "PARAMATHIVELUR BUS STAND": [
    10.7833,
    78.2833
  ],
  "PARAMJEEVAR": [
    18.3333,
    76.3333
  ],
  "PARANGIPPETT": [
    10.7833,
    76.3833
  ],
  "PARANUR": [
    10.7333,
    76.7333
  ],
  "PARAO MAHNA": [
    25.61,
    85.13
  ],
  "PARAS": [
    21.1333,
    81.2333
  ],
  "PARASALA BUS STAND": [
    8.4443,
    77.4443
  ],
  "PARASIA": [
    18.6333,
    76.2333
  ],
  "PARASNATH": [
    23.7333,
    86.2333
  ],
  "PARASSALA": [
    8.7833,
    76.7833
  ],
  "PARATWADA BUS STAND": [
    21.1333,
    79.2333
  ],
  "PARAUNA": [
    25.7833,
    82.0667
  ],
  "PARAVUR": [
    8.2333,
    76.2333
  ],
  "PARBATI": [
    28.6667,
    77.0667
  ],
  "PARBATONIA": [
    22.4447,
    88.4447
  ],
  "PARBHANI BUS STAND": [
    19.3333,
    76.3667
  ],
  "PARBHANI JN.": [
    19.2833,
    76.2833
  ],
  "PARCHUR BUS STAND": [
    16.3333,
    80.7333
  ],
  "PARDHADE": [
    26.7833,
    80.7833
  ],
  "PARDI": [
    21.1333,
    78.9667
  ],
  "PAREWADI": [
    13.5333,
    75.7667
  ],
  "PARHANA MAU": [
    26.2333,
    91.7833
  ],
  "PARIAWAN KAL": [
    23.2333,
    87.2333
  ],
  "PARICHA": [
    22.5333,
    88.6333
  ],
  "PARICHA THER": [
    23.1333,
    78.2333
  ],
  "PARIHARA": [
    23.7833,
    86.7833
  ],
  "PARIKKAL": [
    14.2833,
    74.2833
  ],
  "PARISAL": [
    22.4447,
    88.4447
  ],
  "PARJANI  HAL": [
    21.4447,
    72.9833
  ],
  "PARJANI HAL": [
    21.2333,
    72.7333
  ],
  "PARJAPATI HA": [
    24.3667,
    82.3667
  ],
  "PARK CIRCUS": [
    22.5667,
    88.3667
  ],
  "PARKHAM": [
    22.3333,
    72.3333
  ],
  "PARLAKIMIDI": [
    19.3333,
    85.3333
  ],
  "PARLI": [
    20.6333,
    77.1333
  ],
  "PARLI BUS STAND": [
    19.8333,
    76.3333
  ],
  "PARLI VAIJNA": [
    19.7833,
    76.2833
  ],
  "PARLU": [
    20.0333,
    74.6333
  ],
  "PARMALKASA": [
    21.7833,
    78.2833
  ],
  "PARMANAND": [
    24.2333,
    72.3667
  ],
  "PARMANANDPUR": [
    21.2333,
    83.9667
  ],
  "PAROLA BUS STAND": [
    21.7333,
    76.3833
  ],
  "PAROR": [
    22.3333,
    82.3333
  ],
  "PARPANANGADI": [
    11.2833,
    75.7833
  ],
  "PARSA": [
    24.1333,
    72.7333
  ],
  "PARSA BAZAR": [
    21.9333,
    72.7333
  ],
  "PARSA KERWA": [
    22.2833,
    88.7833
  ],
  "PARSA KHERA": [
    26.9833,
    81.9833
  ],
  "PARSA TIWARI": [
    20.3333,
    75.3333
  ],
  "PARSABAD": [
    30.7833,
    86.9833
  ],
  "PARSAUNI": [
    29.7333,
    78.7333
  ],
  "PARSENDI": [
    22.5333,
    88.7333
  ],
  "PARSIPUR": [
    22.3333,
    82.3333
  ],
  "PARSNEU": [
    19.8833,
    79.0667
  ],
  "PARSODA": [
    20.9333,
    74.2333
  ],
  "PARSOLI": [
    23.4442,
    72.4442
  ],
  "PARTABPURA": [
    20.9333,
    74.2333
  ],
  "PARTAPGARH J": [
    25.8833,
    82.2833
  ],
  "PARTAPUR": [
    23.321,
    72.789
  ],
  "PARTHIPADU BUS STAND": [
    16.3333,
    80.4667
  ],
  "PARTUR": [
    19.2833,
    76.2833
  ],
  "PARVATIPURAM": [
    18.2833,
    81.2833
  ],
  "PARVATSAR CI": [
    25.2333,
    74.2333
  ],
  "PARVEZPUR": [
    26.456,
    82.234
  ],
  "PARWAKHURD H": [
    24.7833,
    76.2833
  ],
  "PASALAPUDI": [
    13.6333,
    78.6333
  ],
  "PASIVEDALA H": [
    24.901,
    90.123
  ],
  "PASRAHA": [
    23.2833,
    84.2833
  ],
  "PASUPATIKOVI": [
    23.2833,
    72.2833
  ],
  "PASUR": [
    27.7833,
    77.7833
  ],
  "PATA": [
    25.9333,
    85.2833
  ],
  "PATAKOTTACHE": [
    16.4444,
    76.3333
  ],
  "PATAL PANI": [
    22.2833,
    72.2833
  ],
  "PATAM": [
    22.3333,
    72.3333
  ],
  "PATAN": [
    23.85,
    72.1167
  ],
  "PATAPATNAM": [
    14.7833,
    79.9667
  ],
  "PATARA": [
    10.7833,
    60.7833
  ],
  "PATAS": [
    22.4444,
    83.4444
  ],
  "PATASAHI": [
    25.7833,
    77.7833
  ],
  "PATAUDI ROAD": [
    28.555,
    77.666
  ],
  "PATCHUR": [
    21.4444,
    81.4444
  ],
  "PATEL HALT": [
    23.7833,
    72.7833
  ],
  "PATEL NAGAR": [
    28.6353,
    77.2197
  ],
  "PATERHI": [
    25.7833,
    83.7833
  ],
  "PATHAKPUR": [
    26.8553,
    80.9333
  ],
  "PATHANAMTHITTA BUS STAND": [
    9.2833,
    76.6833
  ],
  "PATHANAPURAM BUS STAND": [
    9.0333,
    76.7333
  ],
  "PATHANKOT BUS STAND": [
    32.2833,
    75.7833
  ],
  "PATHANKOT CA": [
    32.3333,
    75.7833
  ],
  "PATHANKOT JN": [
    32.4447,
    75.4447
  ],
  "PATHARDIH JN": [
    24.7333,
    86.2333
  ],
  "PATHARIA": [
    22.2833,
    88.2833
  ],
  "PATHARKANDI": [
    26.7833,
    91.7833
  ],
  "PATHARKHOLA": [
    20.9559,
    75.4443
  ],
  "PATHAULI": [
    22.7833,
    72.2833
  ],
  "PATHRAD HALT": [
    23.2833,
    72.7833
  ],
  "PATHRALA": [
    28.6553,
    77.1119
  ],
  "PATHRI": [
    20.2833,
    75.2833
  ],
  "PATHSHALA": [
    20.55,
    78.9667
  ],
  "PATIA HALT": [
    20.2833,
    85.2833
  ],
  "PATIALA": [
    30.3833,
    76.3833
  ],
  "PATIALA CANT": [
    30.3833,
    76.5333
  ],
  "PATIALI": [
    30.2833,
    76.2833
  ],
  "PATILADAHA": [
    21.3667,
    78.3667
  ],
  "PATIPUKUR": [
    22.5833,
    88.3833
  ],
  "PATIYARA": [
    24.8333,
    72.7333
  ],
  "PATLI": [
    23.3667,
    85.3667
  ],
  "PATLIPUTRA": [
    25.633,
    85.133
  ],
  "PATNA AIRPORT": [
    25.633,
    85.133
  ],
  "PATNA BUS STAND": [
    25.5833,
    85.2333
  ],
  "PATNA GHAT": [
    25.6167,
    85.1333
  ],
  "PATNA JN.": [
    25.61,
    85.13
  ],
  "PATNA SAHEB": [
    25.6333,
    85.1333
  ],
  "PATOHAN": [
    22.4447,
    73.4447
  ],
  "PATRANGA": [
    22.9333,
    72.6333
  ],
  "PATRASAYER P": [
    16.7833,
    80.7833
  ],
  "PATRATU": [
    23.3333,
    85.3333
  ],
  "PATTABIRAM E": [
    13.6667,
    79.7333
  ],
  "PATTABIRAM W": [
    13.2833,
    80.2833
  ],
  "PATTAMBI": [
    10.7833,
    76.65
  ],
  "PATTAN": [
    34.4444,
    74.4444
  ],
  "PATTARAVAKKA": [
    12.4447,
    75.4447
  ],
  "PATTI": [
    16.7333,
    74.3667
  ],
  "PATTI RAJPUR": [
    20.9333,
    74.2333
  ],
  "PATTIKKAD HA": [
    10.2333,
    76.4667
  ],
  "PATTUKOTTAI BUS STAND": [
    10.2833,
    79.7833
  ],
  "PATULI": [
    23.7833,
    86.7833
  ],
  "PATUR BUS STAND": [
    19.7833,
    75.7833
  ],
  "PATUWAS MEHR": [
    26.45,
    79.05
  ],
  "PATWARA": [
    16.2833,
    77.2833
  ],
  "PAUTA (HALT)": [
    28.1234,
    75.6678
  ],
  "PAUWARA  HAL": [
    24.3667,
    91.4667
  ],
  "PAVI": [
    16.3333,
    80.7333
  ],
  "PAVITHIRAM BUS STAND": [
    13.3333,
    79.2333
  ],
  "PAVURCHATRAM": [
    10.7333,
    79.7333
  ],
  "PAWAI BROHMA": [
    16.2833,
    76.2833
  ],
  "PAWAPURI ROA": [
    23.789,
    86.2234
  ],
  "PAYANGADI": [
    11.7833,
    75.7833
  ],
  "PAYLI": [
    24.9333,
    76.3667
  ],
  "PAYRA DANGA": [
    21.7333,
    71.2333
  ],
  "PAYYANUR": [
    12.3333,
    75.2833
  ],
  "PAYYANUR BUS STAND": [
    12.2333,
    75.2333
  ],
  "PAYYOLI": [
    13.2833,
    75.2833
  ],
  "PEDAKAKANI H": [
    17.9667,
    82.9667
  ],
  "PEDANA": [
    24.9333,
    91.9667
  ],
  "PEDANANDIPADU BUS STAND": [
    16.7833,
    80.7833
  ],
  "PEDAPARIYA": [
    21.9333,
    72.7333
  ],
  "PEDDA AVUTAP": [
    26.9667,
    92.7667
  ],
  "PEDDA BRAHMA": [
    16.7833,
    80.2333
  ],
  "PEDDADINNE H": [
    16.2833,
    76.2833
  ],
  "PEDDAKURA PA": [
    16.2833,
    80.2833
  ],
  "PEDDAMPET": [
    15.111,
    81.111
  ],
  "PEDDANAYAKKA": [
    15.2833,
    76.7833
  ],
  "PEDDAPALLI": [
    18.4333,
    79.3667
  ],
  "PEDDAPURAM BUS STAND": [
    16.7333,
    81.9667
  ],
  "PEDDASANA": [
    16.3333,
    80.7833
  ],
  "PEDDAVADLAPU": [
    18.3333,
    83.8333
  ],
  "PEEPLEE - KA": [
    16.2833,
    76.2833
  ],
  "PEHOWA ROAD": [
    29.7833,
    76.2833
  ],
  "PEMBARTI": [
    16.7333,
    81.3667
  ],
  "PEN": [
    10.2833,
    76.2833
  ],
  "PENCHARTHAL": [
    21.4443,
    72.4443
  ],
  "PENDEKALLU": [
    14.3333,
    75.2333
  ],
  "PENDLIMARRI": [
    14.2833,
    78.2833
  ],
  "PENDRA ROAD": [
    16.2333,
    74.2333
  ],
  "PENDURTI": [
    16.2833,
    76.2833
  ],
  "PENGANGA": [
    20.9333,
    74.2333
  ],
  "PENNADA AGRA": [
    26.2333,
    79.2333
  ],
  "PENNADAM": [
    8.7833,
    77.2333
  ],
  "PENU KONDA": [
    18.2833,
    83.2833
  ],
  "PENUMARRU HA": [
    16.6333,
    81.6333
  ],
  "PEOKOL  HALT": [
    26.1333,
    91.9667
  ],
  "PEPPEGANJ": [
    25.2833,
    85.2833
  ],
  "PERALAM JN.": [
    8.7833,
    76.9833
  ],
  "PERAMBALUR BUS STAND": [
    11.1333,
    78.7333
  ],
  "PERAMBUR": [
    31.111,
    97.111
  ],
  "PERANI": [
    26.2833,
    88.2833
  ],
  "PERASHSHANNU": [
    10.0333,
    76.7833
  ],
  "PERAVALI BUS STAND": [
    14.7833,
    75.2833
  ],
  "PERDOOR BUS STAND": [
    13.7833,
    74.7833
  ],
  "PERECHERLA": [
    16.7833,
    80.2833
  ],
  "PERECHERLA BUS STAND": [
    16.7833,
    80.1667
  ],
  "PERGAON": [
    20.2833,
    75.2333
  ],
  "PERINAD": [
    9.7833,
    76.7833
  ],
  "PERINTHALMANNA BUS STAND": [
    11.0667,
    76.0667
  ],
  "PERIYAKULAM BUS STAND": [
    10.2833,
    77.7833
  ],
  "PERIYANAGATH": [
    10.7833,
    76.9833
  ],
  "PERNEM": [
    26.111,
    92.111
  ],
  "PERUGAMANI": [
    26.2833,
    88.2833
  ],
  "PERUMANALLUR BUS STAND": [
    10.7833,
    77.7833
  ],
  "PERUMBAVOOR BUS STAND": [
    10.0,
    76.5
  ],
  "PERUNDURAI": [
    8.9333,
    77.7333
  ],
  "PERUNDURAI BUS STAND": [
    11.0833,
    77.7333
  ],
  "PERUNGUZHI": [
    10.7833,
    78.7833
  ],
  "PERURU BUS STAND": [
    14.2333,
    75.2333
  ],
  "PETLAD JN.": [
    22.5333,
    73.6333
  ],
  "PETRAPOLE": [
    25.2833,
    88.1333
  ],
  "PETTAI": [
    16.7333,
    81.6333
  ],
  "PETTAIVAYTAL": [
    10.3667,
    77.3667
  ],
  "PEYANAPALLI": [
    18.3333,
    79.3333
  ],
  "PHAGWARA JN.": [
    31.1333,
    75.2333
  ],
  "PHAKHOAGARM": [
    26.7333,
    92.7333
  ],
  "PHALODI": [
    26.7333,
    74.2333
  ],
  "PHANDA": [
    27.7833,
    77.7833
  ],
  "PHAPHAMAU JN": [
    25.7333,
    81.3833
  ],
  "PHAPHUND": [
    26.2833,
    81.7833
  ],
  "PHARIHA": [
    17.4447,
    81.9333
  ],
  "PHEPHNA JN.": [
    23.1333,
    74.2333
  ],
  "PHESAR": [
    16.2833,
    76.7833
  ],
  "PHIDING": [
    24.3667,
    91.4667
  ],
  "PHILLAUR JN.": [
    31.9333,
    76.6333
  ],
  "PHIRANGIPURA": [
    24.4567,
    74.0012
  ],
  "PHULAD": [
    21.7833,
    70.9833
  ],
  "PHULAGURI": [
    24.2833,
    92.7833
  ],
  "PHULERA JN.": [
    27.2833,
    75.2833
  ],
  "PHULIA": [
    24.2833,
    88.2833
  ],
  "PHULPUR": [
    25.7333,
    81.2333
  ],
  "PHULWARI SHA": [
    25.7833,
    85.2833
  ],
  "PHULWARIA": [
    25.3333,
    81.3333
  ],
  "PHULWARTANR": [
    21.2363,
    81.4591
  ],
  "PHURSUNGI": [
    23.012,
    73.456
  ],
  "PHUSRO": [
    25.633,
    85.133
  ],
  "PIALI": [
    23.3333,
    72.3333
  ],
  "PIARDOBA": [
    17.4667,
    78.3667
  ],
  "PICHCHANDAR": [
    23.2833,
    75.2833
  ],
  "PICHKURIRDHA": [
    21.3667,
    72.3667
  ],
  "PIDUGURALA BUS STAND": [
    15.7833,
    80.7833
  ],
  "PIDUGURALLA": [
    16.2833,
    80.2833
  ],
  "PILAMEDU": [
    10.7833,
    78.7833
  ],
  "PILERU": [
    17.2833,
    76.2833
  ],
  "PILERU BUS STAND": [
    14.7833,
    79.7833
  ],
  "PILI BANGAN": [
    25.4333,
    78.5833
  ],
  "PILIBHIT JN.": [
    28.3333,
    80.0667
  ],
  "PILIGHAT": [
    24.8333,
    72.7333
  ],
  "PILKHANI": [
    26.8553,
    77.4443
  ],
  "PILKHUA": [
    26.1333,
    91.9667
  ],
  "PILODA": [
    23.2833,
    74.7833
  ],
  "PILOL": [
    23.7833,
    72.7833
  ],
  "PILU KHERA": [
    26.7833,
    80.7833
  ],
  "PIMPALKHUTI": [
    26.2833,
    91.2833
  ],
  "PIMPAR KHED": [
    20.9559,
    75.4443
  ],
  "PIMPLA CHAUR": [
    23.5333,
    77.5333
  ],
  "PIMPRI": [
    18.5333,
    73.7833
  ],
  "PINAGORIA": [
    10.0667,
    76.4667
  ],
  "PINDARSI HAL": [
    21.2333,
    79.9667
  ],
  "PINDIAL": [
    13.111,
    79.111
  ],
  "PINDKEPAR HA": [
    28.4442,
    77.1119
  ],
  "PINDRA ROAD": [
    25.9333,
    82.9333
  ],
  "PINDRAI": [
    22.9553,
    75.8553
  ],
  "PINGLESHWAR": [
    22.2833,
    74.2833
  ],
  "PINGLI": [
    19.45,
    75.3
  ],
  "PINGORA": [
    24.1333,
    72.7333
  ],
  "PIPALSANA": [
    22.6553,
    88.3947
  ],
  "PIPALWALI CH": [
    26.8553,
    77.4443
  ],
  "PIPAR CITY": [
    25.4447,
    73.4447
  ],
  "PIPAR ROAD J": [
    21.7833,
    78.7833
  ],
  "PIPARIYA": [
    22.4447,
    78.4447
  ],
  "PIPARIYAKELA": [
    25.7333,
    74.2833
  ],
  "PIPARPUR": [
    25.7833,
    86.7833
  ],
  "PIPARSAND": [
    24.4447,
    87.4447
  ],
  "PIPLAJ": [
    23.7833,
    72.45
  ],
  "PIPLEE": [
    24.6333,
    82.2333
  ],
  "PIPLI": [
    21.2333,
    86.2333
  ],
  "PIPLI PAKHI": [
    22.9553,
    75.8553
  ],
  "PIPLIA": [
    26.2833,
    88.2833
  ],
  "PIPLIYA ROAD": [
    24.7833,
    76.7833
  ],
  "PIPLO ROAD": [
    21.9833,
    82.9833
  ],
  "PIPLOD ROAD": [
    21.4444,
    72.4444
  ],
  "PIPLODA BAGL": [
    21.4447,
    85.4447
  ],
  "PIPOLOD": [
    20.0333,
    74.6333
  ],
  "PIPRA": [
    25.2833,
    86.2833
  ],
  "PIPRADIH": [
    17.3667,
    78.0667
  ],
  "PIPRAHAN": [
    22.7833,
    72.2833
  ],
  "PIPRAICH": [
    26.456,
    90.321
  ],
  "PIPRAIGAON": [
    24.1333,
    72.7333
  ],
  "PIPRALA": [
    24.9333,
    72.2333
  ],
  "PIPRIDIH": [
    24.7833,
    85.7833
  ],
  "PIPRITHAN": [
    24.9667,
    85.4667
  ],
  "PIR UMROD": [
    24.2833,
    92.3667
  ],
  "PIRAVAM ROAD": [
    10.0667,
    76.7333
  ],
  "PIRJHALAR": [
    20.2833,
    75.2333
  ],
  "PIRO": [
    24.2833,
    83.2833
  ],
  "PIRPAINTI": [
    25.5333,
    83.2333
  ],
  "PIRTALA": [
    21.4447,
    72.9833
  ],
  "PIRTHALA LAL": [
    23.7833,
    88.4833
  ],
  "PIRTHIGANJ": [
    21.4447,
    85.4447
  ],
  "PIRUMADARA (": [
    14.2833,
    75.2833
  ],
  "PIRWA": [
    21.7833,
    86.0833
  ],
  "PISKA FS": [
    22.3833,
    72.9833
  ],
  "PITAMBARPUR": [
    28.6333,
    77.1333
  ],
  "PITHAMPUR BUS STAND": [
    22.7333,
    75.7333
  ],
  "PITHAPURAM": [
    17.0833,
    81.9833
  ],
  "PIYALA BLOCK": [
    26.1333,
    81.3667
  ],
  "PJP ROAD HAL": [
    20.9559,
    75.4443
  ],
  "PLASSEY": [
    23.7833,
    88.2833
  ],
  "POCHARAM HAL": [
    17.2333,
    78.7333
  ],
  "PODANUR JN.": [
    11.0667,
    76.9833
  ],
  "POKARAN": [
    25.6333,
    69.6333
  ],
  "POKHARNI NAR": [
    21.2333,
    75.2333
  ],
  "POKHRAYAN": [
    20.9559,
    75.4443
  ],
  "POKLA": [
    23.7833,
    86.2833
  ],
  "POLAPATTHAR": [
    24.3333,
    92.3333
  ],
  "POLIREDDIPAL": [
    17.3667,
    78.0667
  ],
  "POLLACHI": [
    10.7833,
    76.9833
  ],
  "POLLACHI BUS STAND": [
    10.7333,
    76.9833
  ],
  "POLUR": [
    13.123,
    79.456
  ],
  "PONAMARAVATHI BUS STAND": [
    15.9333,
    79.9333
  ],
  "PONDICHERRY": [
    11.9333,
    79.8333
  ],
  "PONDICHERRY BUS STAND": [
    11.9274,
    79.8314
  ],
  "PONDUGULA": [
    14.2833,
    75.2833
  ],
  "PONDURU": [
    23.0833,
    72.7833
  ],
  "PONKUNNAM BUS STAND": [
    9.4447,
    76.4447
  ],
  "PONMALAI (GO": [
    11.1333,
    76.3667
  ],
  "PONNERI": [
    13.3333,
    80.3333
  ],
  "PONNURU BUS STAND": [
    15.9667,
    79.2333
  ],
  "PONPADI": [
    12.2833,
    76.2833
  ],
  "POODOOR": [
    10.9333,
    76.2333
  ],
  "POONAMALLE BUS STAND": [
    13.0667,
    80.0667
  ],
  "POPHLAJ": [
    20.2833,
    75.2833
  ],
  "PORA": [
    34.1333,
    74.7333
  ],
  "PORA BAZAR": [
    23.4443,
    88.4443
  ],
  "PORADANGA": [
    22.4447,
    88.4447
  ],
  "PORBANDAR": [
    21.6333,
    69.6333
  ],
  "PORBANDAR BUS STAND": [
    21.6333,
    69.6333
  ],
  "PORJANPUR": [
    16.7833,
    81.2833
  ],
  "PORT BLAIR AIRPORT": [
    11.6667,
    92.7333
  ],
  "POSOITA": [
    21.9667,
    79.9667
  ],
  "POTHAHI": [
    21.5333,
    74.7333
  ],
  "POTHIA": [
    22.4444,
    88.4444
  ],
  "POTKAPALLI": [
    15.7833,
    76.7833
  ],
  "POTLAPADU": [
    14.1333,
    78.0667
  ],
  "POTUL": [
    23.1333,
    88.7333
  ],
  "POWAR KHEDA": [
    18.1117,
    74.1117
  ],
  "POWERPET": [
    17.2333,
    78.2333
  ],
  "PRACHI ROAD": [
    21.1333,
    72.7333
  ],
  "PRADHAN KHUN": [
    24.4447,
    72.4447
  ],
  "PRAGATI MAID": [
    22.5833,
    75.7833
  ],
  "PRAGPAR BUS STAND": [
    23.7833,
    86.7833
  ],
  "PRANPUR ROAD": [
    25.7833,
    83.3667
  ],
  "PRANTIK": [
    26.7333,
    88.4667
  ],
  "PRASADPUR (H": [
    24.2833,
    85.7833
  ],
  "PRASANNAYANA": [
    14.7333,
    80.3833
  ],
  "PRATABPUR HA": [
    23.4443,
    88.4443
  ],
  "PRATAP BAGH": [
    26.9833,
    75.6333
  ],
  "PRATAP NAGAR": [
    18.4447,
    75.4447
  ],
  "PRATHIPADU BUS STAND": [
    16.6667,
    81.6667
  ],
  "PRAYAG JN.": [
    25.2167,
    82.6667
  ],
  "PREMPUR": [
    26.2833,
    88.2833
  ],
  "PRINCEP GHAT": [
    21.2667,
    75.7833
  ],
  "PRITAMNAGAR": [
    24.1333,
    92.7333
  ],
  "PRITHWIRAJPU": [
    26.7333,
    80.6333
  ],
  "PRODDATUR": [
    14.7833,
    78.7833
  ],
  "PRODDATUR BUS STAND": [
    15.4833,
    78.9833
  ],
  "PT RAM PRASA": [
    22.4447,
    88.4447
  ],
  "PUDI": [
    17.5333,
    82.7333
  ],
  "PUDUCHATIRAM": [
    13.0833,
    80.2833
  ],
  "PUDUCHATTI": [
    11.9843,
    79.6753
  ],
  "PUDUKAD": [
    10.2833,
    76.2833
  ],
  "PUDUKKOTTAI": [
    10.2539,
    78.8769
  ],
  "PUDUKKOTTAI BUS STAND": [
    10.2333,
    79.2333
  ],
  "PUDUNAGARAM": [
    18.4447,
    83.4447
  ],
  "PUGALUR": [
    11.2833,
    76.7833
  ],
  "PUKKIRAVARI": [
    11.7833,
    79.7833
  ],
  "PULGAON BUS STAND": [
    22.0,
    79.111
  ],
  "PULGAON JN.": [
    21.1333,
    78.9333
  ],
  "PULICHERLA": [
    17.2833,
    78.7833
  ],
  "PULIYAMANGAL": [
    17.5333,
    82.7333
  ],
  "PULIYAMPATTI BUS STAND": [
    10.7833,
    77.2833
  ],
  "PULIYANGUDI BUS STAND": [
    8.7833,
    77.3833
  ],
  "PULLA": [
    21.4442,
    85.4442
  ],
  "PULLA BUS STAND": [
    14.2333,
    75.2333
  ],
  "PULLAMBADI": [
    16.9833,
    73.2833
  ],
  "PULLAMPET": [
    14.4,
    79.3667
  ],
  "PULLAMPET BUS STAND": [
    18.0833,
    79.2333
  ],
  "PUMPWELL (MANGALORE) BUS STAND": [
    12.7333,
    74.8333
  ],
  "PUMPWELL BUS STAND": [
    13.9333,
    74.7333
  ],
  "PUNAICHAK HA": [
    17.4442,
    76.4442
  ],
  "PUNALUR": [
    9.0167,
    76.9333
  ],
  "PUNARAKH": [
    24.8333,
    81.7833
  ],
  "PUNCH PIPLIA": [
    23.1333,
    74.2333
  ],
  "PUNDAG": [
    23.6167,
    85.3167
  ],
  "PUNDI": [
    21.1333,
    74.2333
  ],
  "PUNDIBARI": [
    26.0667,
    88.3667
  ],
  "PUNDOOAH": [
    27.7833,
    83.9833
  ],
  "PUNE AIRPORT": [
    18.5833,
    73.9833
  ],
  "PUNE BUS STAND": [
    18.5233,
    73.8833
  ],
  "PUNE JN": [
    18.5289,
    73.8743
  ],
  "PUNE JN.": [
    18.5167,
    73.9167
  ],
  "PUNGANUR BUS STAND": [
    13.5333,
    78.3833
  ],
  "PUNGGUDI": [
    8.7833,
    77.2833
  ],
  "PUNIYAVANT": [
    26.4447,
    91.1113
  ],
  "PUNKUNNAM": [
    10.0667,
    76.4667
  ],
  "PUNNAPRA": [
    10.0667,
    76.3667
  ],
  "PUNPUN": [
    24.7333,
    85.2333
  ],
  "PUNPUN GHAT": [
    23.7833,
    85.7833
  ],
  "PUNSIA H": [
    24.3333,
    92.3333
  ],
  "PUNTAMBA": [
    20.0333,
    76.6333
  ],
  "PUNTHOTTAM": [
    8.9553,
    77.1114
  ],
  "PURAINI": [
    25.7833,
    86.7833
  ],
  "PURANDARPUR": [
    25.2333,
    81.2333
  ],
  "PURANIGUDAM": [
    23.4442,
    74.4442
  ],
  "PURANPUR": [
    28.3333,
    79.3333
  ],
  "PURBA STHALI": [
    19.1333,
    76.7833
  ],
  "PURI": [
    19.8467,
    85.8214
  ],
  "PURI BUS STAND": [
    19.8467,
    85.8314
  ],
  "PURNA  JN.": [
    21.2333,
    78.3667
  ],
  "PURNEA COURT": [
    25.7833,
    87.7833
  ],
  "PURNEA JN.": [
    25.2333,
    87.2333
  ],
  "PURNIA BUS STAND": [
    25.456,
    87.234
  ],
  "PURULIA JN.": [
    23.3833,
    86.3833
  ],
  "PURWA KHERA": [
    29.0667,
    78.0667
  ],
  "PUSAD BUS STAND": [
    19.3333,
    77.3333
  ],
  "PUSAULI": [
    25.7833,
    78.2333
  ],
  "PUSHKAR BUS STAND": [
    26.4333,
    74.6333
  ],
  "PUSHKAR TERM": [
    26.4333,
    74.4333
  ],
  "PUSHPATTUR": [
    11.3333,
    78.6667
  ],
  "PUSLA": [
    16.3833,
    80.7333
  ],
  "PUTALAPATTU": [
    11.111,
    76.111
  ],
  "PUTHUCHERY BUS STAND": [
    11.9333,
    79.8167
  ],
  "PUTLACHERUVU": [
    14.3833,
    79.3833
  ],
  "PUTTARRA": [
    21.4447,
    85.4443
  ],
  "PUTTLUR": [
    13.3333,
    74.7333
  ],
  "PUTTUR BUS STAND": [
    12.7833,
    75.2833
  ],
  "PUTUR": [
    17.4442,
    78.4442
  ],
  "PUVANUR": [
    8.7833,
    77.2833
  ],
  "PVELUR BUS STAND": [
    11.6333,
    78.6333
  ],
  "QADIAN": [
    24.1333,
    72.7333
  ],
  "QASIMPUR KHE": [
    23.123,
    88.456
  ],
  "QUAZIGUND": [
    34.2833,
    74.7833
  ],
  "QUILANDI": [
    11.6333,
    78.6333
  ],
  "QUILON": [
    8.7833,
    76.6667
  ],
  "QUTABPUR": [
    21.444,
    78.444
  ],
  "R BLOCK HALT": [
    28.3833,
    77.3833
  ],
  "RABAKAVI BUS STAND": [
    16.7833,
    75.2333
  ],
  "RABHRA HAALT": [
    20.7833,
    83.2833
  ],
  "RACHAGUNNERI": [
    13.5833,
    79.0667
  ],
  "RADHA BALAMP": [
    24.1333,
    92.3667
  ],
  "RADHA KISHOR": [
    21.3833,
    79.3833
  ],
  "RADHAGAON": [
    23.1333,
    88.7333
  ],
  "RADHAMOHANPU": [
    18.456,
    82.678
  ],
  "RADHANPUR": [
    23.1333,
    72.3667
  ],
  "RADHIKAPUR": [
    24.8333,
    82.6333
  ],
  "RADHOGARH": [
    24.4442,
    81.4442
  ],
  "RAE BARELI J": [
    26.2833,
    81.2333
  ],
  "RAFALESHWAR": [
    24.7833,
    74.7833
  ],
  "RAFIGANJ": [
    24.1333,
    88.2333
  ],
  "RAFINAGAR F": [
    22.3833,
    83.3833
  ],
  "RAGAUL": [
    26.1333,
    91.9667
  ],
  "RAGHAVAPURAM": [
    28.111,
    94.111
  ],
  "RAGHOULI": [
    20.7833,
    78.7833
  ],
  "RAGHUNATHBAR": [
    24.2833,
    85.2833
  ],
  "RAGHUNATHGAR": [
    23.5333,
    86.45
  ],
  "RAGHUNATHPAL": [
    21.4447,
    85.4443
  ],
  "RAGHUNATHPUR": [
    23.2333,
    86.7333
  ],
  "RAGHURAJ SIN": [
    24.7833,
    72.7833
  ],
  "RAHA": [
    22.8901,
    92.5678
  ],
  "RAHAMA": [
    24.2333,
    92.2333
  ],
  "RAHATWAS": [
    23.2333,
    85.2333
  ],
  "RAHEN BATA": [
    9.7833,
    59.7833
  ],
  "RAHIMABAD": [
    23.789,
    89.012
  ],
  "RAHIMATPUR": [
    22.4447,
    86.4447
  ],
  "RAHMAT NAGAR": [
    23.1117,
    72.4443
  ],
  "RAHURI": [
    20.2833,
    75.7833
  ],
  "RAI MAIHATPU": [
    14.3333,
    76.6667
  ],
  "RAI SINGH NA": [
    24.4567,
    76.789
  ],
  "RAIBHA": [
    24.2333,
    82.2333
  ],
  "RAIBOJHA": [
    27.7833,
    77.7833
  ],
  "RAICHUR": [
    16.3333,
    77.3333
  ],
  "RAICHUR BUS STAND": [
    16.2667,
    77.3667
  ],
  "RAIGANJ": [
    26.3333,
    88.3333
  ],
  "RAIGARH": [
    22.2833,
    81.2833
  ],
  "RAIGIR  HALT": [
    23.0333,
    88.6333
  ],
  "RAIGUNJ BUS STAND": [
    25.6333,
    88.1333
  ],
  "RAIKA BAGH P": [
    22.901,
    72.234
  ],
  "RAIL COACH F": [
    26.7833,
    79.7833
  ],
  "RAILA ROAD": [
    24.3667,
    72.3667
  ],
  "RAINAGAR PH": [
    26.2833,
    88.2833
  ],
  "RAIPUR AIRPORT": [
    21.2333,
    81.6833
  ],
  "RAIPUR BUS STAND": [
    21.2333,
    81.6333
  ],
  "RAIPUR HARYA": [
    21.7333,
    81.3667
  ],
  "RAIPUR JN.": [
    21.2333,
    81.6333
  ],
  "RAIPUR R-V B": [
    21.7833,
    81.2833
  ],
  "RAIRAKHOL": [
    27.3833,
    95.7833
  ],
  "RAIRANGPUR": [
    21.9333,
    85.6333
  ],
  "RAISI": [
    25.2333,
    85.2333
  ],
  "RAIWALA JN.": [
    24.4447,
    87.4447
  ],
  "RAJ-PARDI": [
    22.2833,
    84.2833
  ],
  "RAJA BHAT KH": [
    16.2833,
    76.2833
  ],
  "RAJA NAGARAM BUS STAND": [
    17.2333,
    78.2333
  ],
  "RAJA TALAB": [
    17.4442,
    78.4442
  ],
  "RAJA-KA-SAHA": [
    24.4442,
    81.4442
  ],
  "RAJA-KI-MAND": [
    26.9833,
    75.6333
  ],
  "RAJABERA": [
    23.2833,
    86.2833
  ],
  "RAJAGAMBIRAM": [
    22.4447,
    86.4447
  ],
  "RAJAGODA": [
    19.2333,
    75.7333
  ],
  "RAJAHMUNDRY": [
    16.9667,
    81.7833
  ],
  "RAJAHMUNDRY BUS STAND": [
    16.9333,
    81.7333
  ],
  "RAJALDESAR": [
    23.2333,
    75.2333
  ],
  "RAJALUKAH": [
    25.7833,
    86.7833
  ],
  "RAJAM BUS STAND": [
    18.7833,
    79.7833
  ],
  "RAJAMPETA BUS STAND": [
    14.7833,
    79.2333
  ],
  "RAJAN KUNTI": [
    24.3667,
    82.3667
  ],
  "RAJANAGARAM BUS STAND": [
    17.7833,
    81.7833
  ],
  "RAJAPALAYAM": [
    9.7833,
    77.9833
  ],
  "RAJAPALAYAM BUS STAND": [
    9.5333,
    77.65
  ],
  "RAJAPATTI": [
    26.5833,
    85.5333
  ],
  "RAJAPUR HALT": [
    26.7333,
    91.2333
  ],
  "RAJAPUR ROAD": [
    18.4333,
    79.3667
  ],
  "RAJATHGARH J": [
    21.2833,
    84.2833
  ],
  "RAJAWARI": [
    21.1933,
    77.0833
  ],
  "RAJBANDH": [
    23.3833,
    71.0833
  ],
  "RAJCHANDRAPU": [
    17.4442,
    76.4442
  ],
  "RAJENDRA PUL": [
    28.6439,
    77.2167
  ],
  "RAJENDRANAGA": [
    23.7833,
    86.2333
  ],
  "RAJEWADI": [
    17.5333,
    81.7333
  ],
  "RAJGANGPUR": [
    21.7333,
    84.3667
  ],
  "RAJGARH": [
    23.2333,
    77.2333
  ],
  "RAJGARH BUS STAND": [
    23.2833,
    76.2833
  ],
  "RAJGHAT NARO": [
    22.7833,
    91.9333
  ],
  "RAJGHAT PH": [
    14.7833,
    64.7833
  ],
  "RAJGIR": [
    25.0167,
    85.4167
  ],
  "RAJGRAM": [
    23.2333,
    86.2333
  ],
  "RAJHAURA": [
    24.9667,
    84.65
  ],
  "RAJIM": [
    21.2333,
    82.2333
  ],
  "RAJIV NAGAR": [
    15.7833,
    76.7833
  ],
  "RAJIYASAR": [
    23.2333,
    87.2333
  ],
  "RAJKHARSAWAN": [
    24.3833,
    83.3833
  ],
  "RAJKIAWAS": [
    26.7833,
    75.3667
  ],
  "RAJKOT": [
    21.2833,
    70.7833
  ],
  "RAJKOT BUS STAND": [
    22.3,
    70.8
  ],
  "RAJLU GARHI": [
    28.789,
    77.456
  ],
  "RAJMAHAL": [
    24.4447,
    85.4447
  ],
  "RAJMALPUR RO": [
    24.3667,
    82.3667
  ],
  "RAJMANE": [
    12.7833,
    77.7833
  ],
  "RAJNAGAR": [
    24.2833,
    72.2833
  ],
  "RAJNAGAR BUS STAND": [
    18.4333,
    79.3667
  ],
  "RAJNAGAR K H": [
    20.3833,
    78.9833
  ],
  "RAJNANDGAON": [
    21.2333,
    81.2333
  ],
  "RAJNANDGAON BUS STAND": [
    21.2447,
    81.2447
  ],
  "RAJOLI": [
    24.7833,
    72.7833
  ],
  "RAJOSI": [
    25.7833,
    74.2833
  ],
  "RAJPIPLA": [
    23.4442,
    72.4442
  ],
  "RAJPURA JN.": [
    30.3333,
    76.3333
  ],
  "RAJSUNAKHALA": [
    18.3333,
    76.3333
  ],
  "RAJULA BUS STAND": [
    21.2833,
    70.7833
  ],
  "RAJULA CITY": [
    21.2333,
    71.2333
  ],
  "RAJULA ROAD": [
    21.7333,
    71.2333
  ],
  "RAKHA MINES": [
    23.3333,
    85.2333
  ],
  "RAKHI": [
    25.2833,
    85.2833
  ],
  "RAKHITPUR": [
    23.4443,
    88.4443
  ],
  "RAM CHAURA R": [
    22.3333,
    82.3333
  ],
  "RAM DAYALU N": [
    26.2833,
    81.2833
  ],
  "RAMA CHANDRA": [
    17.7833,
    73.7833
  ],
  "RAMACHANDRAP": [
    14.7833,
    80.2833
  ],
  "RAMAGIRI": [
    15.2833,
    76.2833
  ],
  "RAMAIPUR (HA": [
    16.2833,
    76.2833
  ],
  "RAMAKISTA PU": [
    17.3667,
    81.9667
  ],
  "RAMAN": [
    23.3333,
    74.3333
  ],
  "RAMANAGARAM": [
    12.7333,
    77.2333
  ],
  "RAMANATHAPUR": [
    23.7833,
    86.2833
  ],
  "RAMANNAPET": [
    17.4447,
    79.4447
  ],
  "RAMANUJAMPAL": [
    24.8333,
    72.7333
  ],
  "RAMAPURAM": [
    16.2833,
    75.2833
  ],
  "RAMARAJUPALL": [
    16.2333,
    80.7333
  ],
  "RAMAVARAPPAD": [
    23.7833,
    86.2833
  ],
  "RAMBHA": [
    22.4447,
    74.4447
  ],
  "RAMBHADDARPU": [
    23.4442,
    72.4442
  ],
  "RAMCHANDRAPURAM BUS STAND": [
    24.1333,
    92.3667
  ],
  "RAMCHAURA HA": [
    22.9553,
    75.8553
  ],
  "RAMDAS": [
    21.2333,
    79.9667
  ],
  "RAMDEVRA": [
    27.2833,
    72.9167
  ],
  "RAMDURG BUS STAND": [
    23.9833,
    82.2333
  ],
  "RAMESHWAR NA": [
    26.2833,
    82.2833
  ],
  "RAMESWARAM": [
    9.2833,
    79.2833
  ],
  "RAMESWARAM BUS STAND": [
    9.2833,
    79.7833
  ],
  "RAMGANGA": [
    25.3333,
    83.3333
  ],
  "RAMGANJ": [
    25.7833,
    73.7833
  ],
  "RAMGANJ MAND": [
    24.7833,
    93.7833
  ],
  "RAMGARH": [
    23.7833,
    85.2833
  ],
  "RAMGARH BUS STAND": [
    26.4447,
    85.4443
  ],
  "RAMGARH CANT": [
    23.8333,
    86.1667
  ],
  "RAMGARH SHEK": [
    23.7833,
    86.2833
  ],
  "RAMGARHWA F": [
    24.4447,
    86.4447
  ],
  "RAMGHAT  HAL": [
    26.7833,
    80.2333
  ],
  "RAMGOVINDSIN": [
    22.1333,
    72.2333
  ],
  "RAMGUNDAM": [
    19.1333,
    79.3667
  ],
  "RAMKANALI JN": [
    23.4447,
    83.4447
  ],
  "RAMKOLA": [
    16.7333,
    81.6333
  ],
  "RAMKOT": [
    24.3667,
    82.3667
  ],
  "RAMNA": [
    22.1333,
    77.7333
  ],
  "RAMNAD BUS STAND": [
    9.6333,
    78.6333
  ],
  "RAMNAGAR": [
    26.333,
    83.083
  ],
  "RAMNAGAR (BE": [
    26.7833,
    77.7833
  ],
  "RAMNAGAR(J-K": [
    34.3667,
    74.3667
  ],
  "RAMNAGAR(J-K)": [
    32.9833,
    74.95
  ],
  "RAMNATHPUR": [
    26.4447,
    91.1113
  ],
  "RAMPAHARI": [
    21.4444,
    81.4444
  ],
  "RAMPAR BUS STAND": [
    22.5333,
    87.7333
  ],
  "RAMPARDA": [
    16.9667,
    80.9667
  ],
  "RAMPUR": [
    28.8167,
    79.0167
  ],
  "RAMPUR  HALT": [
    25.2333,
    88.2333
  ],
  "RAMPUR BAZAR": [
    26.2833,
    79.2833
  ],
  "RAMPUR BUS STAND": [
    28.9667,
    79.4333
  ],
  "RAMPUR DUMRA": [
    25.1333,
    85.9667
  ],
  "RAMPUR HAT": [
    24.2833,
    88.2833
  ],
  "RAMPUR MANIH": [
    25.2833,
    88.2833
  ],
  "RAMPURA": [
    25.7833,
    76.2833
  ],
  "RAMPURA BERI": [
    28.1119,
    76.1119
  ],
  "RAMPURA PHUL": [
    25.7833,
    72.4833
  ],
  "RAMRAJATALA": [
    23.7833,
    88.2833
  ],
  "RAMSAGAR": [
    24.7833,
    92.7833
  ],
  "RAMSAN": [
    24.2833,
    72.7833
  ],
  "RAMSAR": [
    29.7833,
    76.3667
  ],
  "RAMSINGHPUR": [
    22.9333,
    88.3333
  ],
  "RAMTEK": [
    21.2333,
    79.2333
  ],
  "RAMVA": [
    15.9333,
    78.2833
  ],
  "RANA BORDI": [
    20.7333,
    72.8833
  ],
  "RANA PRATAP": [
    24.123,
    74.567
  ],
  "RANAGHAT JN.": [
    23.2333,
    88.2333
  ],
  "RANALA": [
    17.3333,
    76.3333
  ],
  "RANAVAV": [
    23.7833,
    72.7833
  ],
  "RANAYALA": [
    15.7833,
    76.7833
  ],
  "RANCHI": [
    23.3333,
    85.3167
  ],
  "RANCHI AIRPORT": [
    23.3333,
    85.2833
  ],
  "RANCHI BUS STAND": [
    23.3333,
    85.6333
  ],
  "RANCHI ROAD": [
    23.3667,
    85.3167
  ],
  "RANEBENNUR BUS STAND": [
    14.7833,
    75.2833
  ],
  "RANGALITING": [
    27.2333,
    95.35
  ],
  "RANGAMPETA BUS STAND": [
    14.7833,
    79.2833
  ],
  "RANGAPAHAR": [
    26.1333,
    93.7333
  ],
  "RANGAPANI": [
    23.7833,
    86.7833
  ],
  "RANGAPARA NO": [
    26.8167,
    92.6333
  ],
  "RANGAPHAR CR": [
    23.2833,
    72.7833
  ],
  "RANGAPURAM": [
    20.9833,
    78.9833
  ],
  "RANGAREDDIGU": [
    17.2833,
    78.2833
  ],
  "RANGIYA JN.": [
    26.2833,
    81.2833
  ],
  "RANGJULI": [
    23.4447,
    83.4447
  ],
  "RANGMAHAL": [
    24.9833,
    88.2333
  ],
  "RANGTONG": [
    26.7333,
    94.2333
  ],
  "RANI": [
    24.4447,
    87.4447
  ],
  "RANI GANJ": [
    26.4447,
    91.1113
  ],
  "RANIBENNUR": [
    14.7833,
    75.2833
  ],
  "RANIBENNUR BUS STAND": [
    14.7833,
    75.7833
  ],
  "RANIGAON": [
    26.2333,
    91.7
  ],
  "RANINAGAR JA": [
    23.7833,
    86.2833
  ],
  "RANIPATRA": [
    23.2833,
    72.7833
  ],
  "RANIPET BUS STAND": [
    12.0333,
    79.5833
  ],
  "RANIPUR ROAD": [
    25.7833,
    86.7833
  ],
  "RANITAL": [
    24.7833,
    92.7833
  ],
  "RANIWARA": [
    25.7833,
    75.7833
  ],
  "RANJAN GAON": [
    24.4442,
    81.4442
  ],
  "RANJANI": [
    22.9553,
    75.8553
  ],
  "RANNY BUS STAND": [
    24.7833,
    91.7833
  ],
  "RANOLI": [
    23.2833,
    72.7833
  ],
  "RANPUR": [
    23.7333,
    86.2333
  ],
  "RANPURA": [
    21.4447,
    72.9833
  ],
  "RANTEJ": [
    23.3333,
    85.2333
  ],
  "RANTHAMBHOR": [
    26.9333,
    75.2333
  ],
  "RANUJ": [
    23.3667,
    85.3667
  ],
  "RAOTI": [
    24.4667,
    73.7167
  ],
  "RAPARLA HALT": [
    24.1333,
    72.7333
  ],
  "RASAULI": [
    20.9333,
    72.9333
  ],
  "RASAYANI": [
    18.9333,
    73.2333
  ],
  "RASHIDPURA-K": [
    21.7833,
    70.9833
  ],
  "RASIPURAM": [
    22.777,
    79.888
  ],
  "RASIPURAM BUS STAND": [
    11.2833,
    78.2833
  ],
  "RASMARA": [
    17.4444,
    82.3333
  ],
  "RASRA": [
    25.7833,
    82.9833
  ],
  "RASUIYA": [
    21.555,
    78.555
  ],
  "RASULABAD": [
    23.1333,
    74.2333
  ],
  "RASULPUR": [
    23.3333,
    88.3333
  ],
  "RASULPUR GOG": [
    24.7333,
    88.2333
  ],
  "RATABARI": [
    24.9333,
    91.9667
  ],
  "RATAN SAHAR": [
    21.111,
    72.222
  ],
  "RATAN SARAI": [
    25.2833,
    83.2833
  ],
  "RATANAGARH J": [
    21.7833,
    76.2833
  ],
  "RATANGAON": [
    20.7833,
    75.2833
  ],
  "RATANGARH KA": [
    26.2833,
    76.2833
  ],
  "RATANPUR": [
    21.8333,
    82.2333
  ],
  "RATANPURA": [
    20.4447,
    84.4443
  ],
  "RATAR CHHATT": [
    24.1333,
    72.9667
  ],
  "RATHDHANA": [
    15.7833,
    76.7833
  ],
  "RATI-KA-NAGL": [
    26.7333,
    92.7333
  ],
  "RATIKHEDA": [
    21.0333,
    78.6333
  ],
  "RATLAM JN": [
    23.3833,
    75.0333
  ],
  "RATNAGIRI": [
    16.9833,
    73.2833
  ],
  "RATNAGIRI BUS STAND": [
    16.9833,
    73.2833
  ],
  "RATNAL": [
    12.7833,
    77.7833
  ],
  "RATONA": [
    13.123,
    79.456
  ],
  "RAU": [
    21.4447,
    70.4447
  ],
  "RAUTARA": [
    20.7833,
    85.7833
  ],
  "RAUZAGAON": [
    21.1333,
    78.9333
  ],
  "RAVALPALLI K": [
    16.7333,
    81.3667
  ],
  "RAVANASAMUDR": [
    14.3667,
    74.7333
  ],
  "RAVER": [
    21.9333,
    76.6333
  ],
  "RAVER BUS STAND": [
    20.9333,
    75.2333
  ],
  "RAVIKAMPADU": [
    17.2833,
    81.2833
  ],
  "RAVINDRAKHAN": [
    21.4447,
    82.2167
  ],
  "RAVLI": [
    16.9833,
    73.2833
  ],
  "RAVLI JN": [
    16.7833,
    80.7833
  ],
  "RAVTHA ROAD": [
    24.9333,
    91.9667
  ],
  "RAVULAPALEM BUS STAND": [
    16.6333,
    81.6333
  ],
  "RAWANJNA": [
    23.2833,
    72.2833
  ],
  "RAWATGANJ F": [
    26.7833,
    83.35
  ],
  "RAWATPUR": [
    26.2833,
    82.2833
  ],
  "RAXAUL JN.": [
    26.3333,
    87.3333
  ],
  "RAY": [
    21.4447,
    72.9833
  ],
  "RAYA": [
    20.0333,
    77.6333
  ],
  "RAYA DRUG": [
    16.7333,
    80.9333
  ],
  "RAYACHOTI BUS STAND": [
    14.7833,
    79.7833
  ],
  "RAYADURGA BUS STAND": [
    14.7333,
    76.3667
  ],
  "RAYAGADA JN.": [
    19.2833,
    84.2833
  ],
  "RAYAKA": [
    13.7833,
    75.0667
  ],
  "RAYAKOTTAI": [
    10.2833,
    77.2833
  ],
  "RAYALCHERUVU": [
    17.2833,
    78.7833
  ],
  "RAYANAPADU": [
    14.7333,
    79.7333
  ],
  "RAYARU": [
    14.5333,
    75.2333
  ],
  "RAYATPURA": [
    25.7833,
    77.7833
  ],
  "RAYBAG": [
    16.7833,
    76.3667
  ],
  "RAYSER JAGIR": [
    30.9333,
    76.2333
  ],
  "RAZAMPETA": [
    14.8333,
    79.2333
  ],
  "RAZOLE BUS STAND": [
    17.4447,
    78.4447
  ],
  "RECHNI ROAD": [
    21.2333,
    75.7833
  ],
  "REDDI GUDEM": [
    17.4447,
    77.4447
  ],
  "REDDIPALAIYA": [
    18.7333,
    83.7333
  ],
  "REDDIPALLI": [
    17.4447,
    77.4447
  ],
  "REGADIPALLI": [
    24.6333,
    88.5333
  ],
  "REGUPALEM": [
    15.1333,
    80.0667
  ],
  "REJINAGAR": [
    21.666,
    78.666
  ],
  "RELANGI": [
    24.7833,
    92.7833
  ],
  "RELIANCE (KHAVDI ) BUS STAND": [
    23.0333,
    72.7333
  ],
  "RELIANCE BUS STAND": [
    16.7833,
    76.7833
  ],
  "REMA": [
    21.1333,
    78.9333
  ],
  "REMOUNT ROAD": [
    12.9833,
    77.9833
  ],
  "REN": [
    29.6833,
    77.45
  ],
  "RENGALI": [
    23.1333,
    74.6333
  ],
  "RENIGUNTA JN": [
    13.6833,
    79.2833
  ],
  "RENTACHIN TA": [
    18.6333,
    82.6333
  ],
  "RENTIYA": [
    22.2833,
    72.2833
  ],
  "RENUKUT": [
    16.7333,
    81.6333
  ],
  "RENWAL": [
    23.6789,
    86.1123
  ],
  "REOTI": [
    26.2333,
    83.2333
  ],
  "REOTI BAHORA": [
    25.7833,
    81.9333
  ],
  "REPALLE": [
    16.7833,
    80.7833
  ],
  "RETANG": [
    27.7833,
    77.7833
  ],
  "RETHORAKALAN": [
    23.2833,
    88.2833
  ],
  "RETURU BUS STAND": [
    17.7167,
    83.2833
  ],
  "REVAS BUS STAND": [
    19.9833,
    75.3833
  ],
  "REVELGANJ GH": [
    24.7833,
    86.7833
  ],
  "REWA": [
    24.7833,
    81.7833
  ],
  "REWA BUS STAND": [
    24.7833,
    81.2833
  ],
  "REWARI JN.": [
    28.2833,
    76.2833
  ],
  "REWRAL": [
    26.3333,
    74.3333
  ],
  "RIBADA": [
    23.4442,
    86.4442
  ],
  "RICHHA ROAD": [
    25.2833,
    83.2833
  ],
  "RICHUGHUTA": [
    24.9833,
    76.9833
  ],
  "RIGA": [
    21.7833,
    82.7833
  ],
  "RINGUS JN.": [
    24.2333,
    73.2333
  ],
  "RISAMA": [
    22.7833,
    72.9833
  ],
  "RISHIKESH": [
    30.0667,
    78.3667
  ],
  "RISHIKESH BUS STAND": [
    30.0667,
    78.3833
  ],
  "RISHIKUND": [
    26.2833,
    88.7833
  ],
  "RISHRA": [
    22.7333,
    88.3833
  ],
  "RISIA": [
    27.0167,
    82.9667
  ],
  "RITHI": [
    24.7833,
    92.7833
  ],
  "ROBERTSGANJ": [
    25.7833,
    83.3667
  ],
  "ROBERTSON": [
    22.6333,
    88.3833
  ],
  "ROHA": [
    18.3833,
    73.0833
  ],
  "ROHAD NAGAR": [
    26.2833,
    85.7833
  ],
  "ROHALKHURD": [
    17.3333,
    76.3333
  ],
  "ROHANA KALAN": [
    28.2333,
    76.2333
  ],
  "ROHAT": [
    18.4333,
    79.3667
  ],
  "ROHIRA GHALL": [
    24.7833,
    72.7833
  ],
  "ROHTAK JN.": [
    28.8833,
    76.5833
  ],
  "ROMANA ALBEL": [
    12.3333,
    77.3333
  ],
  "ROMPALLE PH": [
    16.7333,
    81.3667
  ],
  "RON BUS STAND": [
    23.3333,
    78.3333
  ],
  "ROOMA": [
    26.6333,
    84.0833
  ],
  "ROOP NAGAR": [
    13.3333,
    79.2333
  ],
  "ROORKEE": [
    29.9333,
    78.3833
  ],
  "RORA": [
    23.1117,
    72.4443
  ],
  "RORANWALA": [
    30.7833,
    76.2833
  ],
  "ROSHAN MAU H": [
    26.333,
    83.083
  ],
  "ROSHANPUR": [
    26.444,
    91.555
  ],
  "ROTEGAON": [
    20.3333,
    75.3333
  ],
  "ROURKELA": [
    22.2539,
    84.8353
  ],
  "ROUTHPURAM H": [
    23.3833,
    75.7833
  ],
  "ROWRIAH": [
    26.7833,
    91.7833
  ],
  "ROWTA BAGAN": [
    26.4447,
    91.4447
  ],
  "ROYAPURAM": [
    13.0843,
    80.2753
  ],
  "ROZA JN": [
    28.2333,
    78.2333
  ],
  "RUDAIN": [
    22.5333,
    83.3667
  ],
  "RUDAULI": [
    25.7833,
    82.2333
  ],
  "RUDRAPUR CIT": [
    28.9667,
    79.4333
  ],
  "RUDRAPUR SID": [
    29.0333,
    79.0333
  ],
  "RUKADI": [
    20.7333,
    72.9833
  ],
  "RUKHI HALT": [
    20.7333,
    78.3667
  ],
  "RUKMAPUR": [
    24.4447,
    88.4447
  ],
  "RUKNI": [
    25.7833,
    77.7833
  ],
  "RUNDHI": [
    21.2333,
    84.9667
  ],
  "RUNIJA": [
    21.1333,
    74.2333
  ],
  "RUNKHERA": [
    18.444,
    78.555
  ],
  "RUNKUTA": [
    26.7333,
    91.2333
  ],
  "RUNNIASAIDPU": [
    24.4447,
    87.4447
  ],
  "RUPAHELI": [
    23.7833,
    86.7833
  ],
  "RUPAI": [
    26.7833,
    80.7833
  ],
  "RUPAIGAON": [
    26.3333,
    92.3333
  ],
  "RUPAMAU": [
    24.2833,
    85.2833
  ],
  "RUPAUND": [
    23.7833,
    74.7833
  ],
  "RUPBAS": [
    21.1333,
    72.7333
  ],
  "RUPNARAYANPU": [
    22.2833,
    73.0833
  ],
  "RUPRA ROAD": [
    25.7833,
    85.7833
  ],
  "RUPSA JN.": [
    22.2833,
    87.2833
  ],
  "RUPSIBARI": [
    26.4447,
    90.4447
  ],
  "RURA": [
    25.7833,
    78.2833
  ],
  "RUSERA GHAT": [
    22.345,
    72.901
  ],
  "RUTHIYAI JN": [
    24.3333,
    74.2333
  ],
  "SABALGARH": [
    20.7833,
    78.7833
  ],
  "SABARMATI": [
    23.0227,
    72.5714
  ],
  "SABARMATI JN": [
    23.7833,
    72.5833
  ],
  "SABDALPUR JN": [
    24.7833,
    81.7833
  ],
  "SABIRA": [
    24.6333,
    81.0667
  ],
  "SABLIROAD": [
    24.7333,
    81.3833
  ],
  "SABOUR": [
    23.7833,
    86.7833
  ],
  "SACHIN": [
    21.9333,
    72.7833
  ],
  "SACHIN BUS STAND": [
    20.9333,
    72.9333
  ],
  "SACHIWALAYA": [
    21.7833,
    74.7833
  ],
  "SADANAPURA": [
    16.3667,
    76.3667
  ],
  "SADAR BAZAR": [
    26.7333,
    80.2333
  ],
  "SADASHIBAPUR": [
    23.7333,
    88.6333
  ],
  "SADASHIVAPET": [
    17.6167,
    78.0667
  ],
  "SADAT": [
    8.5333,
    76.9333
  ],
  "SADDA SINGHW": [
    32.2333,
    75.6333
  ],
  "SADHOO GARH": [
    25.3833,
    85.3833
  ],
  "SADISOPUR": [
    25.6333,
    82.0667
  ],
  "SADULPUR JN": [
    26.2833,
    75.2833
  ],
  "SADULSHAHAR": [
    29.7833,
    74.3833
  ],
  "SADURA": [
    24.8333,
    72.7333
  ],
  "SAFDARGANJ": [
    25.7833,
    82.0833
  ],
  "SAFEDABAD": [
    22.3333,
    72.3333
  ],
  "SAFIDON": [
    29.3667,
    76.6667
  ],
  "SAFILGUDA HA": [
    17.7833,
    78.7833
  ],
  "SAFIPUR": [
    25.9833,
    85.0833
  ],
  "SAFRAI": [
    23.1333,
    74.2333
  ],
  "SAGADAPATA": [
    11.7833,
    76.2833
  ],
  "SAGAR BUS STAND": [
    21.7833,
    78.7833
  ],
  "SAGARA BUS STAND": [
    15.2833,
    75.7833
  ],
  "SAGARAJAMBAG": [
    16.7333,
    81.3667
  ],
  "SAGARAKATTE": [
    12.2833,
    75.7833
  ],
  "SAGARDIGHI": [
    23.7833,
    88.7833
  ],
  "SAGARPALI": [
    21.7833,
    83.9833
  ],
  "SAGAULI JN.": [
    22.7833,
    83.7833
  ],
  "SAGMA": [
    17.4444,
    78.3333
  ],
  "SAGONI": [
    24.7167,
    79.1333
  ],
  "SAGPHATA": [
    24.012,
    89.234
  ],
  "SAHADAI BUZU": [
    23.2833,
    72.7833
  ],
  "SAHAJIPUR HA": [
    20.7333,
    72.9833
  ],
  "SAHARANPUR J": [
    29.9833,
    77.5333
  ],
  "SAHARSA JN": [
    25.7833,
    86.0833
  ],
  "SAHARSA JN.": [
    25.6333,
    86.6333
  ],
  "SAHASRAKUND": [
    21.7833,
    76.2333
  ],
  "SAHATWAR": [
    23.4442,
    74.4442
  ],
  "SAHAWAR TOWN": [
    27.2833,
    79.7833
  ],
  "SAHEBTALA  H": [
    16.2333,
    75.2333
  ],
  "SAHEED SURAJ": [
    24.2333,
    72.2333
  ],
  "SAHELI": [
    23.7833,
    86.7833
  ],
  "SAHERI (HALT": [
    22.5333,
    83.3667
  ],
  "SAHIBABAD": [
    27.7333,
    78.2333
  ],
  "SAHIBGANJ": [
    24.7333,
    87.2333
  ],
  "SAHIBPUR KAM": [
    26.7333,
    91.2333
  ],
  "SAHIBZADA AJ": [
    30.7333,
    76.6333
  ],
  "SAHID MATANG": [
    29.7833,
    76.3667
  ],
  "SAHJANWA": [
    27.05,
    83.2333
  ],
  "SAHJHA HALT": [
    24.6833,
    88.5833
  ],
  "SAHUWALA": [
    23.3333,
    85.2333
  ],
  "SAI NAGAR SH": [
    16.9833,
    73.2833
  ],
  "SAIBRAKATTE BUS STAND": [
    15.7833,
    74.7833
  ],
  "SAIDABAD": [
    17.2833,
    78.7833
  ],
  "SAIDANWALA": [
    24.0333,
    82.2333
  ],
  "SAIDAPET": [
    13.0833,
    80.2833
  ],
  "SAIDAPUR": [
    24.9113,
    72.5333
  ],
  "SAIDKHANPUR": [
    23.4443,
    88.4443
  ],
  "SAIDPUR JALA": [
    25.6333,
    85.6333
  ],
  "SAIDRAJA": [
    14.7833,
    80.2333
  ],
  "SAIFEE NAGAR": [
    23.7833,
    77.7833
  ],
  "SAILA KHURD": [
    21.3333,
    82.0667
  ],
  "SAINTALA": [
    19.2833,
    85.2833
  ],
  "SAINTHIA JN.": [
    23.7833,
    86.7833
  ],
  "SAITHAL (HAL": [
    21.4442,
    85.4442
  ],
  "SAIYEDPUR BH": [
    24.7333,
    92.2333
  ],
  "SAIYID SARAW": [
    28.3833,
    77.3833
  ],
  "SAJANVAV ROA": [
    21.4447,
    73.4447
  ],
  "SAJERPAR": [
    23.1117,
    72.4443
  ],
  "SAJHAULI HAL": [
    25.2333,
    83.2333
  ],
  "SAJUMA": [
    22.7833,
    80.2833
  ],
  "SAKALDIHA": [
    24.8833,
    82.2833
  ],
  "SAKARIYA": [
    14.1333,
    75.6333
  ],
  "SAKHIGOPAL": [
    21.4447,
    85.4447
  ],
  "SAKHOTI TAND": [
    24.2833,
    92.2833
  ],
  "SAKHPUR": [
    20.2333,
    85.2333
  ],
  "SAKHUN": [
    19.7833,
    74.2833
  ],
  "SAKKARAYA PA": [
    13.7833,
    80.0833
  ],
  "SAKLESHPUR": [
    16.7833,
    76.3667
  ],
  "SAKRI JN.": [
    25.1333,
    73.2333
  ],
  "SAKRIGALI": [
    21.4447,
    70.4447
  ],
  "SAKTESGARH": [
    21.4442,
    85.4442
  ],
  "SAKTI": [
    22.7833,
    82.7833
  ],
  "SAKTI GARH J": [
    23.1333,
    74.2333
  ],
  "SALAGAON": [
    24.1333,
    72.7333
  ],
  "SALAI BANWA": [
    23.7833,
    82.2333
  ],
  "SALAIA": [
    8.7833,
    58.7833
  ],
  "SALAKATI": [
    21.1333,
    72.9667
  ],
  "SALAKUDI BUS STAND": [
    18.6333,
    79.3667
  ],
  "SALAL BUS STAND": [
    32.2333,
    75.7333
  ],
  "SALAMATPUR": [
    28.4442,
    77.1119
  ],
  "SALANPUR": [
    26.2833,
    80.2833
  ],
  "SALAR": [
    24.6333,
    84.1333
  ],
  "SALAR KHURD": [
    22.6553,
    88.3947
  ],
  "SALARPUR": [
    24.4442,
    81.4442
  ],
  "SALAUNA": [
    25.7833,
    82.0667
  ],
  "SALAWAS": [
    25.7833,
    77.7833
  ],
  "SALBARI": [
    23.456,
    88.789
  ],
  "SALBONI": [
    22.7833,
    86.7833
  ],
  "SALCHAPRA": [
    21.2833,
    75.2833
  ],
  "SALEKASA": [
    20.2833,
    79.2833
  ],
  "SALEM BUS STAND": [
    11.6778,
    78.1556
  ],
  "SALEM JN.": [
    11.6833,
    78.4833
  ],
  "SALEM MARKET": [
    11.6833,
    78.1833
  ],
  "SALEM TOWN": [
    11.6733,
    78.1933
  ],
  "SALEMGARH MA": [
    23.3833,
    82.85
  ],
  "SALEMPUR HAL": [
    24.1333,
    72.7333
  ],
  "SALEMPUR JN.": [
    23.0323,
    72.5333
  ],
  "SALGAJHARI": [
    24.7833,
    83.7833
  ],
  "SALGARE": [
    20.0333,
    82.6333
  ],
  "SALHANA": [
    22.6553,
    88.3947
  ],
  "SALICHAUKA": [
    21.9333,
    72.7333
  ],
  "SALIGRAMA BUS STAND": [
    13.2333,
    75.7833
  ],
  "SALIMPUR BIH": [
    25.2333,
    86.2333
  ],
  "SALIYAMANGAL": [
    12.2833,
    77.2833
  ],
  "SALKA ROAD": [
    24.5833,
    73.6667
  ],
  "SALKHAPUR": [
    24.2333,
    85.2333
  ],
  "SALMARI": [
    24.7833,
    72.7833
  ],
  "SALOGRA": [
    23.3,
    86.3
  ],
  "SALONA": [
    23.9333,
    73.7333
  ],
  "SALPA": [
    19.3333,
    78.3333
  ],
  "SALPURA": [
    20.9333,
    75.2333
  ],
  "SALUR": [
    18.5333,
    83.2167
  ],
  "SALWA": [
    26.8553,
    80.9333
  ],
  "SAMAGURI": [
    25.633,
    85.133
  ],
  "SAMAKHIYALI": [
    23.0322,
    72.5333
  ],
  "SAMALKHA": [
    29.9333,
    76.7333
  ],
  "SAMALKOT JN.": [
    16.9333,
    81.2833
  ],
  "SAMALPATTI": [
    9.7833,
    77.2833
  ],
  "SAMAR GOPALP": [
    23.7833,
    86.45
  ],
  "SAMARALA": [
    17.3667,
    78.0667
  ],
  "SAMARALA HAL": [
    14.2833,
    79.2833
  ],
  "SAMARLAKOTA BUS STAND": [
    17.3833,
    83.2833
  ],
  "SAMASTIPUR J": [
    25.9333,
    85.2833
  ],
  "SAMAYANALLUR": [
    10.2833,
    78.2833
  ],
  "SAMBA": [
    32.7833,
    74.7833
  ],
  "SAMBAHAL HAT": [
    23.7833,
    72.7833
  ],
  "SAMBALPUR CI": [
    21.2833,
    84.2833
  ],
  "SAMBALPUR JN": [
    21.25,
    84.75
  ],
  "SAMBALPUR RO": [
    21.9333,
    84.2333
  ],
  "SAMBHAR LAKE": [
    27.2833,
    75.2833
  ],
  "SAMBHU": [
    22.4447,
    88.4447
  ],
  "SAMBHUPURA": [
    26.2833,
    73.2833
  ],
  "SAMBRE": [
    23.1333,
    88.2333
  ],
  "SAMDARI": [
    25.2833,
    85.2833
  ],
  "SAMHON": [
    24.7333,
    92.2333
  ],
  "SAMLAYA JN.": [
    24.8333,
    72.7333
  ],
  "SAMLOTI": [
    21.3667,
    83.3667
  ],
  "SAMNI JN.": [
    30.9333,
    75.9333
  ],
  "SAMPIGE ROAD": [
    23.6667,
    86.7333
  ],
  "SAMPLA": [
    21.888,
    78.888
  ],
  "SAMRAU": [
    24.7833,
    92.2833
  ],
  "SAMSI": [
    17.4667,
    78.3667
  ],
  "SAMUDRA GARH": [
    25.7833,
    77.7833
  ],
  "SAMUDRAM": [
    8.7833,
    77.7833
  ],
  "SAMUKTALA RO": [
    24.2833,
    92.2833
  ],
  "SANAHWAL": [
    29.3667,
    76.3667
  ],
  "SANAND": [
    22.4447,
    72.4447
  ],
  "SANAT NAGAR": [
    17.4447,
    78.4167
  ],
  "SANAWAD": [
    21.4444,
    76.4444
  ],
  "SANCHI": [
    23.3333,
    86.3333
  ],
  "SANDAI (HALT": [
    23.0333,
    72.7333
  ],
  "SANDAL KALAN": [
    20.7333,
    72.9667
  ],
  "SANDALPUR": [
    24.7833,
    88.7333
  ],
  "SANDHANI DHA": [
    24.8333,
    72.7333
  ],
  "SANDILA": [
    21.2357,
    81.4583
  ],
  "SANEH ROAD": [
    20.7833,
    76.2833
  ],
  "SANGAM JAGAR": [
    18.7833,
    76.7833
  ],
  "SANGAMESHWAR BUS STAND": [
    17.5333,
    73.9833
  ],
  "SANGAMNER BUS STAND": [
    19.2833,
    74.2833
  ],
  "SANGANER": [
    26.2833,
    74.7833
  ],
  "SANGANNAPUR": [
    17.4447,
    77.4447
  ],
  "SANGAR": [
    32.3333,
    74.7333
  ],
  "SANGAREDDY BUS STAND": [
    17.3833,
    78.2833
  ],
  "SANGARIYA": [
    20.9559,
    75.4443
  ],
  "SANGAT": [
    22.7833,
    88.7833
  ],
  "SANGLI": [
    16.9333,
    74.0667
  ],
  "SANGLI BUS STAND": [
    16.7833,
    74.2833
  ],
  "SANGMESHWAR": [
    16.7833,
    74.7833
  ],
  "SANGOLA": [
    17.2333,
    75.2333
  ],
  "SANGOLA BUS STAND": [
    17.7833,
    75.7833
  ],
  "SANGRAMPUR": [
    20.7833,
    75.2833
  ],
  "SANGRUR": [
    30.0167,
    75.9833
  ],
  "SANHA HALT": [
    24.7833,
    75.7833
  ],
  "SANHATI": [
    22.4447,
    88.4447
  ],
  "SANICHARA": [
    22.2333,
    72.2333
  ],
  "SANJAMALA": [
    17.05,
    77.35
  ],
  "SANJAN": [
    18.7833,
    72.7833
  ],
  "SANJARPUR (H": [
    21.2333,
    79.9667
  ],
  "SANJHA H": [
    24.4444,
    82.4444
  ],
  "SANJIVAIAH P": [
    16.3833,
    80.7333
  ],
  "SANJOY GRAM": [
    16.7333,
    81.3667
  ],
  "SANJUJA-DA-A": [
    16.7333,
    81.9667
  ],
  "SANK": [
    21.4447,
    85.4443
  ],
  "SANKA": [
    21.4447,
    85.4447
  ],
  "SANKARA GUMM": [
    18.9667,
    84.6333
  ],
  "SANKARANKOIL BUS STAND": [
    9.3667,
    77.6333
  ],
  "SANKARANKOVI": [
    14.2833,
    79.2833
  ],
  "SANKARIDRUG": [
    24.2833,
    79.2833
  ],
  "SANKARPUR": [
    24.7833,
    85.2333
  ],
  "SANKAVAL": [
    21.2833,
    81.2833
  ],
  "SANKESHWAR BUS STAND": [
    16.7833,
    75.2833
  ],
  "SANKHARI": [
    24.2833,
    78.2833
  ],
  "SANKHEDA BAH": [
    21.4447,
    78.4447
  ],
  "SANKOPARA H": [
    24.7833,
    92.7833
  ],
  "SANKRA   HAL": [
    24.4444,
    82.4444
  ],
  "SANKRAIL": [
    21.5333,
    71.2833
  ],
  "SANODIYA": [
    17.4667,
    78.3667
  ],
  "SANOOR KARKALA BUS STAND": [
    13.9333,
    74.7333
  ],
  "SANOSARA": [
    8.4442,
    76.9443
  ],
  "SANSARPUR": [
    24.2833,
    92.3667
  ],
  "SANTALDIH": [
    23.2833,
    86.2833
  ],
  "SANTALPUR": [
    23.7833,
    88.4833
  ],
  "SANTAMGALUR": [
    21.4447,
    72.9833
  ],
  "SANTEKATTE BUS STAND": [
    14.7833,
    75.2833
  ],
  "SANTHEKATTE BUS STAND": [
    13.0833,
    75.0667
  ],
  "SANTOSH PUR": [
    25.9833,
    85.0833
  ],
  "SANTRAGACHI": [
    22.5833,
    88.2833
  ],
  "SANTROAD": [
    24.2833,
    92.2833
  ],
  "SANVATSAR": [
    23.2333,
    76.2333
  ],
  "SANVORDEM CU": [
    15.4667,
    73.9667
  ],
  "SANVRAD": [
    22.2333,
    72.2333
  ],
  "SANWARA HALT": [
    26.3333,
    82.3333
  ],
  "SAONGI": [
    26.5678,
    80.0123
  ],
  "SAOTA": [
    23.7833,
    86.7833
  ],
  "SAPATGRAM": [
    17.5333,
    81.7333
  ],
  "SAPE-WAMNE (": [
    21.7833,
    70.9833
  ],
  "SAPEKHATI": [
    21.3667,
    71.0667
  ],
  "SAPHALE": [
    19.0833,
    75.7833
  ],
  "SARADHNA": [
    22.1333,
    82.7333
  ],
  "SARAGAON ROA": [
    12.7833,
    77.7833
  ],
  "SARAGBUNDIA": [
    24.333,
    82.667
  ],
  "SARAHULA HAL": [
    21.123,
    75.456
  ],
  "SARAI": [
    21.4447,
    70.4447
  ],
  "SARAI BANJAR": [
    23.1333,
    74.2333
  ],
  "SARAI BHOPAT": [
    29.9833,
    77.5333
  ],
  "SARAI CHANDI": [
    18.4333,
    79.3667
  ],
  "SARAI GOPAL": [
    26.2833,
    79.2833
  ],
  "SARAI HARKHU": [
    25.3667,
    85.3667
  ],
  "SARAI JAGDIS": [
    25.6333,
    83.0667
  ],
  "SARAI KANSRA": [
    26.2833,
    93.3667
  ],
  "SARAI RANI": [
    21.4833,
    71.2333
  ],
  "SARAIGRAM": [
    23.4567,
    85.8901
  ],
  "SARAIMIR": [
    21.3667,
    71.0667
  ],
  "SARANGPUR": [
    22.2333,
    72.9833
  ],
  "SARANGPUR RO": [
    22.2833,
    73.2833
  ],
  "SARASWATI NA": [
    22.2833,
    88.2833
  ],
  "SARAYAN": [
    25.333,
    81.667
  ],
  "SARBAHARA": [
    25.1333,
    72.6333
  ],
  "SARDAR PATEL": [
    22.3333,
    72.3333
  ],
  "SARDARGARH": [
    23.1333,
    88.7333
  ],
  "SARDARNAGAR": [
    24.1333,
    92.3667
  ],
  "SARDARSAHAR": [
    25.4333,
    86.9333
  ],
  "SARDIHA": [
    22.5333,
    88.3833
  ],
  "SARERI": [
    24.1333,
    92.7333
  ],
  "SARGACHNI": [
    23.5833,
    72.9833
  ],
  "SARGIPALI": [
    21.4444,
    81.4444
  ],
  "SARJU": [
    25.9667,
    74.9667
  ],
  "SARKANPUR": [
    26.2833,
    80.2833
  ],
  "SARKARA": [
    22.2333,
    88.6333
  ],
  "SARKHEJ": [
    23.0833,
    72.2833
  ],
  "SARKONI": [
    26.4447,
    76.4447
  ],
  "SARLA": [
    22.4447,
    86.4447
  ],
  "SARMATANR": [
    24.7833,
    76.7833
  ],
  "SARNA": [
    21.2833,
    72.2833
  ],
  "SARNATH": [
    25.2833,
    82.9833
  ],
  "SAROBAG": [
    17.7833,
    78.7833
  ],
  "SAROJINI NAG": [
    17.7333,
    78.2333
  ],
  "SAROLA": [
    22.4444,
    72.4444
  ],
  "SARONA": [
    23.678,
    73.234
  ],
  "SAROTRA ROAD": [
    22.2833,
    86.2833
  ],
  "SARPESWAR P.": [
    21.7833,
    85.2833
  ],
  "SARSAWA": [
    22.1333,
    73.7333
  ],
  "SARSI": [
    23.3333,
    86.3333
  ],
  "SARSONPURI": [
    22.5333,
    88.7333
  ],
  "SARUPATHAR": [
    26.7333,
    94.2333
  ],
  "SARUPSAR JN.": [
    24.2833,
    73.2833
  ],
  "SARWARI": [
    16.3333,
    80.7833
  ],
  "SASALU": [
    25.7833,
    82.0667
  ],
  "SASAMUSA": [
    22.2833,
    72.2833
  ],
  "SASAN GIR": [
    20.3333,
    79.3333
  ],
  "SASAN GIR BUS STAND": [
    20.9333,
    70.7833
  ],
  "SASANGIR BUS STAND": [
    20.7833,
    70.7833
  ],
  "SASARAM": [
    24.6333,
    84.2333
  ],
  "SASNI": [
    22.7833,
    72.2833
  ],
  "SASON": [
    24.7833,
    87.2833
  ],
  "SASTANA BUS STAND": [
    12.7833,
    62.7833
  ],
  "SASTHANKOTTA": [
    9.7833,
    76.2833
  ],
  "SASVAD ROAD": [
    18.9333,
    74.2333
  ],
  "SATADHAR": [
    15.7833,
    76.7833
  ],
  "SATAR HALT": [
    17.2833,
    73.7833
  ],
  "SATARA": [
    17.633,
    74.083
  ],
  "SATARA BUS STAND": [
    17.6333,
    74.0833
  ],
  "SATBAHINI": [
    21.0333,
    79.6333
  ],
  "SATBERIAHALT": [
    25.123,
    90.345
  ],
  "SATH NARAINI": [
    24.4833,
    82.2333
  ],
  "SATHAJAGAT": [
    24.2833,
    85.2833
  ],
  "SATHANKULAM BUS STAND": [
    8.9333,
    78.0833
  ],
  "SATHI": [
    22.6553,
    88.3947
  ],
  "SATHIAON": [
    25.6333,
    84.6333
  ],
  "SATHIN ROAD": [
    20.9559,
    75.4443
  ],
  "SATHYAMANGALAM BUS STAND": [
    11.3333,
    76.7333
  ],
  "SATISH SAMAN": [
    23.6333,
    86.2333
  ],
  "SATLANA": [
    21.111,
    72.222
  ],
  "SATNA": [
    24.2833,
    80.7833
  ],
  "SATNALI": [
    22.2333,
    82.2333
  ],
  "SATNAUR BADE": [
    16.9833,
    73.2833
  ],
  "SATRAON F": [
    23.1117,
    72.4443
  ],
  "SATROD": [
    22.7833,
    75.5833
  ],
  "SATSANG NAGA": [
    22.2833,
    72.2833
  ],
  "SATTENAPALLE": [
    15.7833,
    76.7833
  ],
  "SATTENAPALLE BUS STAND": [
    16.7333,
    80.2333
  ],
  "SATTIRAKKUDI": [
    9.7833,
    78.2833
  ],
  "SATTUR BUS STAND": [
    9.5333,
    77.5333
  ],
  "SATTUR BYPASS BUS STAND": [
    9.3667,
    77.9333
  ],
  "SATTURBYPASS BUS STAND": [
    9.2833,
    77.7833
  ],
  "SATULUR": [
    9.7833,
    78.7833
  ],
  "SATUNA": [
    24.7,
    84.05
  ],
  "SATUR": [
    21.7833,
    70.7833
  ],
  "SATYAVADA HA": [
    13.123,
    79.456
  ],
  "SATYAVALLI": [
    14.6333,
    80.2333
  ],
  "SAUGOR": [
    24.7833,
    79.2333
  ],
  "SAUNDAL": [
    22.7833,
    72.2833
  ],
  "SAUNDATTI BUS STAND": [
    16.2333,
    75.2333
  ],
  "SAUNSHI": [
    22.7833,
    88.7833
  ],
  "SAVADATTI BUS STAND": [
    15.7833,
    75.2833
  ],
  "SAVALYAPURAM": [
    28.3833,
    66.0833
  ],
  "SAVANUR": [
    14.7833,
    75.9667
  ],
  "SAVAR KUNDLA": [
    23.0333,
    88.7833
  ],
  "SAVARDA": [
    16.9833,
    74.9833
  ],
  "SAVDA": [
    24.8333,
    72.7333
  ],
  "SAVDA BUS STAND": [
    22.8333,
    72.6333
  ],
  "SAVNI": [
    20.2833,
    74.2833
  ],
  "SAWAI MADHOP": [
    26.4333,
    75.3667
  ],
  "SAWALGI": [
    24.3667,
    82.3667
  ],
  "SAWANTWADI BUS STAND": [
    34.111,
    100.111
  ],
  "SAWANTWADI R": [
    20.7333,
    72.9833
  ],
  "SAYAMA": [
    23.123,
    85.456
  ],
  "SAYAN": [
    16.2833,
    77.2833
  ],
  "SAYRA BUS STAND": [
    23.0322,
    72.5333
  ],
  "SEALDAH": [
    22.4447,
    86.4447
  ],
  "SECUNDERABAD": [
    17.4333,
    78.7333
  ],
  "SEHAL HALT": [
    21.25,
    75.7833
  ],
  "SEHARA BAZAR": [
    24.2833,
    87.2833
  ],
  "SEHORE": [
    22.7833,
    76.3333
  ],
  "SEHRAMAU": [
    25.7833,
    86.7833
  ],
  "SEKERKOTE": [
    21.4447,
    78.4447
  ],
  "SEKHA": [
    22.2333,
    72.2333
  ],
  "SELENGHAT": [
    21.1333,
    72.7333
  ],
  "SELOO ROAD": [
    16.7833,
    80.7833
  ],
  "SELU": [
    19.7833,
    76.2833
  ],
  "SELU BUS STAND": [
    20.5678,
    75.1234
  ],
  "SEMAI": [
    24.7833,
    93.0833
  ],
  "SEMAPUR": [
    25.7833,
    80.9833
  ],
  "SEMER KHEDI": [
    16.3667,
    76.3667
  ],
  "SEMMANDAPATT": [
    10.2833,
    78.2833
  ],
  "SEMRA": [
    24.2333,
    82.2333
  ],
  "SEMRAON": [
    24.2833,
    92.3667
  ],
  "SENAPURA": [
    18.2333,
    76.7333
  ],
  "SENCHOA JN": [
    26.1333,
    91.9667
  ],
  "SENDHWA BUS STAND": [
    22.1333,
    76.7333
  ],
  "SENDRA": [
    23.1333,
    74.1333
  ],
  "SENDURAI": [
    12.3833,
    76.3833
  ],
  "SENGOTTAI JN": [
    16.456,
    80.678
  ],
  "SENGULAM": [
    9.7833,
    78.2833
  ],
  "SENJIPANAMBA": [
    12.7833,
    76.7833
  ],
  "SEOHARA": [
    28.2833,
    78.7833
  ],
  "SEORAPHULI J": [
    17.4442,
    78.4442
  ],
  "SEPON": [
    21.1553,
    88.3943
  ],
  "SERAM": [
    20.7333,
    72.9833
  ],
  "SERENTHAMARAM BUS STAND": [
    9.7833,
    76.7833
  ],
  "SERNDANUR": [
    28.3833,
    77.3833
  ],
  "SERONI ROAD": [
    26.8553,
    77.4443
  ],
  "SETTIGUNTA": [
    16.2833,
    80.2833
  ],
  "SETTIHALLI": [
    14.321,
    75.789
  ],
  "SEVALIYA": [
    16.2833,
    76.2833
  ],
  "SEVUR": [
    11.6333,
    76.1333
  ],
  "SEVVAPET ROA": [
    13.7833,
    79.2833
  ],
  "SEWA NAGAR": [
    24.8333,
    72.7333
  ],
  "SEWAGRAM": [
    17.9333,
    76.7333
  ],
  "SEWAPURI": [
    27.7833,
    78.2833
  ],
  "SEWAR": [
    17.3667,
    81.9667
  ],
  "SEYDUNGANALL": [
    10.9667,
    78.7833
  ],
  "SHADNAGAR": [
    17.456,
    78.234
  ],
  "SHAHABAD": [
    17.3667,
    81.9667
  ],
  "SHAHABAD MAR": [
    20.3456,
    72.789
  ],
  "SHAHABAD MUH": [
    14.3333,
    76.6667
  ],
  "SHAHAD": [
    20.6333,
    78.6333
  ],
  "SHAHADA BUS STAND": [
    21.9333,
    74.2333
  ],
  "SHAHANAGAR T": [
    13.4333,
    75.6667
  ],
  "SHAHAPUR BUS STAND": [
    19.333,
    73.667
  ],
  "SHAHBAZ KULI": [
    28.2833,
    77.2833
  ],
  "SHAHBAZNAGAR": [
    24.2333,
    72.2333
  ],
  "SHAHDOL": [
    22.6333,
    81.8333
  ],
  "SHAHDORAGAON": [
    21.1553,
    88.3943
  ],
  "SHAHGANJ JN.": [
    25.7833,
    81.2833
  ],
  "SHAHGARH": [
    21.1833,
    72.8833
  ],
  "SHAHI": [
    23.7833,
    86.2833
  ],
  "SHAHJAHANPUR": [
    27.9333,
    79.9333
  ],
  "SHAHPUR PATO": [
    25.0667,
    85.3
  ],
  "SHAHZAD NAGA": [
    24.6333,
    84.0167
  ],
  "SHAITAN SING": [
    25.9667,
    84.4
  ],
  "SHAJAPUR": [
    23.3333,
    75.2833
  ],
  "SHAJAPUR BUS STAND": [
    23.1333,
    76.3667
  ],
  "SHAKARNAGAR": [
    13.2833,
    77.2833
  ],
  "SHAKTINAGAR": [
    23.2333,
    87.2333
  ],
  "SHAKTINAGAR BUS STAND": [
    15.3833,
    80.3833
  ],
  "SHAKUR BASTI": [
    28.7333,
    77.2333
  ],
  "SHALIMAR": [
    22.2833,
    88.2833
  ],
  "SHAM CHAURAS": [
    23.6667,
    86.7333
  ],
  "SHAM KAURIA": [
    23.7833,
    86.7833
  ],
  "SHAMGARH": [
    24.2833,
    76.2833
  ],
  "SHAMLAJI BUS STAND": [
    23.2333,
    73.4667
  ],
  "SHAMLI": [
    29.4333,
    77.2333
  ],
  "SHAMPURHALLI": [
    17.5333,
    78.2333
  ],
  "SHAMSABAD": [
    17.2833,
    78.2833
  ],
  "SHAMSHABAD T": [
    16.2833,
    77.2833
  ],
  "SHANKAPUR HA": [
    21.5333,
    74.7333
  ],
  "SHANKARANARAYANA BUS STAND": [
    16.7333,
    81.3667
  ],
  "SHANKARGARH": [
    24.2833,
    82.2833
  ],
  "SHANKARPALLI": [
    13.3667,
    79.3667
  ],
  "SHANKARPUR B": [
    24.4447,
    88.4447
  ],
  "SHANKERPUR": [
    25.1167,
    85.55
  ],
  "SHANKRUL PH": [
    19.0667,
    72.8667
  ],
  "SHANTIGRAMA": [
    14.2333,
    75.2333
  ],
  "SHANTIPUR JN": [
    23.7833,
    86.7833
  ],
  "SHAPUR": [
    19.1333,
    73.2333
  ],
  "SHARMA HALT": [
    23.7833,
    86.7833
  ],
  "SHASAN ROAD": [
    22.1333,
    77.7333
  ],
  "SHEDBAL": [
    17.7833,
    75.7833
  ],
  "SHEGAON": [
    20.2833,
    75.7833
  ],
  "SHEGAON BUS STAND": [
    20.8901,
    77.5678
  ],
  "SHEIKHPURA": [
    25.9333,
    75.9333
  ],
  "SHEIKHUPUR": [
    26.9833,
    75.6333
  ],
  "SHELAPUR BUS STAND": [
    17.6333,
    74.8333
  ],
  "SHELGAON HAL": [
    18.9667,
    76.7833
  ],
  "SHENDRI": [
    21.9333,
    72.7333
  ],
  "SHENOLI": [
    22.7333,
    73.2333
  ],
  "SHEODASPURA-": [
    26.9333,
    75.2333
  ],
  "SHEOPRASAD N": [
    24.2833,
    72.2833
  ],
  "SHEOPUR KALA": [
    25.7833,
    76.2833
  ],
  "SHEOSINGHPUR": [
    27.7833,
    78.7833
  ],
  "SHER (HALT)": [
    21.2833,
    75.2833
  ],
  "SHEREKAN": [
    24.1333,
    72.7333
  ],
  "SHERGANJ (HA": [
    25.3833,
    82.3833
  ],
  "SHERGARH": [
    21.4447,
    85.4443
  ],
  "SHERPUR": [
    24.9333,
    91.9667
  ],
  "SHERTALAI": [
    8.7833,
    77.2833
  ],
  "SHEWBABUDIH": [
    22.4447,
    88.4447
  ],
  "SHIBLUN": [
    22.6553,
    88.3947
  ],
  "SHIKARA": [
    22.5333,
    72.2333
  ],
  "SHIKARIPARA": [
    23.7833,
    86.7833
  ],
  "SHIKOHABAD J": [
    25.3333,
    81.6667
  ],
  "SHIL BUS STAND": [
    24.6667,
    88.5667
  ],
  "SHIMILI GUDA": [
    23.7833,
    86.7833
  ],
  "SHIMLA": [
    31.0833,
    77.2833
  ],
  "SHIMLA BUS STAND": [
    31.1048,
    77.1734
  ],
  "SHIMOGA": [
    13.9003,
    75.5833
  ],
  "SHIMOGA BUS STAND": [
    13.4443,
    75.4443
  ],
  "SHIMOGA TOWN": [
    13.9333,
    75.2833
  ],
  "SHINDAWANE": [
    18.234,
    73.456
  ],
  "SHINDURIYA K": [
    14.3333,
    76.6667
  ],
  "SHIRALI BUS STAND": [
    14.7833,
    74.7833
  ],
  "SHIRAVADE": [
    17.2833,
    74.2833
  ],
  "SHIRDI BUS STAND": [
    19.6833,
    74.2833
  ],
  "SHIROOR": [
    13.9833,
    74.8333
  ],
  "SHIROOR BUS STAND": [
    13.7333,
    74.7833
  ],
  "SHIRSAI": [
    16.7333,
    81.3667
  ],
  "SHIRSOLI": [
    18.2333,
    74.2333
  ],
  "SHIRUD": [
    20.2333,
    74.2333
  ],
  "SHIRVA BUS STAND": [
    13.3667,
    74.3667
  ],
  "SHISHO H": [
    24.7833,
    83.7833
  ],
  "SHIU SAGAR R": [
    24.7833,
    92.7833
  ],
  "SHIUPUR": [
    21.0333,
    72.7333
  ],
  "SHIVAJI BRID": [
    18.6333,
    77.3667
  ],
  "SHIVAJINAGAR": [
    17.2833,
    74.2833
  ],
  "SHIVALINGAPU": [
    18.2833,
    77.3667
  ],
  "SHIVANI": [
    17.0667,
    74.3667
  ],
  "SHIVATHAN": [
    17.6333,
    78.9833
  ],
  "SHIVLAKHA": [
    17.2833,
    73.7833
  ],
  "SHIVNAGAR": [
    18.2833,
    76.3667
  ],
  "SHIVNARAYANP": [
    22.3333,
    82.3333
  ],
  "SHIVNISHIVAP": [
    28.3833,
    77.3833
  ],
  "SHIVPURA": [
    24.6,
    79.6
  ],
  "SHIVPURI": [
    25.2833,
    77.2833
  ],
  "SHIVPURI BUS STAND": [
    22.3667,
    77.3667
  ],
  "SHIVPURI HAL": [
    23.4444,
    78.4444
  ],
  "SHIVRAMPUR": [
    21.7833,
    79.2833
  ],
  "SHIWALA TEHU": [
    23.7833,
    76.2833
  ],
  "SHOGHI": [
    31.0667,
    77.2833
  ],
  "SHOHRATGARH": [
    26.2333,
    72.2333
  ],
  "SHOLAKA": [
    20.9333,
    72.9333
  ],
  "SHOLAPUR BUS STAND": [
    17.6833,
    75.2833
  ],
  "SHOLAVANDAN": [
    20.6333,
    77.2333
  ],
  "SHOLINGUR": [
    20.7333,
    72.9833
  ],
  "SHONSELU": [
    22.2833,
    79.2833
  ],
  "SHORANUR JN.": [
    10.9333,
    75.7833
  ],
  "SHORNUR BUS STAND": [
    10.9333,
    76.2833
  ],
  "SHRAVANABELA": [
    17.4442,
    76.4442
  ],
  "SHRAVANABELAGOLA BUS STAND": [
    12.4444,
    76.4444
  ],
  "SHRI AMIRGAD": [
    20.9333,
    72.9333
  ],
  "SHRI BALAJI": [
    24.8333,
    72.7333
  ],
  "SHRI BHADRIY": [
    20.6333,
    78.6333
  ],
  "SHRI GANGANA": [
    26.4442,
    86.4442
  ],
  "SHRI GHASI N": [
    21.1333,
    74.2333
  ],
  "SHRI KARANPU": [
    23.3456,
    85.789
  ],
  "SHRI MADHOPU": [
    24.2833,
    92.2833
  ],
  "SHRI MAHABIR": [
    26.7833,
    80.2833
  ],
  "SHRI MAKRI N": [
    22.7833,
    88.7833
  ],
  "SHRI MATA VA": [
    24.456,
    89.678
  ],
  "SHRI RAMGARH": [
    25.3333,
    83.3333
  ],
  "SHRI-KSHETRA": [
    18.3333,
    76.3333
  ],
  "SHRIBAR": [
    24.3667,
    91.4667
  ],
  "SHRIGONDA RO": [
    26.333,
    84.083
  ],
  "SHRIKHANDA": [
    23.3333,
    85.2333
  ],
  "SHRIMAD DWAR": [
    17.4444,
    76.3333
  ],
  "SHRIPAT SHRI": [
    24.8833,
    82.2833
  ],
  "SHRIRAJNAGAR": [
    22.2833,
    73.2833
  ],
  "SHRIRAMNAGAR BUS STAND": [
    21.3333,
    75.6667
  ],
  "SHRIRAMPUR": [
    20.9833,
    75.9833
  ],
  "SHRISARADANA": [
    24.3833,
    82.2333
  ],
  "SHUDNIPUR": [
    21.4447,
    85.4447
  ],
  "SHUJALPUR": [
    23.3833,
    75.7833
  ],
  "SHUJATPUR": [
    24.4444,
    82.4444
  ],
  "SHUKARULLAHP": [
    17.2833,
    78.2833
  ],
  "SHYAM CHAK": [
    23.1333,
    74.2333
  ],
  "SHYAM NAGAR": [
    22.7833,
    72.2833
  ],
  "SHYAMA CHARA": [
    24.8333,
    72.7333
  ],
  "SHYAMALJI BUS STAND": [
    23.0333,
    72.7333
  ],
  "SHYAMPURA": [
    20.7333,
    78.3667
  ],
  "SHYAMSUNDAR": [
    23.456,
    72.234
  ],
  "SIAJULI": [
    26.3333,
    74.3333
  ],
  "SIBAICHANDI": [
    23.7833,
    86.7833
  ],
  "SIBSAGAR TOW": [
    27.2833,
    94.7833
  ],
  "SIDDAMPALLI": [
    17.4447,
    78.4447
  ],
  "SIDDAPUR BUS STAND": [
    14.7833,
    74.7833
  ],
  "SIDDAPURA": [
    13.3333,
    75.3333
  ],
  "SIDDHAMTAM BUS STAND": [
    17.3333,
    78.3333
  ],
  "SIDHAPUR": [
    25.7833,
    81.7833
  ],
  "SIDHARI (HAL": [
    13.2333,
    74.9833
  ],
  "SIDHDHAPUR BUS STAND": [
    23.9167,
    72.8667
  ],
  "SIDHWALIA": [
    24.1333,
    72.7333
  ],
  "SIDHWAN": [
    24.8333,
    82.2333
  ],
  "SIDLAGHATTA": [
    13.0833,
    77.7833
  ],
  "SIDMUKH": [
    23.0833,
    72.7833
  ],
  "SIDULI (FLAG": [
    24.1333,
    92.7333
  ],
  "SIGADAM": [
    23.2833,
    72.7833
  ],
  "SIGSIGI": [
    20.9333,
    74.2333
  ],
  "SIHAPAR (HAL": [
    20.3333,
    75.3333
  ],
  "SIHO": [
    23.1333,
    74.1333
  ],
  "SIHOR BUS STAND": [
    21.9333,
    72.2333
  ],
  "SIHOR JN(GUJ": [
    22.456,
    72.456
  ],
  "SIHORAROAD": [
    23.0833,
    72.7833
  ],
  "SIKANDARPUR": [
    28.3833,
    77.3833
  ],
  "SIKANDRA RAO": [
    21.4443,
    72.4443
  ],
  "SIKAR JN.": [
    27.3333,
    75.1833
  ],
  "SIKARIA HALT": [
    23.123,
    85.456
  ],
  "SIKIR": [
    27.7833,
    77.7833
  ],
  "SIKKAL": [
    10.6333,
    76.7833
  ],
  "SIKOSA": [
    23.7833,
    72.2833
  ],
  "SIKRIPAI": [
    23.6667,
    86.7333
  ],
  "SIKRODA": [
    22.7833,
    88.2833
  ],
  "SIKRODA KWAN": [
    22.4444,
    82.4444
  ],
  "SILA KHERI": [
    20.7833,
    78.7833
  ],
  "SILAIMAN": [
    28.4442,
    77.1119
  ],
  "SILAK JHORI": [
    20.9333,
    76.9333
  ],
  "SILANIBARI": [
    26.7833,
    91.2333
  ],
  "SILAO": [
    21.9333,
    77.9333
  ],
  "SILAPATHAR": [
    26.8333,
    91.3667
  ],
  "SILARI": [
    26.4447,
    76.4447
  ],
  "SILAUT": [
    21.3333,
    75.6667
  ],
  "SILAWAR": [
    26.2833,
    72.2833
  ],
  "SILCHAR": [
    24.7833,
    92.7833
  ],
  "SILGHAT TOWN": [
    26.6333,
    94.5667
  ],
  "SILHAUDI": [
    25.7833,
    73.7833
  ],
  "SILIGURI JN.": [
    26.7833,
    88.7833
  ],
  "SILIGURI TOW": [
    26.7333,
    88.3833
  ],
  "SILLAKKUDI": [
    10.0773,
    75.8543
  ],
  "SILLI": [
    21.4447,
    70.4447
  ],
  "SILLIPUR": [
    18.7833,
    76.7833
  ],
  "SILLOD BUS STAND": [
    20.2167,
    75.2167
  ],
  "SILYARI": [
    21.4442,
    85.4442
  ],
  "SIMALUGURI J": [
    26.7833,
    91.9833
  ],
  "SIMARIA": [
    25.8901,
    75.3345
  ],
  "SIMARIATAL": [
    24.8333,
    82.6333
  ],
  "SIMBHOOLI": [
    24.4444,
    88.3333
  ],
  "SIMEN CHAPAR": [
    21.7833,
    75.7833
  ],
  "SIMHACHALAM": [
    17.7667,
    83.2833
  ],
  "SIMLAGARH": [
    23.6333,
    86.3833
  ],
  "SIMRAHA": [
    24.2333,
    86.7333
  ],
  "SIMRI BAKHTI": [
    25.3333,
    86.3333
  ],
  "SIMULTALA": [
    23.7833,
    86.9833
  ],
  "SIMURALI": [
    22.5833,
    88.3833
  ],
  "SINDAGI BUS STAND": [
    16.7833,
    76.7833
  ],
  "SINDEWAHI": [
    24.2833,
    72.2833
  ],
  "SINDHANUR BUS STAND": [
    27.3833,
    67.0833
  ],
  "SINDHAR": [
    24.2333,
    82.2333
  ],
  "SINDHAVADER": [
    22.789,
    72.321
  ],
  "SINDHNUR BUS STAND": [
    15.7333,
    77.2333
  ],
  "SINDHU DURG": [
    18.7833,
    81.2833
  ],
  "SINDI": [
    24.7833,
    74.7833
  ],
  "SINDKHEDA": [
    21.5333,
    74.3667
  ],
  "SINDRI B.H": [
    23.9667,
    86.0667
  ],
  "SINDRI MARSH": [
    24.1333,
    86.0667
  ],
  "SINDRI TOWN": [
    24.7833,
    86.2833
  ],
  "SINDURWA": [
    24.7833,
    82.2333
  ],
  "SINGAMPUNERI BUS STAND": [
    9.7833,
    77.2333
  ],
  "SINGANALLUR": [
    10.7833,
    76.7833
  ],
  "SINGAPERUMAL": [
    12.7833,
    79.2833
  ],
  "SINGAPUR ROA": [
    24.1333,
    72.9667
  ],
  "SINGARAM": [
    17.3667,
    78.0667
  ],
  "SINGARAYAKON": [
    22.5833,
    88.3833
  ],
  "SINGARPUR": [
    17.4442,
    76.4442
  ],
  "SINGHABAD": [
    18.4333,
    79.3667
  ],
  "SINGHIAGHAT": [
    26.2833,
    91.7833
  ],
  "SINGHIRAMPUR": [
    24.7833,
    88.7833
  ],
  "SINGHPOKHARI": [
    26.9833,
    88.9833
  ],
  "SINGHPUR": [
    28.3833,
    77.3833
  ],
  "SINGHPURDUMR": [
    24.7333,
    91.2333
  ],
  "SINGRA": [
    13.123,
    79.456
  ],
  "SINGRAULI": [
    23.7833,
    80.2833
  ],
  "SINGUR": [
    22.789,
    88.456
  ],
  "SINGWAL": [
    32.9333,
    75.6333
  ],
  "SINHAN": [
    29.7833,
    76.3667
  ],
  "SINI JN": [
    24.9833,
    85.2333
  ],
  "SINNAR BUS STAND": [
    19.6667,
    74.2333
  ],
  "SINNER BUS STAND": [
    17.3333,
    76.3333
  ],
  "SIPAYA (HALT": [
    22.4444,
    79.4444
  ],
  "SIR GURUDAS": [
    22.7333,
    88.3667
  ],
  "SIRACHA BUS STAND": [
    22.1913,
    72.6464
  ],
  "SIRAJNAGAR": [
    18.7833,
    76.2833
  ],
  "SIRARI": [
    26.5333,
    74.0667
  ],
  "SIRAS": [
    26.7333,
    91.2333
  ],
  "SIRATHU": [
    25.9333,
    82.7333
  ],
  "SIRD": [
    24.4447,
    87.4447
  ],
  "SIRGUPPA BUS STAND": [
    15.6833,
    76.2833
  ],
  "SIRHI ITARA": [
    20.7833,
    72.9833
  ],
  "SIRHIND JN.": [
    30.7333,
    76.3833
  ],
  "SIRIKALI BUS STAND": [
    11.2833,
    76.2833
  ],
  "SIRIPURAM": [
    11.2833,
    76.2833
  ],
  "SIRJAM": [
    26.9667,
    92.7667
  ],
  "SIRKAZHI": [
    11.111,
    76.111
  ],
  "SIRKAZHI BUS STAND": [
    11.0833,
    79.7333
  ],
  "SIRLI": [
    27.7833,
    77.7833
  ],
  "SIRMUTTRA": [
    24.0667,
    92.9667
  ],
  "SIRNAPALLI": [
    17.3333,
    78.3333
  ],
  "SIROHI BUS STAND": [
    24.7833,
    72.9833
  ],
  "SIROHI ROAD": [
    24.7833,
    87.2833
  ],
  "SIRPUR TOWN": [
    18.7833,
    79.2833
  ],
  "SIRPURKAGHAZ": [
    19.3333,
    75.3333
  ],
  "SIRRI": [
    24.3667,
    82.3667
  ],
  "SIRSA": [
    29.5333,
    75.0833
  ],
  "SIRSALA  HAL": [
    23.123,
    85.456
  ],
  "SIRSAUL": [
    26.2833,
    80.2833
  ],
  "SIRSI BUS STAND": [
    14.8833,
    74.7833
  ],
  "SIRSI MUKHDU": [
    20.7833,
    78.7833
  ],
  "SIRSUPHAL": [
    19.0667,
    74.7667
  ],
  "SIRUVATTUR H": [
    22.2833,
    76.2833
  ],
  "SIRWAR BUS STAND": [
    19.1333,
    76.7833
  ],
  "SISAI GULAB": [
    21.4447,
    85.4443
  ],
  "SISARKA": [
    24.8333,
    72.7333
  ],
  "SISAUNA": [
    16.2833,
    76.2833
  ],
  "SISIBORGAON": [
    21.5333,
    78.3667
  ],
  "SISVINHALLI": [
    16.2833,
    77.2833
  ],
  "SISWA BAZAR": [
    22.111,
    88.111
  ],
  "SITABANJ": [
    21.7333,
    85.2333
  ],
  "SITAFALMANDI": [
    19.076,
    72.8777
  ],
  "SITALNAGAR": [
    26.7833,
    91.7833
  ],
  "SITALPUR": [
    25.7833,
    82.7833
  ],
  "SITALPUR (BE": [
    26.3333,
    74.3333
  ],
  "SITAMARHI": [
    26.9833,
    85.6333
  ],
  "SITAMPET HAL": [
    18.3833,
    79.3833
  ],
  "SITANAGARAM": [
    18.6789,
    82.3456
  ],
  "SITAPUR CANT": [
    27.0833,
    80.7833
  ],
  "SITAPUR CITY": [
    27.2333,
    80.9333
  ],
  "SITAPUR KUTC": [
    27.5667,
    80.9167
  ],
  "SITAPURAM PH": [
    16.7833,
    81.7833
  ],
  "SITARAMPUR J": [
    23.9333,
    87.7333
  ],
  "SITHALAVAI H": [
    9.7833,
    78.7833
  ],
  "SITHODE BUS STAND": [
    21.4444,
    81.4444
  ],
  "SITHOULI": [
    25.2333,
    83.2333
  ],
  "SITIMANI": [
    22.3333,
    83.3333
  ],
  "SIURI": [
    24.3333,
    83.2333
  ],
  "SIVADI": [
    16.4447,
    76.1113
  ],
  "SIVAGANGA": [
    9.5333,
    78.7333
  ],
  "SIVAKASI": [
    9.4833,
    77.7833
  ],
  "SIVAKASI BUS STAND": [
    9.5833,
    77.3833
  ],
  "SIVAPUR": [
    25.9333,
    88.2333
  ],
  "SIVOK": [
    26.9833,
    88.2833
  ],
  "SIVUNGAON": [
    21.2833,
    78.2833
  ],
  "SIWAHA": [
    26.4447,
    91.1113
  ],
  "SIWAITH": [
    20.4444,
    77.4444
  ],
  "SIWAN JN.": [
    26.3667,
    84.3667
  ],
  "SIWAN KACHER": [
    26.2833,
    72.2833
  ],
  "SIWANI": [
    27.4567,
    79.9012
  ],
  "SKPARA": [
    19.1333,
    76.7833
  ],
  "SLEEMNABAD": [
    17.7833,
    78.7833
  ],
  "SOBHAPUR": [
    20.7833,
    80.7833
  ],
  "SODPUR": [
    23.7833,
    88.4833
  ],
  "SOGORA": [
    16.9843,
    78.4753
  ],
  "SOHAGPUR": [
    22.7,
    78.2333
  ],
  "SOHAL": [
    26.7833,
    80.7833
  ],
  "SOHANSRA": [
    22.7833,
    74.2833
  ],
  "SOHWAL": [
    17.345,
    81.567
  ],
  "SOJAT CITY BUS STAND": [
    25.8333,
    72.3333
  ],
  "SOJAT ROAD": [
    25.9333,
    72.9333
  ],
  "SOJATCITY BUS STAND": [
    25.7833,
    72.9833
  ],
  "SOLAGAMPATTI": [
    21.3833,
    82.3833
  ],
  "SOLAN": [
    30.9333,
    76.9833
  ],
  "SOLAPUR": [
    17.6944,
    75.9179
  ],
  "SOLAPUR BUS STAND": [
    17.6333,
    75.8833
  ],
  "SOLARI": [
    22.2333,
    75.2333
  ],
  "SOLDEVANAHAL": [
    12.9833,
    76.9833
  ],
  "SOLUR": [
    10.7833,
    76.2833
  ],
  "SOMALAPURAM": [
    11.2345,
    76.5678
  ],
  "SOMAN KATTI": [
    17.2833,
    73.7833
  ],
  "SOMANAYAKKAN": [
    23.6667,
    86.7333
  ],
  "SOMANUR": [
    10.2833,
    76.2833
  ],
  "SOMESAR": [
    25.2333,
    82.4667
  ],
  "SOMESHWARA": [
    15.9333,
    75.2333
  ],
  "SOMIDEVI PAL": [
    21.2333,
    79.9667
  ],
  "SOMNA": [
    20.7833,
    72.7833
  ],
  "SOMNATH": [
    20.8833,
    70.8833
  ],
  "SOMNATH BUS STAND": [
    20.9283,
    70.6833
  ],
  "SOMPETA": [
    8.7833,
    95.7833
  ],
  "SOMPUR ROAD": [
    24.2833,
    92.3667
  ],
  "SOMRA BAZAR": [
    25.3333,
    86.3333
  ],
  "SOMTANE": [
    16.3333,
    80.7333
  ],
  "SON NAGAR JN": [
    21.1333,
    75.2333
  ],
  "SONA ARJUNPU": [
    23.4442,
    72.4442
  ],
  "SONACHARA  S": [
    22.5333,
    88.7333
  ],
  "SONACHARA S": [
    20.7833,
    78.7833
  ],
  "SONADA": [
    22.1333,
    72.9667
  ],
  "SONADANGA": [
    26.2833,
    92.2833
  ],
  "SONAGIR": [
    25.1333,
    72.6333
  ],
  "SONAI": [
    26.2833,
    91.7833
  ],
  "SONAILI": [
    24.7333,
    91.6333
  ],
  "SONAKHAN": [
    16.2833,
    77.2833
  ],
  "SONAMUKHI PH": [
    23.3333,
    86.3333
  ],
  "SONARPUR JN.": [
    22.4443,
    88.4443
  ],
  "SONAUILM": [
    21.4443,
    72.4443
  ],
  "SONBARSA KAC": [
    26.1333,
    91.9667
  ],
  "SONDA BUS STAND": [
    14.7833,
    74.2333
  ],
  "SONDAD": [
    22.1913,
    72.6464
  ],
  "SONDALIA": [
    21.4444,
    81.4444
  ],
  "SONDHA ROAD": [
    29.9833,
    77.5333
  ],
  "SONDIMRA": [
    22.7333,
    72.7333
  ],
  "SONEGAON": [
    20.7833,
    79.2833
  ],
  "SONEKHPUR HA": [
    21.4447,
    70.4447
  ],
  "SONGADH": [
    14.5333,
    75.9333
  ],
  "SONGADH BUS STAND": [
    21.1333,
    70.9333
  ],
  "SONI": [
    26.8553,
    80.9333
  ],
  "SONIK": [
    30.1333,
    72.7333
  ],
  "SONIPAT": [
    28.9833,
    77.0333
  ],
  "SONIYANA": [
    19.2833,
    84.2833
  ],
  "SONKHAMB": [
    20.4447,
    73.4447
  ],
  "SONKHED BUS STAND": [
    20.5333,
    75.7333
  ],
  "SONPUR JN.": [
    25.7833,
    85.7833
  ],
  "SONTALAI": [
    16.2833,
    76.2833
  ],
  "SONUA": [
    26.4447,
    72.4447
  ],
  "SONUABARI": [
    24.6333,
    88.2333
  ],
  "SONWARA": [
    26.7333,
    91.2333
  ],
  "SOOROTHEE": [
    10.7833,
    78.7833
  ],
  "SOPORE": [
    34.3,
    74.4667
  ],
  "SORAI": [
    22.8333,
    82.2333
  ],
  "SORBHOG": [
    26.4447,
    91.1113
  ],
  "SORO": [
    19.3333,
    85.3333
  ],
  "SORON SHUKAR": [
    26.4447,
    80.4447
  ],
  "SORUPETA": [
    13.123,
    79.456
  ],
  "SOVABAZAR-AH": [
    24.678,
    89.901
  ],
  "SPIC NAGAR BUS STAND": [
    10.7333,
    79.7333
  ],
  "SPICNAGAR BUS STAND": [
    11.3833,
    76.6333
  ],
  "SRAVANUR": [
    24.9333,
    91.9667
  ],
  "SRI BALABRAH": [
    23.7833,
    86.7333
  ],
  "SRI DUNGARGA": [
    23.0322,
    72.5333
  ],
  "SRI JHADESHW": [
    23.4442,
    74.4442
  ],
  "SRI KALAHAST": [
    13.7833,
    79.2833
  ],
  "SRI KALYAN P": [
    19.2333,
    72.2333
  ],
  "SRI KRISHNA": [
    17.4447,
    76.8553
  ],
  "SRI RAMNAGAR": [
    26.9667,
    77.3833
  ],
  "SRI SATYA SA": [
    17.7833,
    82.2833
  ],
  "SRI VIJAINAG": [
    13.8333,
    74.7833
  ],
  "SRIDHAM": [
    22.1333,
    77.7333
  ],
  "SRIGUPPA BUS STAND": [
    18.3333,
    77.3333
  ],
  "SRIKAKULAM BUS STAND": [
    18.3333,
    83.8333
  ],
  "SRIKAKULAM R": [
    18.3333,
    83.9667
  ],
  "SRINAGAR": [
    34.0833,
    74.7833
  ],
  "SRINGERI BUS STAND": [
    13.8833,
    75.0833
  ],
  "SRINIVASANAG": [
    23.4443,
    88.4443
  ],
  "SRINIVASPUR": [
    16.2833,
    76.2833
  ],
  "SRIPANI": [
    15.7833,
    76.7833
  ],
  "SRIPERUMBATHUR BUS STAND": [
    12.9667,
    79.95
  ],
  "SRIPUR HALT": [
    23.3333,
    72.3333
  ],
  "SRIRAMPUR (A": [
    24.2833,
    92.3667
  ],
  "SRIRAMPURAM": [
    23.0833,
    72.7833
  ],
  "SRIRANGAM": [
    10.7833,
    78.2833
  ],
  "SRIRANGAPATT": [
    10.7833,
    78.9333
  ],
  "SRIRANGAPATTANA BUS STAND": [
    12.2317,
    77.0114
  ],
  "SRIVAIKUNTAM": [
    14.7833,
    80.7833
  ],
  "SRIVENKATAPE": [
    18.4333,
    79.3667
  ],
  "SRIVENKATESW": [
    22.4447,
    86.4447
  ],
  "SRIVILLIPUTT": [
    13.0333,
    79.7833
  ],
  "SRIVILLIPUTTUR BUS STAND": [
    9.6333,
    77.1333
  ],
  "SRUNGAVARAPU": [
    16.333,
    80.444
  ],
  "SRUNGAVRUKSH": [
    20.3833,
    77.3833
  ],
  "ST. THOMAS M": [
    16.3333,
    77.3333
  ],
  "STUARTPURAM": [
    14.7333,
    79.9667
  ],
  "SUAHERI HALT": [
    16.2833,
    76.2833
  ],
  "SUBANSIRI": [
    26.9667,
    92.7667
  ],
  "SUBARNAMRIGI": [
    15.7833,
    76.7833
  ],
  "SUBEDARGANJ": [
    25.2833,
    85.2833
  ],
  "SUBHAGPUR": [
    21.7833,
    82.7833
  ],
  "SUBHASGRAM": [
    22.9333,
    88.7333
  ],
  "SUBRAHMANYA": [
    13.3333,
    74.3333
  ],
  "SUBZI MANDI": [
    28.6333,
    77.0833
  ],
  "SUCHAN KOTLI": [
    33.2333,
    74.2333
  ],
  "SUCHIPIND HA": [
    23.789,
    73.901
  ],
  "SUDAMDIH": [
    14.111,
    80.111
  ],
  "SUDHANI": [
    24.2833,
    81.2833
  ],
  "SUDHRANA": [
    21.3667,
    71.0667
  ],
  "SUDIYUR": [
    10.9833,
    78.9833
  ],
  "SUDSAR": [
    23.4442,
    72.4442
  ],
  "SUGAPAHARI H": [
    26.4442,
    86.4442
  ],
  "SUI": [
    20.6333,
    78.6333
  ],
  "SUISA": [
    31.9333,
    76.6333
  ],
  "SUJALPUR PH": [
    21.8333,
    82.2333
  ],
  "SUJANGARH": [
    22.678,
    73.012
  ],
  "SUJANPUR": [
    32.2333,
    76.2333
  ],
  "SUJATAPURAM": [
    18.6333,
    79.6333
  ],
  "SUJNIPARA": [
    22.4444,
    72.4444
  ],
  "SUJRA": [
    27.1333,
    78.3667
  ],
  "SUKHCHAIN": [
    24.1333,
    72.7333
  ],
  "SUKHI SEWANI": [
    24.6167,
    88.5167
  ],
  "SUKHPAR BUS STAND": [
    26.5333,
    80.2333
  ],
  "SUKINDA ROAD": [
    24.1333,
    92.3667
  ],
  "SUKLI": [
    24.7833,
    88.2833
  ],
  "SUKNA": [
    23.7833,
    86.7833
  ],
  "SUKRIMANGELA": [
    16.2333,
    80.2333
  ],
  "SUKRITIPUR": [
    24.3333,
    92.3333
  ],
  "SUKU": [
    22.567,
    72.345
  ],
  "SULAH HIMACH": [
    30.9333,
    76.2333
  ],
  "SULDHAL": [
    24.3333,
    92.3333
  ],
  "SULEBHAVI": [
    21.1333,
    79.2333
  ],
  "SULEHALLI": [
    17.9667,
    81.9667
  ],
  "SULERJAVALGE": [
    15.9333,
    78.2833
  ],
  "SULHANI": [
    29.9667,
    76.45
  ],
  "SULLIA BUS STAND": [
    12.7833,
    75.2833
  ],
  "SULLURPETA ( BYPASS ) BUS STAND": [
    13.9667,
    80.0667
  ],
  "SULLURUPETTA": [
    17.5333,
    78.9833
  ],
  "SULTANABAD H": [
    20.7333,
    77.2333
  ],
  "SULTANGANJ": [
    24.2333,
    86.7333
  ],
  "SULTANPUR": [
    26.2333,
    82.2333
  ],
  "SULTANPUR JN": [
    26.2833,
    81.9833
  ],
  "SULTANPUR KA": [
    26.2833,
    88.2833
  ],
  "SULTANPUR LO": [
    21.3667,
    71.0667
  ],
  "SULUR ROAD": [
    11.0333,
    76.9333
  ],
  "SUMAOLI": [
    16.9833,
    73.2833
  ],
  "SUMER": [
    20.9333,
    76.9333
  ],
  "SUMMA DEVI": [
    12.7833,
    77.7833
  ],
  "SUMMER HILL": [
    26.7333,
    86.7833
  ],
  "SUMMIT": [
    20.9333,
    72.9333
  ],
  "SUMRERI": [
    22.1333,
    77.7333
  ],
  "SUNAM": [
    29.9833,
    75.2833
  ],
  "SUNDARAPERUM": [
    9.7833,
    78.2333
  ],
  "SUNDERABAD": [
    17.7333,
    78.7333
  ],
  "SUNDHIA MAU": [
    25.9833,
    82.9833
  ],
  "SUNDLAK": [
    25.3667,
    82.3667
  ],
  "SUNEHRA": [
    21.3333,
    82.0667
  ],
  "SUNEHTI KHAR": [
    31.2333,
    74.9667
  ],
  "SUNMAI HALT": [
    24.1333,
    72.9667
  ],
  "SUNTIKOPPA BUS STAND": [
    12.4333,
    76.0667
  ],
  "SUPEDI": [
    24.7833,
    87.2833
  ],
  "SUPPALAPADU": [
    16.2833,
    80.2833
  ],
  "SUPRAKANDI": [
    21.236,
    81.4587
  ],
  "SURA NUSSI": [
    21.4447,
    70.4447
  ],
  "SURAIMANPUR": [
    25.7833,
    83.2833
  ],
  "SURAJGARH": [
    25.7333,
    75.2333
  ],
  "SURAJKUNDA": [
    21.7333,
    85.3833
  ],
  "SURAJPAR BUS STAND": [
    23.2333,
    72.9667
  ],
  "SURAJPUR ROA": [
    20.9333,
    72.9333
  ],
  "SURANDAI BUS STAND": [
    9.9333,
    77.7333
  ],
  "SURAREDDIPAL": [
    24.1333,
    92.3667
  ],
  "SURASARAIGHA": [
    20.7333,
    81.2333
  ],
  "SURAT": [
    21.1833,
    72.8833
  ],
  "SURAT AIRPORT": [
    21.0667,
    72.8333
  ],
  "SURAT BUS STAND": [
    21.1833,
    72.8833
  ],
  "SURATGARH JN": [
    28.3333,
    74.3333
  ],
  "SURATHKAL": [
    12.9833,
    74.7833
  ],
  "SURATHKAL BUS STAND": [
    12.7833,
    74.7833
  ],
  "SURATKAL BUS STAND": [
    13.0167,
    74.7833
  ],
  "SURATPURA JN": [
    21.4442,
    85.4442
  ],
  "SURAVALI (H)": [
    25.7833,
    86.7833
  ],
  "SURELI": [
    23.7833,
    86.7833
  ],
  "SURENDRANAGA": [
    14.3333,
    76.6667
  ],
  "SURER": [
    22.7,
    88.3667
  ],
  "SURERA": [
    17.4447,
    78.4447
  ],
  "SURGAON BANJ": [
    21.2833,
    75.7833
  ],
  "SURIAWAN": [
    19.3833,
    80.3833
  ],
  "SURJAKAMAL": [
    29.9833,
    75.2833
  ],
  "SURJYAPUR": [
    23.3333,
    85.6333
  ],
  "SURLA ROAD": [
    24.2333,
    83.2333
  ],
  "SURPURA": [
    23.0833,
    72.7833
  ],
  "SUSKAL": [
    23.6333,
    86.2333
  ],
  "SUWANSA": [
    24.3833,
    82.3833
  ],
  "SUWASRA": [
    20.9559,
    75.4443
  ],
  "SWADINPUR": [
    20.7833,
    78.7833
  ],
  "SWAMI MALAI": [
    28.3833,
    77.3833
  ],
  "SWAMI NARAYA": [
    21.9333,
    72.7333
  ],
  "SWARUPGANJ": [
    20.9559,
    75.4443
  ],
  "T.KALLUPATTI BUS STAND": [
    9.3333,
    77.3333
  ],
  "T.SAKIBANDA": [
    22.7833,
    72.7833
  ],
  "TADA": [
    17.3833,
    78.3833
  ],
  "TADAKAL PUDI": [
    17.2333,
    81.2333
  ],
  "TADALI JN.": [
    20.7833,
    83.2833
  ],
  "TADEPALLI GU": [
    16.7833,
    80.2833
  ],
  "TADEPALLIGUDEM BUS STAND": [
    16.7833,
    81.2833
  ],
  "TADIPATRI": [
    11.2833,
    76.2833
  ],
  "TADIPATRI BUS STAND": [
    14.8333,
    78.3333
  ],
  "TADLAPUSAPAL": [
    21.5333,
    85.7333
  ],
  "TADUKU": [
    18.7833,
    79.2833
  ],
  "TADWAL": [
    16.9833,
    73.2833
  ],
  "TAGDI": [
    24.2833,
    76.2833
  ],
  "TAHERPUR": [
    27.3667,
    79.4667
  ],
  "TAHSIL BHADR": [
    23.2833,
    85.2833
  ],
  "TAHSIL FATEH": [
    22.321,
    72.789
  ],
  "TAIABPUR": [
    24.7333,
    81.3833
  ],
  "TAJ NAGAR": [
    28.5833,
    77.2833
  ],
  "TAJPUR": [
    23.6333,
    86.2333
  ],
  "TAJPUR DEHMA": [
    21.7833,
    76.2333
  ],
  "TAKARI": [
    25.4447,
    83.1119
  ],
  "TAKARKHEDE": [
    18.2333,
    73.7333
  ],
  "TAKAZHI": [
    23.1234,
    85.5678
  ],
  "TAKHA": [
    25.7833,
    82.0833
  ],
  "TAKHRAU HALT": [
    21.111,
    72.222
  ],
  "TAKI ROAD": [
    21.1333,
    78.9667
  ],
  "TAKIA": [
    23.2833,
    72.2833
  ],
  "TAKIPUR": [
    25.4444,
    72.4444
  ],
  "TAKIPUR HALT": [
    22.9553,
    75.8553
  ],
  "TAKLI": [
    19.1333,
    76.7833
  ],
  "TAKLIMIYA HA": [
    24.7833,
    92.7833
  ],
  "TAKSAL": [
    22.9553,
    75.8553
  ],
  "TAKU": [
    22.6333,
    85.2333
  ],
  "TALABURU": [
    23.4443,
    88.4443
  ],
  "TALADA BUS STAND": [
    21.2833,
    74.7833
  ],
  "TALAIVASAL": [
    24.7833,
    87.2833
  ],
  "TALAIYUTHU": [
    10.9667,
    78.0667
  ],
  "TALAJA BUS STAND": [
    21.4443,
    72.4443
  ],
  "TALAJA PANCH": [
    22.5333,
    83.3667
  ],
  "TALAKHAJURI": [
    25.9,
    91.0333
  ],
  "TALALA JN": [
    23.1333,
    88.7333
  ],
  "TALAMADUGU H": [
    15.7833,
    74.7833
  ],
  "TALAMANCHI": [
    16.2833,
    76.2833
  ],
  "TALANALLUR": [
    18.5333,
    83.3667
  ],
  "TALANDU": [
    21.5333,
    74.7333
  ],
  "TALAP": [
    22.5333,
    83.3667
  ],
  "TALARA": [
    22.4444,
    72.4444
  ],
  "TALAVLI": [
    17.2333,
    73.2333
  ],
  "TALBAHAT": [
    25.9667,
    78.7333
  ],
  "TALCHER": [
    21.7333,
    85.2333
  ],
  "TALCHER ROAD": [
    21.7833,
    86.0833
  ],
  "TALCHHAPAR": [
    26.4447,
    72.4447
  ],
  "TALDI": [
    21.1333,
    74.2333
  ],
  "TALEGAON": [
    18.2833,
    73.2833
  ],
  "TALEGAON BUS STAND": [
    18.7333,
    73.2333
  ],
  "TALGARIA": [
    17.3833,
    78.3833
  ],
  "TALGUPPA": [
    14.7833,
    75.2833
  ],
  "TALHERI BAZU": [
    23.0322,
    72.5333
  ],
  "TALIKOTI BUS STAND": [
    15.7833,
    76.3333
  ],
  "TALIPPARAMBA BUS STAND": [
    11.7333,
    75.7833
  ],
  "TALIT": [
    14.2333,
    76.2333
  ],
  "TALJHARI": [
    22.2833,
    88.7833
  ],
  "TALL JN.": [
    22.6553,
    88.3947
  ],
  "TALLA": [
    24.9333,
    91.9667
  ],
  "TALLI SAIDA": [
    17.7333,
    82.2333
  ],
  "TALMADLA": [
    19.2333,
    79.2333
  ],
  "TALNI": [
    21.7833,
    70.9833
  ],
  "TALODI": [
    21.55,
    74.7833
  ],
  "TALPUR": [
    24.8333,
    72.7333
  ],
  "TALVADIYA": [
    24.4447,
    88.4447
  ],
  "TALWANDI": [
    20.9559,
    75.4443
  ],
  "TALWANDI BUS STAND": [
    31.2833,
    74.2833
  ],
  "TALWARA JHIL": [
    22.3333,
    72.3333
  ],
  "TAMARAIPADI": [
    22.111,
    88.111
  ],
  "TAMBARAM": [
    12.9667,
    80.1333
  ],
  "TAMBARAM SAN": [
    12.9833,
    80.1833
  ],
  "TAMKUHI ROAD": [
    26.5667,
    83.0667
  ],
  "TAMLUK": [
    22.5333,
    88.0333
  ],
  "TAMNA": [
    23.1333,
    74.2333
  ],
  "TANAKALLU": [
    13.7833,
    63.7833
  ],
  "TANDA-URMAR": [
    24.7833,
    79.2333
  ],
  "TANDARAI": [
    11.75,
    79.7333
  ],
  "TANDAVAPURA": [
    15.2833,
    76.2833
  ],
  "TANDUR": [
    17.2333,
    77.7333
  ],
  "TANDWAL": [
    22.4444,
    91.4444
  ],
  "TANGARMUNDA": [
    21.4447,
    85.4447
  ],
  "TANGIRIAPAL": [
    21.4447,
    85.4447
  ],
  "TANGLA": [
    26.2333,
    91.2333
  ],
  "TANGRA": [
    22.6333,
    88.3667
  ],
  "TANGRABASULI": [
    23.3333,
    85.3333
  ],
  "TANGUTURU": [
    18.4333,
    79.3667
  ],
  "TANGUTURU BUS STAND": [
    15.7833,
    79.9667
  ],
  "TANIJAN": [
    21.5333,
    85.7333
  ],
  "TANJORE BUS STAND": [
    10.7833,
    79.2833
  ],
  "TANKUPPA": [
    16.7833,
    81.2833
  ],
  "TANTPUR": [
    23.2833,
    85.2833
  ],
  "TANUKU": [
    16.7833,
    81.7833
  ],
  "TANUKU ( BYPASS ) BUS STAND": [
    16.7333,
    81.7333
  ],
  "TANUKU BUS STAND": [
    16.7333,
    81.6333
  ],
  "TANUR": [
    10.7833,
    75.7833
  ],
  "TAPA": [
    24.6333,
    82.2333
  ],
  "TAPANG": [
    24.2833,
    72.2833
  ],
  "TAPASI": [
    22.2833,
    72.2833
  ],
  "TAPPA KHAJUR": [
    24.2833,
    85.2833
  ],
  "TAPRI JN.": [
    26.2333,
    82.2333
  ],
  "TARABARI": [
    23.3667,
    85.3667
  ],
  "TARADEVI": [
    20.7333,
    78.3667
  ],
  "TARAK NAGAR": [
    26.2833,
    80.2833
  ],
  "TARAKESHWAR": [
    30.3333,
    78.3333
  ],
  "TARANA ROAD": [
    21.1333,
    78.9667
  ],
  "TARAON": [
    26.7833,
    80.2833
  ],
  "TARAORI": [
    29.7833,
    76.3667
  ],
  "TARAPITH ROA": [
    24.2833,
    87.2833
  ],
  "TARAPUR": [
    19.3333,
    72.6667
  ],
  "TARCHHERA BA": [
    25.7833,
    77.7833
  ],
  "TAREGNA": [
    20.4567,
    74.8901
  ],
  "TARGAON": [
    23.3333,
    72.3333
  ],
  "TARI GOPPULA": [
    17.4447,
    77.4447
  ],
  "TARIASUJAN": [
    21.4447,
    78.4447
  ],
  "TARIGHAT": [
    23.1333,
    74.2333
  ],
  "TARIKERE": [
    13.2333,
    75.9667
  ],
  "TARLUPADU": [
    17.5678,
    78.9012
  ],
  "TARN TARAN": [
    31.7833,
    74.7833
  ],
  "TAROPA": [
    27.7833,
    95.7833
  ],
  "TARRA KALAN": [
    26.7833,
    80.7833
  ],
  "TARSAI": [
    24.7833,
    92.7833
  ],
  "TARSARAI": [
    26.4447,
    91.4447
  ],
  "TARUR": [
    24.5333,
    88.4333
  ],
  "TARWATA": [
    20.6333,
    76.6333
  ],
  "TATANAGAR JN": [
    22.4447,
    85.4447
  ],
  "TATAPPARAI": [
    10.7833,
    76.7833
  ],
  "TATASIGUA": [
    26.45,
    79.05
  ],
  "TATI": [
    24.6833,
    82.2333
  ],
  "TATI CHERLA": [
    18.3833,
    78.3833
  ],
  "TATIBAHAR": [
    22.7833,
    85.7333
  ],
  "TATIPAKA BUS STAND": [
    17.5333,
    81.7333
  ],
  "TATISILWAI": [
    23.7833,
    86.2333
  ],
  "TAUHEED": [
    21.5333,
    74.7333
  ],
  "TAVARGATTI": [
    15.2333,
    75.2333
  ],
  "TB DAM BUS STAND": [
    21.1333,
    78.9667
  ],
  "TBDAM BUS STAND": [
    17.3833,
    78.2833
  ],
  "TEEGAON": [
    19.3833,
    74.3833
  ],
  "TEGHRA": [
    23.3667,
    88.3667
  ],
  "TEHARKA": [
    24.4447,
    87.4447
  ],
  "TEHTA": [
    20.6333,
    70.9833
  ],
  "TEJGADH": [
    17.3333,
    76.5
  ],
  "TEJPURWA (HA": [
    24.7833,
    92.7833
  ],
  "TEK NEWAS": [
    23.0333,
    75.7333
  ],
  "TEKA BIGHA": [
    24.7833,
    88.2833
  ],
  "TEKKALI": [
    14.2333,
    80.2333
  ],
  "TEKKALI BUS STAND": [
    18.2833,
    84.2833
  ],
  "TEKTAR F": [
    24.0667,
    82.3667
  ],
  "TELAM": [
    22.7833,
    70.9833
  ],
  "TELAPROLU": [
    16.2833,
    81.2833
  ],
  "TELIA": [
    23.7333,
    86.2333
  ],
  "TELIAMURA": [
    22.7833,
    91.9333
  ],
  "TELO": [
    21.9333,
    72.7333
  ],
  "TELTA": [
    23.2833,
    72.2833
  ],
  "TEMBURU": [
    22.234,
    72.567
  ],
  "TEMPA": [
    21.111,
    72.222
  ],
  "TENALI BUS STAND": [
    16.3333,
    80.7833
  ],
  "TENALI JN.": [
    16.3833,
    80.7333
  ],
  "TENERI HALT": [
    19.2833,
    85.2833
  ],
  "TENGANMADA": [
    23.4442,
    86.4442
  ],
  "TENKASI": [
    8.9833,
    77.65
  ],
  "TENKASI BUS STAND": [
    8.9833,
    77.2833
  ],
  "TENNERU HALT": [
    16.3333,
    80.6333
  ],
  "TENUA DUMARI": [
    24.2333,
    82.2333
  ],
  "TENYA": [
    18.4444,
    77.4444
  ],
  "TERHA HALT": [
    25.7833,
    83.9833
  ],
  "TETELIA": [
    23.7833,
    86.7833
  ],
  "TETTU": [
    21.5333,
    85.7333
  ],
  "TETULMARI": [
    21.4443,
    72.4443
  ],
  "TEZNARAYANPU": [
    23.789,
    79.1123
  ],
  "THADI": [
    10.3333,
    76.3333
  ],
  "THAIYAT HAMI": [
    16.7833,
    80.7833
  ],
  "THAKKALAI BUS STAND": [
    10.8333,
    79.2333
  ],
  "THAKURBARI": [
    22.7833,
    88.2833
  ],
  "THAKURGANJ": [
    24.8833,
    82.2833
  ],
  "THAKURKUCHI": [
    24.2833,
    92.3667
  ],
  "THAKURLI": [
    20.1234,
    72.5678
  ],
  "THAKURNAGAR": [
    26.7833,
    91.7833
  ],
  "THAKURTOLA P": [
    23.2333,
    87.2333
  ],
  "THALAGUPPA BUS STAND": [
    15.4447,
    76.4447
  ],
  "THALAKU": [
    22.7333,
    72.7333
  ],
  "THALANGAI": [
    9.2333,
    77.2333
  ],
  "THALASSERY": [
    11.7323,
    75.5333
  ],
  "THALAYOLAPARAMBU BUS STAND": [
    9.733,
    76.444
  ],
  "THALERA": [
    25.1333,
    72.6333
  ],
  "THALLUR BUS STAND": [
    16.2333,
    80.7333
  ],
  "THALWARA": [
    22.7833,
    72.2833
  ],
  "THAM": [
    21.6333,
    79.0667
  ],
  "THAMARASSERY BUS STAND": [
    11.3333,
    75.6667
  ],
  "THAMLA MOGAN": [
    18.4444,
    79.3333
  ],
  "THAN": [
    8.9333,
    78.0833
  ],
  "THANA BHAWAN": [
    28.6333,
    77.2167
  ],
  "THANA BIHPUR": [
    24.1333,
    92.3667
  ],
  "THANDLA ROAD": [
    21.7833,
    70.9833
  ],
  "THANE": [
    19.186,
    72.9756
  ],
  "THANE BUS STAND": [
    19.1833,
    72.9333
  ],
  "THANESAR CIT": [
    29.9333,
    76.7833
  ],
  "THANGUNDI": [
    11.3333,
    76.3333
  ],
  "THANJAVUR BUS STAND": [
    10.7833,
    79.1333
  ],
  "THANJAVUR JN": [
    10.7742,
    79.1333
  ],
  "THANPAR NAGA": [
    22.4447,
    86.4447
  ],
  "THANSIT": [
    16.7333,
    81.6333
  ],
  "THARA": [
    17.3333,
    76.3333
  ],
  "THARSA": [
    8.9333,
    78.0833
  ],
  "THARWAI": [
    17.4444,
    76.3333
  ],
  "THASRA": [
    23.2833,
    72.2833
  ],
  "THATHANA MIT": [
    24.7833,
    72.7833
  ],
  "THATHANKULAM": [
    8.6333,
    77.0333
  ],
  "THAWE JN.": [
    25.7833,
    85.7833
  ],
  "THEH QALANDA": [
    21.4442,
    85.4442
  ],
  "THEKATTE BUS STAND": [
    13.7833,
    74.7833
  ],
  "THEKERAGURI": [
    26.4447,
    91.4447
  ],
  "THENI BUS STAND": [
    9.7833,
    77.2833
  ],
  "THERBAN HALT": [
    26.2833,
    88.2833
  ],
  "THERUBALI": [
    20.2833,
    84.2833
  ],
  "THIPPARTHI": [
    17.2333,
    75.2333
  ],
  "THIRTHALLI BUS STAND": [
    13.7333,
    75.2333
  ],
  "THIRUCHENDUR BUS STAND": [
    8.5333,
    78.0833
  ],
  "THIRUKADAYUR BUS STAND": [
    12.7833,
    79.9333
  ],
  "THIRUMANKALAM BUS STAND": [
    8.1333,
    79.2333
  ],
  "THIRUMAYAM BUS STAND": [
    9.9667,
    78.5333
  ],
  "THIRUMAYILAI": [
    12.9833,
    80.2333
  ],
  "THIRUMULLAIV": [
    10.7833,
    78.9833
  ],
  "THIRUNAGAR BUS STAND": [
    9.9333,
    78.7833
  ],
  "THIRUNALLAR BUS STAND": [
    11.1333,
    75.7333
  ],
  "THIRUNELVELI BUS STAND": [
    8.783,
    77.083
  ],
  "THIRUPATHUR BUS STAND": [
    9.7833,
    78.2833
  ],
  "THIRUTHURAIY": [
    24.6789,
    74.2234
  ],
  "THIRUTURAIPOONDI BUS STAND": [
    10.5333,
    79.7333
  ],
  "THIRUVADANAI BUS STAND": [
    9.321,
    78.789
  ],
  "THIRUVALLA BUS STAND": [
    9.2167,
    76.5333
  ],
  "THIRUVANNAMALAI BUS STAND": [
    12.2333,
    79.7333
  ],
  "THIRUVARUR BUS STAND": [
    10.7833,
    79.2333
  ],
  "THIRUVARUR J": [
    10.7333,
    79.7333
  ],
  "THISAYANVILAI BUS STAND": [
    8.1333,
    77.3833
  ],
  "THIVIM": [
    15.7333,
    73.9833
  ],
  "THODUPUZHA BUS STAND": [
    9.7833,
    76.7833
  ],
  "THOKKOTTU BUS STAND": [
    13.0833,
    74.7333
  ],
  "THOKUR": [
    26.4442,
    86.4442
  ],
  "THONDE BHAVI": [
    17.3833,
    78.3833
  ],
  "THONDI BUS STAND": [
    9.6333,
    78.6333
  ],
  "THONGANUR H": [
    16.3333,
    80.7833
  ],
  "THORANAGALLU BUS STAND": [
    15.2833,
    76.2833
  ],
  "THRISSUR (BYE PASS) BUS STAND": [
    10.5233,
    76.2167
  ],
  "THRISSUR BUS STAND": [
    10.5833,
    76.2167
  ],
  "THURAIYUR BUS STAND": [
    10.7833,
    78.7833
  ],
  "THURAVUR": [
    10.5333,
    76.2167
  ],
  "THURIA": [
    25.6333,
    84.6333
  ],
  "THUTHUKUDI BUS STAND": [
    8.1333,
    78.0333
  ],
  "THUWAVI": [
    10.0667,
    77.0667
  ],
  "TIBI": [
    19.7833,
    74.2833
  ],
  "TIHU": [
    27.7333,
    95.2333
  ],
  "TIK": [
    21.1333,
    74.2333
  ],
  "TIKAMGARH": [
    24.7833,
    79.7833
  ],
  "TIKANI": [
    23.0333,
    74.5333
  ],
  "TIKARIYA": [
    24.3667,
    91.4667
  ],
  "TIKAULI RAWA": [
    25.7833,
    86.7833
  ],
  "TIKEKARWADI": [
    20.6789,
    75.2345
  ],
  "TIKIAPARA": [
    24.2333,
    88.2333
  ],
  "TIKIRAPAL PH": [
    22.7833,
    88.2833
  ],
  "TIKIRI": [
    21.1333,
    74.2333
  ],
  "TIKKOTTI": [
    13.456,
    77.234
  ],
  "TIKRA PH": [
    23.4443,
    88.4443
  ],
  "TIKRI HALT": [
    28.7333,
    77.2333
  ],
  "TIKUNIA": [
    17.4447,
    78.4447
  ],
  "TILA": [
    28.2833,
    77.2833
  ],
  "TILAIYA": [
    24.1333,
    85.3667
  ],
  "TILAK BRIDGE": [
    28.7833,
    77.7833
  ],
  "TILARU": [
    24.333,
    82.667
  ],
  "TILATI": [
    24.5,
    88.4
  ],
  "TILAUNCHI": [
    24.1333,
    72.9667
  ],
  "TILBHITA": [
    24.7833,
    86.7833
  ],
  "TILBHUM": [
    22.7833,
    84.7333
  ],
  "TILDA": [
    20.9559,
    75.4443
  ],
  "TILDANGA": [
    22.2833,
    88.3667
  ],
  "TILHAR": [
    21.1333,
    74.2333
  ],
  "TILONIYA": [
    20.9559,
    75.4443
  ],
  "TILRATH": [
    26.2333,
    79.2333
  ],
  "TILWARA": [
    25.1333,
    82.6333
  ],
  "TIMARNI": [
    21.6333,
    76.3833
  ],
  "TIMBA ROAD J": [
    23.9333,
    73.7333
  ],
  "TIMBARVA": [
    16.7833,
    80.7833
  ],
  "TIMMACHIPURA": [
    16.4447,
    75.4447
  ],
  "TIMMANACHERL": [
    16.9833,
    76.9833
  ],
  "TIMMAPUR": [
    17.3667,
    81.9667
  ],
  "TIMMAPURAM H": [
    16.2833,
    78.2833
  ],
  "TIMTALA": [
    21.9667,
    78.9667
  ],
  "TIN MILE HAT": [
    25.2833,
    79.2833
  ],
  "TINAIGHAT": [
    21.4447,
    85.4443
  ],
  "TINDAULI": [
    27.2333,
    82.7333
  ],
  "TINDHARIA": [
    17.3667,
    78.0667
  ],
  "TINDIVANAM": [
    12.0667,
    79.7333
  ],
  "TINDIVANAM BUS STAND": [
    12.7833,
    79.7833
  ],
  "TINGRAI": [
    22.4447,
    88.4447
  ],
  "TINICH": [
    24.5833,
    73.6667
  ],
  "TINKHEDA": [
    21.9333,
    74.2333
  ],
  "TINNAPATTI": [
    9.7833,
    79.0667
  ],
  "TINPAHAR JN.": [
    24.2333,
    87.2333
  ],
  "TINPHERIA (H": [
    24.1333,
    92.3667
  ],
  "TINSUKIA JN.": [
    27.4833,
    95.7833
  ],
  "TIPKAI": [
    22.4444,
    72.4444
  ],
  "TIPLING": [
    21.4444,
    81.4444
  ],
  "TIPPAPUR HAL": [
    23.7333,
    82.2333
  ],
  "TIPPESANDRA": [
    18.1117,
    76.4443
  ],
  "TIPTUR": [
    13.2333,
    76.7333
  ],
  "TIRALDIH": [
    23.1333,
    74.1333
  ],
  "TIRODI": [
    17.2833,
    78.2833
  ],
  "TIRORA": [
    21.3667,
    78.3667
  ],
  "TIRUCHANUR": [
    13.2833,
    79.7833
  ],
  "TIRUCHCHULI": [
    10.2833,
    79.2833
  ],
  "TIRUCHENDUR": [
    8.7833,
    78.3333
  ],
  "TIRUCHENDUR BUS STAND": [
    8.7833,
    78.7833
  ],
  "TIRUCHENGODE BUS STAND": [
    10.7833,
    78.3833
  ],
  "TIRUCHIRAPPA": [
    10.7964,
    78.6739
  ],
  "TIRUKADAIYUR BUS STAND": [
    10.9333,
    79.6333
  ],
  "TIRUKKOVILUR": [
    12.4444,
    79.4444
  ],
  "TIRUMAIYAM": [
    10.6333,
    78.8333
  ],
  "TIRUMALAIRAY": [
    16.456,
    80.321
  ],
  "TIRUMALPUR": [
    21.4447,
    72.9833
  ],
  "TIRUMANGALAM": [
    13.2833,
    79.2833
  ],
  "TIRUMANGALAM BUS STAND": [
    8.1453,
    78.0114
  ],
  "TIRUMATHIKKU": [
    11.0833,
    78.7833
  ],
  "TIRUNAGESVAR": [
    12.1333,
    77.7333
  ],
  "TIRUNELVELI": [
    8.73,
    77.68
  ],
  "TIRUNELVELI BUS STAND": [
    8.7333,
    77.7333
  ],
  "TIRUNINRAVUR": [
    13.0833,
    80.2345
  ],
  "TIRUNNAVAYA": [
    24.65,
    88.55
  ],
  "TIRUPARANKUN": [
    10.9514,
    78.7128
  ],
  "TIRUPATI": [
    13.6667,
    79.4167
  ],
  "TIRUPATI BUS STAND": [
    13.6667,
    79.7333
  ],
  "TIRUPATI WES": [
    13.7833,
    79.2333
  ],
  "TIRUPATTUR": [
    12.0833,
    78.9833
  ],
  "TIRUPPACHETT": [
    14.9843,
    79.4753
  ],
  "TIRUPPADIRIP": [
    10.7833,
    78.2833
  ],
  "TIRUPPUR": [
    10.2333,
    77.2333
  ],
  "TIRUPPUVANAM": [
    10.2833,
    78.9833
  ],
  "TIRUPUR (AVINASHI) BUS STAND": [
    11.0667,
    77.3333
  ],
  "TIRUPUR BUS STAND": [
    11.0833,
    77.2833
  ],
  "TIRUR": [
    11.0333,
    75.7333
  ],
  "TIRUR BUS STAND": [
    10.9833,
    75.9833
  ],
  "TIRUSULAM": [
    13.3667,
    80.3667
  ],
  "TIRUTTANGAL": [
    9.7833,
    78.3833
  ],
  "TIRUTTANI": [
    13.3333,
    79.7333
  ],
  "TIRUVALAM": [
    12.2833,
    79.0667
  ],
  "TIRUVALANGAD": [
    8.7833,
    76.7833
  ],
  "TIRUVALLA": [
    9.2833,
    76.2833
  ],
  "TIRUVALLUR": [
    13.0833,
    79.2833
  ],
  "TIRUVANNAMAL": [
    13.6333,
    78.6333
  ],
  "TIRUVENNAMAL": [
    10.7833,
    79.2833
  ],
  "TIRUVERUMBUR": [
    10.7833,
    79.2833
  ],
  "TIRUVIDAIMAR": [
    10.0667,
    78.8333
  ],
  "TIRUVIZHA": [
    10.7333,
    79.7333
  ],
  "TIRUVOTTIYUR": [
    13.1333,
    80.2333
  ],
  "TISI": [
    26.7333,
    88.2333
  ],
  "TISUA": [
    21.7833,
    79.2833
  ],
  "TITA GARH": [
    21.3333,
    81.3333
  ],
  "TITABAR": [
    27.0333,
    95.7333
  ],
  "TITLA GARH J": [
    28.4442,
    77.1119
  ],
  "TITTE": [
    20.9333,
    74.2333
  ],
  "TITUR": [
    10.3333,
    76.3333
  ],
  "TITVALA": [
    19.2333,
    73.2333
  ],
  "TIVARI": [
    24.7333,
    81.3833
  ],
  "TNPL VELAYUTHAMPALAYAM BUS STAND": [
    11.0667,
    78.0667
  ],
  "TNPLVELAYUTHAMPALAYAM BUS STAND": [
    11.2333,
    78.2333
  ],
  "TODARPUR": [
    26.9833,
    76.2333
  ],
  "TODIYAPPULAM": [
    8.7333,
    77.2333
  ],
  "TOHANA": [
    30.0333,
    75.7333
  ],
  "TOKISUD": [
    24.3333,
    92.3333
  ],
  "TOKKUTTU": [
    18.2833,
    77.2833
  ],
  "TOKOPAL": [
    12.6333,
    75.0667
  ],
  "TOLAHUNSE": [
    21.4443,
    72.4443
  ],
  "TOLLY GANJ": [
    22.5697,
    88.3736
  ],
  "TOLRA": [
    20.2833,
    75.2333
  ],
  "TOMKA": [
    21.4447,
    70.4447
  ],
  "TONDALAGOPAV": [
    10.7833,
    78.7833
  ],
  "TONDAMANPATT": [
    18.3833,
    78.3833
  ],
  "TONDIARPET": [
    13.0833,
    80.2833
  ],
  "TONK BUS STAND": [
    26.1333,
    75.7833
  ],
  "TOPPUR": [
    20.7833,
    78.7833
  ],
  "TORANAGALLU": [
    14.7833,
    75.2833
  ],
  "TORANAGALLU BUS STAND": [
    15.7833,
    75.7833
  ],
  "TORANG": [
    26.7333,
    91.2333
  ],
  "TORANGULLA BUS STAND": [
    18.2833,
    82.2833
  ],
  "TORI": [
    24.0667,
    84.0667
  ],
  "TORNIYA": [
    23.1117,
    72.4443
  ],
  "TOTEWAHI HAL": [
    20.7833,
    75.2833
  ],
  "TOTIYAPALAIY": [
    10.7833,
    79.2833
  ],
  "TOVALAI H.": [
    9.2833,
    77.2833
  ],
  "TOZHUPPEDU": [
    11.3667,
    79.0667
  ],
  "TRASI BUS STAND": [
    13.6333,
    74.7667
  ],
  "TRIBEDIGANJ": [
    24.7333,
    87.2333
  ],
  "TRIBENI": [
    24.3333,
    92.3333
  ],
  "TRICHUR": [
    10.5289,
    76.1781
  ],
  "TRICHUR BUS STAND": [
    10.7833,
    76.2833
  ],
  "TRICHY BUS STAND": [
    10.7833,
    78.7833
  ],
  "TRIKARPUR": [
    16.2833,
    76.2833
  ],
  "TRIKKARIPUR BUS STAND": [
    12.2833,
    75.3667
  ],
  "TRILOCHAN MA": [
    24.4447,
    85.4447
  ],
  "TRILOKPUR (H": [
    26.3333,
    92.3333
  ],
  "TRIPAL": [
    23.0833,
    72.7833
  ],
  "TRIPUNITHURA BUS STAND": [
    9.9333,
    76.5333
  ],
  "TRIPUNITTURA": [
    11.111,
    76.111
  ],
  "TRIVANDRAM P": [
    8.5333,
    76.9333
  ],
  "TRIVANDRUM AIRPORT": [
    8.4833,
    76.8833
  ],
  "TRIVANDRUM BUS STAND": [
    8.4447,
    76.4447
  ],
  "TRIVANDRUM C": [
    8.4833,
    76.95
  ],
  "TRIVIKARAMDE": [
    24.8333,
    72.7333
  ],
  "TSUNDURU": [
    16.2833,
    80.7833
  ],
  "TUFANGANJ": [
    24.2833,
    91.7833
  ],
  "TUGALAKABAD": [
    27.7833,
    77.7833
  ],
  "TUGGALI": [
    26.9667,
    92.7667
  ],
  "TULIN": [
    17.4444,
    76.3333
  ],
  "TULJAPUR": [
    17.7333,
    75.7333
  ],
  "TULJAPUR BUS STAND": [
    17.5333,
    75.7833
  ],
  "TULSI ASHRAR": [
    21.1933,
    72.8333
  ],
  "TULSI NAGAR": [
    22.7833,
    72.9833
  ],
  "TULSIPUR": [
    26.45,
    79.05
  ],
  "TULUKAPATTI": [
    20.3333,
    75.3333
  ],
  "TUMBOLI H.": [
    14.7833,
    75.7833
  ],
  "TUMKUR": [
    13.3333,
    76.7833
  ],
  "TUMKUR BUS STAND": [
    13.3333,
    77.2833
  ],
  "TUMMALACHERU": [
    16.2833,
    80.2833
  ],
  "TUMMANAM GUT": [
    24.7833,
    92.7833
  ],
  "TUMSAR BUS STAND": [
    21.2833,
    79.7833
  ],
  "TUMSAR RD": [
    20.7833,
    79.2833
  ],
  "TUMSAR TOWN": [
    20.7333,
    79.3667
  ],
  "TUNDLA JN": [
    27.0833,
    78.2833
  ],
  "TUNG": [
    26.3456,
    85.6789
  ],
  "TUNI": [
    16.7833,
    81.7833
  ],
  "TUNI ( BYPASS ) BUS STAND": [
    17.1333,
    82.7333
  ],
  "TUNI BUS STAND": [
    17.5333,
    82.7333
  ],
  "TUNIA": [
    16.7833,
    81.2833
  ],
  "TUPKADIH": [
    21.4447,
    85.4447
  ],
  "TUREKALA ROA": [
    24.7833,
    92.7833
  ],
  "TURINJAPURAM": [
    10.9333,
    79.9333
  ],
  "TURKAPALLI": [
    18.0333,
    83.6333
  ],
  "TURKI": [
    20.9333,
    72.9333
  ],
  "TURTIPAR F": [
    23.789,
    72.456
  ],
  "TUTICORIN": [
    8.7833,
    78.7833
  ],
  "TUTIMELUR": [
    10.9667,
    78.7833
  ],
  "TUTUCORIN BUS STAND": [
    8.2333,
    77.7333
  ],
  "TUVVUR HALT": [
    17.2333,
    81.7333
  ],
  "TUWA": [
    24.4444,
    82.4444
  ],
  "TWINING GANJ": [
    22.5333,
    83.3667
  ],
  "TYADA": [
    23.7833,
    72.7833
  ],
  "TYAKAL": [
    16.7833,
    76.7833
  ],
  "UBARNI": [
    24.4333,
    72.7833
  ],
  "UCHANA": [
    29.7833,
    76.3667
  ],
  "UCHILA BUS STAND": [
    13.6333,
    74.1333
  ],
  "UCHIPPULI": [
    8.7833,
    77.2833
  ],
  "UDAIPUR": [
    24.2833,
    73.7833
  ],
  "UDAIPUR AIRPORT": [
    24.5833,
    73.65
  ],
  "UDAIPUR BUS STAND": [
    24.4167,
    73.9333
  ],
  "UDAIPUR CITY": [
    24.5833,
    73.6667
  ],
  "UDAIPURA": [
    24.3667,
    74.3667
  ],
  "UDAIRAMPUR": [
    26.4442,
    86.4442
  ],
  "UDALGURI": [
    26.3333,
    92.3333
  ],
  "UDALKACHHAR": [
    26.7333,
    92.7333
  ],
  "UDANGUDI BUS STAND": [
    9.7833,
    77.9833
  ],
  "UDASAR": [
    27.7833,
    74.4667
  ],
  "UDAYPUR KHUR": [
    24.7833,
    92.7833
  ],
  "UDGIR": [
    18.4444,
    77.4444
  ],
  "UDGIR BUS STAND": [
    18.3333,
    77.0667
  ],
  "UDHAGAMANDAL": [
    16.7833,
    81.2833
  ],
  "UDHAMPUR": [
    33.7833,
    75.2833
  ],
  "UDHNA JN.": [
    20.9333,
    72.9333
  ],
  "UDI MOR": [
    21.4447,
    72.9833
  ],
  "UDRAMSAR": [
    22.3833,
    72.0833
  ],
  "UDUMALAIPPET": [
    10.7833,
    79.7833
  ],
  "UDUMALPET BUS STAND": [
    10.5333,
    77.2333
  ],
  "UDUPI": [
    13.3547,
    74.7633
  ],
  "UDUPI BUS STAND": [
    13.3833,
    74.7833
  ],
  "UDVADA": [
    20.9333,
    72.9333
  ],
  "UDWANT NAGAR": [
    23.2833,
    72.2833
  ],
  "UDYANKHERI": [
    16.4447,
    75.4447
  ],
  "UDYAVARA BUS STAND": [
    13.1117,
    74.4443
  ],
  "UGAON": [
    23.4442,
    86.4442
  ],
  "UGAR KHURD": [
    28.0333,
    77.6333
  ],
  "UGARPUR": [
    22.1333,
    72.9667
  ],
  "UGNA": [
    24.7833,
    83.7833
  ],
  "UGRASENPUR": [
    21.2833,
    79.2833
  ],
  "UGU": [
    24.7167,
    79.0167
  ],
  "UJALVAV": [
    22.901,
    73.234
  ],
  "UJHANI": [
    29.3667,
    77.3667
  ],
  "UJIARPUR": [
    25.3333,
    86.3333
  ],
  "UJIRE BUS STAND": [
    12.9333,
    75.2333
  ],
  "UJJAIN BUS STAND": [
    23.1833,
    75.7333
  ],
  "UJJAIN JN": [
    23.1833,
    75.6833
  ],
  "UKAI SONGHAD": [
    21.7333,
    70.9667
  ],
  "UKHALI HALT": [
    23.4443,
    88.4443
  ],
  "UKHRA": [
    23.2833,
    85.2833
  ],
  "UKLANA": [
    20.6333,
    75.2333
  ],
  "UKSI": [
    17.35,
    73.4667
  ],
  "ULAVAPADU": [
    14.783,
    80.083
  ],
  "ULHASNAGAR": [
    19.2333,
    73.0333
  ],
  "ULHASNAGAR BUS STAND": [
    19.3333,
    73.3333
  ],
  "ULINDAKONDA": [
    16.7833,
    80.1667
  ],
  "ULLAL": [
    24.1333,
    82.2333
  ],
  "ULNA BHARI": [
    20.7333,
    72.8833
  ],
  "ULUBARIA": [
    24.8333,
    72.7333
  ],
  "ULUNDURPET": [
    11.7333,
    76.9833
  ],
  "UMALLA": [
    23.2333,
    74.6333
  ],
  "UMAR TALI": [
    24.1333,
    92.3667
  ],
  "UMARIA": [
    23.3333,
    80.3333
  ],
  "UMARKHED BUS STAND": [
    20.7333,
    78.3667
  ],
  "UMBERGAON RO": [
    20.3667,
    73.3667
  ],
  "UMBERMALLI": [
    11.111,
    76.111
  ],
  "UMDANAGAR": [
    21.3833,
    78.3833
  ],
  "UMED": [
    23.7833,
    88.2833
  ],
  "UMERDASHI": [
    16.7833,
    76.7833
  ],
  "UMESHNAGAR": [
    24.2833,
    85.2833
  ],
  "UMRAM": [
    25.61,
    85.13
  ],
  "UMRED": [
    20.7333,
    75.7333
  ],
  "UMRETH": [
    20.2833,
    75.2833
  ],
  "UMRI": [
    18.1167,
    77.4667
  ],
  "UMROLI": [
    23.1333,
    88.7333
  ],
  "UNA": [
    21.9833,
    75.9833
  ],
  "UNA BUS STAND": [
    31.4667,
    76.2833
  ],
  "UNA HIMACHAL": [
    31.2833,
    76.2833
  ],
  "UNAGATLA BUS STAND": [
    20.2833,
    73.2833
  ],
  "UNAULA": [
    23.1333,
    74.2333
  ],
  "UNAVA BUS STAND": [
    23.0333,
    72.7333
  ],
  "UNCHAHAR JN.": [
    26.2833,
    81.2833
  ],
  "UNCHAULIA": [
    26.2333,
    89.2333
  ],
  "UNCHDIH": [
    24.3333,
    92.3333
  ],
  "UNCHEHARA": [
    10.7833,
    78.2833
  ],
  "UNCHI BASSI": [
    30.2333,
    76.2333
  ],
  "UNDASA MADHA": [
    23.4442,
    86.4442
  ],
  "UNDI": [
    18.4333,
    79.3667
  ],
  "UNDI BUS STAND": [
    16.7333,
    81.3667
  ],
  "UNGUTURU": [
    17.7833,
    80.7833
  ],
  "UNGUTURU BUS STAND": [
    16.789,
    80.456
  ],
  "UNHEL": [
    32.2333,
    76.2333
  ],
  "UNJALUR": [
    24.1333,
    72.9667
  ],
  "UNJHA": [
    25.4447,
    71.4447
  ],
  "UNJHA BUS STAND": [
    23.7833,
    72.3833
  ],
  "UNKAL": [
    14.6333,
    75.9833
  ],
  "UNNAO JN.": [
    26.45,
    80.65
  ],
  "UNTARI ROAD": [
    26.4447,
    91.1113
  ],
  "UPARMAL": [
    16.8333,
    81.4667
  ],
  "UPLETA": [
    17.123,
    81.345
  ],
  "UPPAL": [
    17.3833,
    78.3833
  ],
  "UPPALA": [
    23.4442,
    86.4442
  ],
  "UPPALAVAI": [
    24.7833,
    72.7833
  ],
  "UPPALUR": [
    12.4444,
    79.4444
  ],
  "UPPINAKOTE BUS STAND": [
    12.1333,
    76.7333
  ],
  "UPPINANGADI BUS STAND": [
    11.9667,
    75.5833
  ],
  "UPPOOR BUS STAND": [
    17.6333,
    74.0833
  ],
  "UPPU GUNDURU": [
    14.7833,
    76.7833
  ],
  "UPPUNDA BUS STAND": [
    13.7333,
    74.7333
  ],
  "UREN": [
    18.3333,
    76.3333
  ],
  "URGA": [
    21.0667,
    79.2833
  ],
  "URKURA": [
    21.5333,
    74.7333
  ],
  "URLAM": [
    20.7333,
    85.2333
  ],
  "URMA": [
    16.2833,
    76.2833
  ],
  "URULI": [
    28.3833,
    77.3833
  ],
  "URWAN": [
    21.2833,
    72.2833
  ],
  "USALAPUR": [
    20.7333,
    78.3667
  ],
  "USIAKHAS HAL": [
    20.9333,
    76.9333
  ],
  "USKA BAZAR": [
    28.4442,
    77.1119
  ],
  "USMANABAD": [
    17.3333,
    76.3333
  ],
  "USMANABAD BUS STAND": [
    18.4447,
    75.4447
  ],
  "USMANPUR": [
    19.1333,
    76.7833
  ],
  "USRA": [
    17.4442,
    76.4442
  ],
  "UTARLAI": [
    24.9113,
    72.5333
  ],
  "UTARSANDA": [
    24.333,
    72.667
  ],
  "UTHAMAPALAYAM BUS STAND": [
    9.7833,
    77.3333
  ],
  "UTRAITIA JN": [
    24.7833,
    82.2333
  ],
  "UTRAN": [
    21.1333,
    82.7333
  ],
  "UTRI PURA": [
    17.2833,
    78.2833
  ],
  "UTTAMARKOVIL": [
    9.7833,
    76.7833
  ],
  "UTTANGAL MAN": [
    12.2333,
    76.2333
  ],
  "UTTAR RADHAN": [
    25.5333,
    86.1333
  ],
  "UTTARKATHANI": [
    26.2833,
    91.7833
  ],
  "UTTARPARA": [
    23.7833,
    88.2833
  ],
  "UTTUKULI": [
    10.7333,
    77.2333
  ],
  "V.KOTA BUS STAND": [
    15.5333,
    75.6333
  ],
  "VADADIYA": [
    20.9333,
    77.2333
  ],
  "VADAKANNIKAP": [
    12.3333,
    76.5667
  ],
  "VADAKARA": [
    11.4447,
    75.7323
  ],
  "VADAKKANCHERY BUS STAND": [
    10.4447,
    76.4447
  ],
  "VADAL": [
    16.7333,
    80.9333
  ],
  "VADALI LUTER": [
    21.4443,
    72.4443
  ],
  "VADALUR": [
    11.7833,
    76.7833
  ],
  "VADAMADURA": [
    10.2833,
    79.2833
  ],
  "VADANAM KURU": [
    14.1333,
    75.2333
  ],
  "VADAPALLI BUS STAND": [
    10.5333,
    76.2167
  ],
  "VADGAON": [
    16.5667,
    74.5833
  ],
  "VADGAON NILA": [
    17.9833,
    76.0667
  ],
  "VADHVANA": [
    22.6333,
    71.2333
  ],
  "VADIPPATTI": [
    9.7833,
    77.2333
  ],
  "VADIYA DEVLI": [
    22.1913,
    72.6464
  ],
  "VADLAMANNADU": [
    12.7833,
    79.9833
  ],
  "VADLAMUDI BUS STAND": [
    16.4667,
    80.7333
  ],
  "VADOD": [
    21.1553,
    88.3943
  ],
  "VADODARA AIRPORT": [
    21.3833,
    73.0833
  ],
  "VADODARA BUS STAND": [
    21.7833,
    72.7833
  ],
  "VADODARA JN.": [
    21.2833,
    72.7833
  ],
  "VADTAL SWAMI": [
    21.7833,
    74.2833
  ],
  "VAGHLI": [
    21.4447,
    85.4447
  ],
  "VAGHPURA": [
    23.7833,
    72.7333
  ],
  "VAGRA": [
    24.4333,
    82.2333
  ],
  "VAIBHAVWADI": [
    16.1333,
    74.7333
  ],
  "VAIDESWARANKOIL BUS STAND": [
    10.7333,
    79.3667
  ],
  "VAIKAM ROAD": [
    9.7833,
    76.5833
  ],
  "VAIKOM BUS STAND": [
    9.7833,
    76.7833
  ],
  "VAITARNA": [
    20.7333,
    75.7333
  ],
  "VAITHISVARAN": [
    24.3667,
    82.3667
  ],
  "VAIYAMPATTI": [
    10.6333,
    77.9833
  ],
  "VAKADA HALT": [
    17.4444,
    78.3333
  ],
  "VAKAV": [
    15.6233,
    73.8464
  ],
  "VALADAR": [
    26.2833,
    80.2833
  ],
  "VALADI": [
    11.2833,
    76.7833
  ],
  "VALANTARAVAI": [
    18.8901,
    73.5678
  ],
  "VALAPATTANAM": [
    8.5553,
    76.9333
  ],
  "VALAPPADI GA": [
    10.7833,
    77.9833
  ],
  "VALAPUZHA HA": [
    10.2833,
    76.2833
  ],
  "VALATHOOR": [
    13.0833,
    80.2833
  ],
  "VALAVANUR HA": [
    11.3333,
    79.6667
  ],
  "VALHA": [
    17.5333,
    81.7333
  ],
  "VALI GONDA": [
    18.7833,
    79.7833
  ],
  "VALIVADE": [
    17.2833,
    73.7833
  ],
  "VALLABH VIDH": [
    20.9559,
    75.4443
  ],
  "VALLABH VIDYANAGAR BUS STAND": [
    22.4333,
    72.7333
  ],
  "VALLABHVIDYANAGAR BUS STAND": [
    22.7333,
    72.3833
  ],
  "VALLAMPADUGA": [
    11.111,
    76.111
  ],
  "VALLATTOLNAG": [
    11.1333,
    76.2333
  ],
  "VALLIUKUNNU": [
    8.6333,
    76.7333
  ],
  "VALLIVEDU": [
    17.4442,
    78.4442
  ],
  "VALLIYUR": [
    10.111,
    77.111
  ],
  "VALLIYUR BUS STAND": [
    8.3333,
    77.3333
  ],
  "VALMIKINAGAR": [
    24.8333,
    72.7333
  ],
  "VALSAD": [
    20.7333,
    72.9667
  ],
  "VALSAD BUS STAND": [
    20.5833,
    72.9833
  ],
  "VAMANJOOR BUS STAND": [
    14.8233,
    74.4444
  ],
  "VAMBORI": [
    16.2833,
    80.7833
  ],
  "VANCHI MANIY": [
    17.1234,
    76.5678
  ],
  "VANDALUR": [
    13.0833,
    80.2833
  ],
  "VANDSE BUS STAND": [
    16.7833,
    73.6333
  ],
  "VANGAICHUNGP": [
    22.7833,
    88.2833
  ],
  "VANGANI": [
    19.7833,
    72.7833
  ],
  "VANGANUR": [
    14.4447,
    80.4447
  ],
  "VANGAON": [
    20.7333,
    78.3667
  ],
  "VANIAMKULAM BUS STAND": [
    10.7833,
    76.2333
  ],
  "VANIROAD": [
    26.2833,
    76.2833
  ],
  "VANIYAMBADI": [
    12.7833,
    78.2833
  ],
  "VANIYAMBALAM": [
    24.8333,
    72.7333
  ],
  "VANJIPALAIYA": [
    22.0333,
    84.6333
  ],
  "VAPI": [
    20.6767,
    72.9333
  ],
  "VAPI BUS STAND": [
    20.7333,
    72.9833
  ],
  "VARADAPUR": [
    17.3667,
    78.5167
  ],
  "VARAGANI BUS STAND": [
    21.4442,
    85.4442
  ],
  "VARAHI": [
    11.111,
    76.111
  ],
  "VARAKALPATTU": [
    12.9667,
    79.7333
  ],
  "VARANASI AIRPORT": [
    25.4333,
    82.9833
  ],
  "VARANASI BUS STAND": [
    25.2833,
    82.9667
  ],
  "VARANASI CIT": [
    25.317,
    82.983
  ],
  "VARANASI JN.": [
    25.2833,
    82.9833
  ],
  "VARANGAON": [
    22.3333,
    82.3333
  ],
  "VARANGAON BUS STAND": [
    20.7333,
    75.7333
  ],
  "VAREDIA": [
    20.3333,
    73.3333
  ],
  "VARKALA": [
    8.7833,
    76.7833
  ],
  "VARNAMA": [
    23.2167,
    72.0667
  ],
  "VARTREJ": [
    22.5333,
    83.3667
  ],
  "VARUD": [
    20.6333,
    77.2333
  ],
  "VARVALA": [
    22.1333,
    77.7333
  ],
  "VASAD JN.": [
    20.7333,
    72.9667
  ],
  "VASAI ROAD": [
    19.2833,
    72.9833
  ],
  "VASCO BUS STAND": [
    15.4333,
    73.8833
  ],
  "VASCO-DA-GAM": [
    15.4333,
    73.7333
  ],
  "VASHI": [
    19.0333,
    73.1333
  ],
  "VASHI BUS STAND": [
    19.0333,
    73.0833
  ],
  "VASIND": [
    23.4442,
    86.4442
  ],
  "VASTRAPUR": [
    13.2833,
    74.7833
  ],
  "VASUDEVANALLUR BUS STAND": [
    14.7833,
    75.7833
  ],
  "VATHALAGUNDU BUS STAND": [
    9.7833,
    77.2833
  ],
  "VATHAR BUS STAND": [
    19.0667,
    73.0833
  ],
  "VATLUR": [
    14.2333,
    79.2333
  ],
  "VATVA": [
    23.8833,
    82.2333
  ],
  "VAVADI KHURD": [
    21.7333,
    72.9667
  ],
  "VAVANIYA": [
    20.9333,
    72.9333
  ],
  "VAVDI": [
    23.3333,
    85.6333
  ],
  "VAVERA": [
    17.7833,
    82.2833
  ],
  "VAYALAR": [
    8.4447,
    76.4447
  ],
  "VAYALPADU": [
    13.4443,
    80.4443
  ],
  "VAYOR BUS STAND": [
    16.7833,
    76.7833
  ],
  "VAZEER PUR": [
    28.4447,
    77.4447
  ],
  "VAZHAKULAM BUS STAND": [
    9.8333,
    76.3333
  ],
  "VEDACHANDUR BUS STAND": [
    9.5333,
    77.9333
  ],
  "VEDAYAPALEM": [
    14.3667,
    80.3667
  ],
  "VEDCHHA": [
    22.5333,
    83.3667
  ],
  "VEER": [
    23.0322,
    72.5333
  ],
  "VEERASIGAMANI BUS STAND": [
    10.2833,
    77.7833
  ],
  "VEERAVASARAM BUS STAND": [
    16.7833,
    81.3833
  ],
  "VEGENDLA X ROAD BUS STAND": [
    14.1333,
    78.7333
  ],
  "VEJALAKA": [
    22.5833,
    88.3833
  ],
  "VEJANDLA": [
    21.4442,
    85.4442
  ],
  "VELACHEERY": [
    13.0333,
    80.2333
  ],
  "VELACHERY": [
    12.9833,
    80.2833
  ],
  "VELANGI BUS STAND": [
    17.4823,
    78.1234
  ],
  "VELANGI HALT": [
    11.9333,
    75.7333
  ],
  "VELANKANNI": [
    10.7333,
    79.7333
  ],
  "VELANKANNI BUS STAND": [
    10.7333,
    79.8333
  ],
  "VELAYUTHAMPALAYAM BUS STAND": [
    10.7833,
    77.2833
  ],
  "VELDURTI": [
    24.4444,
    82.4444
  ],
  "VELI H.": [
    8.4442,
    76.9443
  ],
  "VELIPPALAIYA": [
    10.4447,
    76.4447
  ],
  "VELLAKOVIL BUS STAND": [
    8.2833,
    77.6833
  ],
  "VELLALCHERUV": [
    11.2833,
    76.7833
  ],
  "VELLANUR": [
    17.5333,
    82.7333
  ],
  "VELLARAKKAD": [
    11.111,
    76.111
  ],
  "VELLAYIL HAL": [
    11.2833,
    75.7833
  ],
  "VELLIYANAI": [
    8.783,
    77.083
  ],
  "VELLORE BUS STAND": [
    12.8833,
    79.1333
  ],
  "VELLORE CANT": [
    12.9243,
    79.1833
  ],
  "VELLORE TOWN": [
    12.8833,
    79.1333
  ],
  "VELLUR HALT": [
    11.2333,
    78.9667
  ],
  "VELPURU HALT": [
    15.9333,
    78.2833
  ],
  "VEMULAPADU": [
    17.4447,
    78.4447
  ],
  "VEMURU HALT": [
    14.0333,
    79.6333
  ],
  "VENDODU": [
    12.6333,
    75.1333
  ],
  "VENDRA HALT": [
    22.3333,
    82.3333
  ],
  "VENKATACHALE": [
    18.4444,
    83.3333
  ],
  "VENKATAGIRI": [
    18.2833,
    82.7833
  ],
  "VENKATAGIRIK": [
    20.9559,
    75.4443
  ],
  "VENKATAM PAL": [
    15.9333,
    78.2833
  ],
  "VENKATANARAS": [
    14.7333,
    80.3833
  ],
  "VENKATESHAPU": [
    14.7833,
    79.2333
  ],
  "VENKATNAGAR": [
    14.3333,
    77.3333
  ],
  "VENOOR BUS STAND": [
    13.3333,
    74.7833
  ],
  "VENTRAPRAGAD": [
    16.3333,
    76.6667
  ],
  "VEPAGUNTA": [
    18.4333,
    79.3667
  ],
  "VEPPAMPATTU": [
    13.0833,
    80.0833
  ],
  "VERAVAL": [
    20.7833,
    70.7833
  ],
  "VERAVAL BUS STAND": [
    20.9333,
    70.7833
  ],
  "VERAVAL MG": [
    20.7833,
    70.9833
  ],
  "VERAVALI": [
    23.123,
    85.456
  ],
  "VERKA JN.": [
    22.111,
    79.222
  ],
  "VERNA": [
    23.3667,
    85.3667
  ],
  "VETAPALEM": [
    16.3333,
    80.7333
  ],
  "VETAPALEM BUS STAND": [
    15.7333,
    80.7333
  ],
  "VEYSARPADI": [
    13.0833,
    80.2333
  ],
  "VGA AIRPORT": [
    15.3333,
    74.1333
  ],
  "VIDHYA NAGAR BUS STAND": [
    23.2167,
    72.5333
  ],
  "VIDISHA": [
    23.3833,
    77.65
  ],
  "VIDURASWATTH": [
    23.1333,
    88.2333
  ],
  "VIDYA NAGAR": [
    20.7333,
    78.3667
  ],
  "VIDYAPATINAG": [
    16.901,
    81.123
  ],
  "VIDYASAGAR": [
    22.2833,
    88.2833
  ],
  "VIDYAVIHAR": [
    21.1333,
    74.2333
  ],
  "VIGNAN LARA COLLEGE BUS STAND": [
    17.6333,
    78.9833
  ],
  "VIJAPADI ROA": [
    24.3833,
    84.3833
  ],
  "VIJAPUR": [
    16.7833,
    75.2833
  ],
  "VIJAY NAGAR BUS STAND": [
    22.2833,
    75.7833
  ],
  "VIJAYA NAGAR": [
    12.9833,
    77.2833
  ],
  "VIJAYAMANGAL": [
    16.3667,
    80.3667
  ],
  "VIJAYANAGARAM BUS STAND": [
    18.7833,
    83.2833
  ],
  "VIJAYAWADA BUS STAND": [
    16.5333,
    80.6667
  ],
  "VIJAYNAGAR BUS STAND": [
    15.3833,
    75.7833
  ],
  "VIJAYPUR": [
    33.7833,
    75.3833
  ],
  "VIJAYPUR JAM": [
    21.4447,
    85.4447
  ],
  "VIJAYSOTA": [
    16.2833,
    75.2833
  ],
  "VIJAYWADA JN": [
    16.4447,
    80.4447
  ],
  "VIJJESWARAM BUS STAND": [
    16.2833,
    80.7833
  ],
  "VIKHRAN ROAD": [
    23.1117,
    72.4443
  ],
  "VIKHROLI": [
    19.0833,
    72.9167
  ],
  "VIKRABAD JN.": [
    24.1333,
    72.7333
  ],
  "VIKRAM NAGAR": [
    12.2317,
    77.0114
  ],
  "VIKRAMGARH A": [
    16.7333,
    81.6333
  ],
  "VIKRAVANDI": [
    23.3833,
    75.7833
  ],
  "VILAD": [
    17.4442,
    76.4442
  ],
  "VILATHIKULAM BUS STAND": [
    9.2333,
    78.2333
  ],
  "VILAVADE": [
    16.2833,
    73.2833
  ],
  "VILAYAT KALA": [
    25.7833,
    82.0833
  ],
  "VILLIAMBAKKA": [
    14.3833,
    79.3833
  ],
  "VILLIANUR HA": [
    12.7833,
    79.7833
  ],
  "VILLIVAKKAM": [
    13.0667,
    80.0667
  ],
  "VILLUPURAM BUS STAND": [
    11.2333,
    79.2333
  ],
  "VILLUPURAM J": [
    11.3667,
    79.3667
  ],
  "VINDHYACHAL": [
    24.6333,
    83.0833
  ],
  "VINHERE": [
    20.7333,
    72.9833
  ],
  "VINNAMANGALA": [
    12.9833,
    77.2833
  ],
  "VINUKONDA": [
    16.7833,
    80.0667
  ],
  "VIRA VALLI H": [
    17.7833,
    74.7833
  ],
  "VIRAMGAM JN": [
    22.7333,
    72.9833
  ],
  "VIRANI ALUR": [
    13.2333,
    74.9833
  ],
  "VIRAPANDY RO": [
    10.2833,
    76.2833
  ],
  "VIRAPUR": [
    21.7833,
    76.7833
  ],
  "VIRAR": [
    19.9833,
    72.8333
  ],
  "VIRARAKKIYAM": [
    8.7333,
    77.2333
  ],
  "VIRAVANALLUR": [
    8.2333,
    77.2333
  ],
  "VIRAVASARAM": [
    16.6333,
    81.6333
  ],
  "VIRBHADRA": [
    23.7833,
    80.7833
  ],
  "VIROCHANNAGA": [
    14.4333,
    75.9333
  ],
  "VIRPUR": [
    21.4447,
    78.4447
  ],
  "VIRUDHACHALAM BUS STAND": [
    11.0833,
    79.5833
  ],
  "VIRUDUNAGAR": [
    9.7833,
    77.7333
  ],
  "VIRUDUNAGAR BUS STAND": [
    9.0667,
    77.7333
  ],
  "VIRUTHUNAGAR BUS STAND": [
    9.5833,
    77.4667
  ],
  "VISAKHAPATNA": [
    17.6833,
    83.2833
  ],
  "VISAKHAPATNAM AIRPORT": [
    17.7333,
    83.1833
  ],
  "VISAKHAPATNAM BUS STAND": [
    17.7167,
    83.2833
  ],
  "VISAPUR": [
    18.7833,
    68.7833
  ],
  "VISAVADAR": [
    23.7833,
    70.7833
  ],
  "VISHNUPUR BA": [
    24.4447,
    72.4447
  ],
  "VISHNUPURAM": [
    23.2333,
    87.2333
  ],
  "VISHRAMBAG": [
    19.9667,
    73.8333
  ],
  "VISHWAMITRI": [
    22.2833,
    72.7833
  ],
  "VISHWANATH C": [
    17.7833,
    76.7833
  ],
  "VITA BUS STAND": [
    17.2833,
    73.7833
  ],
  "VITHALWADI": [
    17.2833,
    75.2833
  ],
  "VIVEK VIHAR": [
    28.6833,
    77.3667
  ],
  "VIVEKANANDA": [
    23.1333,
    74.2333
  ],
  "VIVEKANANDPU": [
    19.0833,
    72.9833
  ],
  "VIZIANAGARAM": [
    18.0833,
    83.3833
  ],
  "VONDH": [
    21.7833,
    74.7833
  ],
  "VRIDDHACHALA": [
    23.7833,
    77.7833
  ],
  "VRIDHA CHALA": [
    22.1333,
    73.7333
  ],
  "VRINDABAN RO": [
    27.7833,
    77.7833
  ],
  "VRINDAVAN": [
    27.4447,
    77.4447
  ],
  "VYARA": [
    21.7833,
    70.9833
  ],
  "VYARA BUS STAND": [
    21.3333,
    73.3333
  ],
  "VYASANAGAR": [
    22.1913,
    72.6464
  ],
  "VYTHIRI BUS STAND": [
    11.2833,
    76.0833
  ],
  "VYTILLA BUS STAND": [
    9.9364,
    76.3224
  ],
  "WADAKANCHERI": [
    10.2333,
    76.2333
  ],
  "WADEGAON": [
    19.7833,
    76.7833
  ],
  "WADHWAN CITY": [
    21.4447,
    70.4447
  ],
  "WADI JN.": [
    17.1234,
    77.789
  ],
  "WADIARAM": [
    21.1333,
    82.7333
  ],
  "WADODA": [
    21.5333,
    74.7333
  ],
  "WADRENGDISA": [
    17.3333,
    78.3333
  ],
  "WADSA": [
    22.7833,
    73.0833
  ],
  "WADSINGE": [
    22.1333,
    72.9667
  ],
  "WADWALNAGNAT": [
    23.4442,
    74.4442
  ],
  "WAGHODA": [
    22.4447,
    86.4447
  ],
  "WAGHOLI": [
    18.2333,
    73.6333
  ],
  "WAI BUS STAND": [
    17.7833,
    74.2833
  ],
  "WAIR": [
    20.0333,
    75.6333
  ],
  "WALAJABAD": [
    20.7333,
    72.9667
  ],
  "WALAJAH ROAD": [
    13.05,
    79.2333
  ],
  "WALAYAR": [
    10.7833,
    76.2833
  ],
  "WALAYAR BUS STAND": [
    10.7333,
    76.7333
  ],
  "WALGAON": [
    20.1234,
    74.5678
  ],
  "WANABAR HALT": [
    22.4447,
    88.4447
  ],
  "WANDAL": [
    15.8333,
    76.7833
  ],
  "WANDER JATAN": [
    32.3667,
    75.4667
  ],
  "WANEGAON HAL": [
    19.2833,
    74.2833
  ],
  "WANGAPALLI": [
    17.3667,
    78.3667
  ],
  "WANI": [
    20.2833,
    79.2833
  ],
  "WANI BUS STAND": [
    20.2333,
    79.2333
  ],
  "WANKANER": [
    23.7833,
    69.7833
  ],
  "WANKANER CIT": [
    22.7833,
    70.9833
  ],
  "WANPARTI ROA": [
    23.7833,
    86.7833
  ],
  "WANSJALIYA J": [
    21.9333,
    72.7333
  ],
  "WARANGAL": [
    17.9667,
    79.5833
  ],
  "WARASEONI": [
    21.2833,
    76.2833
  ],
  "WARDHA BUS STAND": [
    20.6333,
    78.6333
  ],
  "WARDHA JN.": [
    20.6833,
    78.7833
  ],
  "WARIA": [
    21.2833,
    72.2833
  ],
  "WARIGAON NEW": [
    28.4667,
    77.35
  ],
  "WARISALIGANJ": [
    24.4833,
    88.3833
  ],
  "WARISGANJ HA": [
    23.2345,
    75.6789
  ],
  "WARORA": [
    17.4447,
    77.4447
  ],
  "WARUD ORANGE": [
    20.9833,
    78.9833
  ],
  "WASHERMANPET": [
    13.0833,
    80.2667
  ],
  "WASHIM": [
    19.7833,
    76.2833
  ],
  "WASHIM BUS STAND": [
    20.2833,
    77.2833
  ],
  "WASHIMBE": [
    20.9333,
    74.2333
  ],
  "WASUD": [
    24.9333,
    91.9667
  ],
  "WATAR BUS STAND": [
    16.9333,
    75.2333
  ],
  "WATHAR": [
    24.7833,
    85.2333
  ],
  "WAZERGANJ": [
    23.2333,
    88.3833
  ],
  "WELLINGTON": [
    21.111,
    87.111
  ],
  "WENA": [
    16.1333,
    76.3667
  ],
  "WEST CABIN T": [
    24.2833,
    88.2833
  ],
  "WEST HILL": [
    22.7833,
    88.3667
  ],
  "WHITE FIELD": [
    17.5833,
    78.3333
  ],
  "WIHIRGAON": [
    24.4444,
    82.4444
  ],
  "WIMCO NAGAR": [
    18.7833,
    72.2833
  ],
  "WIRUR": [
    20.7833,
    75.2833
  ],
  "WRS COLONY": [
    17.6333,
    75.8833
  ],
  "WYNDHAMGANJ": [
    22.7833,
    72.7833
  ],
  "YADALAPUR": [
    16.7833,
    80.7833
  ],
  "YADGIR": [
    16.7833,
    76.7833
  ],
  "YADSHI BUS STAND": [
    21.1333,
    78.9667
  ],
  "YADTHARE BUS STAND": [
    24.3333,
    82.2333
  ],
  "YADUDIH": [
    24.7333,
    81.3833
  ],
  "YADUGRAM BH": [
    24.6333,
    84.0333
  ],
  "YADVENDRANAG": [
    17.4333,
    81.9667
  ],
  "YAKUT PURA": [
    22.9553,
    75.8553
  ],
  "YALBURGA BUS STAND": [
    17.2833,
    76.2833
  ],
  "YALVIGI": [
    16.2833,
    75.2833
  ],
  "YAMUNA BRIDG": [
    28.6333,
    77.2333
  ],
  "YAMUNA SOUTH": [
    22.6553,
    88.3947
  ],
  "YAMUNANAGER": [
    22.678,
    72.456
  ],
  "YANAM BUS STAND": [
    16.7333,
    82.2333
  ],
  "YAQUTGANJ (H": [
    24.2833,
    88.2833
  ],
  "YARAGATTI BUS STAND": [
    14.7833,
    75.7833
  ],
  "YARAGOPPA H": [
    14.3333,
    75.3333
  ],
  "YAVATMAL BUS STAND": [
    20.2833,
    78.7833
  ],
  "YAWARPURA": [
    24.7833,
    76.7833
  ],
  "YEDAMANGALA": [
    13.7833,
    74.7833
  ],
  "YEDAPADAV BUS STAND": [
    13.4447,
    74.1113
  ],
  "YEDAPALLI  H": [
    17.2833,
    81.7833
  ],
  "YEDIYYURU": [
    14.2833,
    76.9833
  ],
  "YEDSI": [
    21.2833,
    75.7833
  ],
  "YELAHANKA JN": [
    13.0333,
    77.6333
  ],
  "YELGUR": [
    16.5833,
    76.75
  ],
  "YELIYUR": [
    11.111,
    76.111
  ],
  "YELLAKARU": [
    15.9333,
    78.2833
  ],
  "YELLAPUR BUS STAND": [
    15.7333,
    74.7333
  ],
  "YENUGONDA HA": [
    16.2167,
    80.5333
  ],
  "YEOLA": [
    26.2833,
    74.2833
  ],
  "YEOLA BUS STAND": [
    20.0833,
    74.3667
  ],
  "YERMAL BUS STAND": [
    13.1117,
    74.4443
  ],
  "YERMARAS": [
    13.7833,
    74.7833
  ],
  "YERPEDU": [
    13.6667,
    79.7333
  ],
  "YERRA GUNTLA": [
    16.2333,
    80.2333
  ],
  "YERRAGUDIPAD": [
    14.7833,
    75.2833
  ],
  "YERRAVARAM BUS STAND": [
    17.4442,
    76.4442
  ],
  "YESVANTPUR J": [
    12.9667,
    77.5833
  ],
  "YEULKHED": [
    17.2833,
    75.2833
  ],
  "YEVAT": [
    17.5333,
    81.7333
  ],
  "YUSUFPUR": [
    23.0833,
    72.7833
  ],
  "ZAFARABAD JN": [
    24.6333,
    82.6333
  ],
  "ZAHEERABAD BUS STAND": [
    17.7833,
    77.7833
  ],
  "ZAHIRABAD": [
    17.2833,
    78.2833
  ],
  "ZAHIRABAD BUS STAND": [
    17.3667,
    77.3667
  ],
  "ZAMANIA": [
    24.7833,
    86.2833
  ],
  "ZAMPANI HALT": [
    22.3333,
    82.3333
  ],
  "ZANGALAPALLE": [
    13.7833,
    79.2833
  ],
  "ZARAP": [
    15.7833,
    73.7833
  ],
  "ZERPUR PALI": [
    23.2833,
    72.2833
  ],
  "ZINDPURA (HA": [
    19.7833,
    75.2833
  ],
  "ZORAWARPURA": [
    25.1333,
    72.6333
  ]
};
export default STATION_COORDS;
