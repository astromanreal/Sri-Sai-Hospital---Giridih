export type PageRoute =
  | 'home'
  | 'outcomes'
  | 'services'
  | 'doctors'
  | 'reviews'
  | 'location';

export const HOSPITAL_INFO = {
  name: 'Sri Sai Hospital - Giridih',
  shortName: 'Sri Sai Hospital',
  address: 'G D, Bageria Road, Borough, Giridih, Jharkhand 815316',
  phoneDisplay: '062015 60554',
  phoneHref: 'tel:+916201560554',
  hoursLabel: 'Open 24 hours',
  hoursDetail: '24/7 Emergency & Casualty · Outpatient OPD daily (confirm doctor timings by phone)',
  coordinates: {
    lat: 24.1967733,
    lng: 86.2813395,
  },
  googleRating: 4.9,
  googleReviewCount: 551,
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=24.1967733,86.2813395',
  mapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=Sri+Sai+Hospital+Giridih+24.1967733,86.2813395',
  emailPlaceholder: 'desk@srisaihospitalgiridih.in',
} as const;

export const GENERATED_MEDIA = {
  heroExterior: {
    src: '/src/assets/images/hero_hospital_exterior_1798814182166.jpg',
    slotId: 'HERO-01',
    slotLabel: 'Main hospital exterior facade (AI placeholder · 16:9)',
    alt: 'Modern daylight architectural exterior of a calm regional hospital surrounded by greenery',
    ratio: '16/9' as const,
  },
  surgicalSuite: {
    src: '/src/assets/images/dept_surgical_suite_1798814182435.jpg',
    slotId: 'DEPT-01',
    slotLabel: 'Laparoscopic surgical suite (AI placeholder · 4:3)',
    alt: 'Clean modern laparoscopic operating theatre with overhead LED surgical lights',
    ratio: '4/3' as const,
  },
  consultationRoom: {
    src: '/src/assets/images/dept_consultation_room_1798814180726.jpg',
    slotId: 'DEPT-02',
    slotLabel: 'Outpatient consultation room (AI placeholder · 4:3)',
    alt: 'Minimalist bright outpatient consultation room with light oak desk and daylight windows',
    ratio: '4/3' as const,
  },
  patientWard: {
    src: '/src/assets/images/facility_patient_ward_1798814181718.jpg',
    slotId: 'FAC-01',
    slotLabel: 'Private patient recovery ward (AI placeholder · 4:3)',
    alt: 'Sunlit private hospital recovery room with crisp white linens and calm neutral walls',
    ratio: '4/3' as const,
  },
  doctorSurgeon: {
    src: '/src/assets/images/doctor_lead_surgeon_1798814181329.jpg',
    slotId: 'DOC-01',
    slotLabel: 'Lead Surgeon portrait (AI placeholder · 3:4)',
    alt: 'Editorial portrait of a senior male general and laparoscopic surgeon in a white lab coat',
    ratio: '3/4' as const,
  },
  doctorPhysician: {
    src: '/src/assets/images/doctor_physician_female_1798814182054.jpg',
    slotId: 'DOC-02',
    slotLabel: 'Internal Medicine portrait (AI placeholder · 3:4)',
    alt: 'Editorial portrait of a reassuring female internal medicine physician in a white coat',
    ratio: '3/4' as const,
  },
};

export const REAL_MEDIA = {
  sampleCollectionDesk: {
    src: '/assets/aistudio/image_2669d909.png',
    slotId: 'LAB-01',
    slotLabel: 'Real photo · Sample collection & phlebotomy desk',
    title: 'Sample Collection & Blood Work Desk',
    caption:
      'Masked and gloved staff preparing colour-coded vacutainer tubes and single-use sterile syringes for hematology, biochemistry, microbiology, and serology tests.',
    alt: 'Sri Sai Hospital laboratory technician wearing mask, cap, and gloves seated at sample collection desk with vacutainer blood tubes and sterile syringes',
    objectPositionClass: 'object-center',
  },
  microscopyLab: {
    src: '/assets/aistudio/image_6876d4bf.png',
    slotId: 'LAB-02',
    slotLabel: 'Real photo · Clinical microscopy diagnostics',
    title: 'In-House Microscopy & Slide Examination',
    caption:
      'Hands-on binocular microscopy examination supporting routine clinical pathology, infection screening, and physician follow-ups.',
    alt: 'Laboratory specialist examining a clinical specimen slide under a binocular compound microscope',
    objectPositionClass: 'object-center',
  },
  bloodDonationCamp: {
    src: '/assets/aistudio/image_3d2675f9.png',
    slotId: 'CAMP-01',
    slotLabel: 'Real photo · Giridih voluntary blood donation camp (Nov 2025)',
    title: '25th Jharkhand State Foundation Day Blood Donation Camp',
    caption:
      'Real photo from a voluntary blood donation camp in Giridih (November 2025) supporting regional blood-bank awareness alongside local doctors and community volunteers.',
    alt: 'Voluntary blood donation camp in Giridih on 25th Jharkhand State Foundation Day showing a donor resting on a bed with a doctor in a white coat and community members',
    objectPositionClass: 'object-top',
  },
};

export interface DepartmentItem {
  id: string;
  code: string;
  name: string;
  category: 'Surgical' | 'Medicine & Specialty' | '24/7 Support';
  shortSummary: string;
  overview: string;
  visitMode: string;
  typicalDuration: string;
  whatToExpect: string[];
  prepNotes: string[];
  media?: {
    src?: string;
    slotId: string;
    slotLabel: string;
    alt: string;
    monogram?: string;
  };
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'laparoscopic-surgery',
    code: '01',
    name: 'Laparoscopic & General Surgery',
    category: 'Surgical',
    shortSummary:
      'Minimally invasive gallbladder, appendix, hernia, and abdominal procedures designed for smaller incisions and steady recovery.',
    overview:
      'Our surgical desk coordinates pre-operative evaluation, anaesthesia counselling, keyhole (laparoscopic) interventions, and structured post-discharge follow-ups for patients across Giridih and neighbouring blocks.',
    visitMode: 'OPD Consultation · Planned OT & Recovery',
    typicalDuration: '20–30 min consult',
    whatToExpect: [
      'Clinical examination and review of ultrasound, blood work, or prior surgical notes.',
      'Plain-language comparison between laparoscopic and open options with expected hospital stay.',
      'Written post-operative care sheet covering dressing, pain control, diet, and follow-up date.',
    ],
    prepNotes: [
      'Bring recent USG abdomen, CBC, sugar, and thyroid reports if already completed.',
      'List all current blood thinners, blood-pressure tablets, or diabetes medications.',
      'If advised fasting surgery, follow the anaesthesia team’s exact overnight fasting window.',
    ],
    media: {
      src: GENERATED_MEDIA.surgicalSuite.src,
      slotId: 'DEPT-01',
      slotLabel: 'Surgical theatre (AI placeholder · 4:3)',
      alt: GENERATED_MEDIA.surgicalSuite.alt,
    },
  },
  {
    id: 'proctology',
    code: '02',
    name: 'Proctology & Hernia Care',
    category: 'Surgical',
    shortSummary:
      'Discreet, structured care for piles (haemorrhoids), anal fissure, fistula, and inguinal or umbilical hernia.',
    overview:
      'We focus on unhurried, respectful evaluation and stepwise treatment — starting with dietary and medical management where appropriate, and offering minimally invasive surgical repair when clearly indicated.',
    visitMode: 'Private Consultation · Day-Care / Short Stay',
    typicalDuration: '20 min private consult',
    whatToExpect: [
      'Confidential symptom review and gentle physical assessment explained step by step.',
      'Clear staging of piles, fissure, fistula, or hernia before discussing procedural options.',
      'Recovery guidance on fibre, hydration, sitz baths, and return-to-work timelines.',
    ],
    prepNotes: [
      'No special bowel prep is required before your initial outpatient evaluation.',
      'Note the duration of symptoms, bleeding frequency, and any prior topical creams used.',
      'Arrange a family member to accompany you if you are scheduled for a day-care procedure.',
    ],
    media: {
      slotId: 'DEPT-03',
      slotLabel: 'Proctology & day-care suite (Replaceable slot · 4:3)',
      alt: 'Proctology and hernia care department replaceable media slot',
      monogram: 'PH',
    },
  },
  {
    id: 'medicine-diabetes',
    code: '03',
    name: 'Internal Medicine & Diabetes Care',
    category: 'Medicine & Specialty',
    shortSummary:
      'Long-term management for diabetes, hypertension, thyroid disorders, seasonal fevers, and adult primary care.',
    overview:
      'Designed for Giridih families managing both acute illnesses and chronic conditions, our medicine OPD tracks HbA1c trends, blood pressure logs, medication safety, and preventive health check-ups.',
    visitMode: 'OPD Consultation · Inpatient Ward Support',
    typicalDuration: '15–25 min consult',
    whatToExpect: [
      'Vital signs screening including blood pressure, pulse, oxygen saturation, and weight.',
      'Structured review of glucose logs, fever timeline, or recurring fatigue symptoms.',
      'Simplified prescription schedules with practical meal and lifestyle notes tailored locally.',
    ],
    prepNotes: [
      'Carry your home glucometer diary or last 3 months of prescription slips.',
      'Fast for 8–10 hours only if your physician requested fasting sugar or lipid testing.',
      'Bring recent kidney, liver, or HbA1c lab results to avoid duplicate testing.',
    ],
    media: {
      src: GENERATED_MEDIA.consultationRoom.src,
      slotId: 'DEPT-02',
      slotLabel: 'Outpatient consultation room (AI placeholder · 4:3)',
      alt: GENERATED_MEDIA.consultationRoom.alt,
    },
  },
  {
    id: 'cardiology',
    code: '04',
    name: 'Cardiology Consultations',
    category: 'Medicine & Specialty',
    shortSummary:
      'Outpatient heart health assessments, ECG review, blood pressure optimization, and pre-surgical cardiac clearance.',
    overview:
      'Visiting and consulting physicians review chest discomfort histories, palpitations, cholesterol profiles, and hypertension risk factors to guide preventive care and timely specialist referral when advanced intervention is required.',
    visitMode: 'Scheduled Consultation · ECG Review',
    typicalDuration: '20–30 min consult',
    whatToExpect: [
      'Comprehensive cardiovascular risk review covering family history, BP, and diabetes status.',
      '12-lead ECG interpretation and discussion of warning signs requiring urgent ER care.',
      'Guidance on whether further echocardiography or tertiary catheterisation evaluation is needed.',
    ],
    prepNotes: [
      'Bring previous ECG strips, echo reports, discharge summaries, and current medicine strips.',
      'Avoid heavy caffeine right before your appointment to keep resting heart-rate readings steady.',
      'If experiencing active crushing chest pain or breathlessness, proceed directly to Emergency.',
    ],
    media: {
      slotId: 'DEPT-04',
      slotLabel: 'Cardiology & ECG room (Replaceable slot · 4:3)',
      alt: 'Cardiology consultation replaceable media slot',
      monogram: 'CD',
    },
  },
  {
    id: 'pediatrics',
    code: '05',
    name: 'Pediatrics & Immunization',
    category: 'Medicine & Specialty',
    shortSummary:
      'Calm outpatient care for infants, children, and adolescents — growth tracking, fever care, and routine vaccination schedules.',
    overview:
      'Parents need clear, calm guidance during fevers and developmental milestones. Our pediatric desk tracks national immunization cards, monitors weight-for-age trends, and counsels parents on nutrition and hydration.',
    visitMode: 'Child-Friendly OPD · Immunization Desk',
    typicalDuration: '15–20 min consult',
    whatToExpect: [
      'Weight, temperature, and growth-chart update prior to meeting the clinician.',
      'Clear dosing instructions using measured droppers/syrups based on current body weight.',
      'Scheduled vaccine counselling including mild expected post-vaccine comfort measures.',
    ],
    prepNotes: [
      'Always carry your child’s immunization booklet or previous clinic card.',
      'Note the time and exact dose of the last fever medicine given before arrival.',
      'Dress infants in soft, loose layers for quick examination and vaccination comfort.',
    ],
    media: {
      slotId: 'DEPT-05',
      slotLabel: 'Pediatric care wing (Replaceable slot · 4:3)',
      alt: 'Pediatrics and immunization replaceable media slot',
      monogram: 'PD',
    },
  },
  {
    id: 'emergency-casualty',
    code: '06',
    name: '24/7 Emergency & Casualty',
    category: '24/7 Support',
    shortSummary:
      'Round-the-clock walk-in stabilization desk, acute injury dressing, observation beds, and rapid referral coordination.',
    overview:
      'Located at the ground-floor entrance on Bageria Road, our casualty desk operates 24 hours a day for acute fevers, trauma dressing, dehydration, sudden pain, and initial stabilization before admission or transfer.',
    visitMode: 'Walk-in 24 Hours · Ground Floor Portico',
    typicalDuration: 'Immediate intake desk',
    whatToExpect: [
      'Prompt vital-signs triage upon arrival at the ground-floor emergency reception.',
      'Initial IV stabilization, wound dressing, oxygen support, and pain relief as clinically directed.',
      'Transparent family briefing if inpatient observation or higher-centre transfer is advised.',
    ],
    prepNotes: [
      'Do not wait for an online booking during an emergency — come directly or call 062015 60554.',
      'Bring any patient ID, medication bag, or allergy note if safe and quick to grab.',
      'Use the covered drop-off bay directly off Bageria Road for stretcher/wheelchair access.',
    ],
    media: {
      src: GENERATED_MEDIA.patientWard.src,
      slotId: 'FAC-01',
      slotLabel: 'Observation & recovery room (AI placeholder · 4:3)',
      alt: GENERATED_MEDIA.patientWard.alt,
    },
  },
  {
    id: 'pharmacy',
    code: '07',
    name: 'In-House Pharmacy',
    category: '24/7 Support',
    shortSummary:
      'Convenient ground-floor pharmacy stocking prescribed surgical consumables, chronic-care refills, and essential medicines.',
    overview:
      'Operating alongside the outpatient reception and emergency desk, the in-house pharmacy helps families fill prescriptions promptly without late-night travel across town, with batch-checked cold-chain storage for vaccines and insulin.',
    visitMode: 'Walk-in Counter · Ground Floor Lobby',
    typicalDuration: '5–10 min dispensing',
    whatToExpect: [
      'Dispensing against valid prescriptions from hospital clinicians and outside physicians.',
      'Clear verbal review of morning/evening dosage labels and storage advice.',
      'Temperature-monitored storage for insulin, injections, and pediatric vaccines.',
    ],
    prepNotes: [
      'Present a clear signed prescription strip or digital image from a registered physician.',
      'Inform the pharmacist of any known drug allergies before finalizing refills.',
      'Check expiry dates and dosage strength together at the counter before leaving.',
    ],
    media: {
      slotId: 'DEPT-06',
      slotLabel: 'Ground-floor pharmacy counter (Replaceable slot · 4:3)',
      alt: 'In-house pharmacy replaceable media slot',
      monogram: 'RX',
    },
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  departmentId: string;
  departmentName: string;
  experienceLabel: string;
  consultationModes: ('In-Person OPD' | 'Follow-Up' | '24/7 On-Call')[];
  scheduleLabel: string;
  languages: string;
  interests: string[];
  bio: string;
  portraitSrc?: string;
  slotId: string;
  slotLabel: string;
  initials: string;
  isPlaceholderProfile: boolean;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-surgeon-lead',
    name: 'Senior Surgical Consultant',
    credentials: 'MBBS, MS (General Surgery), FMAS',
    role: 'Lead Consultant · Laparoscopic & General Surgery',
    departmentId: 'laparoscopic-surgery',
    departmentName: 'Laparoscopic & General Surgery',
    experienceLabel: 'Placeholder clinician profile',
    consultationModes: ['In-Person OPD', 'Follow-Up', '24/7 On-Call'],
    scheduleLabel: 'Mon–Sat · Confirm exact OPD slot by phone',
    languages: 'Hindi · English',
    interests: ['Laparoscopic cholecystectomy', 'Hernia repair', 'Minimally invasive proctology'],
    bio: 'Leads planned laparoscopic procedures and surgical recovery pathways with an emphasis on patient-friendly counselling, clear discharge instructions, and structured wound follow-up.',
    portraitSrc: GENERATED_MEDIA.doctorSurgeon.src,
    slotId: 'DOC-01',
    slotLabel: 'Replaceable portrait slot · Swap with verified surgeon photo & name (3:4)',
    initials: 'SC',
    isPlaceholderProfile: true,
  },
  {
    id: 'dr-medicine-lead',
    name: 'Consultant Physician',
    credentials: 'MBBS, MD (Internal Medicine)',
    role: 'Consultant · Internal Medicine & Diabetes Care',
    departmentId: 'medicine-diabetes',
    departmentName: 'Internal Medicine & Diabetes Care',
    experienceLabel: 'Placeholder clinician profile',
    consultationModes: ['In-Person OPD', 'Follow-Up'],
    scheduleLabel: 'Mon–Sat · Morning & evening OPD',
    languages: 'Hindi · English · Bengali',
    interests: ['Type 2 diabetes care', 'Hypertension', 'Adult preventive medicine'],
    bio: 'Focuses on evidence-based chronic disease control, careful polypharmacy review for older adults, and calm, readable care plans tailored for families in Giridih.',
    portraitSrc: GENERATED_MEDIA.doctorPhysician.src,
    slotId: 'DOC-02',
    slotLabel: 'Replaceable portrait slot · Swap with verified physician photo & name (3:4)',
    initials: 'CP',
    isPlaceholderProfile: true,
  },
  {
    id: 'dr-proctology',
    name: 'Associate Consultant · Proctology',
    credentials: 'MBBS, MS (Surgery)',
    role: 'Specialist · Piles, Fissure, Fistula & Hernia',
    departmentId: 'proctology',
    departmentName: 'Proctology & Hernia Care',
    experienceLabel: 'Placeholder clinician profile',
    consultationModes: ['In-Person OPD', 'Follow-Up'],
    scheduleLabel: 'By appointment · Confirm slot via desk',
    languages: 'Hindi · English',
    interests: ['Haemorrhoid management', 'Fissure & fistula care', 'Day-care hernia assessment'],
    bio: 'Provides discreet, stepwise consultations for anorectal conditions, balancing conservative medical therapy with timely minimally invasive procedures when needed.',
    slotId: 'DOC-03',
    slotLabel: 'Replaceable portrait slot (3:4)',
    initials: 'AP',
    isPlaceholderProfile: true,
  },
  {
    id: 'dr-cardiology',
    name: 'Visiting Cardiology Consultant',
    credentials: 'MBBS, MD, DM / Fellowship (Cardiology)',
    role: 'Visiting Specialist · Cardiology Consultations',
    departmentId: 'cardiology',
    departmentName: 'Cardiology Consultations',
    experienceLabel: 'Placeholder clinician profile',
    consultationModes: ['In-Person OPD'],
    scheduleLabel: 'Scheduled visiting clinic · Call to confirm day',
    languages: 'Hindi · English',
    interests: ['ECG interpretation', 'Resistant hypertension', 'Pre-operative cardiac clearance'],
    bio: 'Supports preventive cardiac risk management, ECG evaluation, and clear guidance on follow-up imaging or tertiary referrals when advanced cardiac intervention is warranted.',
    slotId: 'DOC-04',
    slotLabel: 'Replaceable portrait slot (3:4)',
    initials: 'VC',
    isPlaceholderProfile: true,
  },
  {
    id: 'dr-pediatrics',
    name: 'Consultant Pediatrician',
    credentials: 'MBBS, DCH / MD (Pediatrics)',
    role: 'Consultant · Pediatrics & Immunization',
    departmentId: 'pediatrics',
    departmentName: 'Pediatrics & Immunization',
    experienceLabel: 'Placeholder clinician profile',
    consultationModes: ['In-Person OPD', 'Follow-Up'],
    scheduleLabel: 'Mon–Sat · Confirm immunization hours',
    languages: 'Hindi · English',
    interests: ['Childhood immunization', 'Newborn & growth checks', 'Acute pediatric fevers'],
    bio: 'Guides parents calmly through childhood infections, growth milestones, nutrition advice, and scheduled vaccination timelines with minimal waiting stress.',
    slotId: 'DOC-05',
    slotLabel: 'Replaceable portrait slot (3:4)',
    initials: 'PD',
    isPlaceholderProfile: true,
  },
  {
    id: 'dr-emergency',
    name: 'Resident Medical Officer (Duty Team)',
    credentials: 'MBBS · Emergency & Casualty Duty',
    role: '24/7 Duty Physicians · Emergency & Ward Care',
    departmentId: 'emergency-casualty',
    departmentName: '24/7 Emergency & Casualty',
    experienceLabel: 'Rotational 24-hour duty roster',
    consultationModes: ['24/7 On-Call'],
    scheduleLabel: 'Open 24 hours · 365 days',
    languages: 'Hindi · English',
    interests: ['Initial stabilization', 'Trauma & wound care', 'Inpatient ward monitoring'],
    bio: 'Provides continuous bedside monitoring, initial emergency intake, oxygen and IV stabilization, and rapid escalation to senior on-call consultants around the clock.',
    slotId: 'DOC-06',
    slotLabel: 'Replaceable team portrait slot (3:4)',
    initials: 'EM',
    isPlaceholderProfile: true,
  },
];

export interface OutcomeMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  context: string;
  sourceType: 'verified_public' | 'hospital_supplied';
  sourceLabel: string;
}

export const OUTCOME_METRICS: OutcomeMetric[] = [
  {
    id: 'google-score',
    label: 'Public Patient Rating',
    value: '4.9',
    unit: '/ 5.0',
    context: 'Aggregate rating published on Google Maps for Sri Sai Hospital - Giridih.',
    sourceType: 'verified_public',
    sourceLabel: 'Verified Public Rating · Google Maps',
  },
  {
    id: 'google-count',
    label: 'Published Google Reviews',
    value: '551',
    unit: 'reviews',
    context: 'Cumulative public feedback submissions from patients and families.',
    sourceType: 'verified_public',
    sourceLabel: 'Verified Public Rating · Google Maps',
  },
  {
    id: 'hours-access',
    label: 'Casualty Availability',
    value: '24/7',
    unit: 'open',
    context: 'Continuous ground-floor reception, casualty desk, and duty-doctor coverage.',
    sourceType: 'verified_public',
    sourceLabel: 'Verified Listing · Google Maps Hours',
  },
  {
    id: 'short-stay',
    label: 'Minimally Invasive Pathway Focus',
    value: '24–48',
    unit: 'hrs typical',
    context: 'Target recovery stay for routine laparoscopic cases when clinically appropriate.',
    sourceType: 'hospital_supplied',
    sourceLabel: 'Hospital-Supplied Operational Target (Sample — update with audit)',
  },
  {
    id: 'sterilization-audit',
    label: 'Autoclave & OT Hygiene Checks',
    value: '100%',
    unit: 'cycle log target',
    context: 'Pre-list sterilization sign-off and daily surface disinfection checklist target.',
    sourceType: 'hospital_supplied',
    sourceLabel: 'Hospital-Supplied Operational Target (Sample — update with audit)',
  },
  {
    id: 'followup-contact',
    label: 'Post-Discharge Check-In',
    value: '7',
    unit: 'days window',
    context: 'Standard outpatient dressing and recovery review window after planned surgery.',
    sourceType: 'hospital_supplied',
    sourceLabel: 'Hospital-Supplied Workflow Standard',
  },
];

export interface CareTimelineStage {
  step: string;
  title: string;
  description: string;
  standardNote: string;
}

export const CARE_TIMELINE: CareTimelineStage[] = [
  {
    step: '01',
    title: 'Clear Intake & Pre-Op Evaluation',
    description:
      'Patients arrive with a single folder review covering vitals, baseline blood work, ultrasound or ECG findings, and a calm plain-language briefing on options.',
    standardNote: 'Written consent & cost transparency checklist',
  },
  {
    step: '02',
    title: 'Sterilization & OT Readiness',
    description:
      'Surgical sets follow structured autoclave sterilization cycles, instrument segregation, and single-use disposable protocols before every operating list.',
    standardNote: 'Biomedical waste segregation & daily log review',
  },
  {
    step: '03',
    title: 'Minimally Invasive First Approach',
    description:
      'Where clinically safe, laparoscopic and short-stay procedures are preferred to lower incision discomfort, help patients mobilize sooner, and simplify home nursing.',
    standardNote: 'Reduced post-operative bed stay focus',
  },
  {
    step: '04',
    title: 'Structured Recovery & Family Briefing',
    description:
      'Before discharge, families receive clear written guidance covering pain medication timing, diet progression, warning signs, and direct desk contact (062015 60554).',
    standardNote: '7-day follow-up review reminder',
  },
];

export const OUTREACH_INITIATIVES = [
  {
    title: 'Seasonal Diabetes & BP Screening',
    frequency: 'Periodic community camps (placeholder schedule)',
    description:
      'Accessible fasting/random sugar and blood-pressure screening camps planned for families around Bageria Road and nearby Giridih wards, paired with diet counselling.',
  },
  {
    title: 'Preventive Immunization Awareness',
    frequency: 'Ongoing outpatient desk support',
    description:
      'Clear Hindi/English vaccination card reminders for young parents so essential childhood booster doses stay on schedule without confusion.',
  },
  {
    title: 'Post-Surgical Hygiene Education',
    frequency: 'Every surgical discharge',
    description:
      'Practical visual instructions for caregivers on clean hand-washing, dressing care, and spotting fever or redness early at home.',
  },
];

export type ReviewTopic = 'All' | 'Hygiene' | 'Staff Care' | 'Surgical Recovery' | 'Wait Times';

export interface ReviewHighlight {
  id: string;
  authorLabel: string;
  neighborhood: string;
  topic: Exclude<ReviewTopic, 'All'>;
  rating: number;
  platform: 'Google Maps';
  dateLabel: string;
  quote: string;
  note: string;
}

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: 'rev-1',
    authorLabel: 'Patient Family Review Theme',
    neighborhood: 'Giridih',
    topic: 'Surgical Recovery',
    rating: 5,
    platform: 'Google Maps',
    dateLabel: 'Sample highlight · Sync live feed',
    quote:
      '“Everything before and after our gallbladder surgery was explained calmly without rushing us. Discharge instructions were easy for our family to follow at home.”',
    note: 'Representative summary theme reflecting public feedback categories',
  },
  {
    id: 'rev-2',
    authorLabel: 'Outpatient Care Review Theme',
    neighborhood: 'Borough, Giridih',
    topic: 'Hygiene',
    rating: 5,
    platform: 'Google Maps',
    dateLabel: 'Sample highlight · Sync live feed',
    quote:
      '“Rooms and waiting corridors felt clean and orderly, and the nursing desk checked on dressing hygiene consistently during our stay.”',
    note: 'Representative summary theme reflecting public feedback categories',
  },
  {
    id: 'rev-3',
    authorLabel: '24-Hour Desk Review Theme',
    neighborhood: 'Bageria Road Area',
    topic: 'Staff Care',
    rating: 5,
    platform: 'Google Maps',
    dateLabel: 'Sample highlight · Sync live feed',
    quote:
      '“When we walked in late at night with sudden fever, the duty team was polite, calm, and responsive from registration through stabilization.”',
    note: 'Representative summary theme reflecting public feedback categories',
  },
  {
    id: 'rev-4',
    authorLabel: 'Consultation Visit Theme',
    neighborhood: 'Giridih District',
    topic: 'Wait Times',
    rating: 5,
    platform: 'Google Maps',
    dateLabel: 'Sample highlight · Sync live feed',
    quote:
      '“Calling ahead on the hospital number helped us pick a smooth morning OPD slot and finish both consultation and medicines without unnecessary waiting.”',
    note: 'Representative summary theme reflecting public feedback categories',
  },
];

export interface ReviewPlatformCard {
  id: string;
  name: string;
  status: 'Active' | 'Ready to Connect';
  rating?: string;
  count?: string;
  description: string;
  href?: string;
  ctaLabel: string;
}

export const REVIEW_PLATFORMS: ReviewPlatformCard[] = [
  {
    id: 'google-maps',
    name: 'Google Maps',
    status: 'Active',
    rating: '4.9 / 5',
    count: '551 reviews',
    description:
      'Primary verified public review profile for Sri Sai Hospital - Giridih (G D, Bageria Road).',
    href: HOSPITAL_INFO.mapsPlaceUrl,
    ctaLabel: 'View on Google Maps',
  },
  {
    id: 'practo',
    name: 'Practo',
    status: 'Ready to Connect',
    description:
      'Modular listing slot prepared for verified doctor profiles and appointment reviews once linked.',
    ctaLabel: 'Listing pending link',
  },
  {
    id: 'justdial',
    name: 'Justdial',
    status: 'Ready to Connect',
    description:
      'Placeholder integration slot for local Giridih directory ratings. No unverified figures displayed.',
    ctaLabel: 'Listing pending link',
  },
  {
    id: 'direct-desk',
    name: 'Patient Resolution Desk',
    status: 'Active',
    description:
      'Internal feedback channel allowing patients and attendants to raise care concerns or compliments directly.',
    ctaLabel: 'Submit feedback below',
  },
];

export const LANDMARK_NOTES = [
  {
    title: 'Road Approach',
    detail: 'Located directly on Bageria Road in Borough, Giridih (815316), accessible for cars, autos, and ambulances.',
  },
  {
    title: 'Patient Drop-Off',
    detail: 'Use the ground-floor entrance directly off Bageria Road for wheelchair, elderly, and casualty arrival.',
  },
  {
    title: 'Transit Guidance',
    detail: 'Call 062015 60554 if approaching at night or from outside Giridih town for quick landmark confirmation.',
  },
];
