document.addEventListener("DOMContentLoaded", () => {
    // Hide loading screen after 3 seconds
    const loadingScreen = document.getElementById("loading-screen");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 3000);
  
    // Medicine database
    const medicineData = [
      {
        "name": "Paracetamol",
        "uses": "Pain relief, fever reduction",
        "sideEffects": "Headache, nausea, dizziness",
        "ingredients": "Acetaminophen",
        "dosage": "500mg every 4-6 hours, max 4g per day",
        "warnings": "Avoid alcohol, consult a doctor for long-term use",
        "drugClass": "Analgesic",
        "brandNames": "Panadol, Tylenol",
        "image": "https://brennanspharmacy.com/wp-content/uploads/2020/08/b0b158e8-b6a6-4dd9-b32a-d0f828e88bc1__96375.1473853752.jpg"
      },
      {
        "name": "Ibuprofen",
        "uses": "Anti-inflammatory, pain relief",
        "sideEffects": "Stomach upset, dizziness, rash",
        "ingredients": "Ibuprofen",
        "dosage": "200mg every 4-6 hours, max 1.2g per day",
        "warnings": "Take with food, may cause stomach ulcers with prolonged use",
        "drugClass": "NSAID",
        "brandNames": "Advil, Motrin",
        "image": "https://th.bing.com/th/id/OIP.S7G5SeLyp_2s_AZWvHIoyAHaHT?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Aspirin",
        "uses": "Pain relief, fever reduction, blood thinning",
        "sideEffects": "Stomach upset, bleeding, rash",
        "ingredients": "Acetylsalicylic acid",
        "dosage": "325-650mg every 4-6 hours, max 4g per day",
        "warnings": "Not recommended for children, consult a doctor if pregnant",
        "drugClass": "NSAID",
        "brandNames": "Bayer, Ecotrin",
        "image": "https://www.aspirin.ca/sites/g/files/vrxlpx21111/files/styles/desktop_1000xauto/public/2021-06/Aspirin-81mg-tablets-30ct-carton.png?itok=9u-qSVWR"
      },
      {
        "name": "Amoxicillin",
        "uses": "Antibiotic for bacterial infections",
        "sideEffects": "Nausea, vomiting, diarrhea, allergic reactions",
        "ingredients": "Amoxicillin",
        "dosage": "250mg to 500mg every 8 hours, depending on infection severity",
        "warnings": "Allergic reactions, may interact with other antibiotics",
        "drugClass": "Antibiotic",
        "brandNames": "Amoxil, Trimox",
        "image": "https://th.bing.com/th/id/OIP.mzw9ErLwuoZUehYkv18gbgHaFX?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Azithromycin",
        "uses": "Antibiotic for bacterial infections",
        "sideEffects": "Nausea, vomiting, diarrhea, stomach pain",
        "ingredients": "Azithromycin",
        "dosage": "250mg to 500mg daily for 3-5 days",
        "warnings": "May cause liver problems, avoid with certain heart conditions",
        "drugClass": "Antibiotic",
        "brandNames": "Zithromax, Zmax",
        "image": "https://th.bing.com/th/id/OIP.wdIhVzdLGc1-k3Wi0tvdPAHaHa?w=174&h=180&c=7&r=0&o=5&dpr=1.2&pid=1.7"
      },
      {
        "name": "Ciprofloxacin",
        "uses": "Antibiotic for bacterial infections",
        "sideEffects": "Nausea, diarrhea, headache, dizziness",
        "ingredients": "Ciprofloxacin",
        "dosage": "250mg to 500mg every 12 hours",
        "warnings": "May cause tendon rupture, avoid if pregnant",
        "drugClass": "Fluoroquinolone Antibiotic",
        "brandNames": "Cipro",
        "image": "https://www.ddgroup.com/globalassets/productimages/aep021/aep021_1.jpg"
      },
      {
        "name": "Cetirizine",
        "uses": "Treats allergies, hay fever, itching",
        "sideEffects": "Drowsiness, dry mouth, headache",
        "ingredients": "Cetirizine",
        "dosage": "10mg daily",
        "warnings": "May cause drowsiness, avoid alcohol",
        "drugClass": "Antihistamine",
        "brandNames": "Zyrtec",
        "image": "https://i5.walmartimages.com/asr/464584b0-f934-4fc8-b6ea-612b322774bc_1.8ecec543429dce0706c9082a1505111e.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff"
      },
      {
        "name": "Levocetirizine",
        "uses": "Treats allergy symptoms, hay fever",
        "sideEffects": "Drowsiness, headache, dry mouth",
        "ingredients": "Levocetirizine",
        "dosage": "5mg daily",
        "warnings": "May cause drowsiness, avoid alcohol",
        "drugClass": "Antihistamine",
        "brandNames": "Xyzal",
        "image": "https://www.pharmaexpress.be/assets/6aa8b508-e3cc-4189-85ae-ae8f67c1260a/levocetirizine-eg-5-mg-10-comprimesjpg.jpg"
      },
      {
        "name": "Omeprazole",
        "uses": "Treats acid reflux, GERD, stomach ulcers",
        "sideEffects": "Headache, nausea, diarrhea, abdominal pain",
        "ingredients": "Omeprazole",
        "dosage": "20mg to 40mg daily",
        "warnings": "Long-term use may lead to vitamin B12 deficiency",
        "drugClass": "Proton Pump Inhibitor",
        "brandNames": "Prilosec, Losec",
        "image": "https://th.bing.com/th/id/OIP.onzXjk_8WXEgY0mTmIDA_AAAAA?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Ranitidine",
        "uses": "Treats heartburn, stomach ulcers, acid reflux",
        "sideEffects": "Headache, dizziness, constipation",
        "ingredients": "Ranitidine",
        "dosage": "75mg to 150mg twice a day",
        "warnings": "May cause liver issues, consult a doctor if pregnant",
        "drugClass": "H2 Antagonist",
        "brandNames": "Zantac",
        "image": "https://th.bing.com/th/id/OIP.MY3F_jSYvfa6Egrxjzpg5wHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Metformin",
        "uses": "Treatment for type 2 diabetes",
        "sideEffects": "Nausea, diarrhea, stomach upset",
        "ingredients": "Metformin",
        "dosage": "500mg to 1000mg twice daily with meals",
        "warnings": "May cause low blood sugar, kidney problems",
        "drugClass": "Biguanide",
        "brandNames": "Glucophage, Glumetza",
        "image": "https://th.bing.com/th/id/OIP.-QPb5deL25Hl6j_sG88pIQHaDs?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Insulin",
        "uses": "Regulates blood sugar in type 1 and type 2 diabetes",
        "sideEffects": "Hypoglycemia, weight gain, injection site reactions",
        "ingredients": "Insulin",
        "dosage": "Varies by individual needs, typically injected before meals",
        "warnings": "Monitor blood sugar regularly to avoid hypoglycemia",
        "drugClass": "Insulin",
        "brandNames": "Humulin, Novolin",
        "image": "https://th.bing.com/th/id/OIP.SLmIQmOP5pIHaPy6ssNfigHaFj?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Amlodipine",
        "uses": "Treats high blood pressure and angina",
        "sideEffects": "Swelling, dizziness, headache",
        "ingredients": "Amlodipine",
        "dosage": "5mg to 10mg daily",
        "warnings": "May cause low blood pressure, consult a doctor if pregnant",
        "drugClass": "Calcium Channel Blocker",
        "brandNames": "Norvasc",
        "image": "https://th.bing.com/th/id/OIP.8KkDdUoaOZB149j3V_915gHaDt?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Losartan",
        "uses": "Treats high blood pressure and heart failure",
        "sideEffects": "Dizziness, headache, fatigue",
        "ingredients": "Losartan",
        "dosage": "50mg to 100mg daily",
        "warnings": "May cause hyperkalemia, monitor kidney function",
        "drugClass": "Angiotensin II Receptor Blocker (ARB)",
        "brandNames": "Cozaar",
        "image": "https://th.bing.com/th/id/OIP.86RfTSCAqtGijGRLRLaHHAHaFF?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Vitamin D",
        "uses": "Bone health, calcium absorption, immune support",
        "sideEffects": "Hypercalcemia, nausea, weakness",
        "ingredients": "Cholecalciferol (Vitamin D3)",
        "dosage": "400-800 IU daily",
        "warnings": "Avoid excessive intake to prevent toxicity",
        "drugClass": "Vitamin",
        "brandNames": "D3, Caltrate",
        "image": "https://th.bing.com/th/id/OIP.lzt7vs_8VaNtDTzDr4BfoAHaLG?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Calcium",
        "uses": "Bone health, muscle function, nerve transmission",
        "sideEffects": "Constipation, kidney stones, nausea",
        "ingredients": "Calcium carbonate, calcium citrate",
        "dosage": "500mg to 1000mg daily",
        "warnings": "Excessive intake may cause kidney stones",
        "drugClass": "Mineral Supplement",
        "brandNames": "Caltrate, Tums",
        "image": "https://i5.walmartimages.com/asr/9b9948b5-11c0-40b7-88ab-0715882d5573.4e3a082b8e1604f8e0cfefd3fe2be593.jpeg"
      },
      {
        "name": "Multivitamins",
        "uses": "General health support, fill nutrient gaps",
        "sideEffects": "Nausea, headache, upset stomach",
        "ingredients": "Various vitamins and minerals",
        "dosage": "1 tablet daily",
        "warnings": "Do not exceed the recommended dosage",
        "drugClass": "Supplement",
        "brandNames": "Centrum, One A Day",
        "image": "https://cdn.shopify.com/s/files/1/0790/8269/products/MultiVitamin_MineralFormulation100_NRVTabletx365_1024x1024.jpg?v=1608027436"
      },
      {
        "name": "Iron",
        "uses": "Treats iron deficiency anemia",
        "sideEffects": "Constipation, nausea, dark stools",
        "ingredients": "Ferrous sulfate",
        "dosage": "325mg 1-2 times a day",
        "warnings": "May cause constipation, take with food",
        "drugClass": "Mineral Supplement",
        "brandNames": "Feosol, Slow-Fe",
        "image": "https://th.bing.com/th/id/OIP.HX83mzaLrA5qg0FU-XvO9gAAAA?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Alprazolam",
        "uses": "Treats anxiety and panic disorders",
        "sideEffects": "Drowsiness, dizziness, memory problems",
        "ingredients": "Alprazolam",
        "dosage": "0.25mg to 0.5mg, up to 4mg daily",
        "warnings": "May cause dependence, avoid alcohol",
        "drugClass": "Benzodiazepine",
        "brandNames": "Xanax",
        "image": "https://mejorconsalud.as.com/wp-content/uploads/2019/06/alprazolam-medicamento.jpg"
      },
      {
        "name": "Sertraline",
        "uses": "Treats depression, anxiety, OCD",
        "sideEffects": "Nausea, insomnia, sexual dysfunction",
        "ingredients": "Sertraline",
        "dosage": "50mg to 200mg daily",
        "warnings": "May increase suicidal thoughts in some patients",
        "drugClass": "SSRI",
        "brandNames": "Zoloft",
        "image": "https://www.verywellmind.com/thmb/j8Z-xxRDNMCdSU4Q5v3mpLIbu8w=/1936x0/filters:no_upscale():max_bytes(150000):strip_icc()/ZOLOFT_sertraline_HCI_Crop-59a70011d088c000116e3aaa.jpg"
      },
      {
        "name": "Fluoxetine",
        "uses": "Treats depression, anxiety, OCD",
        "sideEffects": "Nausea, sleep disturbances, sexual dysfunction",
        "ingredients": "Fluoxetine",
        "dosage": "20mg to 80mg daily",
        "warnings": "May increase suicidal thoughts in some patients",
        "drugClass": "SSRI",
        "brandNames": "Prozac",
        "image": "https://th.bing.com/th/id/OIP.BuWAraLPiQiQjAwrX-o3hQHaE7?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Venlafaxine",
        "uses": "Treats depression, anxiety, panic disorders",
        "sideEffects": "Nausea, headache, dizziness",
        "ingredients": "Venlafaxine",
        "dosage": "75mg to 375mg daily",
        "warnings": "May cause high blood pressure",
        "drugClass": "SNRI",
        "brandNames": "Effexor",
        "image": "https://static.shop-apotheke.com/images/D05392039-p1.jpg"
      },
      {
        "name": "Duloxetine",
        "uses": "Treats depression, anxiety, fibromyalgia",
        "sideEffects": "Nausea, dizziness, insomnia",
        "ingredients": "Duloxetine",
        "dosage": "30mg to 120mg daily",
        "warnings": "May increase blood pressure",
        "drugClass": "SNRI",
        "brandNames": "Cymbalta",
        "image": "https://ashtonshospital-15a42.kxcdn.com/imagecache/8ec40bc9-b51a-4beb-ab15-a65601029f7c/9039011000001100_1000x1000.jpg"
      },
      {
        "name": "Escitalopram",
        "uses": "Treats depression, anxiety",
        "sideEffects": "Nausea, insomnia, sexual dysfunction",
        "ingredients": "Escitalopram",
        "dosage": "10mg to 20mg daily",
        "warnings": "May cause suicidal thoughts in some patients",
        "drugClass": "SSRI",
        "brandNames": "Lexapro",
        "image": "https://th.bing.com/th/id/OIP.v9mM1G2ogOJrYwuV-Zcv-QHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Paroxetine",
        "uses": "Treats depression, anxiety, panic disorders",
        "sideEffects": "Nausea, dizziness, sexual dysfunction",
        "ingredients": "Paroxetine",
        "dosage": "20mg to 50mg daily",
        "warnings": "May cause withdrawal symptoms if stopped abruptly",
        "drugClass": "SSRI",
        "brandNames": "Paxil",
        "image": "https://www.morningsidepharm.com/wp-content/uploads/2021/07/Paroxetine.jpg"
      },
      {
        "name": "Citalopram",
        "uses": "Treats depression, anxiety",
        "sideEffects": "Nausea, drowsiness, insomnia",
        "ingredients": "Citalopram",
        "dosage": "20mg to 40mg daily",
        "warnings": "May cause suicidal thoughts, especially in young adults",
        "drugClass": "SSRI",
        "brandNames": "Celexa",
        "image": "https://th.bing.com/th/id/OIP.WTpHEs-awHTLsyDaQP7tbwHaEo?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Risperidone",
        "uses": "Treats schizophrenia, bipolar disorder",
        "sideEffects": "Drowsiness, weight gain, movement disorders",
        "ingredients": "Risperidone",
        "dosage": "1mg to 6mg daily",
        "warnings": "May cause tardive dyskinesia with long-term use",
        "drugClass": "Antipsychotic",
        "brandNames": "Risperdal",
        "image": "https://th.bing.com/th/id/OIP.-WMpoL1Qqo4h7jhNEv9epwHaFY?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Olanzapine",
        "uses": "Treats schizophrenia, bipolar disorder",
        "sideEffects": "Weight gain, sedation, metabolic changes",
        "ingredients": "Olanzapine",
        "dosage": "5mg to 20mg daily",
        "warnings": "May cause metabolic syndrome",
        "drugClass": "Antipsychotic",
        "brandNames": "Zyprexa",
        "image": "https://th.bing.com/th/id/OIP.54smXc9dSY0YPTfrzNw1VAHaFj?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Quetiapine",
        "uses": "Treats schizophrenia, bipolar disorder",
        "sideEffects": "Drowsiness, dizziness, weight gain",
        "ingredients": "Quetiapine",
        "dosage": "100mg to 800mg daily",
        "warnings": "May cause sedation and metabolic effects",
        "drugClass": "Antipsychotic",
        "brandNames": "Seroquel",
        "image": "https://th.bing.com/th/id/OIP.clUz11SvvWDCoZfgMP1ipwAAAA?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Aripiprazole",
        "uses": "Treats schizophrenia, bipolar disorder",
        "sideEffects": "Insomnia, agitation, weight gain",
        "ingredients": "Aripiprazole",
        "dosage": "10mg to 30mg daily",
        "warnings": "May cause impulse control issues",
        "drugClass": "Antipsychotic",
        "brandNames": "Abilify",
        "image": "https://www.gmsanjivani.com/wp-content/uploads/2022/08/arpican-aripoprazole-tablets-ip-15-mg-bulk-cargo-exporter-india.jpg"
      },
      {
        "name": "Haloperidol",
        "uses": "Treats schizophrenia, acute psychosis",
        "sideEffects": "Tardive dyskinesia, sedation, weight gain",
        "ingredients": "Haloperidol",
        "dosage": "1mg to 10mg daily",
        "warnings": "May cause movement disorders with long-term use",
        "drugClass": "Antipsychotic",
        "brandNames": "Haldol",
        "image": "https://th.bing.com/th/id/OIP.pa4ES2wjLT5r8khfVEgNzQHaE8?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Clozapine",
        "uses": "Treats schizophrenia, resistant cases",
        "sideEffects": "Sedation, weight gain, agranulocytosis",
        "ingredients": "Clozapine",
        "dosage": "25mg to 300mg daily",
        "warnings": "Requires regular blood tests for white blood cell count",
        "drugClass": "Antipsychotic",
        "brandNames": "Clozaril",
        "image": "https://therapymantra.co/wp-content/uploads/2022/03/clozapine-50-mg-tablets-500x500-1.jpg"
      },
      {
        "name": "Lorazepam",
        "uses": "Treats anxiety, insomnia",
        "sideEffects": "Drowsiness, dizziness, dependence",
        "ingredients": "Lorazepam",
        "dosage": "0.5mg to 2mg daily",
        "warnings": "High potential for addiction",
        "drugClass": "Benzodiazepine",
        "brandNames": "Ativan",
        "image": "https://5.imimg.com/data5/SELLER/Default/2021/8/KY/CO/LN/3184985/lorazepam-2mg-tablets-1000x1000.jpg"
      },
      {
        "name": "Diazepam",
        "uses": "Treats anxiety, muscle spasms, seizures",
        "sideEffects": "Drowsiness, dizziness, memory problems",
        "ingredients": "Diazepam",
        "dosage": "2mg to 10mg, 2-4 times daily",
        "warnings": "May cause dependence with long-term use",
        "drugClass": "Benzodiazepine",
        "brandNames": "Valium",
        "image": "https://th.bing.com/th/id/OIP.EojF24sqH3orZ41RN22UNgHaFr?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Clonazepam",
        "uses": "Treats seizures, anxiety",
        "sideEffects": "Drowsiness, dizziness, memory problems",
        "ingredients": "Clonazepam",
        "dosage": "0.5mg to 2mg daily",
        "warnings": "May cause dependence, avoid alcohol",
        "drugClass": "Benzodiazepine",
        "brandNames": "Klonopin",
        "image": "https://th.bing.com/th/id/OIP.Qop6ghOvfGcaiZHMmbmlxwHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Oxcarbazepine",
        "uses": "Treats seizures, epilepsy",
        "sideEffects": "Dizziness, headache, fatigue",
        "ingredients": "Oxcarbazepine",
        "dosage": "300mg to 1200mg daily",
        "warnings": "May cause dizziness and drowsiness",
        "drugClass": "Anticonvulsant",
        "brandNames": "Trileptal",
        "image": "https://api.watsons.com.ph/medias/prdthumb-front-10050767.jpg?context=bWFzdGVyfGltYWdlc3w3NDU4MDF8aW1hZ2UvanBlZ3xhRGxrTDJnMVpTOHhNVE15TXprNU16RTVORFV5Tmk5WFZFTlFTQzB4TURBMU1EYzJOeTFtY205dWRDNXFjR2N8NjM0MzVlNjJmMzdmNzdjYzYzMTZiZWI0ZmQ3ZWJhZDQ0NTA4NjZlZjEyOTE5ZmI1NTVjMWYwNjMyNjgzZWEzYw"
      },
      {
        "name": "Valproic acid",
        "uses": "Treats seizures, bipolar disorder",
        "sideEffects": "Drowsiness, nausea, tremors",
        "ingredients": "Valproic acid",
        "dosage": "10mg to 250mg per kg of body weight daily",
        "warnings": "May cause liver damage, pancreatitis",
        "drugClass": "Anticonvulsant",
        "brandNames": "Depakote",
        "image": "https://docwalter.ph/wp-content/uploads/2022/06/Valproic-Acid-Depamax-250mg-10-Tablets-With-DocWalter-Watermark-1024x1024.jpg"
      },
      {
        "name": "Levetiracetam",
        "uses": "Treats seizures, epilepsy",
        "sideEffects": "Drowsiness, dizziness, irritability",
        "ingredients": "Levetiracetam",
        "dosage": "500mg to 1500mg twice a day",
        "warnings": "May cause mood changes, suicidal thoughts",
        "drugClass": "Anticonvulsant",
        "brandNames": "Keppra",
        "image": "https://th.bing.com/th/id/OIP.3m47ND-xh2w4WWu3iWixVwHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Gabapentin",
        "uses": "Treats seizures, nerve pain",
        "sideEffects": "Dizziness, fatigue, weight gain",
        "ingredients": "Gabapentin",
        "dosage": "300mg to 2400mg daily",
        "warnings": "May cause dizziness, especially when standing up",
        "drugClass": "Anticonvulsant",
        "brandNames": "Neurontin",
        "image": "https://th.bing.com/th/id/OIP.rleNs8xJTNdlwPs0DHJDhAHaE8?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Pregabalin",
        "uses": "Treats nerve pain, seizures",
        "sideEffects": "Dizziness, weight gain, swelling",
        "ingredients": "Pregabalin",
        "dosage": "75mg to 150mg daily",
        "warnings": "May cause dizziness or drowsiness",
        "drugClass": "Anticonvulsant",
        "brandNames": "Lyrica",
        "image": "https://th.bing.com/th/id/OIP.FSSZw4OphCCBoMgcCY-CrwHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Carbamazepine",
        "uses": "Treats seizures, bipolar disorder",
        "sideEffects": "Dizziness, drowsiness, nausea",
        "ingredients": "Carbamazepine",
        "dosage": "200mg to 1600mg daily",
        "warnings": "May cause blood disorders, liver issues",
        "drugClass": "Anticonvulsant",
        "brandNames": "Tegretol",
        "image": "https://th.bing.com/th/id/OIP.rrZzt9iaY0kh0nyMuyENwAHaFj?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Lamotrigine",
        "uses": "Treats seizures, bipolar disorder",
        "sideEffects": "Dizziness, headache, rash",
        "ingredients": "Lamotrigine",
        "dosage": "25mg to 200mg daily",
        "warnings": "Risk of serious skin rash",
        "drugClass": "Anticonvulsant",
        "brandNames": "Lamictal",
        "image": "https://th.bing.com/th/id/OIP.sdql8G6HVk7gXXK6wWItbAHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Donepezil",
        "uses": "Treats Alzheimer's disease",
        "sideEffects": "Nausea, diarrhea, insomnia",
        "ingredients": "Donepezil",
        "dosage": "5mg to 10mg daily",
        "warnings": "May cause gastrointestinal side effects",
        "drugClass": "Cholinesterase Inhibitor",
        "brandNames": "Aricept",
        "image": "https://th.bing.com/th/id/OIP._7K9TsEvV-HW0gyWN3vtpgHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Rivastigmine",
        "uses": "Treats Alzheimer's disease",
        "sideEffects": "Nausea, diarrhea, dizziness",
        "ingredients": "Rivastigmine",
        "dosage": "1.5mg to 6mg daily",
        "warnings": "May cause gastrointestinal issues",
        "drugClass": "Cholinesterase Inhibitor",
        "brandNames": "Exelon",
        "image": "https://th.bing.com/th/id/OIP.hCJz_NhZm_iO4EPBgYI7dgHaHa?rs=1&pid=ImgDetMain"
      },
      {
        "name": "Galantamine",
        "uses": "Treats Alzheimer's disease",
        "sideEffects": "Nausea, dizziness, headache",
        "ingredients": "Galantamine",
        "dosage": "8mg to 24mg daily",
        "warnings": "May cause gastrointestinal discomfort",
        "drugClass": "Cholinesterase Inhibitor",
        "brandNames": "Razadyne",
        "image": "https://th.bing.com/th/id/R.a5aad1008baea6116cfef0b58b9b7190?rik=ZzI1gKnaMIgoJg&riu=http%3a%2f%2fwww.slaterunpharma.com%2fwp-content%2fuploads%2f2019%2f06%2fslaterun-web-product-gal.png&ehk=Fpzq7Xn5OzUR0vSGUxYTGW5jKEICHOyZrNWOHUWfLwY%3d&risl=&pid=ImgRaw&r=0"
      },
      {
        "name": "Memantine",
        "uses": "Treats Alzheimer's disease",
        "sideEffects": "Dizziness, confusion, headache",
        "ingredients": "Memantine",
        "dosage": "5mg to 20mg daily",
        "warnings": "May cause dizziness, confusion",
        "drugClass": "NMDA Receptor Antagonist",
        "brandNames": "Namenda",
        "image": "https://5.imimg.com/data5/SELLER/Default/2022/1/GL/WF/TB/13166357/memantine-hydrochloride-usp-10-mg-donepezil-hydrochloride-ip-5mg-1000x1000.jpg"
      },
      {
        "name": "Salicylic Acid",
        "uses": "Treats acne, exfoliates dead skin cells",
        "sideEffects": "Dryness, irritation, redness",
        "ingredients": "Salicylic Acid",
        "dosage": "Apply 0.5% to 2% topically once or twice daily",
        "warnings": "Avoid use on broken or irritated skin",
        "drugClass": "Beta Hydroxy Acid (BHA)",
        "brandNames": "Clean & Clear, Neutrogena Acne Wash",
        "image":"https://th.bing.com/th/id/OIP.7VrCMM_fbmS_FHbXGlM6qQAAAA?rs=1&pid=ImgDetMain"
    },
    {
        "name": "Glycolic Acid",
        "uses": "Exfoliates skin, reduces fine lines, evens skin tone",
        "sideEffects": "Redness, tingling, sensitivity to sunlight",
        "ingredients": "Glycolic Acid",
        "dosage": "Apply 5% to 10% topically once daily",
        "warnings": "Use sunscreen as it increases sun sensitivity",
        "drugClass": "Alpha Hydroxy Acid (AHA)",
        "brandNames": "The Ordinary, Pixi Glow Tonic",
        "image": "https://media.glamour.com/photos/5faecc9183cf17c832c61db1/3:4/w_748%2Cc_limit/the%2520oridinary%2520glycolic%2520acid.png"
    },
    {
        "name": "Lactic Acid",
        "uses": "Hydrates and exfoliates skin, treats dark spots",
        "sideEffects": "Dryness, peeling, redness",
        "ingredients": "Lactic Acid",
        "dosage": "Apply 5% to 12% topically once daily",
        "warnings": "Patch test recommended for sensitive skin",
        "drugClass": "Alpha Hydroxy Acid (AHA)",
        "brandNames": "Sunday Riley Good Genes, The Ordinary",
        "image": "https://kosmetista.in/wp-content/uploads/2021/07/Lactic-Acid-10-HA-6.jpg://example.com/lactic-acid.jpg"
        
    },
    {
        "name": "Hyaluronic Acid",
        "uses": "Hydrates and plumps skin",
        "sideEffects": "Minimal; rare irritation or sensitivity",
        "ingredients": "Hyaluronic Acid",
        "dosage": "Apply 1% to 2% topically as needed",
        "warnings": "Ensure skin is damp when applying",
        "drugClass": "Humectant",
        "brandNames": "The Ordinary, Neutrogena Hydro Boost",
        "image": "https://i5.walmartimages.com/asr/49f531d2-c716-491e-8250-5b61d2711545.95b60bcb8ee1d77828f5ae5ef28c7ad0.jpeg"
    },
    {
        "name": "Azelaic Acid",
        "uses": "Treats acne, reduces redness, brightens skin",
        "sideEffects": "Mild burning, tingling, itching",
        "ingredients": "Azelaic Acid",
        "dosage": "Apply 10% to 20% topically once or twice daily",
        "warnings": "Avoid contact with eyes and mouth",
        "drugClass": "Dicarboxylic Acid",
        "brandNames": "Finacea, Paula's Choice",
        "image": "https://th.bing.com/th/id/OIP.phKDl0MDslvIPDkXuhjX0AHaJo?rs=1&pid=ImgDetMain"
    },
    {
        "name": "Mandelic Acid",
        "uses": "Exfoliates skin, reduces acne, improves skin texture",
        "sideEffects": "Mild irritation, dryness",
        "ingredients": "Mandelic Acid",
        "dosage": "Apply 5% to 10% topically once daily",
        "warnings": "Test on a small area before full use",
        "drugClass": "Alpha Hydroxy Acid (AHA)",
        "brandNames": "The Ordinary, Allies of Skin",
        "image": "https://i5.walmartimages.com/asr/90a0d2f7-fce1-4483-a1d4-a977560b8eba_1.bd5df162473d661f7609a8d54b8dc399.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff"
    },
    {
      "name": "Vitamin A",
      "uses": "Supports vision, immune system, and cell growth",
      "sideEffects": "Overdose may cause dizziness, nausea, or even liver damage",
      "ingredients": "Retinol, Beta-carotene",
      "dosage": "700-900 mcg daily (adult recommended intake)",
      "warnings": "Excess intake can be toxic; consult a doctor for supplements",
      "drugClass": "Fat-soluble vitamin",
      "brandNames": "Nature Made, Centrum",
      "image": "https://i5.walmartimages.com/asr/7b811033-8528-4393-9f54-1f2808924846.694c8a656a1883ecc994c270217d5654.jpeg"
    },
    {
      "name": "Vitamin B1",
      "uses": "Energy metabolism and nerve function",
      "sideEffects": "Rare; may cause mild allergic reactions",
      "ingredients": "Thiamine hydrochloride, Thiamine mononitrate",
      "dosage": "1.1-1.2 mg daily (adult recommended intake)",
      "warnings": "Deficiency may lead to Beriberi or Wernicke's encephalopathy",
      "drugClass": "Water-soluble vitamin",
      "brandNames": "Sundown Naturals, Solgar",
      "image": "https://th.bing.com/th/id/OIP.AxI8OVcW64J8qdcW0xG_rgHaHa?rs=1&pid=ImgDetMain"
    },
    {
      "name": "Vitamin C",
      "uses": "Antioxidant, collagen synthesis, boosts immunity",
      "sideEffects": "Overdose may cause stomach cramps, nausea, and diarrhea",
      "ingredients": "Ascorbic acid, Sodium ascorbate",
      "dosage": "65-90 mg daily (adult recommended intake)",
      "warnings": "High doses can lead to kidney stones in predisposed individuals",
      "drugClass": "Water-soluble vitamin",
      "brandNames": "Emergen-C, Nature's Bounty",
      "image": "https://www.realhealthproducts.com/wp-content/uploads/2016/10/rhp-vit-c-front.png"
    },
    {
      "name": "Dolo 650",
      "uses": "Relief from fever and mild to moderate pain",
      "sideEffects": "Nausea, rash, liver damage (in case of overdose)",
      "ingredients": "Paracetamol",
      "dosage": "650 mg every 4-6 hours (max 4g/day)",
      "warnings": "Avoid overdose; consult a doctor if symptoms persist",
      "drugClass": "Analgesic and antipyretic",
      "brandNames": "Dolo, Calpol, Crocin",
      "image": "https://5.imimg.com/data5/SELLER/Default/2023/2/NS/KK/TJ/11196735/dolo-500-1675673410537-1000x1000.jpg"
    },
    {
      "name": "Citragen",
      "uses": "Treatment of vitamin C deficiency, supports immune health",
      "sideEffects": "Stomach upset, diarrhea (at high doses)",
      "ingredients": "Ascorbic acid (Vitamin C)",
      "dosage": "500 mg daily or as prescribed",
      "warnings": "High doses may cause kidney stones; consult doctor for long-term use",
      "drugClass": "Vitamin supplement",
      "brandNames": "Citragen, C-Vitan",
      "image": "https://th.bing.com/th/id/OIP.d4V0jgTkWbrf0KBTd1KuqQAAAA?rs=1&pid=ImgDetMain"
    },
    {
      "name": "Aciloc",
      "uses": "Relief from pain and inflammation in osteoarthritis, rheumatoid arthritis",
      "sideEffects": "Nausea, indigestion, dizziness, kidney dysfunction",
      "ingredients": "Aceclofenac",
      "dosage": "100 mg twice daily",
      "warnings": "Avoid in severe kidney, liver issues, or gastrointestinal bleeding",
      "drugClass": "Nonsteroidal Anti-Inflammatory Drug (NSAID)",
      "brandNames": "Acelac, Zerodol",
      "image": "https://images.apollo247.in/pub/media/catalog/product/a/c/aci0004.jpg"
    },
    {
      "name": "Becosule",
      "uses": "Prevention and treatment of vitamin B-complex deficiencies",
      "sideEffects": "Mild stomach upset, allergic reactions (rare)",
      "ingredients": "Vitamin B-complex, Vitamin C, Folic Acid",
      "dosage": "One capsule daily or as directed",
      "warnings": "Consult doctor for prolonged use or allergies",
      "drugClass": "Multivitamin supplement",
      "brandNames": "Becasule",
      "image": "https://newassets.apollo247.com/pub/media/catalog/product/b/e/bec0233.jpg"
    },
    {
      "name": "Combiflame",
      "uses": "Pain relief, fever reduction",
      "sideEffects": "Nausea, stomach pain, dizziness, kidney damage (long-term use)",
      "ingredients": "Ibuprofen, Paracetamol",
      "dosage": "One tablet every 6-8 hours (max 3/day)",
      "warnings": "Avoid in peptic ulcer disease or liver/kidney dysfunction",
      "drugClass": "NSAID and antipyretic combination",
      "brandNames": "Combiflame, Brufen Plus",
      "image": "https://images.apollo247.in/pub/media/catalog/product/c/o/com0004_1_feb23.jpg"
    },
    {
      "name": "Avil",
      "uses": "Allergy relief (runny nose, itching, rash)",
      "sideEffects": "Drowsiness, dry mouth, dizziness",
      "ingredients": "Pheniramine maleate",
      "dosage": "25-50 mg 1-3 times daily",
      "warnings": "Avoid driving, may cause sedation",
      "drugClass": "Antihistamine",
      "brandNames": "Avil",
      "image": "https://www.medikalakademi.com.tr/wp-content/uploads/2022/09/avil-tablet-surup-ilac.jpg"
    },
    {
      "name": "D-Cold Total",
      "uses": "Relief from cold symptoms, headache, nasal congestion",
      "sideEffects": "Drowsiness, dry mouth, upset stomach",
      "ingredients": "Paracetamol, Phenylephrine, Chlorpheniramine",
      "dosage": "One tablet every 6 hours",
      "warnings": "Not suitable for children under 12; consult doctor for prolonged use",
      "drugClass": "Cold and flu medication",
      "brandNames": "D-Cold Total",
      "image": "https://images.apollo247.in/pub/media/catalog/product/d/c/dco0003_2.jpg"
    },
    {
      "name": "Sumo",
      "uses": "Relief from pain and inflammation",
      "sideEffects": "Nausea, indigestion, liver damage (overuse)",
      "ingredients": "Nimesulide, Paracetamol",
      "dosage": "One tablet 2-3 times daily",
      "warnings": "Not recommended for children or prolonged use",
      "drugClass": "NSAID and analgesic",
      "brandNames": "Sumo, Nimulid Plus",
      "image": "https://images.apollo247.in/pub/media/catalog/product/s/u/sum0004_2.jpg"
    },
    {
      "name": "Nise",
      "uses": "Relief from pain and inflammation",
      "sideEffects": "Nausea, diarrhea, rash",
      "ingredients": "Nimesulide",
      "dosage": "100 mg twice daily after meals",
      "warnings": "Avoid in liver or kidney dysfunction",
      "drugClass": "NSAID",
      "brandNames": "Nice, Nimulid",
      "image": "https://www.netmeds.com/images/product-v1/600x600/399088/nise_tablet_15s_579521_1_0.jpg"
    },
    {
      "name": "Dulcoflex",
      "uses": "Treatment of constipation",
      "sideEffects": "Abdominal cramps, diarrhea, nausea",
      "ingredients": "Bisacodyl",
      "dosage": "5-10 mg once daily before bedtime",
      "warnings": "Prolonged use may lead to dependence",
      "drugClass": "Laxative",
      "brandNames": "Dulcoflex, Dulcolax",
      "image": "https://newassets.apollo247.com/pub/media/catalog/product/d/u/dul0069.jpg"
    }
   
    ];

   // Handle search functionality
   document.getElementById("search-button").addEventListener("click", () => {
    const query = document.getElementById("medicine-search").value.trim().toLowerCase();
    const results = document.getElementById("results");

    // Find matching medicine
    const medicine = medicineData.find((item) => item.name.toLowerCase() === query);

    if (medicine) {
      // Display medicine details
      results.innerHTML = `
        <div class="medicine-card">
          <img src="${medicine.image}" alt="${medicine.name}">
          <h3>${medicine.name}</h3>
          <p><strong>Uses:</strong> ${medicine.uses}</p>
          <p><strong>Side Effects:</strong> ${medicine.sideEffects}</p>
          <p><strong>Ingredients:</strong> ${medicine.ingredients}</p>
          <p><strong>Dosage:</strong> ${medicine.dosage}</p>
          <p><strong>Warnings:</strong> ${medicine.warnings}</p>
          <p><strong>Drug Class:</strong> ${medicine.drugClass}</p>
          <p><strong>Brand Names:</strong> ${medicine.brandNames}</p>
        </div>
      `;
    } else {
      // Display "no results found" message
      results.innerHTML = `<p>No results found for "${query}". Please try again.</p>`;
    }
  });
});