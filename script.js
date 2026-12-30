/* ============================================================
   JANTA MEDICAL STORE — UP Pharmacy Sample Website
   Edit ALL store details in PHARMACY_CONFIG below.
   SAMPLE DATA: replace licence, pharmacist, stock and contact
   details with the real store's before going live.
   ============================================================ */
const PHARMACY_CONFIG = {
  storeName: "Janta Medical Store",
  licenceNo: "UP3220B001234",
  licenceNo2: "UP3221B001235",
  licenceHolder: "Rajesh Kumar Gupta",
  pharmacistName: "Amit Verma, B.Pharm",
  pharmacistReg: "UPPC-2015-18472",
  address: "Shop No. 8, MG Road, Hazratganj, Lucknow, UP – 226001",
  phoneDisplay: "+91 94150 24680",
  phoneHref: "tel:+919415024680",
  whatsapp: "919415024680",
  email: "care@jantamedical.in",
  websiteUrl: "aslicreative.github.io/up-pharmacy-demo",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Hazratganj+Lucknow",
  stockUpdated: "28 December 2026",
  defaultLanguage: "en",
  stock: [
    { name: "Paracetamol 650mg", generic: "Paracetamol", pack: "Strip of 15 tablets", cat: "fever", avail: "in", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Ibuprofen 400mg", generic: "Ibuprofen", pack: "Strip of 10 tablets", cat: "fever", avail: "in", img: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Diclofenac Gel 30g", generic: "Diclofenac Diethylamine", pack: "Tube 30g", cat: "fever", avail: "low", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "ORS Powder", generic: "Oral Rehydration Salts", pack: "Sachet 21.8g", cat: "fever", avail: "in", img: "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Cetirizine 10mg", generic: "Cetirizine Hydrochloride", pack: "Strip of 10 tablets", cat: "cold", avail: "in", img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Cough Syrup 100ml", generic: "Ambroxol + Guaifenesin", pack: "Bottle 100ml", cat: "cold", avail: "in", img: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Steam Inhalation Capsules", generic: "Menthol + Eucalyptus Oil", pack: "Strip of 10 capsules", cat: "cold", avail: "low", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Nasal Drops 10ml", generic: "Xylometazoline 0.1%", pack: "Bottle 10ml", cat: "cold", avail: "in", img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Metformin 500mg", generic: "Metformin Hydrochloride", pack: "Strip of 20 tablets", cat: "diabetes", avail: "in", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Glimepiride 2mg", generic: "Glimepiride", pack: "Strip of 15 tablets", cat: "diabetes", avail: "in", img: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Glucometer Strips", generic: "Blood Glucose Test Strips", pack: "Pack of 50 strips", cat: "diabetes", avail: "low", img: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Insulin Syringes", generic: "U-40 Insulin Syringe", pack: "Pack of 10", cat: "diabetes", avail: "in", img: "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Amlodipine 5mg", generic: "Amlodipine Besylate", pack: "Strip of 15 tablets", cat: "bp", avail: "in", img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Telmisartan 40mg", generic: "Telmisartan", pack: "Strip of 15 tablets", cat: "bp", avail: "in", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Atorvastatin 10mg", generic: "Atorvastatin Calcium", pack: "Strip of 15 tablets", cat: "bp", avail: "low", img: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Aspirin 75mg", generic: "Acetylsalicylic Acid", pack: "Strip of 14 tablets", cat: "bp", avail: "in", img: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Vitamin D3 60K", generic: "Cholecalciferol", pack: "Strip of 4 capsules", cat: "vitamins", avail: "in", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Multivitamin Tablets", generic: "Multivitamin + Minerals", pack: "Bottle of 30 tablets", cat: "vitamins", avail: "in", img: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Calcium + Vitamin D3", generic: "Calcium Carbonate + D3", pack: "Strip of 15 tablets", cat: "vitamins", avail: "in", img: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Iron + Folic Acid", generic: "Ferrous Ascorbate + Folic Acid", pack: "Strip of 15 tablets", cat: "vitamins", avail: "low", img: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Antiseptic Liquid 250ml", generic: "Chloroxylenol", pack: "Bottle 250ml", cat: "firstaid", avail: "in", img: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Adhesive Bandages", generic: "Sterile Adhesive Dressing", pack: "Pack of 20", cat: "firstaid", avail: "in", img: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Cotton Roll 100g", generic: "Absorbent Cotton Wool", pack: "Roll 100g", cat: "firstaid", avail: "in", img: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600&h=600&q=80&auto=format&fit=crop" },
    { name: "Digital Thermometer", generic: "Clinical Thermometer", pack: "Single unit", cat: "firstaid", avail: "low", img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&h=600&q=80&auto=format&fit=crop" }
  ]
};

const ICONS = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 1 1 8.38 4.63m8.42-18.3A11.82 11.82 0 0 0 12.04 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.47-8.41"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M9 18h6"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2zM19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-8h6v8"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 12-10 2-.25 4 0 4 0s.25 2 0 4c-1 8-5 12-9 13Z"/><path d="M4 21c4-6 8-10 12-12"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>',
  package: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>'
};

const CATEGORIES = ["all", "fever", "cold", "diabetes", "bp", "vitamins", "firstaid"];

const I18N = {
  en: {
    skipLink: "Skip to main content", licenceShort: "Drug Licence",
    navHome: "Home", navLicence: "Licence & Pharmacist", navStock: "Medicine Stock", navServices: "Services", navOrder: "Order on WhatsApp", navContact: "Contact",
    navStockShort: "Stock", navOrderShort: "Order", navPharmacistShort: "Pharmacist", navCallShort: "Call",
    waEnquiry: "WhatsApp Enquiry", callStore: "Call Store",
    heroBadge: "Licence, pharmacist & weekly stock — all in one place",
    heroTitleA: "Your Trusted Medical Store,", heroTitleB: "Now Online.",
    heroSub: "Check our drug licence, meet our registered pharmacist and see this week's medicine stock — before you visit the store.",
    viewStock: "View Medicine Stock",
    infoLicence: "DRUG LICENCE NO.", infoPharmacist: "REGISTERED PHARMACIST", infoHours: "HOURS", infoLocation: "LOCATION",
    hoursValue: "All Days · 8 AM–10 PM", locationValue: "Hazratganj, Lucknow",
    heroCardTitle: "Stock updated every week", lastUpdated: "Last updated",
    trust1: "Licensed retail pharmacy", trust2: "Registered pharmacist in store", trust3: "Weekly stock list online", trust4: "Home delivery nearby",
    licEyebrow: "Licence & Pharmacist", licTitle: "Everything official, shown openly.",
    licLead: "Our drug licence, licence holder and registered pharmacist details — the same information displayed at our counter.",
    appointedPharmacist: "Appointed Pharmacist", regNo: "UP Pharmacy Council Reg. No.",
    pharmacistHours: "Available in store", pharmacistHoursValue: "All days, 9 AM–2 PM & 5–10 PM",
    guidance: "Medicine guidance", guidanceValue: "Dosage, generic options & safe use — ask freely",
    retailPharmacy: "Retail Pharmacy · Chemists & Druggists", licensed: "Licensed",
    dlLicence: "Drug Licence No. (Form 20 / 21)", dlHolder: "Licence Holder", dlPremises: "Licensed Premises", dlPharmacist: "Appointed Pharmacist", dlHours: "Store Hours",
    hoursFull: "Monday–Sunday, 8:00 AM–10:00 PM · Emergency night bell available",
    licNote: "Licence and pharmacist details are also displayed at our store counter. Please confirm current requirements with your district Drug Inspector.",
    stockEyebrow: "Weekly Medicine Stock", stockTitle: "Shop medicines, enquire on WhatsApp.",
    stockLead: "Add medicines to your list and send the enquiry on WhatsApp. Stock is updated every week.",
    searchPlaceholder: "Search medicine or generic name…",
    emptyTitle: "Medicine not found in this week's list",
    emptyText: "It may still be available in store. Send us the name or prescription photo on WhatsApp and we will confirm.",
    askOnWhatsApp: "Ask on WhatsApp",
    stockNote: "Availability can change during the week. Prescription medicines are given only against a valid prescription.",
    showing: "Showing", medicines: "medicines",
    cat_all: "All", cat_fever: "Fever & Pain", cat_cold: "Cold & Cough", cat_diabetes: "Diabetes", cat_bp: "BP & Heart", cat_vitamins: "Vitamins", cat_firstaid: "First Aid",
    inStock: "In Stock", lowStock: "Low Stock",
    servEyebrow: "Our Services", servTitle: "More than a medicine counter.",
    servLead: "Everyday healthcare support for Hazratganj and nearby areas, with a registered pharmacist to guide you.",
    orderEyebrow: "Order on WhatsApp", orderTitle: "Send your prescription, we will confirm.",
    step1Title: "Send prescription photo", step1Text: "Take a clear photo of your prescription or write the medicine names on WhatsApp.",
    step2Title: "We confirm availability", step2Text: "Our pharmacist checks stock and replies with confirmation and pickup time.",
    step3Title: "Pickup or home delivery", step3Text: "Collect from the store, or get home delivery in nearby areas.",
    orderCtaTitle: "Need a medicine right now?", orderCtaText: "Message us on WhatsApp — we usually reply within store hours.",
    startWhatsApp: "Start WhatsApp Enquiry",
    rxNote: "This is an enquiry service, not online medicine sale. Prescription (Schedule H) medicines are dispensed only against a valid prescription, as per rules.",
    galEyebrow: "Inside the Store", galTitle: "A look inside Janta Medical Store.",
    capHero: "Medicine stock at Janta Medical Store", capPharmacist: "Amit Verma, B.Pharm — Registered Pharmacist",
    capStock: "Medicine stock", capCare: "Daily care essentials", capCheck: "BP & sugar check", capFirstAid: "First aid & surgical",
    qrEyebrow: "At Our Counter", qrTitle: "Scan at the counter, check stock anytime.",
    qrText: "This QR code is displayed at our billing counter. Scan it to open this website — licence details, pharmacist information and the weekly stock list, straight on your phone.",
    qrCaption: "Scan to open website",
    faqEyebrow: "FAQs", faqTitle: "Questions, answered clearly.",
    contactEyebrow: "Visit Us", contactTitle: "Find us in Hazratganj.",
    callWhatsApp: "Call / WhatsApp", getDirections: "Get Directions",
    miniTitle: "Licensed & pharmacist-led", viewLicence: "View licence & pharmacist details",
    promoEyebrow: "AsliCreative · Website Design for Pharmacies",
    promoTitle: "Your Medical Store Deserves a Website Like This.",
    promoText: "Show your drug licence, pharmacist details and weekly stock list online — with a counter QR code and WhatsApp enquiry, ready for UP's pharmacy website requirement.",
    promoBtn1: "Get Your Pharmacy Website", promoBtn2: "Talk to AsliCreative",
    promoNote: "Designed for modern healthcare businesses.",
    footerAbout: "Licensed retail pharmacy in Hazratganj, Lucknow — licence, pharmacist and weekly stock, shown openly.",
    quickLinks: "Quick Links", rightsReserved: "All rights reserved.",
    creditText: "Website designed & developed by", waTip: "Ask for a medicine",
    addToEnquiry: "Add", addedToEnquiry: "Added ✓", priceOnWhatsApp: "Price on WhatsApp", addedToast: "added to enquiry list", yourPhone: "Your phone (optional)", waPhone: "Phone", cartEmptyToast: "Your list is empty — add a medicine first",
    enquiryItems: "medicines in enquiry list", viewList: "View List",
    yourEnquiry: "Your Medicine List",
    drawerSub: "Send this list to us on WhatsApp. We will confirm availability and pickup or delivery.",
    drawerEmpty: "Your list is empty. Add medicines from the stock list above.",
    yourName: "Your name (optional)", deliveryArea: "Delivery area (optional)",
    sendEnquiry: "Send Enquiry on WhatsApp", clearList: "Clear list", remove: "Remove",
    waListIntro: "Hello Janta Medical Store, I want to enquire about these medicines:",
    waName: "Name", waArea: "Delivery area",
    waGeneral: "Hello Janta Medical Store, I want to enquire about a medicine.",
    waOrder: "Hello Janta Medical Store, I am sending my prescription. Please confirm availability.",
    waStock: "Hello Janta Medical Store, is this medicine available in your store?",
    services: [
      { icon: "pill", title: "Prescription Medicines", text: "Genuine medicines dispensed by our registered pharmacist against your doctor's prescription." },
      { icon: "leaf", title: "OTC & Wellness", text: "Daily care, vitamins, personal care and wellness essentials for the whole family." },
      { icon: "heart", title: "BP & Sugar Check", text: "Quick BP and blood sugar checking at the store, with guidance from our pharmacist." },
      { icon: "truck", title: "Home Delivery Nearby", text: "Order on WhatsApp and get medicines delivered in Hazratganj and nearby areas." },
      { icon: "chat", title: "Generic Medicine Guidance", text: "Understand generic options and save on regular medicines, explained clearly." },
      { icon: "cross", title: "Surgical & First Aid", text: "Bandages, cotton, antiseptics, thermometers and home first-aid essentials." }
    ],
    faqs: [
      { q: "How can I check if a medicine is available?", a: "Search this week's stock list above, or send the medicine name or prescription photo on WhatsApp. We will confirm availability before you visit." },
      { q: "How often is the stock list updated?", a: "The stock list on this website is updated every week. Availability can still change during the week, so a quick WhatsApp confirmation is best for urgent medicines." },
      { q: "Do you deliver medicines at home?", a: "Yes, we offer home delivery in Hazratganj and nearby areas. Send your prescription on WhatsApp and we will confirm delivery time." },
      { q: "Can I buy prescription medicines without a prescription?", a: "No. Prescription (Schedule H) medicines are given only against a valid doctor's prescription, as per rules. This protects your health and keeps everything legal." },
      { q: "Who is the pharmacist at the store?", a: "Our appointed pharmacist is Amit Verma, B.Pharm, registered with the UP State Pharmacy Council (Reg. No. UPPC-2015-18472). He is available in store all days, 9 AM–2 PM and 5–10 PM." },
      { q: "What are your store hours?", a: "We are open all days, 8:00 AM to 10:00 PM. For emergencies at night, please ring the night bell at the store or call us." }
    ]
  },
  hi: {
    skipLink: "मुख्य सामग्री पर जाएँ", licenceShort: "ड्रग लाइसेंस",
    navHome: "होम", navLicence: "लाइसेंस व फार्मासिस्ट", navStock: "दवा स्टॉक", navServices: "सेवाएँ", navOrder: "WhatsApp पर ऑर्डर", navContact: "संपर्क",
    navStockShort: "स्टॉक", navOrderShort: "ऑर्डर", navPharmacistShort: "फार्मासिस्ट", navCallShort: "कॉल",
    waEnquiry: "WhatsApp पर पूछें", callStore: "स्टोर पर कॉल करें",
    heroBadge: "लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक — सब एक जगह",
    heroTitleA: "आपका भरोसेमंद मेडिकल स्टोर,", heroTitleB: "अब ऑनलाइन।",
    heroSub: "हमारा ड्रग लाइसेंस देखें, पंजीकृत फार्मासिस्ट से मिलें और इस हफ्ते का दवा स्टॉक देखें — स्टोर आने से पहले।",
    viewStock: "दवा स्टॉक देखें",
    infoLicence: "ड्रग लाइसेंस नं.", infoPharmacist: "पंजीकृत फार्मासिस्ट", infoHours: "समय", infoLocation: "स्थान",
    hoursValue: "सभी दिन · सुबह 8–रात 10", locationValue: "हजरतगंज, लखनऊ",
    heroCardTitle: "स्टॉक हर हफ्ते अपडेट होता है", lastUpdated: "अंतिम अपडेट",
    trust1: "लाइसेंस प्राप्त रिटेल फार्मेसी", trust2: "स्टोर में पंजीकृत फार्मासिस्ट", trust3: "साप्ताहिक स्टॉक सूची ऑनलाइन", trust4: "पास में होम डिलीवरी",
    licEyebrow: "लाइसेंस व फार्मासिस्ट", licTitle: "सब कुछ आधिकारिक, खुलकर दिखाया गया।",
    licLead: "हमारा ड्रग लाइसेंस, लाइसेंस धारक और पंजीकृत फार्मासिस्ट की जानकारी — वही जो हमारे काउंटर पर लगी है।",
    appointedPharmacist: "नियुक्त फार्मासिस्ट", regNo: "UP फार्मेसी काउंसिल पंजीकरण नं.",
    pharmacistHours: "स्टोर में उपलब्ध", pharmacistHoursValue: "सभी दिन, सुबह 9–दोपहर 2 व शाम 5–रात 10",
    guidance: "दवा संबंधी मार्गदर्शन", guidanceValue: "खुराक, जेनेरिक विकल्प व सुरक्षित उपयोग — बेझिझक पूछें",
    retailPharmacy: "रिटेल फार्मेसी · केमिस्ट व ड्रगिस्ट", licensed: "लाइसेंस प्राप्त",
    dlLicence: "ड्रग लाइसेंस नं. (फॉर्म 20 / 21)", dlHolder: "लाइसेंस धारक", dlPremises: "लाइसेंस प्राप्त परिसर", dlPharmacist: "नियुक्त फार्मासिस्ट", dlHours: "स्टोर का समय",
    hoursFull: "सोमवार–रविवार, सुबह 8:00–रात 10:00 · आपातकालीन नाइट बेल उपलब्ध",
    licNote: "लाइसेंस और फार्मासिस्ट की जानकारी हमारे स्टोर काउंटर पर भी लगी है। वर्तमान नियमों की पुष्टि अपने जिला ड्रग इंस्पेक्टर से करें।",
    stockEyebrow: "साप्ताहिक दवा स्टॉक", stockTitle: "दवाएँ चुनें, WhatsApp पर पूछें।",
    stockLead: "दवाएँ अपनी सूची में जोड़कर WhatsApp पर पूछताछ भेजें। स्टॉक हर हफ्ते अपडेट होता है।",
    searchPlaceholder: "दवा या जेनेरिक नाम खोजें…",
    emptyTitle: "इस हफ्ते की सूची में दवा नहीं मिली",
    emptyText: "दवा स्टोर में उपलब्ध हो सकती है। नाम या पर्चे की फोटो WhatsApp पर भेजें, हम पुष्टि कर देंगे।",
    askOnWhatsApp: "WhatsApp पर पूछें",
    stockNote: "हफ्ते के दौरान उपलब्धता बदल सकती है। पर्चे वाली दवाएँ केवल वैध पर्चे पर ही दी जाती हैं।",
    showing: "दिखा रहे हैं", medicines: "दवाएँ",
    cat_all: "सभी", cat_fever: "बुखार व दर्द", cat_cold: "सर्दी व खांसी", cat_diabetes: "डायबिटीज", cat_bp: "BP व हृदय", cat_vitamins: "विटामिन", cat_firstaid: "प्राथमिक उपचार",
    inStock: "उपलब्ध है", lowStock: "कम स्टॉक",
    servEyebrow: "हमारी सेवाएँ", servTitle: "सिर्फ दवा काउंटर से बढ़कर।",
    servLead: "हजरतगंज और आसपास के क्षेत्रों के लिए रोज़मर्रा की स्वास्थ्य सहायता, पंजीकृत फार्मासिस्ट के मार्गदर्शन के साथ।",
    orderEyebrow: "WhatsApp पर ऑर्डर", orderTitle: "अपना पर्चा भेजें, हम पुष्टि करेंगे।",
    step1Title: "पर्चे की फोटो भेजें", step1Text: "अपने पर्चे की साफ फोटो लें या दवाओं के नाम WhatsApp पर लिखें।",
    step2Title: "हम उपलब्धता की पुष्टि करेंगे", step2Text: "हमारे फार्मासिस्ट स्टॉक देखकर पुष्टि और पिकअप समय बताएंगे।",
    step3Title: "पिकअप या होम डिलीवरी", step3Text: "स्टोर से ले जाएँ, या आसपास के क्षेत्रों में होम डिलीवरी पाएँ।",
    orderCtaTitle: "अभी दवा चाहिए?", orderCtaText: "WhatsApp पर संदेश भेजें — हम आमतौर पर स्टोर समय में जवाब देते हैं।",
    startWhatsApp: "WhatsApp पूछताछ शुरू करें",
    rxNote: "यह पूछताछ सेवा है, ऑनलाइन दवा बिक्री नहीं। पर्चे वाली (शेड्यूल H) दवाएँ नियमों के अनुसार केवल वैध पर्चे पर ही दी जाती हैं।",
    galEyebrow: "स्टोर के अंदर", galTitle: "जनता मेडिकल स्टोर की एक झलक।",
    capHero: "जनता मेडिकल स्टोर में दवा स्टॉक", capPharmacist: "अमित वर्मा, B.Pharm — पंजीकृत फार्मासिस्ट",
    capStock: "दवा स्टॉक", capCare: "रोज़मर्रा की देखभाल", capCheck: "BP व शुगर जांच", capFirstAid: "प्राथमिक उपचार व सर्जिकल",
    qrEyebrow: "हमारे काउंटर पर", qrTitle: "काउंटर पर स्कैन करें, कभी भी स्टॉक देखें।",
    qrText: "यह QR कोड हमारे बिलिंग काउंटर पर लगा है। स्कैन करके यह वेबसाइट खोलें — लाइसेंस विवरण, फार्मासिस्ट जानकारी और साप्ताहिक स्टॉक सूची, सीधे आपके फोन पर।",
    qrCaption: "वेबसाइट खोलने के लिए स्कैन करें",
    faqEyebrow: "सामान्य प्रश्न", faqTitle: "प्रश्नों के स्पष्ट उत्तर।",
    contactEyebrow: "हमसे मिलें", contactTitle: "हजरतगंज में हमारा स्टोर।",
    callWhatsApp: "कॉल / WhatsApp", getDirections: "दिशा-निर्देश पाएँ",
    miniTitle: "लाइसेंस प्राप्त व फार्मासिस्ट संचालित", viewLicence: "लाइसेंस व फार्मासिस्ट विवरण देखें",
    promoEyebrow: "AsliCreative · फार्मेसी के लिए वेबसाइट डिज़ाइन",
    promoTitle: "आपके मेडिकल स्टोर को भी ऐसी वेबसाइट मिलनी चाहिए।",
    promoText: "अपना ड्रग लाइसेंस, फार्मासिस्ट विवरण और साप्ताहिक स्टॉक सूची ऑनलाइन दिखाएँ — काउंटर QR कोड और WhatsApp पूछताछ के साथ, UP की फार्मेसी वेबसाइट आवश्यकता के लिए तैयार।",
    promoBtn1: "अपनी फार्मेसी वेबसाइट बनवाएँ", promoBtn2: "AsliCreative से बात करें",
    promoNote: "आधुनिक स्वास्थ्य व्यवसायों के लिए डिज़ाइन किया गया।",
    footerAbout: "हजरतगंज, लखनऊ में लाइसेंस प्राप्त रिटेल फार्मेसी — लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक, खुलकर दिखाया गया।",
    quickLinks: "त्वरित लिंक", rightsReserved: "सर्वाधिकार सुरक्षित।",
    creditText: "वेबसाइट डिज़ाइन व विकास:", waTip: "दवा के बारे में पूछें",
    addToEnquiry: "जोड़ें", addedToEnquiry: "जोड़ दिया ✓", priceOnWhatsApp: "कीमत WhatsApp पर", addedToast: "पूछताछ सूची में जोड़ दिया", yourPhone: "आपका फोन (वैकल्पिक)", waPhone: "फोन", cartEmptyToast: "आपकी सूची खाली है — पहले दवा जोड़ें",
    enquiryItems: "दवाएँ पूछताछ सूची में", viewList: "सूची देखें",
    yourEnquiry: "आपकी दवा सूची",
    drawerSub: "यह सूची हमें WhatsApp पर भेजें। हम उपलब्धता और पिकअप या डिलीवरी की पुष्टि करेंगे।",
    drawerEmpty: "आपकी सूची खाली है। ऊपर स्टॉक सूची से दवाएँ जोड़ें।",
    yourName: "आपका नाम (वैकल्पिक)", deliveryArea: "डिलीवरी क्षेत्र (वैकल्पिक)",
    sendEnquiry: "WhatsApp पर पूछताछ भेजें", clearList: "सूची साफ करें", remove: "हटाएँ",
    waListIntro: "नमस्ते जनता मेडिकल स्टोर, मुझे इन दवाओं के बारे में पूछना है:",
    waName: "नाम", waArea: "डिलीवरी क्षेत्र",
    waGeneral: "नमस्ते जनता मेडिकल स्टोर, मुझे एक दवा के बारे में पूछना है।",
    waOrder: "नमस्ते जनता मेडिकल स्टोर, मैं अपना पर्चा भेज रहा हूँ। कृपया उपलब्धता की पुष्टि करें।",
    waStock: "नमस्ते जनता मेडिकल स्टोर, क्या यह दवा आपके स्टोर में उपलब्ध है?",
    services: [
      { icon: "pill", title: "पर्चे वाली दवाएँ", text: "आपके डॉक्टर के पर्चे पर हमारे पंजीकृत फार्मासिस्ट द्वारा दी गई असली दवाएँ।" },
      { icon: "leaf", title: "OTC व वेलनेस", text: "पूरे परिवार के लिए रोज़मर्रा की देखभाल, विटामिन और पर्सनल केयर उत्पाद।" },
      { icon: "heart", title: "BP व शुगर जांच", text: "स्टोर पर त्वरित BP और ब्लड शुगर जांच, फार्मासिस्ट के मार्गदर्शन के साथ।" },
      { icon: "truck", title: "पास में होम डिलीवरी", text: "WhatsApp पर ऑर्डर करें और हजरतगंज व आसपास के क्षेत्रों में दवाएँ घर पाएँ।" },
      { icon: "chat", title: "जेनेरिक दवा मार्गदर्शन", text: "जेनेरिक विकल्प समझें और नियमित दवाओं पर बचत करें, स्पष्ट जानकारी के साथ।" },
      { icon: "cross", title: "सर्जिकल व प्राथमिक उपचार", text: "बैंडेज, रूई, एंटीसेप्टिक, थर्मामीटर और घरेलू प्राथमिक उपचार की वस्तुएँ।" }
    ],
    faqs: [
      { q: "दवा उपलब्ध है या नहीं, कैसे पता करूँ?", a: "ऊपर इस हफ्ते की स्टॉक सूची में खोजें, या दवा का नाम या पर्चे की फोटो WhatsApp पर भेजें। आने से पहले हम उपलब्धता की पुष्टि कर देंगे।" },
      { q: "स्टॉक सूची कितनी बार अपडेट होती है?", a: "इस वेबसाइट पर स्टॉक सूची हर हफ्ते अपडेट होती है। हफ्ते के दौरान उपलब्धता बदल सकती है, इसलिए जरूरी दवाओं के लिए WhatsApp पर पुष्टि करना सबसे अच्छा है।" },
      { q: "क्या आप घर पर दवाएँ पहुँचाते हैं?", a: "हाँ, हम हजरतगंज और आसपास के क्षेत्रों में होम डिलीवरी देते हैं। अपना पर्चा WhatsApp पर भेजें, हम डिलीवरी समय की पुष्टि करेंगे।" },
      { q: "क्या बिना पर्चे के पर्चे वाली दवा मिल सकती है?", a: "नहीं। पर्चे वाली (शेड्यूल H) दवाएँ नियमों के अनुसार केवल वैध डॉक्टर के पर्चे पर ही दी जाती हैं। यह आपके स्वास्थ्य की सुरक्षा करता है।" },
      { q: "स्टोर पर फार्मासिस्ट कौन हैं?", a: "हमारे नियुक्त फार्मासिस्ट अमित वर्मा, B.Pharm हैं, जो UP स्टेट फार्मेसी काउंसिल में पंजीकृत हैं (पंजीकरण नं. UPPC-2015-18472)। वे सभी दिन सुबह 9–दोपहर 2 और शाम 5–रात 10 स्टोर में उपलब्ध हैं।" },
      { q: "स्टोर का समय क्या है?", a: "हम सभी दिन सुबह 8:00 से रात 10:00 तक खुले हैं। रात में आपातकाल के लिए स्टोर पर नाइट बेल बजाएँ या हमें कॉल करें।" }
    ]
  }
};

let currentLang = PHARMACY_CONFIG.defaultLanguage;
let activeCategory = "all";
let searchQuery = "";

const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;

function injectIcons(root) {
  $$("[data-icon]", root).forEach((el) => {
    const name = el.getAttribute("data-icon");
    if (ICONS[name] && !el.innerHTML) el.innerHTML = ICONS[name];
  });
}

function applyConfig() {
  $$("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (PHARMACY_CONFIG[key]) el.textContent = PHARMACY_CONFIG[key];
  });
  $$("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (PHARMACY_CONFIG[key]) el.setAttribute("href", PHARMACY_CONFIG[key]);
  });
  updateWhatsAppLinks();
}

function updateWhatsAppLinks() {
  const msgs = { general: t("waGeneral"), order: t("waOrder"), stock: t("waStock") };
  $$("[data-wa]").forEach((el) => {
    const kind = el.getAttribute("data-wa");
    el.href = "https://wa.me/" + PHARMACY_CONFIG.whatsapp + "?text=" + encodeURIComponent(msgs[kind] || msgs.general);
  });
}

function renderStockFilters() {
  const wrap = $("#stockFilters");
  wrap.innerHTML = CATEGORIES.map((cat) =>
    '<button type="button" class="chip' + (cat === activeCategory ? " is-active" : "") + '" data-cat="' + cat + '" aria-pressed="' + (cat === activeCategory) + '">' + t("cat_" + cat) + "</button>"
  ).join("");
  $$(".chip", wrap).forEach((chip) => chip.addEventListener("click", () => {
    activeCategory = chip.getAttribute("data-cat");
    renderStockFilters();
    renderStock();
  }));
}

let pendingQty = {};
function renderStock() {
  const q = searchQuery.trim().toLowerCase();
  const items = PHARMACY_CONFIG.stock.filter((item) => {
    const inCat = activeCategory === "all" || item.cat === activeCategory;
    const inSearch = !q || item.name.toLowerCase().includes(q) || item.generic.toLowerCase().includes(q);
    return inCat && inSearch;
  });
  $("#stockGrid").innerHTML = items.map((item) => {
    const inCart = enquiry[item.name] || 0;
    const qty = inCart || pendingQty[item.name] || 1;
    return '<article class="stock-item product-card">' +
      '<div class="product-card__media"><img src="' + item.img + '" alt="' + item.name + '" loading="lazy" width="600" height="600">' +
      '<span class="avail avail--' + item.avail + ' product-card__badge">' + (item.avail === "in" ? t("inStock") : t("lowStock")) + "</span></div>" +
      '<div class="product-card__body"><span class="cat-tag">' + t("cat_" + item.cat) + "</span>" +
      "<h3>" + item.name + '</h3><p class="generic">' + item.generic + "</p>" +
      '<p class="pack"><span data-icon="package"></span>' + item.pack + "</p>" +
      '<p class="price-wa"><span data-icon="whatsapp"></span>' + t("priceOnWhatsApp") + "</p>" +
      '<div class="product-card__actions"><div class="qty qty--card">' +
      '<button type="button" data-card-dec="' + item.name + '" aria-label="Decrease quantity">−</button><strong>' + qty + '</strong>' +
      '<button type="button" data-card-inc="' + item.name + '" aria-label="Increase quantity">+</button></div>' +
      '<button type="button" class="stock-item__add' + (inCart ? " is-added" : "") + '" data-add="' + item.name + '"><span data-icon="' + (inCart ? "check" : "cross") + '"></span>' + (inCart ? t("addedToEnquiry") : t("addToEnquiry")) + "</button></div>" +
      "</div></article>";
  }).join("");
  injectIcons($("#stockGrid"));
  $$("[data-add]", $("#stockGrid")).forEach((btn) => btn.addEventListener("click", () => {
    const name = btn.getAttribute("data-add");
    if (!enquiry[name]) { enquiry[name] = pendingQty[name] || 1; showToast(name + " " + t("addedToast")); }
    saveEnquiry(); renderStock(); renderEnquiry();
  }));
  $$("[data-card-inc]", $("#stockGrid")).forEach((b) => b.addEventListener("click", () => {
    const n = b.getAttribute("data-card-inc");
    if (enquiry[n]) enquiry[n]++; else pendingQty[n] = (pendingQty[n] || 1) + 1;
    saveEnquiry(); renderStock(); renderEnquiry();
  }));
  $$("[data-card-dec]", $("#stockGrid")).forEach((b) => b.addEventListener("click", () => {
    const n = b.getAttribute("data-card-dec");
    if (enquiry[n]) { enquiry[n]--; if (enquiry[n] <= 0) delete enquiry[n]; }
    else pendingQty[n] = Math.max(1, (pendingQty[n] || 1) - 1);
    saveEnquiry(); renderStock(); renderEnquiry();
  }));
  $("#stockEmpty").hidden = items.length > 0;
  $("#stockGrid").style.display = items.length ? "" : "none";
  $("#stockCount").textContent = t("showing") + " " + items.length + " / " + PHARMACY_CONFIG.stock.length + " " + t("medicines");
}

function renderServices() {
  $("#servicesGrid").innerHTML = t("services").map((s) =>
    '<article class="card service-card"><span class="service-card__icon" data-icon="' + s.icon + '"></span><h3>' + s.title + "</h3><p>" + s.text + "</p></article>"
  ).join("");
  injectIcons($("#servicesGrid"));
}

function renderFaqs() {
  $("#faqList").innerHTML = t("faqs").map((f, i) =>
    '<div class="faq-item"><button type="button" class="faq-q" aria-expanded="false" data-faq="' + i + '"><span>' + f.q + '</span><span data-icon="chevD"></span></button>' +
    '<div class="faq-a"><p>' + f.a + "</p></div></div>"
  ).join("");
  injectIcons($("#faqList"));
  $$(".faq-q").forEach((btn) => btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const answer = $(".faq-a", item);
    const open = item.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open);
    answer.style.maxHeight = open ? answer.scrollHeight + "px" : "0";
  }));
}

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : "en";
  document.documentElement.lang = currentLang;
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
  $$("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
  $$("[data-lang]").forEach((btn) => btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang));
  try { sessionStorage.setItem("pharmacy-lang", currentLang); } catch (e) {}
  renderStockFilters();
  renderStock();
  renderEnquiry();
  renderServices();
  renderFaqs();
  updateWhatsAppLinks();
}


/* Enquiry list (order builder) */
let enquiry = {};
try { enquiry = JSON.parse(sessionStorage.getItem("pharmacy-enquiry") || "{}"); } catch (e) { enquiry = {}; }
function saveEnquiry() { try { sessionStorage.setItem("pharmacy-enquiry", JSON.stringify(enquiry)); } catch (e) {} }
function enquiryEntries() {
  return Object.keys(enquiry).map((name) => {
    const item = PHARMACY_CONFIG.stock.find((i) => i.name === name);
    return item ? { item, qty: enquiry[name] } : null;
  }).filter(Boolean);
}
function renderEnquiry() {
  const entries = enquiryEntries();
  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  $("#enquiryBar").hidden = totalQty === 0;
  $("#enquiryCount").textContent = totalQty;
  const badge = $("#orderBadge"); if (badge) { badge.textContent = totalQty; badge.hidden = totalQty === 0; }
  $("#drawerEmpty").hidden = entries.length > 0;
  $("#drawerList").innerHTML = entries.map(({ item, qty }) =>
    '<li class="drawer__item"><img class="drawer__thumb" src="' + item.img + '" alt="" loading="lazy"><div class="drawer__item-info"><strong>' + item.name + "</strong><small>" + item.generic + " · " + item.pack + "</small></div>" +
    '<div class="qty"><button type="button" data-dec="' + item.name + '" aria-label="Decrease">−</button><strong>' + qty + '</strong><button type="button" data-inc="' + item.name + '" aria-label="Increase">+</button></div>' +
    '<button type="button" class="drawer__remove" data-remove="' + item.name + '">' + t("remove") + "</button></li>"
  ).join("");
  $$("[data-inc]").forEach((b) => b.addEventListener("click", () => { enquiry[b.getAttribute("data-inc")]++; saveEnquiry(); renderEnquiry(); }));
  $$("[data-dec]").forEach((b) => b.addEventListener("click", () => {
    const n = b.getAttribute("data-dec");
    enquiry[n]--; if (enquiry[n] <= 0) delete enquiry[n];
    saveEnquiry(); renderEnquiry(); renderStock();
  }));
  $$("[data-remove]").forEach((b) => b.addEventListener("click", () => { delete enquiry[b.getAttribute("data-remove")]; saveEnquiry(); renderEnquiry(); renderStock(); }));
  updateEnquiryLink();
}
function updateEnquiryLink() {
  const entries = enquiryEntries();
  const send = $("#enquirySend");
  send.classList.toggle("is-disabled", entries.length === 0);
  const lines = [t("waListIntro"), ""];
  entries.forEach(({ item, qty }, i) => lines.push((i + 1) + ". " + item.name + " (" + item.pack + ") × " + qty));
  const name = $("#enquiryName").value.trim();
  const area = $("#enquiryArea").value.trim();
  const phoneEl = $("#enquiryPhone"); const phone = phoneEl ? phoneEl.value.trim() : "";
  if (name) lines.push("", t("waName") + ": " + name);
  if (phone) lines.push(t("waPhone") + ": " + phone);
  if (area) lines.push(t("waArea") + ": " + area);
  send.href = "https://wa.me/" + PHARMACY_CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
}
function openDrawer() {
  renderEnquiry();
  $("#enquiryDrawer").hidden = false;
  $("#drawerBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeDrawer() {
  $("#enquiryDrawer").hidden = true;
  $("#drawerBackdrop").hidden = true;
  document.body.style.overflow = "";
}

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast"); if (!el) return;
  el.textContent = msg; el.hidden = false; el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove("is-show"); el.hidden = true; }, 2200);
}

/* Lightbox */
const lightboxItems = () => $$("[data-lightbox]").map((el) => ({
  src: el.getAttribute("data-lightbox"),
  caption: t(el.getAttribute("data-caption-key") || "")
}));
let lightboxIndex = 0;
function openLightbox(index) {
  const items = lightboxItems();
  lightboxIndex = (index + items.length) % items.length;
  const item = items[lightboxIndex];
  $("#lightboxImg").src = item.src;
  $("#lightboxImg").alt = item.caption;
  $("#lightboxCaption").textContent = item.caption;
  $("#lightboxCount").textContent = (lightboxIndex + 1) + " / " + items.length;
  $("#lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  $("#lightbox").hidden = true;
  document.body.style.overflow = "";
}

function init() {
  injectIcons(document);
  applyConfig();
  $("#year").textContent = new Date().getFullYear();

  /* Splash: tap to skip, auto-remove */
  const splash = $("#splash");
  const killSplash = () => { if (splash) { splash.classList.add("is-done"); setTimeout(() => splash.remove(), 450); } };
  if (splash) {
    splash.addEventListener("click", killSplash);
    setTimeout(killSplash, 2100);
  }

  /* Language */
  let saved = null;
  try { saved = sessionStorage.getItem("pharmacy-lang"); } catch (e) {}
  applyLanguage(saved || PHARMACY_CONFIG.defaultLanguage);
  $$("[data-lang]").forEach((btn) => btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang"))));

  /* Mobile menu */
  const hamburger = $("#hamburger");
  const nav = $("#mainNav");
  hamburger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", open);
  });
  $$("#mainNav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  }));

  /* Enquiry drawer */
  $("#enquiryView").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerBackdrop").addEventListener("click", closeDrawer);
  $("#enquiryClear").addEventListener("click", () => { enquiry = {}; saveEnquiry(); renderEnquiry(); renderStock(); });
  $("#enquiryName").addEventListener("input", updateEnquiryLink);
  $("#enquiryArea").addEventListener("input", updateEnquiryLink);
  const phoneInput = $("#enquiryPhone"); if (phoneInput) phoneInput.addEventListener("input", updateEnquiryLink);
  const orderNav = $("#orderNav");
  if (orderNav) orderNav.addEventListener("click", (e) => {
    e.preventDefault();
    if (enquiryEntries().length) openDrawer();
    else { document.getElementById("stock").scrollIntoView({ behavior: "smooth" }); showToast(t("cartEmptyToast")); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#enquiryDrawer").hidden) closeDrawer(); });

  /* Stock search */
  $("#stockSearch").addEventListener("input", (e) => { searchQuery = e.target.value; renderStock(); });

  
let toastTimer = null;
function showToast(msg) {
  const el = $("#toast"); if (!el) return;
  el.textContent = msg; el.hidden = false; el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove("is-show"); el.hidden = true; }, 2200);
}

/* Lightbox */
  $$("[data-lightbox]").forEach((el, i) => el.addEventListener("click", () => openLightbox(i)));
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => openLightbox(lightboxIndex - 1));
  $("#lightboxNext").addEventListener("click", () => openLightbox(lightboxIndex + 1));
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if ($("#lightbox").hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  });
  let touchX = null;
  $("#lightbox").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  $("#lightbox").addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) openLightbox(lightboxIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* Bottom nav scrollspy */
  const navItems = $$(".bottom-nav__item[data-nav]");
  const sections = ["home", "stock", "licence"].map((id) => document.getElementById(id)).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((item) => item.classList.toggle("is-active", item.getAttribute("data-nav") === entry.target.id));
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => spy.observe(s));
  }
}

document.addEventListener("DOMContentLoaded", init);
