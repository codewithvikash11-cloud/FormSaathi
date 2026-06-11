export interface Job {
  id: string;
  title: string;
  department: string;
  category: string; // e.g. "UPSC", "SSC", "Banking", "Railways", "State PSC"
  state: string; // e.g. "All India", "Uttar Pradesh", "Maharashtra"
  vacancies: number;
  salary: string;
  qualification: string; // e.g. "Graduate", "12th Pass", "Post Graduate"
  ageLimit: string;
  startDate: string;
  endDate: string;
  examDate: string;
  applicationFee: {
    general: number;
    obc_ews: number;
    sc_st_pwd: number;
  };
  selectionProcess: string[];
  syllabus: string[];
  officialNotificationUrl: string;
  description: string;
}

export interface UserProfile {
  fullName: string;
  phone: string;
  state: string;
  category: 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';
  education: '10th' | '12th' | 'Graduate' | 'Post Graduate';
  passingYear: string;
  skills: string[];
  preferredCategories: string[];
  verifiedWithDigiLocker: boolean;
}

export interface UserDocument {
  id: string;
  name: string;
  type: 'aadhar' | 'marksheet_10' | 'marksheet_12' | 'caste' | 'income' | 'other';
  fileName: string;
  issueDate: string;
  issuer: string;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  fileSize: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  department: string;
  appliedDate: string;
  status: 'form_filled' | 'documents_verified' | 'admit_card_released' | 'exam_completed' | 'results_declared';
  applicationFeePaid: number;
  submittedDocuments: string[];
  admitCardUrl?: string;
  examCenter?: string;
  examDateTime?: string;
  results?: {
    status: 'qualified' | 'not_qualified' | 'pending';
    score?: string;
    cutoff?: string;
  };
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  type: 'info' | 'alert' | 'success';
  read: boolean;
}

export interface CodeFile {
  name: string;
  path: string;
  language: string;
  code: string;
}
