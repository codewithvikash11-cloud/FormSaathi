import { Job } from '../types';

export const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

export const DUMMY_JOBS: Job[] = [
  {
    id: 'upsc-cse-2026',
    title: 'Civil Services Examination 2026',
    department: 'Union Public Service Commission (UPSC)',
    category: 'UPSC',
    state: 'All India',
    vacancies: 1056,
    salary: '₹56,100 - ₹2,50,000 (Level 10)',
    qualification: 'Graduate',
    ageLimit: '21 - 32 years (Relaxation as per norms)',
    startDate: '2026-02-14',
    endDate: '2026-03-05',
    examDate: '2026-05-26',
    applicationFee: {
      general: 100,
      obc_ews: 100,
      sc_st_pwd: 0
    },
    selectionProcess: [
      'Preliminary Examination (Objective)',
      'Main Examination (Written/Descriptive)',
      'Personality Test (Interview)'
    ],
    syllabus: [
      'Paper I: General Studies (History, Geography, Polity, Economy, Science, Environment)',
      'Paper II: CSAT (Aptitude, Reasoning, Comprehension, Logic)',
      'Mains General Studies I to IV, Essay, and Optional Papers'
    ],
    officialNotificationUrl: 'https://upsc.gov.in/notifications',
    description: 'The Civil Services Examination is a nationwide competitive examination conducted by the Union Public Service Commission for recruitment to various Civil Services of the Government of India, including the Indian Administrative Service (IAS), Indian Foreign Service (IFS), and Indian Police Service (IPS).'
  },
  {
    id: 'ssc-cgl-2026',
    title: 'Combined Graduate Level (CGL) 2026',
    department: 'Staff Selection Commission (SSC)',
    category: 'SSC',
    state: 'All India',
    vacancies: 8400,
    salary: '₹35,400 - ₹1,12,400 (Level 6)',
    qualification: 'Graduate',
    ageLimit: '18 - 30 years',
    startDate: '2026-06-10',
    endDate: '2026-07-10',
    examDate: '2026-09-15',
    applicationFee: {
      general: 100,
      obc_ews: 100,
      sc_st_pwd: 0
    },
    selectionProcess: [
      'Tier I: Computer Based Examination (Objective MCQ)',
      'Tier II: Computer Based Examination & Keyboard Speed Test'
    ],
    syllabus: [
      'General Intelligence & Reasoning',
      'Quantitative Aptitude (Mathematics)',
      'English Language & Comprehension',
      'General Awareness (Current Affairs, Science, GK)'
    ],
    officialNotificationUrl: 'https://ssc.gov.in',
    description: 'SSC CGL is conducted for recruitment to Group B and Group C posts in various Ministries, Departments and Organizations of the Government of India, such as Assistant Section Officer, Inspector of Income Tax, Central Excise Inspector, Sub-Inspector in CBI, Accountant, and Auditor.'
  },
  {
    id: 'rrb-ntpc-2026',
    title: 'Non-Technical Popular Categories (NTPC)',
    department: 'Railway Recruitment Boards (RRB)',
    category: 'Railways',
    state: 'All India',
    vacancies: 11558,
    salary: '₹19,900 - ₹35,400 (7th CPC Levels)',
    qualification: '12th Pass',
    ageLimit: '18 - 33 years',
    startDate: '2026-07-01',
    endDate: '2026-07-31',
    examDate: '2026-11-10',
    applicationFee: {
      general: 500,
      obc_ews: 500,
      sc_st_pwd: 250
    },
    selectionProcess: [
      '1st Stage Computer Based Test (CBT)',
      '2nd Stage Computer Based Test (CBT)',
      'Typing Skill Test / Computer Based Aptitude Test (where applicable)',
      'Document Verification & Medical Exam'
    ],
    syllabus: [
      'Mathematics (Arithmetic, Algebra, Geometry)',
      'General Intelligence & Reasoning',
      'General Awareness (History, Arts, Science, Railway System)'
    ],
    officialNotificationUrl: 'https://indianrailways.gov.in',
    description: 'Railway Recruitment Board NTPC recruitment provides vacancies for posts like Commercial Apprentice, Station Master, Goods Guard, Junior Accounts Assistant cum Typist, Senior Clerk cum Typist, and Commercial cum Ticket Clerk across all Indian Railway zones.'
  },
  {
    id: 'sbi-po-2026',
    title: 'Probationary Officers (PO) 2026',
    department: 'State Bank of India (SBI)',
    category: 'Banking',
    state: 'All India',
    vacancies: 2000,
    salary: '₹41,960 - ₹64,000 (Basic Pay with Allowances)',
    qualification: 'Graduate',
    ageLimit: '21 - 30 years',
    startDate: '2026-09-05',
    endDate: '2026-09-27',
    examDate: '2026-11-20',
    applicationFee: {
      general: 750,
      obc_ews: 750,
      sc_st_pwd: 0
    },
    selectionProcess: [
      'Phase I: Preliminary Exam (Objective Online)',
      'Phase II: Main Exam (Objective + Descriptive Test)',
      'Phase III: Psychometric Test, Group Exercise & Interview'
    ],
    syllabus: [
      'English Language proficiency',
      'Quantitative Aptitude & Data Interpretation',
      'Reasoning & Computer Aptitude',
      'General / Economy / Banking Awareness'
    ],
    officialNotificationUrl: 'https://sbi.co.in/careers',
    description: 'Recruitment of Probationary Officers (PO) at State Bank of India, the largest public sector bank in India. PO roles offer rapid career growth, attractive remuneration, and leadership opportunities in national and international banking.'
  },
  {
    id: 'uppsc-pcs-2026',
    title: 'Combined State Subordinate Services Exam (PCS) 2026',
    department: 'Uttar Pradesh Public Service Commission (UPPSC)',
    category: 'State PSC',
    state: 'Uttar Pradesh',
    vacancies: 650,
    salary: '₹9,300 - ₹39,100 + GP ₹5,400 (Level 10)',
    qualification: 'Graduate',
    ageLimit: '21 - 40 years',
    startDate: '2026-01-01',
    endDate: '2026-01-28',
    examDate: '2026-04-12',
    applicationFee: {
      general: 125,
      obc_ews: 125,
      sc_st_pwd: 65
    },
    selectionProcess: [
      'Preliminary Exam (Paper I GS & Paper II CSAT)',
      'Main Written Examination (8 Papers - Descriptive)',
      'Personal Interview (Viva-Voce)'
    ],
    syllabus: [
      'General Studies: Indian Heritage, History, Geography, Polity, Uttar Pradesh Specific GK',
      'CSAT: Comprehension, Interpersonal Skills, Logical Reasoning, General Hindi'
    ],
    officialNotificationUrl: 'https://uppsc.up.nic.in',
    description: 'UPPSC PCS exam is conducted to recruit officers for prestigious state administrative posts, including Deputy Collector (SDM), Deputy Superintendent of Police (DSP), Block Development Officer (BDO), Assistant Commissioner (Industries), and Nayab Tehsildar in Uttar Pradesh.'
  },
  {
    id: 'ssc-chsl-2026',
    title: 'Combined Higher Secondary Level (10+2) 2026',
    department: 'Staff Selection Commission (SSC)',
    category: 'SSC',
    state: 'All India',
    vacancies: 3712,
    salary: '₹19,900 - ₹81,100 (Level 2 to Level 4)',
    qualification: '12th Pass',
    ageLimit: '18 - 27 years',
    startDate: '2026-04-02',
    endDate: '2026-05-01',
    examDate: '2026-07-05',
    applicationFee: {
      general: 100,
      obc_ews: 100,
      sc_st_pwd: 0
    },
    selectionProcess: [
      'Tier I: Computer Based Examination (Objective MCQ)',
      'Tier II: Computer Based Examination consisting of Sectional Subjects and Data Entry/Typing Test'
    ],
    syllabus: [
      'English Language (Basic Knowledge)',
      'Quantitative Aptitude (Arithmetic Skills)',
      'General Intelligence',
      'General Awareness'
    ],
    officialNotificationUrl: 'https://ssc.gov.in',
    description: 'The SSC CHSL exam selects candidates for offices of various ministries and departments of the Indian Government for positions including Lower Division Clerk (LDC), Junior Secretariat Assistant (JSA), Postal Assistant (PA), Sorting Assistant (SA), and Data Entry Operator (DEO).'
  }
];
