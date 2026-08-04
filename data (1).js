// ── COURSES ─────────────────────────────────────────────────────
const COURSES = {
  science:[
    {v:'medicine',l:'Medicine & Surgery',s:['english','biology','chemistry','physics']},
    {v:'pharmacy',l:'Pharmacy',s:['english','biology','chemistry','physics']},
    {v:'nursing',l:'Nursing',s:['english','biology','chemistry','physics']},
    {v:'engineering',l:'Engineering',s:['english','math','physics','chemistry']},
    {v:'computer-sci',l:'Computer Science',s:['english','math','physics','chemistry']},
    {v:'biochemistry',l:'Biochemistry',s:['english','biology','chemistry','physics']},
    {v:'microbiology',l:'Microbiology',s:['english','biology','chemistry','physics']},
    {v:'geology',l:'Geology',s:['english','math','physics','chemistry']},
    {v:'agric-sci',l:'Agricultural Science',s:['english','biology','chemistry','agric']},
    {v:'food-sci',l:'Food Science & Technology',s:['english','biology','chemistry','physics']},
    {v:'statistics',l:'Statistics',s:['english','math','physics','chemistry']},
    {v:'optometry',l:'Optometry',s:['english','biology','chemistry','physics']},
    {v:'dentistry',l:'Dentistry',s:['english','biology','chemistry','physics']},
    {v:'vet-med',l:'Veterinary Medicine',s:['english','biology','chemistry','physics']},
    {v:'anatomy',l:'Anatomy',s:['english','biology','chemistry','physics']},
    {v:'physiology',l:'Physiology',s:['english','biology','chemistry','physics']},
  ],
  art:[
    {v:'law',l:'Law',s:['english','literature','government','crk']},
    {v:'english-lit',l:'English & Literary Studies',s:['english','literature','government','history']},
    {v:'mass-comm',l:'Mass Communication',s:['english','literature','government','crk']},
    {v:'linguistics',l:'Linguistics',s:['english','literature','yoruba','igbo']},
    {v:'philosophy',l:'Philosophy',s:['english','literature','history','government']},
    {v:'theatre-arts',l:'Theatre Arts',s:['english','literature','government','history']},
    {v:'history',l:'History & International Studies',s:['english','history','government','crk']},
    {v:'fine-arts',l:'Fine & Applied Arts',s:['english','literature','government','crk']},
    {v:'music',l:'Music',s:['english','literature','government','history']},
    {v:'religious',l:'Religious Studies',s:['english','crk','history','government']},
    {v:'arabic',l:'Arabic & Islamic Studies',s:['english','hausa','history','government']},
    {v:'islamic',l:'Islamic Studies',s:['english','hausa','history','government']},
  ],
  commercial:[
    {v:'accounting',l:'Accounting',s:['english','math','economics','accounting']},
    {v:'banking',l:'Banking & Finance',s:['english','math','economics','accounting']},
    {v:'business-admin',l:'Business Administration',s:['english','math','economics','commerce']},
    {v:'economics',l:'Economics',s:['english','math','economics','government']},
    {v:'marketing',l:'Marketing',s:['english','math','economics','commerce']},
    {v:'public-admin',l:'Public Administration',s:['english','math','economics','government']},
    {v:'psychology',l:'Psychology',s:['english','math','economics','biology']},
    {v:'sociology',l:'Sociology',s:['english','math','economics','government']},
    {v:'pol-science',l:'Political Science',s:['english','government','history','economics']},
    {v:'insurance',l:'Insurance',s:['english','math','economics','commerce']},
    {v:'estate-mgmt',l:'Estate Management',s:['english','math','economics','geography']},
    {v:'criminology',l:'Criminology',s:['english','math','economics','government']},
  ]
};

const SUBJ_NAMES = {
  english:'Use of English', math:'Mathematics', biology:'Biology',
  chemistry:'Chemistry', physics:'Physics', economics:'Economics',
  government:'Government', literature:'Literature in English',
  accounting:'Accounting', commerce:'Commerce', geography:'Geography',
  history:'History', crk:'Christian Religious Knowledge',
  yoruba:'Yoruba', igbo:'Igbo', hausa:'Hausa', agric:'Agricultural Science'
};

// ── PAST QUESTIONS ───────────────────────────────────────────────
const QUESTIONS = {
  english:[
    {y:2024,q:"Choose the word nearest in meaning to IMPROMPTU: The president gave an impromptu speech.",opts:["prepared","rehearsed","spontaneous","emotional"],a:2,exp:"IMPROMPTU means done without preparation. SPONTANEOUS is its nearest synonym."},
    {y:2024,q:"In 'Neither the students nor the teacher was present', the subject of 'was' is:",opts:["students","neither","teacher","both"],a:2,exp:"With 'neither...nor', the verb agrees with the nearer subject — 'teacher' (singular), so 'was' is correct."},
    {y:2024,q:"Which sentence is grammatically correct?",opts:["Each of the boys have a pen","Each of the boys has a pen","Each of the boys are having a pen","Each of the boys had have a pen"],a:1,exp:"'Each' is singular and requires a singular verb. 'Each of the boys has a pen' is correct."},
    {y:2023,q:"The plural of 'criterion' is:",opts:["criterions","criteria","criterias","criterion"],a:1,exp:"The correct plural of 'criterion' (from Greek) is 'criteria'. Commonly tested in JAMB."},
    {y:2023,q:"Choose the correct option: The thief was caught ______ the act.",opts:["on","in","at","by"],a:1,exp:"The correct idiom is 'caught IN the act'. This is a fixed prepositional expression."},
    {y:2023,q:"Which is a synonym of VERBOSE?",opts:["concise","wordy","silent","brief"],a:1,exp:"VERBOSE means using too many words. Its synonym is WORDY."},
    {y:2022,q:"Identify the figure of speech: 'The pen is mightier than the sword'",opts:["Simile","Metaphor","Personification","Hyperbole"],a:1,exp:"This is a METAPHOR — a direct comparison without using 'like' or 'as'."},
    {y:2022,q:"The sentence 'Do you know why he left?' is a/an:",opts:["Direct question","Indirect question","Rhetorical question","Tag question"],a:1,exp:"This is an INDIRECT QUESTION embedded within a declarative statement."},
    {y:2022,q:"Which word has a silent consonant?",opts:["phone","knife","chair","stone"],a:1,exp:"In 'knife', the 'k' is silent. Silent letters are a common JAMB vocabulary area."},
    {y:2021,q:"Choose the word that best completes the sentence: He is very good ______ mathematics.",opts:["in","at","on","for"],a:1,exp:"The correct preposition is 'good AT something'. 'At' is the standard preposition with 'good' for skills."},
    {y:2021,q:"The word 'AMBIGUOUS' means:",opts:["clear and precise","having two or more possible meanings","absolutely certain","without any doubt"],a:1,exp:"AMBIGUOUS means open to more than one interpretation — having two or more possible meanings."},
    {y:2020,q:"A word opposite in meaning to 'ZENITH' is:",opts:["apex","summit","nadir","peak"],a:2,exp:"ZENITH means the highest point. Its antonym is NADIR (the lowest point)."},
    {y:2020,q:"Which of the following is correctly punctuated?",opts:["Its a long way from here","It's a long way from here","Its' a long way from here","Its a long way from their"],a:1,exp:"'It's' = 'it is' (contraction). The apostrophe marks the omitted letter. 'Its' (no apostrophe) is the possessive pronoun."},
    {y:2019,q:"The literary device in 'She has a heart of stone' is:",opts:["Simile","Alliteration","Metaphor","Personification"],a:2,exp:"'Heart of stone' is a METAPHOR — describing her cruelty by direct comparison without 'like/as'."},
    {y:2018,q:"Choose the option nearest in meaning to PERFIDIOUS:",opts:["loyal","treacherous","brave","humble"],a:1,exp:"PERFIDIOUS means guilty of betrayal or treachery. Its synonym is TREACHEROUS."},
  ],
  math:[
    {y:2024,q:"If log₂8 = x, find x.",opts:["2","3","4","6"],a:1,exp:"log₂8 = x means 2ˣ = 8. Since 2³ = 8, x = 3."},
    {y:2024,q:"The sum of the first 10 terms of an AP is 155 and the first term is 2. Find the common difference.",opts:["1","2","3","4"],a:2,exp:"Sₙ = n/2[2a+(n-1)d] → 155 = 5[4+9d] → 31 = 4+9d → d = 3."},
    {y:2024,q:"Simplify: (2√3 + √2)(2√3 - √2)",opts:["10","12","14","8"],a:0,exp:"(2√3)² - (√2)² = 12 - 2 = 10. Use the difference of squares: (a+b)(a-b) = a²-b²."},
    {y:2023,q:"Find the quadratic equation whose roots are 3 and -5.",opts:["x²+2x-15=0","x²-2x-15=0","x²+2x+15=0","x²-2x+15=0"],a:0,exp:"Sum = -2; Product = -15. Equation: x²-(-2)x+(-15)=0 → x²+2x-15=0."},
    {y:2023,q:"The mean of 5 numbers is 6. One number is removed and mean becomes 5. Find the removed number.",opts:["8","10","11","12"],a:1,exp:"Total of 5 = 30. Total of 4 = 20. Removed number = 30-20 = 10."},
    {y:2023,q:"A bearing of 135° is equivalent to:",opts:["N45°E","S45°E","S45°W","N45°W"],a:1,exp:"135° clockwise from North = South-East quadrant. 180°-135°=45°. So it is S45°E."},
    {y:2022,q:"Simplify: (x²-9)/(x-3)",opts:["x-3","x+3","x²+3","x²-3"],a:1,exp:"x²-9 = (x+3)(x-3). Dividing by (x-3) gives (x+3)."},
    {y:2022,q:"If 3x - y = 7 and x + 2y = 0, find x.",opts:["1","2","3","4"],a:1,exp:"From x+2y=0: x=-2y. Substitute: 3(-2y)-y=7 → -7y=7 → y=-1 → x=2."},
    {y:2021,q:"What is the probability of getting a head when a fair coin is tossed?",opts:["1/4","1/3","1/2","2/3"],a:2,exp:"A fair coin has 2 equally likely outcomes (H or T). P(H) = 1/2."},
    {y:2021,q:"Find the gradient of the line joining (2,3) and (4,7).",opts:["1","2","3","4"],a:1,exp:"Gradient = (y₂-y₁)/(x₂-x₁) = (7-3)/(4-2) = 4/2 = 2."},
    {y:2020,q:"If sin θ = 3/5, find cos θ (θ is acute).",opts:["3/4","4/5","4/3","5/3"],a:1,exp:"Using Pythagoras: opp=3, hyp=5, adj=4. cos θ = adj/hyp = 4/5."},
    {y:2019,q:"The nth term of a sequence is 3n-1. Find the 10th term.",opts:["28","29","30","31"],a:1,exp:"Substitute n=10: 3(10)-1 = 30-1 = 29."},
    {y:2018,q:"Factorize: 6x² + 7x - 3",opts:["(2x+3)(3x-1)","(3x-1)(2x+3)","(6x-2)(x+3)","(2x-1)(3x+3)"],a:1,exp:"Test (3x-1)(2x+3) = 6x²+9x-2x-3 = 6x²+7x-3. ✓"},
  ],
  biology:[
    {y:2024,q:"Which organelle is responsible for protein synthesis?",opts:["Mitochondria","Ribosome","Golgi body","Lysosome"],a:1,exp:"Ribosomes are the sites of protein synthesis. They translate mRNA into polypeptide chains."},
    {y:2024,q:"Osmosis is best defined as the movement of:",opts:["solute from low to high concentration","water through a semi-permeable membrane from high to low water potential","ions through a channel","gases across alveoli"],a:1,exp:"Osmosis is the movement of WATER molecules through a semi-permeable membrane from a region of high water potential to low water potential."},
    {y:2023,q:"Which is NOT a function of the liver?",opts:["Production of bile","Detoxification","Production of insulin","Storage of glycogen"],a:2,exp:"Insulin is produced by the pancreas (beta cells of Islets of Langerhans), NOT the liver."},
    {y:2023,q:"Chromosomes align at the equator during which phase of mitosis?",opts:["Prophase","Metaphase","Anaphase","Telophase"],a:1,exp:"During METAPHASE, chromosomes line up at the equatorial plate, making them easiest to count."},
    {y:2022,q:"The universal blood donor group is:",opts:["A","B","AB","O"],a:3,exp:"Group O (negative) has no A or B antigens, so it can be donated to recipients of any blood group."},
    {y:2022,q:"The powerhouse of the cell is the:",opts:["Nucleus","Ribosome","Mitochondrion","Chloroplast"],a:2,exp:"The MITOCHONDRION produces ATP through cellular respiration — the main energy currency of the cell."},
    {y:2021,q:"Transpiration in plants primarily occurs through the:",opts:["Roots","Stomata","Lenticels","Cuticle"],a:1,exp:"Over 90% of water loss in plants occurs through STOMATA, mainly on the lower leaf surface."},
    {y:2021,q:"Which of the following is an example of mutualism?",opts:["Tapeworm in intestine","Nitrogen-fixing bacteria in legume roots","Tick on a dog","Mistletoe on a tree"],a:1,exp:"Mutualism benefits both partners. Rhizobium bacteria fix nitrogen for the legume and receive carbohydrates in return."},
    {y:2020,q:"The process by which green plants manufacture food is:",opts:["Respiration","Transpiration","Photosynthesis","Digestion"],a:2,exp:"PHOTOSYNTHESIS is the process by which plants use sunlight, water and CO₂ to produce glucose and oxygen."},
    {y:2019,q:"Which blood cells are involved in fighting infection?",opts:["Red blood cells","Platelets","White blood cells","Plasma"],a:2,exp:"WHITE BLOOD CELLS (leucocytes) are part of the immune system and defend the body against pathogens and foreign substances."},
    {y:2018,q:"Mendel's law of segregation states that:",opts:["genes blend together","alleles separate during gamete formation","traits skip generations","all offspring are identical"],a:1,exp:"The Law of Segregation states that the two alleles for each trait separate (segregate) during the formation of gametes."},
  ],
  chemistry:[
    {y:2024,q:"Which of the following is a noble gas?",opts:["Chlorine","Bromine","Argon","Nitrogen"],a:2,exp:"Argon (Ar) is in Group 18 (noble gases). Noble gases have full outer electron shells and are chemically inert."},
    {y:2024,q:"The pH of a neutral solution at 25°C is:",opts:["0","7","10","14"],a:1,exp:"A neutral solution has equal [H⁺] and [OH⁻]. At 25°C, this corresponds to pH = 7."},
    {y:2023,q:"IUPAC name of CH₃CH₂OH is:",opts:["Methanol","Ethanol","Propanol","Butanol"],a:1,exp:"CH₃CH₂OH has 2 carbons and an -OH group. IUPAC name: ETHANOL (eth=2 carbons; -ol=alcohol)."},
    {y:2023,q:"Moles in 44g of CO₂? (C=12, O=16)",opts:["0.5","1","1.5","2"],a:1,exp:"Molar mass CO₂ = 12+(2×16) = 44 g/mol. Moles = 44/44 = 1 mole."},
    {y:2022,q:"Which is an exothermic reaction?",opts:["Photosynthesis","Evaporation","Combustion","Dissolution of KNO₃"],a:2,exp:"COMBUSTION releases heat to surroundings — it is exothermic. Photosynthesis absorbs energy (endothermic)."},
    {y:2022,q:"Atomic number is determined by the number of:",opts:["Neutrons","Protons","Nucleons","Electrons and neutrons"],a:1,exp:"Atomic number = number of PROTONS in the nucleus. It uniquely identifies each element."},
    {y:2021,q:"Which law states that gases combine in simple whole number volume ratios?",opts:["Boyle's Law","Charles's Law","Gay-Lussac's Law","Avogadro's Law"],a:2,exp:"GAY-LUSSAC'S Law of combining volumes states that gases react in simple whole-number ratios of volumes at the same temperature and pressure."},
    {y:2021,q:"The electronic configuration of Carbon (atomic number 6) is:",opts:["2,4","2,2,2","2,3,1","1,2,3"],a:0,exp:"Carbon has 6 electrons arranged as 2 in the first shell and 4 in the second shell: 2,4."},
    {y:2020,q:"Which of the following is a strong acid?",opts:["Ethanoic acid","Carbonic acid","Hydrochloric acid","Citric acid"],a:2,exp:"HYDROCHLORIC ACID (HCl) is a strong acid — it fully dissociates in water. The others are weak acids."},
    {y:2019,q:"Rusting of iron is an example of:",opts:["Physical change","Reduction","Oxidation","Decomposition"],a:2,exp:"Rusting involves the OXIDATION of iron (Fe → Fe₂O₃.xH₂O). Iron gains oxygen and loses electrons."},
  ],
  physics:[
    {y:2024,q:"The unit of electric power is the:",opts:["Joule","Ampere","Watt","Ohm"],a:2,exp:"Electric power is measured in WATTS (W). P = VI. One watt = one joule per second."},
    {y:2024,q:"A car travels at 20 m/s. Time to travel 100m?",opts:["2s","4s","5s","10s"],a:2,exp:"t = d/v = 100/20 = 5 seconds."},
    {y:2023,q:"Which is NOT a vector quantity?",opts:["Velocity","Force","Speed","Acceleration"],a:2,exp:"SPEED is scalar (magnitude only). Velocity, force and acceleration are vectors (magnitude + direction)."},
    {y:2023,q:"Frequency = 50Hz. What is the period?",opts:["0.01s","0.02s","0.05s","0.1s"],a:1,exp:"T = 1/f = 1/50 = 0.02 seconds."},
    {y:2022,q:"Which law: pressure of gas inversely proportional to volume at constant T?",opts:["Charles's","Boyle's","Dalton's","Gay-Lussac's"],a:1,exp:"BOYLE'S LAW: P ∝ 1/V at constant temperature. P₁V₁ = P₂V₂."},
    {y:2022,q:"SI unit of electric charge:",opts:["Ampere","Coulomb","Farad","Volt"],a:1,exp:"The SI unit of electric charge is the COULOMB (C). Q = It (charge = current × time)."},
    {y:2021,q:"A body of mass 5kg moves at 4m/s. Its kinetic energy is:",opts:["10J","20J","40J","80J"],a:2,exp:"KE = ½mv² = ½×5×4² = ½×5×16 = 40J."},
    {y:2021,q:"Which type of mirror is used in car rear-view mirrors?",opts:["Concave","Plane","Convex","Parabolic"],a:2,exp:"CONVEX mirrors are used in car rear-view mirrors because they give a wider field of view and always produce upright, diminished images."},
    {y:2020,q:"The relationship between frequency (f) and wavelength (λ) is:",opts:["v = f/λ","v = λ/f","v = fλ","v = f+λ"],a:2,exp:"The wave equation is v = fλ, where v is wave speed, f is frequency, and λ is wavelength."},
    {y:2019,q:"Ohm's law states that current is:",opts:["proportional to resistance","inversely proportional to voltage","directly proportional to voltage at constant resistance","equal to power divided by time"],a:2,exp:"OHM'S LAW: I = V/R. At constant resistance, current is DIRECTLY proportional to voltage."},
  ],
  economics:[
    {y:2024,q:"Which is an example of a public good?",opts:["Private hospital","Street lighting","Restaurant","Private school"],a:1,exp:"Street lighting is a public good — non-excludable and non-rival in consumption."},
    {y:2024,q:"Elasticity of demand measures:",opts:["the price of goods","responsiveness of quantity demanded to price changes","the supply of goods","consumer income"],a:1,exp:"Price elasticity of demand = % change in quantity demanded ÷ % change in price."},
    {y:2023,q:"When supply increases with demand unchanged, equilibrium price will:",opts:["Rise","Fall","Remain constant","Be indeterminate"],a:1,exp:"Increased supply (shift right) with unchanged demand causes price to FALL and quantity to rise."},
    {y:2023,q:"GDP stands for:",opts:["General Development Plan","Gross Domestic Product","General Demand Price","Gross Deficit Percentage"],a:1,exp:"GDP = Gross Domestic Product — total monetary value of all goods/services produced within a country in a period."},
    {y:2022,q:"Which is NOT a function of the Central Bank?",opts:["Issue currency","Lend to individuals","Act as banker to government","Control credit"],a:1,exp:"Central Banks lend to governments and commercial banks — NOT to individuals. That is the commercial banks' role."},
    {y:2021,q:"The law of diminishing marginal utility states that:",opts:["total utility always increases","marginal utility increases with each unit","marginal utility decreases as more units are consumed","utility is always constant"],a:2,exp:"As a consumer consumes more units of a good, the additional satisfaction (marginal utility) from each extra unit DECREASES."},
    {y:2020,q:"Division of labour leads to:",opts:["increased cost","decreased output","increased specialisation and efficiency","decreased trade"],a:2,exp:"Division of labour means each worker specialises in one task, leading to greater efficiency, skill development, and higher output."},
  ],
  government:[
    {y:2024,q:"The doctrine of separation of powers was propounded by:",opts:["John Locke","Jean Rousseau","Baron de Montesquieu","Thomas Hobbes"],a:2,exp:"BARON DE MONTESQUIEU developed separation of powers in 'The Spirit of the Laws' (1748)."},
    {y:2024,q:"Which is a feature of a federal system?",opts:["Single constitution","Unitary legislature","Division of powers","Single citizenship"],a:2,exp:"Federalism divides powers between central and component state governments — each with defined authority."},
    {y:2023,q:"Nigeria's first constitution was the:",opts:["Clifford Constitution","Lyttelton Constitution","Richards Constitution","Macpherson Constitution"],a:0,exp:"The CLIFFORD CONSTITUTION (1922) was Nigeria's first. It introduced elective principles for Nigerians."},
    {y:2023,q:"Pressure groups differ from political parties mainly because they:",opts:["Do not contest elections","Have no members","Are illegal","Have no constitution"],a:0,exp:"Pressure groups influence those in power but do NOT contest elections to win political office."},
    {y:2022,q:"The 1999 Constitution of Nigeria operates which system?",opts:["Confederal","Unitary","Federal","Parliamentary"],a:2,exp:"Nigeria's 1999 Constitution establishes a FEDERAL system of government with three tiers: federal, state and local government."},
    {y:2021,q:"The principle of judicial independence means:",opts:["judges make laws","judiciary controls legislature","courts are free from interference","judges are elected"],a:2,exp:"Judicial independence means courts operate FREE FROM political interference, ensuring impartial justice."},
  ],
  literature:[
    {y:2024,q:"A soliloquy is best described as:",opts:["A conversation between characters","A speech by a character alone on stage","A 14-line poem","A figure of speech"],a:1,exp:"A SOLILOQUY is when a character speaks thoughts aloud while alone on stage, revealing inner feelings to the audience."},
    {y:2023,q:"'Denouement' in literature refers to:",opts:["The opening","The climax","The final resolution","A metaphor"],a:2,exp:"DENOUEMENT (French: 'to untie') is the final resolution of a plot where conflicts are settled."},
    {y:2022,q:"Literary device in 'The wind whispered through the trees':",opts:["Simile","Personification","Hyperbole","Oxymoron"],a:1,exp:"PERSONIFICATION gives the wind (non-human) the human action of 'whispering'."},
    {y:2021,q:"An oxymoron is:",opts:["exaggeration for effect","two contradictory terms used together","comparison using like or as","repetition of initial consonants"],a:1,exp:"An OXYMORON combines contradictory terms: e.g. 'deafening silence', 'living death', 'bitter sweet'."},
    {y:2020,q:"Which figure of speech is used in 'He is as brave as a lion'?",opts:["Metaphor","Simile","Personification","Alliteration"],a:1,exp:"SIMILE compares two unlike things using 'as' or 'like'. 'As brave as a lion' is a simile."},
  ],
  accounting:[
    {y:2024,q:"The accounting equation is:",opts:["Assets = Capital - Liabilities","Assets = Capital + Liabilities","Capital = Assets + Liabilities","Liabilities = Assets + Capital"],a:1,exp:"ASSETS = CAPITAL + LIABILITIES. This is the fundamental accounting equation underlying double-entry bookkeeping."},
    {y:2023,q:"Depreciation is best defined as:",opts:["Purchase of assets","Decrease in value of asset over time","Sale of an asset","Increase in liabilities"],a:1,exp:"DEPRECIATION is the systematic allocation of a fixed asset's cost over its useful economic life."},
    {y:2022,q:"Which is a current asset?",opts:["Land","Building","Stock (Inventory)","Motor vehicle"],a:2,exp:"STOCK is a current asset — expected to be converted to cash within one year. Land, building and motor vehicle are fixed assets."},
    {y:2021,q:"A credit balance in a personal account means the customer:",opts:["owes money","is owed money","has no transactions","has paid in advance only"],a:0,exp:"A credit balance in a debtor's personal account means they OWE money to the business."},
    {y:2020,q:"Which of the following is an example of capital expenditure?",opts:["Payment of salaries","Purchase of machinery","Repair of equipment","Purchase of stationery"],a:1,exp:"CAPITAL EXPENDITURE is spending on fixed assets like machinery. Revenue expenditure (salaries, repairs) is for day-to-day operations."},
  ],
  commerce:[
    {y:2024,q:"A document showing goods supplied and amount owed is called:",opts:["Credit note","Debit note","Invoice","Statement"],a:2,exp:"An INVOICE is the seller's billing document showing goods/services supplied, quantities, prices and total owed."},
    {y:2023,q:"Entrepôt trade refers to:",opts:["Export only","Import only","Re-export of imported goods","Domestic trade"],a:2,exp:"ENTREPÔT TRADE is importing goods and re-exporting them to another country, often after storage or processing."},
    {y:2022,q:"Insurance is based on the principle of:",opts:["profit maximisation","utmost good faith","caveat emptor","legal tender"],a:1,exp:"Insurance contracts are based on UTMOST GOOD FAITH (uberrimae fidei) — both parties must disclose all relevant facts."},
    {y:2021,q:"Wholesalers perform which function?",opts:["Sell directly to consumers","Break bulk for retailers","Manufacture goods","Provide retail services"],a:1,exp:"Wholesalers BREAK BULK — they buy in large quantities from manufacturers and sell in smaller quantities to retailers."},
  ],
  geography:[
    {y:2024,q:"Wind deposition creates which landform?",opts:["Delta","Sand dunes","Meander","Waterfall"],a:1,exp:"When wind loses energy and drops its sediment load, SAND DUNES are formed — characteristic wind deposition landforms."},
    {y:2023,q:"Which is an example of an igneous rock?",opts:["Limestone","Sandstone","Granite","Marble"],a:2,exp:"GRANITE is an intrusive igneous rock formed from slow cooling of magma underground. Limestone/sandstone are sedimentary; marble is metamorphic."},
    {y:2022,q:"The Harmattan wind in West Africa blows from:",opts:["South-West","North-East","North-West","South-East"],a:1,exp:"The HARMATTAN blows from the North-East (from the Sahara Desert) toward the Gulf of Guinea, bringing dry, dusty conditions."},
    {y:2021,q:"Which type of rainfall is common in equatorial regions?",opts:["Relief rainfall","Frontal rainfall","Convectional rainfall","Orographic rainfall"],a:2,exp:"CONVECTIONAL RAINFALL dominates in equatorial regions. Intense solar heating causes surface air to rise, cool and condense into heavy afternoon rains."},
  ],
  history:[
    {y:2024,q:"The Berlin Conference of 1884-85 resulted in:",opts:["Liberation of Africa","Partition of Africa","African unity","End of slave trade"],a:1,exp:"The BERLIN CONFERENCE resulted in the formal PARTITION OF AFRICA among European colonial powers — without African representation."},
    {y:2023,q:"Nigeria gained independence on:",opts:["January 1, 1960","October 1, 1960","June 12, 1993","October 1, 1963"],a:1,exp:"Nigeria gained independence on OCTOBER 1, 1960 from British colonial rule."},
    {y:2022,q:"The Trans-Atlantic Slave Trade primarily supplied slaves to:",opts:["Asia","Europe","The Americas","Australia"],a:2,exp:"The Trans-Atlantic Slave Trade (16th-19th centuries) forcibly transported millions of Africans to THE AMERICAS to work on plantations."},
  ],
  crk:[
    {y:2024,q:"Jesus performed his first miracle at:",opts:["Jerusalem","Nazareth","Cana","Capernaum"],a:2,exp:"Jesus' first miracle was turning water into wine at a wedding feast in CANA of Galilee (John 2:1-11)."},
    {y:2023,q:"The tenth plague God sent on Egypt was:",opts:["Darkness","Locusts","Death of firstborn","Hail"],a:2,exp:"The TENTH PLAGUE was the death of all firstborn in Egypt (Exodus 11-12), which finally made Pharaoh release the Israelites."},
    {y:2022,q:"Which disciple denied Jesus three times?",opts:["Judas","Thomas","Peter","John"],a:2,exp:"PETER denied knowing Jesus three times before the cock crowed, as Jesus had predicted (Matthew 26:69-75)."},
    {y:2021,q:"The fruit of the Spirit listed in Galatians 5:22-23 includes:",opts:["Power and strength","Love, joy, peace","Wealth and prosperity","Wisdom and knowledge"],a:1,exp:"Paul lists the fruit of the Spirit in Galatians 5:22-23: LOVE, JOY, PEACE, patience, kindness, goodness, faithfulness, gentleness, self-control."},
  ],
  agric:[
    {y:2024,q:"Decomposition of organic matter by microorganisms is called:",opts:["Erosion","Decomposition","Fertilisation","Irrigation"],a:1,exp:"DECOMPOSITION is the breakdown of organic matter by bacteria and fungi into simpler substances, eventually forming humus."},
    {y:2023,q:"Which soil type has the highest water-holding capacity?",opts:["Sandy","Clay","Loamy","Gravelly"],a:1,exp:"CLAY soil has the smallest particles and greatest surface area, giving it the highest water-holding capacity — though it drains poorly."},
    {y:2022,q:"The practice of growing two crops together is called:",opts:["Crop rotation","Mixed farming","Intercropping","Monoculture"],a:2,exp:"INTERCROPPING is growing two or more crops on the same piece of land at the same time, maximising land use and reducing pests."},
    {y:2021,q:"NPK fertiliser contains:",opts:["Nitrogen, Phosphorus, Potassium","Nitrogen, Protein, Kalium","Nitrate, Potash, Kieserite","Neon, Phosphate, Krypton"],a:0,exp:"NPK stands for NITROGEN (N), PHOSPHORUS (P), and POTASSIUM (K) — the three primary nutrients in compound fertilisers."},
  ],
  yoruba:[
    {y:2024,q:"Owe ni ẹṣin ọrọ, bi ọrọ bá sọnu, owe ni a fi n wa. Meaning of this proverb:",opts:["Proverbs are useless","Proverbs are keys to understanding lost words","Only elders speak proverbs","Words are better than proverbs"],a:1,exp:"This Yoruba proverb means: Proverbs are the vehicles of speech. When a word is lost, we use proverbs to find it. It emphasises the power of proverbs."},
    {y:2023,q:"Which of the following is an example of Oriki (praise poetry)?",opts:["A story about a king","Praise names used to honour a person or place","A funeral song","A children's rhyme"],a:1,exp:"ORIKI is a genre of Yoruba oral poetry — praise names that honour individuals, families, towns or deities."},
  ],
  igbo:[
    {y:2024,q:"In Igbo grammar, the tonal system serves primarily to:",opts:["identify speakers","distinguish meaning between words","indicate age","show respect"],a:1,exp:"Igbo is a tonal language. The same syllables with different tones carry completely DIFFERENT MEANINGS, making tone grammatically essential."},
  ],
  hausa:[
    {y:2024,q:"In Hausa, 'Ina so' means:",opts:["I am hungry","I love / I want","I am going","I am here"],a:1,exp:"'Ina so' in Hausa means 'I love' or 'I want'. It is a common expression of desire or affection."},
  ],
};

// ── SYLLABUS ─────────────────────────────────────────────────────
const SYLLABUS = {
  english:{
    name:'Use of English',
    sections:[
      {title:'Comprehension',exam_weight:'High',topics:[
        'Reading and understanding passages of various types',
        'Inferential and factual comprehension questions',
        'Summary writing — identifying main points',
        'Reading between the lines and tone of passages',
      ]},
      {title:'Lexis & Structure',exam_weight:'Very High',topics:[
        'Antonyms and synonyms',
        'Sentence completion and word choice',
        'Collocations and idiomatic expressions',
        'Word forms (noun, verb, adjective, adverb)',
        'Cloze passages — filling gaps with appropriate words',
      ]},
      {title:'Oral English',exam_weight:'Medium',topics:[
        'Vowel sounds (monophthongs and diphthongs)',
        'Consonant sounds',
        'Stress patterns in words and sentences',
        'Rhyme and phonetic transcription',
        'Intonation patterns',
      ]},
      {title:'Essay Writing',exam_weight:'Medium',topics:[
        'Formal and informal letters',
        'Argumentative and descriptive essays',
        'Narrative and expository writing',
        'Report and speech writing',
      ]},
      {title:'Grammar',exam_weight:'High',topics:[
        'Tenses (present, past, future, perfect, continuous)',
        'Subject-verb agreement',
        'Direct and indirect speech',
        'Sentence types (simple, compound, complex)',
        'Active and passive voice',
        'Pronouns, prepositions, conjunctions',
      ]},
    ]
  },
  math:{
    name:'Mathematics',
    sections:[
      {title:'Number & Numeration',exam_weight:'High',topics:[
        'Fractions, decimals and percentages',
        'Indices and logarithms',
        'Surds and number bases',
        'Sets and Venn diagrams',
        'Ratio, proportion and rates',
      ]},
      {title:'Algebra',exam_weight:'Very High',topics:[
        'Linear and quadratic equations',
        'Simultaneous equations',
        'Inequalities',
        'Polynomials and factorisation',
        'Sequences and series (AP and GP)',
        'Matrices and determinants',
      ]},
      {title:'Geometry & Mensuration',exam_weight:'High',topics:[
        'Properties of circles, triangles and polygons',
        'Angles (alternate, corresponding, co-interior)',
        'Locus and construction',
        'Areas and volumes of plane shapes and solids',
        'Coordinate geometry — lines and circles',
      ]},
      {title:'Trigonometry',exam_weight:'Medium',topics:[
        'Trigonometric ratios (sin, cos, tan)',
        'Angles of elevation and depression',
        'Bearings',
        'Trigonometric identities',
        'Solution of triangles (sine rule, cosine rule)',
      ]},
      {title:'Statistics & Probability',exam_weight:'High',topics:[
        'Mean, median, mode',
        'Frequency tables and cumulative frequency',
        'Range, variance and standard deviation',
        'Probability — simple and combined events',
        'Bar charts, pie charts, histograms',
      ]},
      {title:'Calculus',exam_weight:'Medium',topics:[
        'Differentiation of polynomials',
        'Integration of polynomials',
        'Application to rates of change and maxima/minima',
      ]},
    ]
  },
  biology:{
    name:'Biology',
    sections:[
      {title:'Cell Biology',exam_weight:'Very High',topics:[
        'Cell structure — plant and animal cells',
        'Cell organelles and their functions',
        'Cell division — mitosis and meiosis',
        'Osmosis, diffusion and active transport',
      ]},
      {title:'Genetics & Heredity',exam_weight:'High',topics:[
        "Mendel's laws of inheritance",
        'Monohybrid and dihybrid crosses',
        'Sex determination and sex-linked traits',
        'Mutations and variations',
        'DNA structure and replication',
      ]},
      {title:'Ecology',exam_weight:'High',topics:[
        'Food chains, food webs and energy flow',
        'Ecological pyramids',
        'Biotic and abiotic factors',
        'Population ecology — birth rate, death rate',
        'Adaptation of organisms to habitats',
        'Conservation of natural resources',
      ]},
      {title:'Nutrition & Digestion',exam_weight:'Medium',topics:[
        'Classes of food and their functions',
        'Digestive system — organs and enzymes',
        'Absorption and assimilation of food',
        'Malnutrition and deficiency diseases',
      ]},
      {title:'Respiration & Excretion',exam_weight:'Medium',topics:[
        'Aerobic and anaerobic respiration',
        'Gas exchange in plants and animals',
        'Excretory organs — kidney, skin, liver, lungs',
        'Structure and function of the kidney',
        'Osmoregulation',
      ]},
      {title:'Reproductive Systems',exam_weight:'High',topics:[
        'Male and female reproductive systems',
        'Fertilisation, pregnancy and birth',
        'Asexual and sexual reproduction in plants',
        'Pollination and seed dispersal',
        'Sexually transmitted infections (STIs)',
      ]},
    ]
  },
  chemistry:{
    name:'Chemistry',
    sections:[
      {title:'Atomic Structure',exam_weight:'Very High',topics:[
        'Sub-atomic particles — protons, neutrons, electrons',
        'Electronic configuration',
        'Isotopes and their uses',
        'Periodic table — periods and groups',
        'Chemical bonding — ionic, covalent, metallic',
      ]},
      {title:'Acids, Bases & Salts',exam_weight:'High',topics:[
        'Properties of acids, bases and salts',
        'Strong and weak acids',
        'pH scale and indicators',
        'Neutralisation reactions',
        'Preparation of salts',
      ]},
      {title:'Organic Chemistry',exam_weight:'High',topics:[
        'Hydrocarbons — alkanes, alkenes, alkynes',
        'Functional groups — alcohols, aldehydes, carboxylic acids',
        'IUPAC nomenclature',
        'Reactions of organic compounds',
        'Petroleum and petrochemicals',
      ]},
      {title:'Quantitative Chemistry',exam_weight:'Very High',topics:[
        'Mole concept and molar mass',
        'Empirical and molecular formulae',
        'Stoichiometry and limiting reagents',
        'Concentration calculations (mol/dm³)',
        'Titration calculations',
      ]},
      {title:'Electrochemistry',exam_weight:'Medium',topics:[
        'Electrolysis — anode and cathode reactions',
        'Faraday\'s laws of electrolysis',
        'Electrochemical cells',
        'Corrosion and its prevention',
      ]},
    ]
  },
  physics:{
    name:'Physics',
    sections:[
      {title:'Mechanics',exam_weight:'Very High',topics:[
        'Scalars and vectors',
        'Equations of motion (SUVAT)',
        'Newton\'s laws of motion',
        'Work, energy and power',
        'Momentum and impulse',
        'Circular motion and gravitation',
      ]},
      {title:'Waves & Sound',exam_weight:'High',topics:[
        'Types of waves — transverse and longitudinal',
        'Wave properties — frequency, wavelength, speed, amplitude',
        'Sound waves and the speed of sound',
        'Resonance and echo',
        'Electromagnetic spectrum',
      ]},
      {title:'Optics',exam_weight:'High',topics:[
        'Reflection and refraction of light',
        'Mirrors — concave and convex',
        'Lenses — converging and diverging',
        'Total internal reflection',
        'The eye and defects of vision',
      ]},
      {title:'Electricity',exam_weight:'Very High',topics:[
        "Ohm's Law and resistance",
        'Series and parallel circuits',
        'Electric power and energy',
        'Capacitors and their uses',
        'Electrostatics',
      ]},
      {title:'Thermodynamics',exam_weight:'Medium',topics:[
        'Temperature scales and thermometers',
        'Heat transfer — conduction, convection, radiation',
        'Specific heat capacity',
        'Latent heat',
        'Gas laws — Boyle\'s, Charles\'s, General Gas Law',
      ]},
      {title:'Modern Physics',exam_weight:'Medium',topics:[
        'Radioactivity — alpha, beta, gamma',
        'Half-life and decay',
        'Nuclear fission and fusion',
        'Photoelectric effect',
        'X-rays and their uses',
      ]},
    ]
  },
  economics:{
    name:'Economics',
    sections:[
      {title:'Introduction to Economics',exam_weight:'Medium',topics:[
        'Definition and scope of economics',
        'Basic economic problems — what, how, for whom',
        'Economic systems — free market, planned, mixed',
        'Opportunity cost and production possibility frontier',
      ]},
      {title:'Demand & Supply',exam_weight:'Very High',topics:[
        'Law of demand and determinants of demand',
        'Law of supply and determinants of supply',
        'Market equilibrium',
        'Price elasticity of demand and supply',
        'Income and cross elasticity of demand',
      ]},
      {title:'Market Structures',exam_weight:'High',topics:[
        'Perfect competition',
        'Monopoly and its features',
        'Oligopoly and duopoly',
        'Monopolistic competition',
      ]},
      {title:'National Income',exam_weight:'High',topics:[
        'GDP, GNP and NNP',
        'Methods of measuring national income',
        'Business cycles — boom, recession, depression, recovery',
        'Inflation and deflation',
        'Unemployment — types and causes',
      ]},
      {title:'Money & Banking',exam_weight:'High',topics:[
        'Functions and types of money',
        'Commercial banks and their functions',
        'Central bank and monetary policy',
        'Credit creation by commercial banks',
      ]},
      {title:'International Trade',exam_weight:'Medium',topics:[
        'Theory of comparative advantage',
        'Balance of payments',
        'Exchange rates',
        'Trade barriers — tariffs and quotas',
        'ECOWAS, WTO and international economic organisations',
      ]},
    ]
  },
  government:{
    name:'Government',
    sections:[
      {title:'Basic Concepts',exam_weight:'High',topics:[
        'State, nation, government and sovereignty',
        'Legitimacy, authority and power',
        'Political culture and socialisation',
        'Rule of law and constitutionalism',
      ]},
      {title:'Systems of Government',exam_weight:'Very High',topics:[
        'Presidential vs parliamentary systems',
        'Federal, unitary and confederal systems',
        'Democracy, autocracy and theocracy',
        'Separation of powers and checks and balances',
      ]},
      {title:'Nigerian Government & Politics',exam_weight:'Very High',topics:[
        'Nigerian constitutions — 1922, 1946, 1951, 1954, 1960, 1963, 1979, 1999',
        'The three arms of government in Nigeria',
        'Electoral system and INEC',
        'Political parties in Nigeria — history and role',
        'Local government administration in Nigeria',
      ]},
      {title:'International Relations',exam_weight:'Medium',topics:[
        'Foreign policy of Nigeria',
        'International organisations — UN, AU, ECOWAS, Commonwealth',
        'Nigeria and international peacekeeping',
        'Globalisation and international law',
      ]},
    ]
  },
  literature:{
    name:'Literature in English',
    sections:[
      {title:'Prose',exam_weight:'High',topics:[
        'Plot, theme, setting and characterisation',
        'Point of view — first person, third person',
        'Conflict — man vs man, man vs nature, man vs self',
        'African novels and their themes',
        'Prescribed texts — close reading and analysis',
      ]},
      {title:'Drama',exam_weight:'High',topics:[
        'Elements of drama — plot, dialogue, stage directions',
        'Tragedy and comedy',
        'Soliloquy, aside and monologue',
        'Greek drama and Shakespearean drama',
        'African plays and their social commentary',
      ]},
      {title:'Poetry',exam_weight:'High',topics:[
        'Types of poems — lyric, narrative, dramatic, epic',
        'Rhyme scheme and metre',
        'Figures of speech — simile, metaphor, personification, irony, hyperbole',
        'Imagery and symbolism',
        'African poetry and oral tradition',
      ]},
      {title:'Oral Literature',exam_weight:'Medium',topics:[
        'Folktales, myths and legends',
        'Proverbs and riddles',
        'Praise poetry (Oriki)',
        'Functions of oral literature in African society',
      ]},
    ]
  },
  accounting:{
    name:'Accounting',
    sections:[
      {title:'Basic Bookkeeping',exam_weight:'Very High',topics:[
        'The accounting equation',
        'Double entry principle — debit and credit',
        'Books of original entry — cash book, day books, journals',
        'Ledger accounts and trial balance',
        'Bank reconciliation statements',
      ]},
      {title:'Final Accounts',exam_weight:'Very High',topics:[
        'Trading account and profit & loss account',
        'Balance sheet — assets, liabilities, capital',
        'Adjustments — accruals, prepayments, depreciation, bad debts',
        'Cash flow statements',
      ]},
      {title:'Partnership Accounts',exam_weight:'High',topics:[
        'Partnership agreement and appropriation account',
        'Partners\' current and capital accounts',
        'Admission and retirement of partners',
        'Dissolution of partnership',
      ]},
      {title:'Company Accounts',exam_weight:'Medium',topics:[
        'Types of shares — ordinary and preference',
        'Debentures',
        'Published accounts of limited companies',
        'Interpretation of accounts — ratios',
      ]},
    ]
  },
  commerce:{
    name:'Commerce',
    sections:[
      {title:'Trade',exam_weight:'Very High',topics:[
        'Home trade — retail and wholesale',
        'Foreign trade — import, export and entrepôt',
        'Documents used in trade — invoice, receipt, bill of lading',
        'Terms of trade — FOB, CIF',
        'Balance of trade and balance of payments',
      ]},
      {title:'Banking & Finance',exam_weight:'High',topics:[
        'Types of banks and their functions',
        'Services provided by commercial banks',
        'Types of accounts — current, savings, fixed deposit',
        'Cheques, bank drafts and electronic transfers',
        'Stock exchange and capital market',
      ]},
      {title:'Insurance',exam_weight:'High',topics:[
        'Principles of insurance',
        'Types of insurance — life, fire, marine, motor',
        'The insurance contract',
        'Underwriters and brokers',
      ]},
      {title:'Transportation & Communication',exam_weight:'Medium',topics:[
        'Modes of transport and their advantages',
        'Warehousing and storage',
        'Role of communication in commerce',
        'E-commerce and digital trade',
      ]},
    ]
  },
  geography:{
    name:'Geography',
    sections:[
      {title:'Physical Geography',exam_weight:'Very High',topics:[
        'Rocks — igneous, sedimentary, metamorphic',
        'Plate tectonics — earthquakes and volcanoes',
        'Weathering — physical, chemical, biological',
        'River processes — erosion, transportation, deposition',
        'Landforms — deltas, meanders, waterfalls, gorges',
        'Winds — types and effects (Harmattan, Trade winds)',
        'Types of rainfall — convectional, relief, frontal',
      ]},
      {title:'Human Geography',exam_weight:'High',topics:[
        'Population — distribution, density, growth factors',
        'Rural-urban migration',
        'Settlement — types and patterns',
        'Economic activities — farming, mining, manufacturing',
      ]},
      {title:"Nigeria's Geography",exam_weight:'High',topics:[
        "Nigeria's vegetation zones",
        "Nigeria's climatic zones",
        'Major rivers and water resources',
        'Natural resources and their exploitation',
        'Agriculture in Nigeria',
      ]},
    ]
  },
  history:{
    name:'History',
    sections:[
      {title:'Pre-colonial Nigeria',exam_weight:'High',topics:[
        'Yoruba kingdoms — Oyo Empire, Ile-Ife',
        'Benin Kingdom and its art',
        'Hausa-Fulani Emirates',
        'Igbo political systems',
        'Trade routes and inter-group relations',
      ]},
      {title:'Colonial Nigeria',exam_weight:'Very High',topics:[
        'British colonisation of Nigeria',
        'Amalgamation of 1914 — Lord Lugard',
        'Nigerian constitutions (1922-1960)',
        'Nationalist movement and independence',
        'Key figures — Awolowo, Azikiwe, Bello, Balewa',
      ]},
      {title:'Post-independence Nigeria',exam_weight:'High',topics:[
        'First Republic (1963-1966)',
        'Military governments (1966-1979, 1983-1999)',
        'Nigerian Civil War (1967-1970)',
        'Second Republic (1979-1983)',
        'Return to democracy (1999 to date)',
      ]},
      {title:'African & World History',exam_weight:'Medium',topics:[
        'Trans-Atlantic Slave Trade',
        'Berlin Conference and partition of Africa',
        'World War I and II',
        'Pan-Africanism',
        'African independence movements',
      ]},
    ]
  },
  crk:{
    name:'Christian Religious Knowledge',
    sections:[
      {title:'Old Testament',exam_weight:'High',topics:[
        'Creation and fall of man (Genesis)',
        'Abraham, Isaac and Jacob',
        'Moses and the Exodus',
        'The Ten Commandments',
        'David and Solomon',
        'The Prophets — Isaiah, Jeremiah, Amos',
      ]},
      {title:'New Testament',exam_weight:'Very High',topics:[
        'Birth and early life of Jesus',
        'The Sermon on the Mount',
        'Miracles and parables of Jesus',
        'The Last Supper and Passion of Christ',
        'The Resurrection and Ascension',
        'The early Church (Acts of the Apostles)',
        'Paul\'s letters (Epistles)',
      ]},
      {title:'Christian Ethics',exam_weight:'High',topics:[
        'Love — agape, philos, eros',
        'Justice and righteousness',
        'Forgiveness and reconciliation',
        'Christian family life',
        'Stewardship and service',
      ]},
    ]
  },
  agric:{
    name:'Agricultural Science',
    sections:[
      {title:'Soil Science',exam_weight:'Very High',topics:[
        'Soil formation and composition',
        'Types of soil — clay, sandy, loamy',
        'Soil pH and nutrient content',
        'Soil erosion — causes and prevention',
        'Fertilisers — organic and inorganic',
      ]},
      {title:'Crop Production',exam_weight:'Very High',topics:[
        'Crop classification — cereals, legumes, roots, etc.',
        'Land preparation — clearing, ploughing, harrowing',
        'Planting — seeds, spacing, seedling care',
        'Weed control — mechanical and chemical',
        'Pest and disease management',
        'Harvesting and storage',
      ]},
      {title:'Animal Production',exam_weight:'High',topics:[
        'Livestock farming — cattle, poultry, pigs, sheep, goat',
        'Animal nutrition and feeding',
        'Animal diseases and prevention',
        'Breeding and reproduction in animals',
        'Fish and rabbit farming',
      ]},
      {title:'Farm Management',exam_weight:'Medium',topics:[
        'Farm records — why they are kept',
        'Types of farm records',
        'Agricultural finance — loans and cooperatives',
        'Agricultural extension services',
      ]},
    ]
  },
};
