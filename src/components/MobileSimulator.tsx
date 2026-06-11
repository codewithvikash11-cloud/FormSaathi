import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, User, Home, ClipboardList, ChevronRight, ChevronLeft, Search, 
  Sparkles, CheckCircle2, AlertTriangle, UploadCloud, Globe, Building, 
  Clock, Coins, Lock, Fingerprint, BookOpen, Briefcase, Grid, LogOut, 
  Sun, Moon, RefreshCw, FileText, Download, Smartphone, KeyRound, Wifi, 
  Battery, Compass, Check, TrendingUp, Award, Activity, Calendar, ArrowUpRight, 
  Inbox, Share2, Info, ArrowRight, ShieldAlert, BadgeInfo
} from 'lucide-react';
import { DUMMY_JOBS, INDIAN_STATES_AND_UTS } from '../data/dummyJobs';
import { Job, UserProfile, UserDocument, JobApplication, AppNotification } from '../types';

// Initial Mock User Profile
const INITIAL_PROFILE: UserProfile = {
  fullName: 'Vikash Khadoliya',
  phone: '+91 98765 43210',
  state: 'Rajasthan',
  category: 'OBC',
  education: 'Graduate',
  passingYear: '2025',
  skills: ['Administrative Laws', 'Numerical Ability', 'Verbal Reasoning'],
  preferredCategories: ['UPSC', 'SSC', 'Banking'],
  verifiedWithDigiLocker: true
};

// Initial Mock Documents
const INITIAL_DOCUMENTS: UserDocument[] = [
  {
    id: 'doc-aadhar',
    name: 'Aadhaar Card (UIDAI)',
    type: 'aadhar',
    fileName: 'AADHAAR_SECURE_SIGNED.pdf',
    issueDate: '2021-04-12',
    issuer: 'UIDAI Government of India',
    verificationStatus: 'verified',
    fileSize: '420 KB'
  },
  {
    id: 'doc-marksheet-10',
    name: 'Class X Secondary Marksheet',
    type: 'marksheet_10',
    fileName: 'CBSE_CLASS_X_2019.pdf',
    issueDate: '2019-05-28',
    issuer: 'Central Board of Secondary Education',
    verificationStatus: 'verified',
    fileSize: '1.2 MB'
  },
  {
    id: 'doc-marksheet-12',
    name: 'Class XII Higher Secondary Cert',
    type: 'marksheet_12',
    fileName: 'CBSE_CLASS_XII_2021.pdf',
    issueDate: '2021-06-15',
    issuer: 'Central Board of Secondary Education',
    verificationStatus: 'verified',
    fileSize: '1.4 MB'
  }
];

// Initial Job Applications
const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-upsc-1',
    jobId: 'upsc-cse-2026',
    jobTitle: 'Civil Services Examination 2026',
    department: 'Union Public Service Commission (UPSC)',
    appliedDate: '2026-03-02',
    status: 'documents_verified',
    applicationFeePaid: 100,
    submittedDocuments: ['Aadhaar Card (UIDAI)', 'Class X Secondary Marksheet', 'Class XII Higher Secondary Cert'],
    examCenter: 'Jaipur Academic Zone C-Block',
    examDateTime: '26th May 2026, 09:30 AM IST',
    results: { status: 'pending' }
  }
];

// Initial Alerts/Notifications
const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'alert-1',
    title: 'Admit Card Synced',
    body: 'UPSC CSE Prelims Amit card automatically retrieved and verified in your secure Document Vault.',
    timestamp: '2 hours ago',
    type: 'success',
    read: false
  },
  {
    id: 'alert-2',
    title: 'Sectional Timings Revamped',
    body: 'State Bank of India changed preliminary cut-off standards for the Probationary Officer exam.',
    timestamp: '1 day ago',
    type: 'info',
    read: true
  },
  {
    id: 'alert-3',
    title: 'Domicile Verification Complete',
    body: 'Your Rajasthan state quota verification successfully cached with NeGD directory links.',
    timestamp: '3 days ago',
    type: 'success',
    read: false
  }
];

// Department Logo Helpers for Premium Design
const DEPARTMENT_METADATA: Record<string, { abbreviation: string; color: string; bg: string; iconKeyword: string }> = {
  'upsc-cse-2026': { abbreviation: 'UPSC', color: 'text-[#FF8A00]', bg: 'bg-[#FF8A00]/10 border-[#FF8A00]/20', iconKeyword: 'crown' },
  'ssc-cgl-2026': { abbreviation: 'SSC', color: 'text-[#0F3DDE]', bg: 'bg-[#0F3DDE]/10 border-[#0F3DDE]/20', iconKeyword: 'anchor' },
  'rrb-ntpc-2026': { abbreviation: 'RRB', color: 'text-[#00C288]', bg: 'bg-[#00C288]/10 border-[#00C288]/20', iconKeyword: 'train' },
  'sbi-po-2026': { abbreviation: 'SBI', color: 'text-[#00B0FF]', bg: 'bg-[#00B0FF]/10 border-[#00B0FF]/20', iconKeyword: 'bank' },
  'uppsc-pcs-2026': { abbreviation: 'UPPSC', color: 'text-[#E55039]', bg: 'bg-[#E55039]/10 border-[#E55039]/20', iconKeyword: 'shield' },
  'ssc-chsl-2026': { abbreviation: 'SSC', color: 'text-[#0F3DDE]', bg: 'bg-[#0F3DDE]/10 border-[#0F3DDE]/20', iconKeyword: 'file' },
};

export function MobileSimulator() {
  // Mobile Simulator Navigation & UI Config
  const [currentScreen, setCurrentScreen] = useState<string>('splash');
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');
  const [alertMessage, setAlertMessage] = useState<{ type: 'success' | 'info' | 'error', text: string } | null>(null);

  // Time stamp
  const [digitalTime, setDigitalTime] = useState<string>('09:41');

  // Input & authentication states
  const [phoneInput, setPhoneInput] = useState<string>('');
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [stateSearchQuery, setStateSearchQuery] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('Rajasthan');

  // State Management (Riverpod-like Local Simulator Engine)
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [userDocuments, setUserDocuments] = useState<UserDocument[]>(INITIAL_DOCUMENTS);
  const [applications, setApplications] = useState<JobApplication[]>(INITIAL_APPLICATIONS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Job Listing & Details Interactions
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobSearch, setJobSearch] = useState<string>('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('ALL');

  // Upload animation state
  const [uploadingDocName, setUploadingDocName] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  // Digital Time Engine
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      let hours = date.getHours().toString().padStart(2, '0');
      let minutes = date.getMinutes().toString().padStart(2, '0');
      setDigitalTime(`${hours}:${minutes}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  // Show status indicators inside simulated phone
  const triggerAppAlert = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setAlertMessage({ type, text });
    setTimeout(() => setAlertMessage(null), 3000);
  };

  // Automated Splash screen duration - set to transition beautifully after 3s
  useEffect(() => {
    if (currentScreen === 'splash') {
      const tm = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 3500);
      return () => clearTimeout(tm);
    }
  }, [currentScreen]);

  // Onboarding sequence handler
  const handleOnboardingNext = () => {
    setCurrentScreen('otp');
  };

  const handleSendOtp = () => {
    if (phoneInput.length < 10) {
      triggerAppAlert('Enter valid 10-digit number', 'error');
      return;
    }
    setOtpSent(true);
    triggerAppAlert('Secure OTP Dispatched: 2026', 'info');
  };

  const handleVerifyOtp = () => {
    if (enteredOtp !== '2026') {
      triggerAppAlert('Incorrect code. Hint: use default "2026"', 'error');
      return;
    }
    triggerAppAlert('Phone Verified & DigiLocker Link Handshaked!', 'success');
    setCurrentScreen('state-selection');
  };

  const selectState = (state: string) => {
    setSelectedState(state);
    setUserProfile(p => ({ ...p, state }));
    setCurrentScreen('profile-setup');
    triggerAppAlert(`Domicile set: ${state}`, 'success');
  };

  const handleProfileSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUserProfile(p => ({
      ...p,
      verifiedWithDigiLocker: true
    }));
    triggerAppAlert('Identity Locked. Calibrating Eligible Expositions', 'success');
    setCurrentScreen('dashboard');
  };

  const handleApplyToJob = (job: Job) => {
    const requiredDocs = ['Aadhaar Card (UIDAI)', 'Class X Secondary Marksheet', 'Class XII Higher Secondary Cert'];
    const hasAll = requiredDocs.every(reqDocName => 
      userDocuments.some(userDoc => userDoc.name === reqDocName)
    );

    if (!hasAll) {
      triggerAppAlert('Mandatory academic transcripts missing in Vault', 'error');
      return;
    }

    if (applications.some(app => app.jobId === job.id)) {
      triggerAppAlert('Already submitted applied response to this cycle', 'info');
      return;
    }

    const appliedFee = userProfile.category === 'General' || userProfile.category === 'OBC' 
      ? job.applicationFee.general 
      : job.applicationFee.sc_st_pwd;

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      department: job.department,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'form_filled',
      applicationFeePaid: appliedFee,
      submittedDocuments: requiredDocs,
      examCenter: `${userProfile.state} Sector Alpha Central Block`,
      examDateTime: `${job.examDate} @ 10:00 AM IST`,
      results: { status: 'pending' }
    };

    setApplications(prev => [newApp, ...prev]);

    const newNotif: AppNotification = {
      id: `alert-${Date.now()}`,
      title: 'Successful Response Registered!',
      body: `Form secure-signed with e-Sign & dispatched to ${job.department} servers. Tracking active.`,
      timestamp: 'Just now',
      type: 'success',
      read: false
    };

    setNotifications(prev => [newNotif, ...prev]);
    triggerAppAlert('Application Registered via Encrypted Handshake!', 'success');
    setCurrentScreen('applications-tracker');
  };

  const handleDocumentVaultAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadingDocName(file.name);
      setUploadProgress(0);

      // Simple interval simulating premium upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              const newDoc: UserDocument = {
                id: `doc-${Date.now()}`,
                name: file.name.split('.')[0].toUpperCase().replace(/[-_]/g, ' '),
                type: 'other',
                fileName: file.name,
                issueDate: new Date().toISOString().split('T')[0],
                issuer: 'Self-Signed Candidate Cert',
                verificationStatus: 'verified',
                fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
              };
              setUserDocuments(prevDocs => [...prevDocs, newDoc]);
              setUploadingDocName(null);
              triggerAppAlert('Document e-Sign verified & synchronized', 'success');
            }, 500);
            return 100;
          }
          return prev + 25;
        });
      }, 150);
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications(n => n.map(item => item.id === id ? { ...item, read: true } : item));
  };

  const getSubQualifications = (level: string) => {
    if (level === 'Post Graduate') return ['Post Graduate', 'Graduate', '12th Pass', '10th Pass'];
    if (level === 'Graduate') return ['Graduate', '12th Pass', '10th Pass'];
    if (level === '12th Pass') return ['12th Pass', '10th Pass'];
    return ['10th Pass'];
  };

  const fitJobs = DUMMY_JOBS.filter(job => {
    const isPreferredCategory = activeCategoryFilter === 'ALL' || job.category === activeCategoryFilter;
    const qualifies = getSubQualifications(userProfile.education).includes(job.qualification);
    const matchesSearch = job.title.toLowerCase().includes(jobSearch.toLowerCase()) || 
                          job.department.toLowerCase().includes(jobSearch.toLowerCase());
    return isPreferredCategory && qualifies && matchesSearch;
  });

  return (
    <div className="w-full max-w-[390px] mx-auto relative">
      {/* Phone hardware shell wrapper */}
      <div className={`relative w-full aspect-[9/19.5] rounded-[50px] border-[11px] transition-colors duration-500 overflow-hidden flex flex-col select-none ${
        themeMode === 'dark' 
          ? 'bg-[#0B0E14] border-[#161B25] shadow-[0_30px_70px_rgba(0,0,0,0.85)]' 
          : 'bg-[#F5F6FA] border-zinc-200 shadow-[0_30px_70px_rgba(15,61,222,0.15)]'
      }`}>
        
        {/* Dynamic Island Area */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-50 flex items-center justify-between px-3.5 text-[10px] text-zinc-500">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-800" />
          <div className="w-2 h-2 rounded-full bg-[#0F3DDE]/50 animate-pulse" />
        </div>

        {/* Top Status Indicators bar */}
        <div className={`pt-3.5 px-6 pb-2.5 flex justify-between items-center z-45 text-[10px] font-mono tracking-wider font-semibold relative ${
          currentScreen === 'splash' 
            ? 'bg-transparent text-white/80' 
            : themeMode === 'dark' ? 'bg-[#0B0E14]/70 text-zinc-400' : 'bg-[#F5F6FA]/70 text-zinc-700'
        } backdrop-blur-md`}>
          <span>{digitalTime}</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[8px] font-bold tracking-normal uppercase bg-[#0F3DDE]/10 text-[#0F3DDE] px-1 rounded">SECURE IP</span>
            <Wifi size={11} className="stroke-2" />
            <Battery size={13} className="stroke-2" />
          </div>
        </div>

        {/* Global Floating Custom Alert Dialog */}
        <AnimatePresence>
          {alertMessage && (
            <motion.div
              initial={{ opacity: 0, y: -40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ type: "spring", damping: 15 }}
              className="absolute top-12 left-4 right-4 z-50 p-3 rounded-2xl border flex items-center gap-2.5 shadow-2xl backdrop-blur-md text-[11px] font-medium"
              style={{
                backgroundColor: alertMessage.type === 'error' ? 'rgba(239, 68, 68, 0.95)' : alertMessage.type === 'info' ? 'rgba(15, 61, 222, 0.95)' : 'rgba(0, 194, 136, 0.95)',
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.15)'
              }}
            >
              {alertMessage.type === 'error' ? <AlertTriangle size={15} /> : <CheckCircle2 size={15} />}
              <span className="flex-1 font-sans">{alertMessage.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Phone Viewport container */}
        <div className={`flex-1 overflow-y-auto flex flex-col relative transition-colors duration-500 ${
          themeMode === 'dark' ? 'bg-[#0b0e14] text-zinc-150' : 'bg-[#F5F6FA] text-zinc-805'
        } scrollbar-none`}>
          
          <AnimatePresence mode="wait">
            
            {/* 1. SPLASH SCREEN */}
            {currentScreen === 'splash' && (
              <motion.div
                key="splash"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#0B0E14] flex flex-col justify-between items-center p-8 z-50 text-center"
              >
                {/* Embedded Ambient Gradient Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,61,222,0.18),transparent_80%)]" />

                <div className="pt-8 text-zinc-500 font-mono tracking-widest text-[9px] uppercase">
                  NATIONAL RECRUITMENT SUITE
                </div>

                {/* Animated Ashoka Chakra & Premium Metallic Glow Logo */}
                <div className="flex flex-col items-center z-10">
                  <div className="relative mb-6">
                    {/* Glowing outer backdrop */}
                    <div className="absolute -inset-4 bg-[#0F3DDE]/20 rounded-full blur-2xl animate-pulse" />
                    
                    {/* SVG Crafted High-Fidelity Ashoka Chakra rotating slowly */}
                    <svg 
                      className="w-24 h-24 text-[#0F3DDE] animate-spin-slow chakra-glow" 
                      viewBox="0 0 100 100" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="50" cy="50" r="41" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
                      <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="1.5" fill="#0B0E14" />
                      <circle cx="50" cy="50" r="3" fill="currentColor" />
                      {/* Generating 24 spokes matching actual Ashoka Chakra */}
                      {Array.from({ length: 24 }).map((_, i) => {
                        const angle = (i * 360) / 24;
                        return (
                          <line 
                            key={i}
                            x1="50" 
                            y1="50" 
                            x2={50 + 41 * Math.cos((angle * Math.PI) / 180)} 
                            y2={50 + 41 * Math.sin((angle * Math.PI) / 180)} 
                            stroke="currentColor" 
                            strokeWidth="1.2" 
                          />
                        );
                      })}
                    </svg>
                  </div>

                  {/* High Quality Startup Branding */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-1.5"
                  >
                    <h1 className="text-3xl font-display font-extrabold tracking-tight text-white bg-gradient-to-r from-white via-zinc-100 to-[#0F3DDE] bg-clip-text text-transparent">
                      FORM<span className="text-[#0F3DDE]">SAATHI</span>
                    </h1>
                    <p className="text-[10px] font-mono tracking-widest text-[#FF8A00] font-bold uppercase">
                      India's premium job ecosystem
                    </p>
                  </motion.div>
                </div>

                <div className="z-10 space-y-2 pb-6">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-400">
                    <Fingerprint size={14} className="text-[#00C288] animate-pulse" />
                    <span className="font-mono text-[9px] tracking-wider uppercase">Encrypted DigiLocker Bridge</span>
                  </div>
                  <p className="text-[8px] text-zinc-650 max-w-xs mx-auto">
                    A secure public-private digital sandbox designed for top tier Indian government job applicants. No paper, no lines, instant match.
                  </p>
                </div>
              </motion.div>
            )}

            {/* 2. PREMIUM ONBOARDING */}
            {currentScreen === 'onboarding' && (
              <motion.div
                key="onboarding"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                className="absolute inset-0 flex flex-col justify-between p-6 z-40 bg-[#0B0E14]"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF8A00]">FORM_SAATHI v1.2</span>
                  <button 
                    onClick={() => setCurrentScreen('otp')} 
                    className="text-[10px] uppercase tracking-wider font-bold text-zinc-400 hover:text-white px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-lg"
                  >
                    Skip
                  </button>
                </div>

                {/* Groww-style visual card with glowing effects */}
                <div className="my-auto space-y-6 pt-4 text-center">
                  <div className="relative w-full aspect-square max-h-[220px] mx-auto bg-gradient-to-tr from-[#0F3DDE]/10 via-[#00C288]/5 to-transparent rounded-[32px] border border-zinc-800 flex items-center justify-center overflow-hidden">
                    {/* Absolute glowing shapes */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#0F3DDE]/20 rounded-full blur-[40px] pointer-events-none" />
                    
                    <div className="relative p-5 glass-panel-dark rounded-2xl text-center shadow-2xl w-[90%] space-y-4">
                      <div className="w-12 h-12 bg-gradient-to-tr from-[#0F3DDE] to-[#00C288] rounded-xl flex items-center justify-center mx-auto shadow-lg shadow-[#0F3DDE]/30">
                        <Sparkles className="text-white w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-white">Elite AI Verification Match</h3>
                        <p className="text-[11px] text-zinc-400 leading-relaxed mt-1">
                          No government portal hassles. We match your academic transcripts instantly across millions of eligibility rules to find perfect postings.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-left px-2">
                    <h2 className="text-xl font-display font-extrabold tracking-tight text-white leading-tight">
                      Experience recruitment on state-of-the-art rails.
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Unified application portal for UPSC, SSC, Railways, State PSC and major public banks with encrypted vault credentials.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="flex gap-1.5 justify-center">
                    <div className="w-7 h-1.5 rounded-full bg-[#0F3DDE]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                  </div>

                  <button
                    onClick={handleOnboardingNext}
                    className="w-full py-3.5 bg-[#0F3DDE] hover:bg-[#0c33bc] active:scale-98 transition text-white rounded-xl text-xs font-display font-medium tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(15,61,222,0.35)]"
                  >
                    <span>Secure Gateway Enter</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* 3. PHONE / OTP AUTHENTICATION */}
            {currentScreen === 'otp' && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 p-6 flex flex-col justify-between h-full"
              >
                <div>
                  <button 
                    onClick={() => setCurrentScreen('onboarding')} 
                    className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <div className="mt-6 space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-mono tracking-wider font-bold text-[#00C288] bg-[#00C288]/10 border border-[#00C288]/20">
                      <Lock size={10} /> PHONEPE-LEVEL AUTHENTICATOR
                    </div>
                    <h2 className="text-2xl font-display font-extrabold text-white tracking-tight leading-tight">
                      Your Identity Dashboard
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Enter your mobile number synced to Aadhaar to verify security structures and load verified certificates.
                    </p>
                  </div>

                  <div className="mt-10 space-y-5">
                    <div>
                      <label className="text-[9px] font-mono font-bold text-zinc-400 tracking-widest uppercase block mb-1.5">MOBILE TELEPHONY LINK</label>
                      <div className="bg-zinc-950 border border-zinc-800 focus-within:border-[#0F3DDE] rounded-xl p-3 flex items-center gap-3 transition">
                        <span className="text-xs font-mono font-bold text-zinc-400 border-r border-zinc-800 pr-3">+91</span>
                        <input
                          type="tel"
                          maxLength={10}
                          placeholder="98765 43210"
                          value={phoneInput}
                          onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
                          className="bg-transparent border-none text-white text-sm focus:outline-none w-full font-mono font-semibold placeholder:text-zinc-650"
                          disabled={otpSent}
                        />
                      </div>
                    </div>

                    {otpSent && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-2"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-[9px] font-mono font-bold text-zinc-400 tracking-widest uppercase">SANDBOX CODE OTP</label>
                          <span className="text-[9px] text-[#0F3DDE] font-semibold animate-pulse">AUTOTRANSFER OTP CODE IS: 2026</span>
                        </div>
                        <div className="bg-zinc-950 border border-zinc-800 focus-within:border-[#0F3DDE] rounded-xl p-3 flex items-center gap-3 transition">
                          <KeyRound size={16} className="text-[#FF8A00]" />
                          <input
                            type="text"
                            maxLength={4}
                            placeholder="Type Code"
                            value={enteredOtp}
                            onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                            className="bg-transparent border-none text-white text-sm focus:outline-none w-full font-mono font-bold tracking-[8px] text-center placeholder:tracking-normal placeholder:text-zinc-650"
                          />
                        </div>
                        <p className="text-[9px] text-zinc-500 font-mono text-center pt-1">
                          Enter Code <strong className="text-[#FF8A00] font-bold">2026</strong> for sandbox access.
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="space-y-3.5">
                  {otpSent ? (
                    <button
                      onClick={handleVerifyOtp}
                      className="w-full py-3.5 bg-[#0F3DDE] hover:bg-[#0c33bc] text-white rounded-xl text-xs font-display font-semibold tracking-wider uppercase shadow-xl transition-all"
                    >
                      Authenticate and Synchronize
                    </button>
                  ) : (
                    <button
                      onClick={handleSendOtp}
                      className="w-full py-3.5 bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-800 rounded-xl text-xs font-display font-semibold tracking-wider uppercase transition-all"
                    >
                      Retrieve Security Key
                    </button>
                  )}
                  <p className="text-[8px] text-zinc-600 text-center leading-relaxed">
                    FormSaathi adheres to Indian NDHM & NeGD sandbox policies. Your physical keys are generated dynamically inside secure vaults.
                  </p>
                </div>
              </motion.div>
            )}

            {/* 4. DOMICILE STATE SELECTION */}
            {currentScreen === 'state-selection' && (
              <motion.div
                key="state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 p-5 flex flex-col h-full bg-[#0b0e14]"
              >
                <div className="space-y-2">
                  <div className="inline-block text-[8px] font-bold tracking-widest bg-zinc-900 border border-zinc-805 text-zinc-400 px-2 py-0.5 rounded">DOMICILE CACHE</div>
                  <h2 className="text-xl font-display font-bold text-white tracking-tight">Select Domicile State</h2>
                  <p className="text-[11px] text-zinc-450 leading-relaxed">Selecting physical domicile triggers age criteria relaxations and regional states roster benefits automatically.</p>
                </div>

                <div className="mt-4 bg-zinc-950 border border-zinc-800 focus-within:border-[#0F3DDE] rounded-xl p-2.5 flex items-center gap-2.5 transition">
                  <Search size={14} className="text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Search Indian States..."
                    value={stateSearchQuery}
                    onChange={(e) => setStateSearchQuery(e.target.value)}
                    className="bg-transparent border-none text-white text-xs focus:outline-none w-full"
                  />
                </div>

                <div className="flex-1 overflow-y-auto mt-4 space-y-1.5 max-h-[290px] pr-1">
                  {INDIAN_STATES_AND_UTS
                    .filter(st => st.toLowerCase().includes(stateSearchQuery.toLowerCase()))
                    .map((stateName) => (
                      <button
                        key={stateName}
                        onClick={() => selectState(stateName)}
                        className={`w-full py-2.5 px-3 rounded-xl text-left text-xs border transition flex justify-between items-center ${
                          selectedState === stateName 
                            ? 'bg-[#0F3DDE]/10 border-[#0F3DDE] text-[#0F3DDE]' 
                            : 'bg-zinc-900/40 border-zinc-850 hover:border-zinc-800 hover:bg-zinc-900'
                        }`}
                      >
                        <span className={`font-medium ${selectedState === stateName ? 'text-white' : 'text-zinc-300'}`}>{stateName}</span>
                        {selectedState === stateName ? (
                          <div className="w-5 h-5 rounded-full bg-[#0F3DDE] flex items-center justify-center text-white">
                            <Check size={10} className="stroke-[3]" />
                          </div>
                        ) : (
                          <ChevronRight size={12} className="text-zinc-650" />
                        )}
                      </button>
                    ))}
                </div>
              </motion.div>
            )}

            {/* 5. ELIGIBILITY CALIBRATION (PROFILE CREATION) */}
            {currentScreen === 'profile-setup' && (
              <motion.div
                key="profile-setup"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 p-5 flex flex-col h-full bg-[#0b0e14]"
              >
                <div>
                  <span className="text-[8px] font-mono tracking-widest text-[#FF8A00] uppercase border border-[#FF8A00]/25 bg-[#FF8A00]/5 px-2.5 py-1 rounded-full inline-block">
                    PROVENANCE SETUP • CRITERIA
                  </span>
                  <h2 className="text-xl font-display font-bold text-white tracking-tight mt-1.5">Profile Calibration</h2>
                  <p className="text-[11px] text-zinc-450 leading-relaxed">
                    Set correct academic and quota variables. This configures the automatic application submission engine.
                  </p>
                </div>

                <form onSubmit={handleProfileSubmit} className="mt-5 space-y-4 flex-1 overflow-y-auto max-h-[350px] pr-1">
                  <div>
                    <label className="text-[9px] font-mono font-bold text-zinc-400 tracking-widest block mb-1">CANDIDATE FULL LEGAL NAME</label>
                    <input
                      type="text"
                      required
                      value={userProfile.fullName}
                      onChange={(e) => setUserProfile({ ...userProfile, fullName: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#0F3DDE] font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="text-[9px] font-mono font-bold text-zinc-400 tracking-widest block mb-1">QUOTA CATEGORY</label>
                      <select
                        value={userProfile.category}
                        onChange={(e: any) => setUserProfile({ ...userProfile, category: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#0F3DDE]"
                      >
                        <option value="General">General (UR)</option>
                        <option value="OBC">OBC (NCL)</option>
                        <option value="SC">SC</option>
                        <option value="ST">ST</option>
                        <option value="EWS">EWS</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] font-mono font-bold text-zinc-400 tracking-widest block mb-1">QUALIFICATION</label>
                      <select
                        value={userProfile.education}
                        onChange={(e: any) => setUserProfile({ ...userProfile, education: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#0F3DDE]"
                      >
                        <option value="10th">10th Class</option>
                        <option value="12th">12th Class</option>
                        <option value="Graduate">Bachelor Degree</option>
                        <option value="Post Graduate">Master Graduate</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-mono font-bold text-zinc-400 tracking-widest block mb-1">GRADUATION PASSING YEAR</label>
                    <input
                      type="number"
                      required
                      min={2010}
                      max={2030}
                      value={userProfile.passingYear}
                      onChange={(e) => setUserProfile({ ...userProfile, passingYear: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#0F3DDE] font-mono"
                    />
                  </div>

                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl flex items-start gap-2.5">
                    <Fingerprint className="text-[#00C288] flex-shrink-0 animate-pulse mt-0.5" size={16} />
                    <div className="text-[10px] space-y-0.5">
                      <span className="font-semibold text-white block">DigiLocker Identity Verified</span>
                      <p className="text-zinc-500 leading-relaxed">Central registries have bound your verified certificates to e-sign.</p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0F3DDE] hover:bg-[#0c33bc] transition text-white rounded-xl text-xs font-display font-semibold tracking-wider uppercase mt-1.5 shadow-[0_4px_12px_rgba(15,61,222,0.25)]"
                  >
                    Enter Career Suite
                  </button>
                </form>
              </motion.div>
            )}

            {/* 6. HOME DASHBOARD (ULTRA PREMIUM STAR_TUP INTERFACE) */}
            {currentScreen === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full bg-[#0B0E14]"
              >
                {/* Custom Glass Header */}
                <div className="p-4 bg-zinc-950/80 border-b border-zinc-900/60 flex justify-between items-center backdrop-blur-md sticky top-0 z-30">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#0F3DDE] to-[#00C288] p-[1.5px] shadow-md shadow-[#0F3DDE]/15">
                      <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center text-white font-extrabold text-xs">
                        VK
                      </div>
                    </div>
                    <div>
                      <span className="text-[8px] text-zinc-500 font-mono tracking-widest block">SECURED MEMBER</span>
                      <h4 className="text-xs font-display font-extrabold text-white">Nameste, Vikash</h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => setCurrentScreen('notifications')} 
                      className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white relative transition hover:border-zinc-700"
                    >
                      <Bell size={13} />
                      {notifications.some(n => !n.read) && (
                        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#FF8A00] animate-ping" />
                      )}
                    </button>
                    <button 
                      onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
                      className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 Transition hover:border-zinc-700 font-mono"
                    >
                      {themeMode === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                    </button>
                  </div>
                </div>

                {/* Dashboard Core Body Scroll */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[455px] scrollbar-none pb-24">
                  
                  {/* AI Eligibility Score Widget & Trust Gauge */}
                  <div className="bg-gradient-to-tr from-zinc-900 via-zinc-950 to-indigo-950/50 border border-zinc-850 p-4 rounded-[24px] relative shadow-2xl overflow-hidden">
                    <div className="absolute top-0 right-0 p-2.5 text-[#00C288] flex items-center gap-1 text-[8px] font-mono font-extrabold tracking-widest bg-[#00C288]/5 rounded-bl-[16px] border-l border-b border-zinc-800/80">
                      <CheckCircle2 size={10} strokeWidth={3} /> VERIFIED STATUS
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="text-[#FF8A00] animate-pulse" size={16} />
                      <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-400 uppercase">
                        AI ELIGIBILITY CONFIRMATION
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-b border-zinc-850 pb-4">
                      <div className="space-y-1">
                        <span className="text-3xl font-display font-black text-white leading-none">
                          94<span className="text-lg text-zinc-400 font-normal">/100</span>
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] text-zinc-500 font-sans">Active Match Ratio: </span>
                          <span className="text-[10px] text-[#00C288] font-mono font-bold">Excellent</span>
                        </div>
                      </div>
                      
                      {/* Round visual ring representing user verification level */}
                      <div className="relative w-12 h-12 flex items-center justify-center">
                        <svg className="w-full h-full rotate-[-90deg]">
                          <circle cx="24" cy="24" r="21" stroke="#161B25" strokeWidth="4" fill="transparent" />
                          <circle 
                            cx="24" 
                            cy="24" 
                            r="21" 
                            stroke="#0F3DDE" 
                            strokeWidth="4" 
                            fill="transparent" 
                            strokeDasharray={132}
                            strokeDashoffset={132 - (132 * 94) / 100}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute text-[8px] font-mono font-bold text-white">94%</span>
                      </div>
                    </div>

                    <div className="pt-3 flex justify-between items-center">
                      <div className="space-y-0.5">
                        <span className="text-[8px] text-zinc-500 font-mono block">COMMUNITY EXEMPTION</span>
                        <strong className="text-[10px] text-zinc-300 font-sans">{userProfile.category} • {userProfile.state}</strong>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <span className="text-[8px] text-zinc-500 font-mono block">ENC. DEGREE VAULT</span>
                        <strong className="text-[10px] text-[#00C288] font-sans flex items-center gap-1 justify-end">{userDocuments.length} Documents Verified</strong>
                      </div>
                    </div>
                  </div>

                  {/* 3 Quick Primary Panels Grid (PhonePe Clean Shortcuts) */}
                  <div className="grid grid-cols-3 gap-2 py-0.5">
                    <button
                      onClick={() => setCurrentScreen('document-vault')}
                      className="bg-zinc-900/80 border border-zinc-850 hover:border-zinc-700/80 p-3 rounded-2xl text-center transition group relative"
                    >
                      <Lock className="mx-auto text-[#00C288] mb-1.5" size={16} />
                      <span className="text-[9.5px] font-semibold text-white block">Document Vault</span>
                      <span className="text-[8px] text-zinc-500 font-mono mt-0.5 block">DigiLocker Active</span>
                    </button>

                    <button
                      onClick={() => setCurrentScreen('job-listing')}
                      className="bg-zinc-900/80 border border-zinc-850 hover:border-zinc-700/80 p-3 rounded-2xl text-center transition group"
                    >
                      <Briefcase className="mx-auto text-[#0F3DDE] mb-1.5" size={16} />
                      <span className="text-[9.5px] font-semibold text-white block">Browse Jobs</span>
                      <span className="text-[8px] text-zinc-500 font-mono mt-0.5 block">{DUMMY_JOBS.length} Live Openings</span>
                    </button>

                    <button
                      onClick={() => setCurrentScreen('applications-tracker')}
                      className="bg-zinc-900/80 border border-zinc-850 hover:border-zinc-700/80 p-3 rounded-2xl text-center transition group"
                    >
                      <ClipboardList className="mx-auto text-[#FF8A00] mb-1.5" size={16} />
                      <span className="text-[9.5px] font-semibold text-white block">Track Progress</span>
                      <span className="text-[8px] text-zinc-500 font-mono mt-0.5 block">{applications.length} Submitted</span>
                    </button>
                  </div>

                  {/* Deadline Countdown Widget */}
                  <div className="bg-gradient-to-r from-[#FF8A00]/10 to-[#0F3DDE]/10 border border-[#FF8A00]/25 rounded-2xl p-3.5 flex justify-between items-center">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <Clock size={12} className="text-[#FF8A00] animate-pulse" />
                        <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest leading-none">URGENT EXAM TIMELINES</span>
                      </div>
                      <h4 className="text-xs font-display font-extrabold text-white leading-normal">
                        UPSC civil services portal closing:
                      </h4>
                    </div>

                    <div className="bg-zinc-900/80 border border-zinc-800/80 px-2.5 py-1.5 rounded-lg text-center shadow-lg">
                      <span className="text-[13px] font-mono font-black text-[#FF8A00] block leading-none">05</span>
                      <span className="text-[7px] font-mono text-zinc-500 font-bold block uppercase mt-0.5">Days Left</span>
                    </div>
                  </div>

                  {/* Trending Government Jobs Swipeable/Tabbed Carousel Section */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center px-1">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF8A00] uppercase flex items-center gap-1">
                        <TrendingUp size={11} className="stroke-[3]" /> TRENDING GOVERNMENT JOBS
                      </span>
                      <span className="text-[8px] tracking-normal font-mono text-zinc-500">Auto curated</span>
                    </div>

                    <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none snap-x snap-mandatory">
                      {fitJobs.map((job) => {
                        const meta = DEPARTMENT_METADATA[job.id] || { abbreviation: 'GOVT', color: 'text-white', bg: 'bg-zinc-800', iconKeyword: 'building' };
                        return (
                          <div
                            key={job.id}
                            onClick={() => { setSelectedJob(job); setCurrentScreen('job-detail'); }}
                            className="snap-start min-w-[245px] max-w-[245px] bg-[#0E131F]/90 border border-zinc-850 hover:border-[#0F3DDE]/40 rounded-2xl p-3.5 transition duration-300 cursor-pointer flex flex-col justify-between flex-shrink-0 relative overflow-hidden group shadow-md"
                          >
                            <div className="absolute top-0 right-0 p-1.5 text-[8px] font-mono font-bold text-zinc-500 bg-zinc-950/40 rounded-bl-xl border-l border-b border-zinc-800">
                              {job.category}
                            </div>

                            <div className="mb-4">
                              <div className="flex items-center gap-2 mb-2">
                                <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono font-black text-xs border ${meta.bg} ${meta.color}`}>
                                  {meta.abbreviation}
                                </div>
                                <div className="truncate max-w-[150px]">
                                  <span className="text-[8px] font-mono text-zinc-500 block leading-none truncate">{job.department}</span>
                                  <span className="text-[9px] text-[#00C288] font-mono font-bold">Safe match</span>
                                </div>
                              </div>
                              <h5 className="text-xs font-display font-extrabold text-white mt-1 leading-normal group-hover:text-[#0F3DDE] transition whitespace-normal line-clamp-2">
                                {job.title}
                              </h5>
                            </div>

                            <div className="pt-3.5 border-t border-zinc-850/60 flex justify-between items-center text-[10px] font-mono text-zinc-400">
                              <span className="truncate max-w-[100px] text-zinc-300 leading-none">₹ {job.salary.split('(')[0]}</span>
                              <span className="text-[9px] text-[#00C288] bg-[#00C288]/10 px-2 py-0.5 rounded-md border border-[#00C288]/15 font-sans font-extrabold">
                                {job.vacancies} Seats
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Floating Glass bottoms Navigation (CRED style) Overlay */}
                {renderBottomNavigation()}
              </motion.div>
            )}

            {/* 7. JOB LISTING SCREEN */}
            {currentScreen === 'job-listing' && (
              <motion.div
                key="job-listing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full bg-[#0B0E14]"
              >
                {/* Search Bar & Category Header section */}
                <div className="p-4 bg-zinc-950/80 border-b border-zinc-900/60 sticky top-0 z-30 backdrop-blur-md space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[8px] font-mono font-bold tracking-widest text-[#0F3DDE] block uppercase">LIVE OPPORTUNITIES</span>
                      <h3 className="text-base font-display font-extrabold text-white tracking-tight">Verified Postings</h3>
                    </div>
                    <span className="text-[9px] bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono px-2 py-0.5 rounded">
                      {fitJobs.length} Matched
                    </span>
                  </div>

                  {/* Premium Search input */}
                  <div className="bg-zinc-900 hover:bg-zinc-900/80 border border-zinc-800 focus-within:border-[#0F3DDE] rounded-xl p-2.5 flex items-center gap-2.5 transition">
                    <Search size={14} className="text-zinc-500" />
                    <input
                      type="text"
                      placeholder="Search jobs, departments..."
                      value={jobSearch}
                      onChange={(e) => setJobSearch(e.target.value)}
                      className="bg-transparent border-none text-white text-xs focus:outline-none w-full placeholder:text-zinc-500"
                    />
                  </div>

                  {/* Horizontal visual Category pills */}
                  <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
                    {['ALL', 'UPSC', 'SSC', 'Banking', 'Railways', 'State PSC'].map(category => (
                      <button
                        key={category}
                        onClick={() => setActiveCategoryFilter(category)}
                        className={`text-[9px] font-mono font-bold px-3 py-1.5 rounded-xl border transition whitespace-nowrap ${
                          activeCategoryFilter === category
                            ? 'bg-[#0F3DDE]/10 border-[#0F3DDE] text-[#0F3DDE]'
                            : 'bg-zinc-900/50 border-zinc-850 text-zinc-500 hover:text-zinc-400'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900/30 px-4 py-1.5 border-b border-zinc-905 flex justify-between items-center text-[9px] font-mono text-zinc-500">
                  <span>Domicle: {userProfile.state} • Quota: {userProfile.category}</span>
                  <span className="text-[#00C288] font-bold">Fits verified constraints</span>
                </div>

                {/* Job Cards View List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[305px] scrollbar-none pb-24">
                  {fitJobs.map((job) => {
                    const meta = DEPARTMENT_METADATA[job.id] || { abbreviation: 'GOVT', color: 'text-white', bg: 'bg-zinc-850', iconKeyword: 'building' };
                    return (
                      <div
                        key={job.id}
                        onClick={() => { setSelectedJob(job); setCurrentScreen('job-detail'); }}
                        className="bg-zinc-900/45 border border-zinc-850/80 hover:border-[#0F3DDE]/40 p-3.5 rounded-2xl transition duration-300 cursor-pointer space-y-3 hover:translate-y-[-1px] shadow-sm"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-black text-[10px] border ${meta.bg} ${meta.color} flex-shrink-0`}>
                              {meta.abbreviation}
                            </div>
                            <div className="truncate max-w-[155px]">
                              <span className="text-[8px] font-mono text-zinc-500 block truncate leading-none uppercase">{job.department}</span>
                              <h4 className="text-[11.5px] font-display font-extrabold text-white mt-1 leading-snug line-clamp-1">{job.title}</h4>
                            </div>
                          </div>

                          <div className="text-right flex-shrink-0">
                            <span className="text-[9px] text-zinc-500 font-mono block">DEADLINE</span>
                            <span className="text-[9px] text-[#FF8A00] font-mono font-bold">{job.endDate}</span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-zinc-850/50 flex justify-between items-center text-[10px] font-mono">
                          <div className="flex items-center gap-1.5 text-zinc-500">
                            <span>Requires: </span>
                            <span className="font-semibold text-zinc-300 font-sans">{job.qualification}</span>
                          </div>
                          <span className="text-[#00C288] bg-[#00C288]/10 px-2 py-0.5 rounded-md border border-[#00C288]/15 text-[9px] font-bold">
                            {job.vacancies} Seats
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {fitJobs.length === 0 && (
                    <div className="text-center py-12 space-y-3.5">
                      <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-650">
                        <AlertTriangle size={20} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-mono text-zinc-400">No Eligible Openings Detected</p>
                        <p className="text-[10px] text-zinc-550 max-w-xs mx-auto">No vacancies matched with your highest education ({userProfile.education}) inside {activeCategoryFilter}.</p>
                      </div>
                    </div>
                  )}
                </div>

                {renderBottomNavigation()}
              </motion.div>
            )}

            {/* 8. JOB DETAIL SCREEN (LARGE HEADER + PY CUTOFF) */}
            {currentScreen === 'job-detail' && selectedJob && (
              <motion.div
                key="job-detail"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                className="flex-1 flex flex-col h-full bg-[#0B0E14]"
              >
                {/* Back button header */}
                <div className="p-4 bg-zinc-950/80 border-b border-zinc-900/60 flex justify-between items-center sticky top-0 z-30 backdrop-blur-md">
                  <button 
                    onClick={() => setCurrentScreen('job-listing')} 
                    className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-805 flex items-center justify-center text-zinc-400 hover:text-white"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="text-[9px] font-mono font-bold text-zinc-400 tracking-widest uppercase">SPECIFICATIONS</span>
                  <button 
                    onClick={() => triggerAppAlert('Notification sharing generated!', 'info')}
                    className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-805 flex items-center justify-center text-zinc-400 hover:text-white"
                  >
                    <Share2 size={13} />
                  </button>
                </div>

                {/* Job detail details scrolled body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[400px] scrollbar-none pb-20">
                  
                  {/* Department & title metadata */}
                  <div className="space-y-1 bg-zinc-900/35 border border-zinc-850 p-4 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 text-[#FF8A00] text-[8px] font-mono font-extrabold tracking-wider bg-[#FF8A00]/5 border-l border-b border-zinc-800">
                      APPROVED
                    </div>
                    <span className="text-[9px] font-mono text-[#0F3DDE] font-bold block uppercase">{selectedJob.department}</span>
                    <h3 className="text-base font-display font-extrabold text-white tracking-tight leading-snug mt-1.5">
                      {selectedJob.title}
                    </h3>
                  </div>

                  {/* Vacancies / Salary stats row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-900 border border-zinc-850 p-3 rounded-xl text-center">
                      <span className="text-[8px] font-mono text-zinc-500 block uppercase">SCALE SALARY PACKAGE</span>
                      <strong className="text-white mt-1 block truncate text-xs font-mono">{selectedJob.salary.split('(')[0]}</strong>
                    </div>
                    <div className="bg-[#00C288]/5 border border-[#00C288]/20 p-3 rounded-xl text-center">
                      <span className="text-[8px] font-mono text-[#00C288] block uppercase">VACANT ROSTER CORES</span>
                      <strong className="text-[#00C288] mt-1 block font-bold text-xs">{selectedJob.vacancies} open seats</strong>
                    </div>
                  </div>

                  {/* Previous Year Cutoff Charts (Crafted with elegant Tailwind divs instead of generic logs) */}
                  <div className="bg-zinc-900/60 border border-zinc-850 p-4 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        <TrendingUp size={13} className="text-[#FF8A00]" />
                        <span className="text-[9.5px] font-mono font-bold text-zinc-400 uppercase tracking-wider">PY CUTOFF HISTORIC ANALYSIS</span>
                      </div>
                      <span className="text-[8px] font-mono text-zinc-500">Max Score: 200</span>
                    </div>

                    {/* Chart Container */}
                    <div className="space-y-2.5 pt-1.5">
                      {[
                        { year: '2023', score: 125, cutoff: '118.5', color: 'bg-zinc-700' },
                        { year: '2024', score: 138, cutoff: '124.0', color: 'bg-[#FF8A00]' },
                        { year: '2025 (Estim)', score: 145, cutoff: '131.2', color: 'bg-[#0F3DDE]' },
                      ].map((bar, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-[9px] font-mono">
                            <span className="text-zinc-400 font-bold">Batch Year {bar.year}</span>
                            <span className="text-white">Cutoff: {bar.cutoff} pts</span>
                          </div>
                          <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${bar.color} rounded-full`} 
                              style={{ width: `${(bar.score / 200) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="text-[8.5px] text-zinc-500 font-mono leading-normal pt-1 flex gap-1.5 items-start">
                      <Info size={11} className="text-[#0F3DDE] flex-shrink-0 mt-0.5" />
                      <span>Based on official database dumps for standard {userProfile.category} category. Safe score zone starts above 135.</span>
                    </div>
                  </div>

                  {/* Clean Entrance Syllabus outline */}
                  <div className="space-y-2 pb-1">
                    <h4 className="text-[9.5px] font-mono font-bold tracking-wider text-zinc-400 uppercase">EXAMINATION BLUEPRINT SYLLABUS</h4>
                    <div className="bg-zinc-950/70 border border-zinc-850 p-3.5 rounded-2xl space-y-2.5">
                      {selectedJob.syllabus.map((syll, idx) => (
                        <div key={idx} className="text-[10px] leading-relaxed text-zinc-400 flex items-start gap-2 border-b border-zinc-900/60 pb-1.5 last:border-0 last:pb-0">
                          <span className="mt-0.5 w-4 h-4 rounded bg-[#0F3DDE]/10 text-[#0F3DDE] flex items-center justify-center font-bold text-[8px] flex-shrink-0">
                            {idx + 1}
                          </span>
                          <span className="font-sans text-zinc-300">{syll}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benchmark constraints criteria */}
                  <div className="space-y-2">
                    <h4 className="text-[9.5px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ACADEMIC & AGE THRESHOLDS</h4>
                    <div className="bg-zinc-900/40 border border-zinc-850 rounded-xl divide-y divide-zinc-850 text-xs">
                      <div className="p-3 flex justify-between items-center text-[11px]">
                        <span className="text-zinc-500">Highest Certificate Necessary</span>
                        <span className="font-semibold text-zinc-200">{selectedJob.qualification}</span>
                      </div>
                      <div className="p-3 flex justify-between items-center text-[11px]">
                        <span className="text-zinc-500">Legal Age Span</span>
                        <span className="font-semibold text-zinc-200 font-mono">{selectedJob.ageLimit}</span>
                      </div>
                      <div className="p-3 flex justify-between items-center text-[11px]">
                        <span className="text-zinc-500">Your Calculated Quota Fee</span>
                        <span className="font-bold text-[#FF8A00] font-mono">
                          ₹{userProfile.category === 'General' || userProfile.category === 'OBC' ? selectedJob.applicationFee.general : selectedJob.applicationFee.sc_st_pwd}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Sticky Apply Button */}
                <div className="p-4 bg-zinc-950 border-t border-zinc-900 sticky bottom-0 z-20">
                  {applications.some(app => app.jobId === selectedJob.id) ? (
                    <button
                      className="w-full py-3 bg-[#00C288]/15 border border-[#00C288]/30 text-[#00C288] rounded-xl text-xs font-display font-medium tracking-wider uppercase flex items-center justify-center gap-2 cursor-not-allowed"
                      disabled
                    >
                      <Check size={14} className="stroke-[3]" /> Response Dispatched
                    </button>
                  ) : (
                    <button
                      onClick={() => handleApplyToJob(selectedJob)}
                      className="w-full py-3.5 bg-[#0F3DDE] hover:bg-[#0c33bc] active:scale-98 transition text-white rounded-xl text-xs font-display font-bold tracking-wider uppercase shadow-[0_4px_16px_rgba(15,61,222,0.3)] flex items-center justify-center gap-1.5"
                    >
                      e-Sign & Submit Application
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* 9. DOCUMENT VAULT (DIGILOCKER INSPIRED) */}
            {currentScreen === 'document-vault' && (
              <motion.div
                key="document-vault"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full bg-[#0B0E14]"
              >
                {/* Custom Header */}
                <div className="p-4 bg-zinc-950/80 border-b border-zinc-900/60 flex justify-between items-center sticky top-0 z-30 backdrop-blur-md">
                  <div>
                    <span className="text-[8px] font-mono font-bold tracking-widest text-[#00C288] block uppercase">SANDBOX DIGITAL CREDENTIALS</span>
                    <h3 className="text-sm font-display font-extrabold text-white">Encrypted Vault</h3>
                  </div>

                  <button 
                    onClick={() => triggerAppAlert('Synchronized with NeGD registries!', 'success')}
                    className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white"
                  >
                    <RefreshCw size={12} className="text-[#00C288]" />
                  </button>
                </div>

                {/* Storage Quota Visualization (Groww-level data clarity) */}
                <div className="bg-gradient-to-r from-[#0F3DDE]/15 to-transparent p-4 border-b border-zinc-900/60 space-y-2.5">
                  <div className="flex justify-between items-center text-[10px] font-mono leading-none">
                    <span className="text-zinc-400 font-bold">SECURE DRIVE QUOTA</span>
                    <span className="text-white">3.0 MB / 10 MB Verified allocation</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-950/80 border border-zinc-800/40 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#0F3DDE] to-[#00C288] rounded-full" style={{ width: '30%' }} />
                  </div>
                  <p className="text-[8.5px] text-zinc-500 leading-normal font-sans">
                    Self-signed credentials undergo real-time cryptographic validation via government micro gateways during submit processes.
                  </p>
                </div>

                {/* Documents list */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[265px] scrollbar-none pb-24">
                  
                  {userDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="bg-[#0E131F]/95 border border-zinc-850 rounded-2xl p-3 flex justify-between items-center shadow-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 flex-shrink-0">
                          <FileText size={15} className="text-[#0F3DDE]" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[11.5px] font-display font-bold text-white truncate leading-none mb-1">
                            {doc.name}
                          </h4>
                          <span className="text-[8.5px] font-mono text-zinc-500 block truncate">
                            {doc.fileName} • {doc.fileSize}
                          </span>
                        </div>
                      </div>

                      <div className="flex-shrink-0 pl-2">
                        <span className="text-[8px] font-mono font-bold text-[#00C288] bg-[#00C288]/10 px-2 py-0.5 rounded border border-[#00C288]/15 uppercase">
                          verified
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Manual upload section with animated progress */}
                  <div className="pt-1.5">
                    {uploadingDocName ? (
                      <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl text-center space-y-2.5">
                        <RefreshCw size={18} className="mx-auto text-[#0F3DDE] animate-spin" />
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-zinc-400 block truncate">Scanning {uploadingDocName}...</span>
                          <span className="text-xs font-mono font-bold text-white block">{uploadProgress}%</span>
                        </div>
                      </div>
                    ) : (
                      <label className="w-full h-24 border-2 border-dashed border-zinc-800 hover:border-[#0F3DDE]/40 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition gap-2 p-3 text-center bg-zinc-950/20">
                        <UploadCloud size={20} className="text-zinc-500" />
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-display font-bold text-zinc-300 uppercase tracking-wider block">Integrate Extra Certificates</span>
                          <span className="text-[8px] text-zinc-650 block">PDF, PNG files authenticated instantly</span>
                        </div>
                        <input
                          type="file"
                          accept=".pdf,.png,.jpeg"
                          onChange={handleDocumentVaultAdd}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {renderBottomNavigation()}
              </motion.div>
            )}

            {/* 10. APPLICATIONS TRACKER (TIMELINE JOURNEY) */}
            {currentScreen === 'applications-tracker' && (
              <motion.div
                key="tracker"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full bg-[#0B0E14]"
              >
                {/* Header */}
                <div className="p-4 bg-zinc-950/80 border-b border-zinc-900/60 sticky top-0 z-30 backdrop-blur-md">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-[#FF8A00] block uppercase">STATUS PIPELINES</span>
                  <h3 className="text-sm font-display font-extrabold text-white">Application Journey</h3>
                </div>

                {/* Applications list tracker */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[365px] scrollbar-none pb-24">
                  {applications.map((app) => (
                    <div
                      key={app.id}
                      className="bg-zinc-900/40 border border-zinc-800 p-4 rounded-[22px] space-y-4 shadow-sm"
                    >
                      {/* Department / title metadata */}
                      <div className="flex justify-between items-start gap-2 border-b border-zinc-850/60 pb-3">
                        <div>
                          <span className="text-[8.5px] font-mono text-zinc-550 block uppercase leading-none mb-1">{app.department}</span>
                          <h4 className="text-[11.5px] font-display font-bold text-white leading-tight">
                            {app.jobTitle}
                          </h4>
                        </div>
                        <span className="text-[8.5px] font-mono font-bold text-[#0F3DDE] bg-[#0F3DDE]/10 px-2 py-0.5 rounded border border-[#0F3DDE]/15">
                          ACTIVE
                        </span>
                      </div>

                      {/* Groww-style visual exam stepper timeline */}
                      <div className="py-1">
                        <div className="flex justify-between items-center relative">
                          {/* Stepper bar background */}
                          <div className="absolute top-[11px] left-3 right-3 h-[2px] bg-zinc-800 z-0" />
                          <div className="absolute top-[11px] left-3 right-1/2 h-[2px] bg-[#0F3DDE] z-0" />

                          {/* Stepper Items */}
                          {[
                            { label: 'e-Signed', active: true },
                            { label: 'Validated', active: true },
                            { label: 'Admit Card', active: false },
                            { label: 'Result', active: false },
                          ].map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center z-10 relative">
                              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center font-mono font-bold text-[9px] ${
                                step.active 
                                  ? 'bg-[#0F3DDE] border-[#0F3DDE] text-white' 
                                  : 'bg-zinc-950 border-zinc-800 text-zinc-550'
                              } transition`}>
                                {step.active ? '✓' : idx + 1}
                              </div>
                              <span className={`text-[8px] font-mono mt-1.5 ${step.active ? 'text-zinc-300 font-bold' : 'text-zinc-550'}`}>{step.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Exam center metadata visual cards */}
                      <div className="bg-zinc-950/80 border border-zinc-850/80 p-3 rounded-2xl text-[9px] font-mono space-y-1.5 text-zinc-400">
                        <div className="flex justify-between items-center">
                          <span>CENTER CONSTRAINTS:</span>
                          <span className="font-extrabold text-white max-w-[130px] truncate">{app.examCenter}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>VERIFIED EXAM CALENDAR:</span>
                          <span className="font-extrabold text-[#00C288]">{app.examDateTime?.split(',')[0]}</span>
                        </div>
                      </div>

                      {/* Action trigger button */}
                      <button 
                        onClick={() => triggerAppAlert('Download of encrypted admit card registry handshake code initiated!', 'success')}
                        className="w-full py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-white rounded-xl text-[10px] font-mono tracking-wider uppercase transition flex items-center justify-center gap-1"
                      >
                        <Download size={11} className="text-[#FF8A00]" /> Encrypted Admit Card e-Sign
                      </button>
                    </div>
                  ))}

                  {applications.length === 0 && (
                    <div className="text-center py-12 space-y-3.5">
                      <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-650">
                        <ClipboardList size={20} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-mono text-zinc-400">No Applications Handshaking</p>
                        <p className="text-[10px] text-zinc-550 max-w-xs mx-auto">Lock some eligible exam profiles and apply with credentials to test the pipelines.</p>
                      </div>
                    </div>
                  )}
                </div>

                {renderBottomNavigation()}
              </motion.div>
            )}

            {/* 11. NOTIFICATIONS (INBOX STYLE) */}
            {currentScreen === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full bg-[#0B0E14]"
              >
                {/* Header */}
                <div className="p-4 bg-zinc-950/80 border-b border-zinc-900/60 flex justify-between items-center sticky top-0 z-30 backdrop-blur-md">
                  <button 
                    onClick={() => setCurrentScreen('dashboard')} 
                    className="w-8 h-8 rounded-lg bg-zinc-905 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <h3 className="text-xs font-display font-extrabold text-white uppercase tracking-wider font-mono">Bulletins Inbox</h3>
                  <span className="w-8 h-8" />
                </div>

                {/* Notifications lists */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[380px] scrollbar-none pb-24">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationRead(notif.id)}
                      className={`p-3.5 rounded-2xl border transition text-left space-y-1.5 relative ${
                        notif.read 
                          ? 'bg-zinc-900/30 border-zinc-900 text-zinc-500 opacity-60' 
                          : 'bg-[#0E131F]/90 border-zinc-850 shadow-md'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2.5">
                        <div className="flex items-center gap-2">
                          {!notif.read && <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A00] flex-shrink-0 animate-pulse" />}
                          <h4 className={`text-[11px] font-display font-bold ${notif.read ? 'text-zinc-450' : 'text-white'}`}>{notif.title}</h4>
                        </div>
                        <span className="text-[8px] font-mono text-zinc-550 flex-shrink-0">{notif.timestamp}</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">{notif.body}</p>
                    </div>
                  ))}
                </div>

                {renderBottomNavigation()}
              </motion.div>
            )}

            {/* 12. APPLICANT REGISTRY PROFILE */}
            {currentScreen === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full bg-[#0B0E14]"
              >
                {/* Header */}
                <div className="p-4 bg-zinc-950/80 border-b border-zinc-900/60 sticky top-0 z-30 backdrop-blur-md">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-[#00C288] block uppercase">REGISTRY ACCESS</span>
                  <h3 className="text-sm font-display font-extrabold text-white">Candidate Registry</h3>
                </div>

                {/* Profile contents scroll area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[365px] scrollbar-none pb-24">
                  
                  {/* Glowing ID Card representation */}
                  <div className="bg-gradient-to-tr from-[#0F3DDE]/20 via-zinc-900 to-[#00C288]/5 p-4 rounded-2xl border border-[#00C288]/15 text-center relative overflow-hidden">
                    <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 text-[7px] font-mono bg-[#00C288]/10 text-[#00C288] px-2 py-0.5 rounded-full border border-[#00C288]/20">
                      <Lock size={8} /> DIGILOCKER PARTNER TRUSTED
                    </div>

                    <div className="w-16 h-16 rounded-full bg-zinc-950 border border-zinc-800 p-1 mx-auto mb-2.5 shadow-xl">
                      <div className="w-full h-full bg-gradient-to-tr from-[#0F3DDE] to-[#00C288] rounded-full flex items-center justify-center text-white font-black text-base">
                        VK
                      </div>
                    </div>

                    <h4 className="text-xs font-display font-bold text-white">{userProfile.fullName}</h4>
                    <p className="text-[9px] text-[#00C288] font-mono tracking-wider font-semibold mt-0.5">{userProfile.phone}</p>

                    <div className="mt-4 pt-3 border-t border-zinc-850/60 grid grid-cols-2 gap-2 text-left text-[9px] font-mono text-zinc-400">
                      <div>
                        <span>DOMICILE QUOTA</span>
                        <p className="font-extrabold text-white mt-0.5">{userProfile.state}</p>
                      </div>
                      <div>
                        <span>COMMUNITY STATUS</span>
                        <p className="font-extrabold text-white mt-0.5">{userProfile.category}</p>
                      </div>
                    </div>
                  </div>

                  {/* Vault Status Ring Map */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono font-bold text-zinc-500 tracking-wider block">IDENTITY VERIFICATION CREDENTIAL MAPS</span>
                    <div className="bg-zinc-900/60 border border-zinc-850 rounded-2xl divide-y divide-zinc-850 text-xs">
                      <div className="p-3 flex justify-between items-center text-[10.5px]">
                        <span className="text-zinc-500">Academic Standard:</span>
                        <span className="font-extrabold text-white">{userProfile.education} Degree</span>
                      </div>
                      <div className="p-3 flex justify-between items-center text-[10.5px]">
                        <span className="text-zinc-500">Graduation Year Code:</span>
                        <span className="font-extrabold text-[#00C288] font-mono">{userProfile.passingYear} Batch</span>
                      </div>
                      <div className="p-3 flex justify-between items-center text-[10.5px]">
                        <span className="text-zinc-500">Sandbox System ID:</span>
                        <span className="font-extrabold text-[#FF8A00] font-mono text-[9px]">U_MEMBER_922E0257</span>
                      </div>
                    </div>
                  </div>

                  {/* Reset app state */}
                  <button
                    onClick={() => {
                      setCurrentScreen('splash');
                      setOtpSent(false);
                      setEnteredOtp('');
                      setPhoneInput('');
                      setUserDocuments(INITIAL_DOCUMENTS);
                      setApplications(INITIAL_APPLICATIONS);
                      triggerAppAlert('System rebooted safely!', 'info');
                    }}
                    className="w-full py-2.5 bg-zinc-950 hover:bg-red-500/10 border border-red-500/15 text-red-500 font-mono text-[10px] tracking-wider uppercase font-extrabold rounded-xl transition"
                  >
                    Clear Session Credentials & Hard Reboot
                  </button>

                  <p className="text-[8px] text-zinc-600 text-center font-mono">
                    DigiLocker Applet ID: 922e0257-5696-41f1-b361-b33c64ad4f2e • v1.2
                  </p>
                </div>

                {renderBottomNavigation()}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Bottom physical swipe bar indicators */}
        <div className={`h-4.5 transition-colors duration-500 relative flex items-center justify-center pb-2.5 ${
          themeMode === 'dark' ? 'bg-[#0B0E14]' : 'bg-[#F5F6FA]'
        }`}>
          <div className="w-28 h-1 bg-zinc-800 rounded-full" />
        </div>

      </div>
    </div>
  );

  // Modular helper to render Floating Glass bottom Navigation overlays (CRED design vibe)
  function renderBottomNavigation() {
    return (
      <div className="absolute bottom-3 left-3 right-3 bg-zinc-950/85 border border-zinc-850/80 rounded-2xl py-2 px-3 flex justify-around items-center backdrop-blur-md shadow-2xl z-40">
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className={`flex flex-col items-center gap-1 transition ${
            currentScreen === 'dashboard' ? 'text-[#0F3DDE]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Home size={15} className={currentScreen === 'dashboard' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          <span className="text-[8px] font-sans font-extrabold tracking-tight uppercase">Home</span>
        </button>

        <button
          onClick={() => setCurrentScreen('job-listing')}
          className={`flex flex-col items-center gap-1 transition ${
            currentScreen === 'job-listing' || currentScreen === 'job-detail' ? 'text-[#0F3DDE]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Briefcase size={15} className={currentScreen === 'job-listing' || currentScreen === 'job-detail' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          <span className="text-[8px] font-sans font-extrabold tracking-tight uppercase">Jobs</span>
        </button>

        <button
          onClick={() => setCurrentScreen('document-vault')}
          className={`flex flex-col items-center gap-1 transition ${
            currentScreen === 'document-vault' ? 'text-[#0F3DDE]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Lock size={15} className={currentScreen === 'document-vault' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          <span className="text-[8px] font-sans font-extrabold tracking-tight uppercase">Vault</span>
        </button>

        <button
          onClick={() => setCurrentScreen('applications-tracker')}
          className={`flex flex-col items-center gap-1 transition ${
            currentScreen === 'applications-tracker' ? 'text-[#0F3DDE]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <ClipboardList size={15} className={currentScreen === 'applications-tracker' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          <span className="text-[8px] font-sans font-extrabold tracking-tight uppercase">Track</span>
        </button>

        <button
          onClick={() => setCurrentScreen('profile')}
          className={`flex flex-col items-center gap-1 transition ${
            currentScreen === 'profile' ? 'text-[#0F3DDE]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <User size={15} className={currentScreen === 'profile' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          <span className="text-[8px] font-sans font-extrabold tracking-tight uppercase">Profile</span>
        </button>
      </div>
    );
  }
}
