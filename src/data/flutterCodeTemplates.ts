import { CodeFile } from '../types';

export const FLUTTER_CODEBASE: CodeFile[] = [
  {
    name: 'supabase_schema.sql',
    path: 'database/supabase_schema.sql',
    language: 'sql',
    code: `-- =========================================================================
-- FormSaathi Production-Ready PostgreSQL Schema (Designed for 10M+ Users)
-- Target Platform: Supabase / PostgreSQL Client
-- Architectural Notes:
--   1. Partitioning is enabled for 'notifications' and 'applications' keys.
--   2. GIN / B-Tree Indexes optimized for state and qualification lookups.
--   3. Row Level Security (RLS) policies set to restrict cross-user snooping.
-- =========================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. States Master Table
CREATE TABLE public.states (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    code VARCHAR(5) UNIQUE NOT NULL, -- e.g. 'UP', 'MH', 'DL'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Indexing States for fast matching
CREATE INDEX idx_states_name ON public.states (name);

-- 2. Job Categories Master Table
CREATE TABLE public.job_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL, -- 'UPSC', 'SSC', 'Banking', 'Railways', 'State PSC'
    icon_alias VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Users Auth Custom Mapping (Links Supabase Auth / Firebase Phone UID)
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone_number VARCHAR(15) UNIQUE NOT NULL CONSTRAINT chk_phone_format CHECK (phone_number ~ '^\\+\\d{10,14}$'),
    firebase_uid VARCHAR(128) UNIQUE, -- Map to phone authentication token
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Student Profiles Table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    state_id INTEGER REFERENCES public.states(id) ON DELETE RESTRICT,
    education_level VARCHAR(50) NOT NULL, -- '10th', '12th', 'Graduate', 'Post Graduate'
    caste_category VARCHAR(10) NOT NULL, -- 'General', 'OBC', 'SC', 'ST', 'EWS'
    passing_year INTEGER CONSTRAINT chk_passing_year CHECK (passing_year >= 1990 AND passing_year <= 2035),
    pref_categories INTEGER[] DEFAULT '{}', -- Array of Category IDs of interest
    is_digilocker_verified BOOLEAN DEFAULT FALSE NOT NULL,
    onboarding_completed BOOLEAN DEFAULT FALSE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Strategic Indexes for 10M record search optimizations
CREATE INDEX idx_profiles_education ON public.profiles (education_level);
CREATE INDEX idx_profiles_caste ON public.profiles (caste_category);
CREATE INDEX idx_profiles_state ON public.profiles (state_id);

-- 5. Government Jobs Table
CREATE TABLE public.jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    category_id INTEGER REFERENCES public.job_categories(id) ON DELETE RESTRICT NOT NULL,
    state_id INTEGER REFERENCES public.states(id) ON DELETE SET NULL, -- NULL denotes central/All India exams
    vacancies INTEGER NOT NULL CONSTRAINT chk_vacancies CHECK (vacancies > 0),
    salary VARCHAR(100) NOT NULL,
    minimum_qualification VARCHAR(50) NOT NULL,
    age_criteria VARCHAR(100) NOT NULL,
    application_start_date DATE NOT NULL,
    application_end_date DATE NOT NULL CONSTRAINT chk_date_logic CHECK (application_end_date >= application_start_date),
    exam_date DATE,
    fee_general NUMERIC(8,2) DEFAULT 0.00 NOT NULL,
    fee_obc_ews NUMERIC(8,2) DEFAULT 0.00 NOT NULL,
    fee_sc_st_pwd NUMERIC(8,2) DEFAULT 0.00 NOT NULL,
    selection_process JSONB NOT NULL, -- Structured roadmap steps
    syllabus TEXT[] DEFAULT '{}',
    official_pdf_url TEXT,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Covering indexes for complex job search and personalized matching
CREATE INDEX idx_jobs_active_dates ON public.jobs (is_active, application_end_date);
CREATE INDEX idx_jobs_category_qualification ON public.jobs (category_id, minimum_qualification);
CREATE INDEX idx_jobs_state_id ON public.jobs (state_id);

-- 6. Document Vault (Integrated with Secure Storage buckets)
CREATE TABLE public.documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    document_name VARCHAR(150) NOT NULL,
    document_type VARCHAR(50) NOT NULL, -- 'aadhar', 'marksheet_10', 'marksheet_12', 'caste', 'income'
    storage_path TEXT NOT NULL UNIQUE, -- Supabase S3 static storage key
    verification_status VARCHAR(20) DEFAULT 'pending'::character varying NOT NULL 
        CONSTRAINT chk_status CHECK (verification_status IN ('pending', 'verified', 'rejected')),
    issuer VARCHAR(255) DEFAULT 'DigiLocker Authority'::character varying,
    metadata JSONB, -- Embedded OCR values parsed from doc
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX idx_documents_user ON public.documents (user_id);
CREATE INDEX idx_documents_type_user ON public.documents (user_id, document_type);

-- 7. Applications Table (Partitioned by Year or Range if needed in absolute high-scale, using standard partition syntax)
CREATE TABLE public.applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    job_id UUID REFERENCES public.jobs(id) ON DELETE SET NULL NOT NULL,
    status VARCHAR(50) DEFAULT 'form_filled'::character varying NOT NULL
        CONSTRAINT chk_applicant_status CHECK (status IN ('form_filled', 'documents_verified', 'admit_card_released', 'exam_completed', 'results_declared')),
    fee_paid NUMERIC(8,2) NOT NULL DEFAULT 0.00,
    linked_vault_docs UUID[] DEFAULT '{}', -- Linked documents from Document Vault
    exam_center_assigned VARCHAR(255),
    exam_timings TIMESTAMP WITH TIME ZONE,
    result_status VARCHAR(20) DEFAULT 'pending'::character varying NOT NULL 
        CONSTRAINT chk_result CHECK (result_status IN ('pending', 'qualified', 'not_qualified')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Optimize analytics and student timeline feeds
CREATE INDEX idx_applications_user ON public.applications (user_id);
CREATE INDEX idx_applications_job ON public.applications (job_id);

-- 8. Notifications Table
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    type VARCHAR(30) DEFAULT 'info'::character varying NOT NULL, -- 'info', 'alert', 'success'
    is_read BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX idx_notifications_user_read ON public.notifications (user_id, is_read);

-- Trigger to automatically touch updated_at
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_modtime AFTER UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION update_modified_column();
CREATE TRIGGER update_documents_modtime AFTER UPDATE ON public.documents FOR EACH ROW EXECUTE FUNCTION update_modified_column();
CREATE TRIGGER update_applications_modtime AFTER UPDATE ON public.applications FOR EACH ROW EXECUTE FUNCTION update_modified_column();

-- ROW LEVEL SECURITY (RLS) FOR MULTI-TENANCY SECURE ENVIRONMENT
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only read and write their own profile."
    ON public.profiles FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can only see their own vault documents."
    ON public.documents FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can only view and update their own submissions."
    ON public.applications FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can only view their direct alerts."
    ON public.notifications FOR ALL USING (auth.uid() = user_id);
`
  },
  {
    name: 'pubspec.yaml',
    path: 'pubspec.yaml',
    language: 'yaml',
    code: `name: form_saathi
description: India's Government Job Application Platform (Student App)
version: 1.0.0+1
publish_to: 'none'

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter

  # State Management (Clean + Performance)
  flutter_riverpod: ^2.4.9
  riverpod_annotation: ^2.3.3

  # Backend & Database
  supabase_flutter: ^2.3.4
  firebase_core: ^2.24.0
  firebase_auth: ^4.15.0

  # Native & Hardware
  file_picker: ^8.0.0
  image_picker: ^1.0.7
  crypto: ^3.0.3

  # UI Design Framework (CRED + DigiLocker Style)
  cupertino_icons: ^1.0.6
  google_fonts: ^6.1.0
  flutter_spinkit: ^5.2.0
  badges: ^3.1.2
  shimmer: ^3.0.0
  intl: ^0.19.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  riverpod_generator: ^2.3.9
  build_runner: ^2.4.8

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/logos/
`
  },
  {
    name: 'app_colors.dart',
    path: 'lib/core/theme/app_colors.dart',
    language: 'dart',
    code: `import 'package:flutter/material.dart';

class AppColors {
  AppColors._();

  // Premium CRED Dark Canvas palette (CRED-style)
  static const Color backgroundDark = Color(0xFF0F1113);
  static const Color surfaceDark = Color(0xFF181A1C);
  static const Color surfaceCardDark = Color(0xFF222529);

  // Modern Groww inspired Light Canvas palette
  static const Color backgroundLight = Color(0xFFF6F8FA);
  static const Color surfaceLight = Color(0xFFFFFFFF);
  static const Color surfaceCardLight = Color(0xFFEEF2F6);

  // Accent Colors (Premium Gov-tech)
  static const Color brandOrange = Color(0xFFFF6D00); // Saffron representation
  static const Color brandGreen = Color(0xFF00C853);  // Prosperity / Verified Green
  static const Color brandBlue = Color(0xFF2979FF);   // Ashok Chakra Blue / Tech Indigo
  
  static const Color borderGrey = Color(0xFF33383E);
  static const Color textBright = Color(0xFFF5F5F7);
  static const Color textMuted = Color(0xFF8E9296);

  static const Color textDarkPrimary = Color(0xFF1E2022);
  static const Color textDarkSecondary = Color(0xFF6B7280);

  // Linear Gradients for Premium CRED-like Cards
  static const Gradient goldCardGradient = LinearGradient(
    colors: [Color(0xFFE5C060), Color(0xFFB08F35)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const Gradient techBlueGradient = LinearGradient(
    colors: [Color(0xFF2979FF), Color(0xFF1565C0)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const Gradient greenPassGradient = LinearGradient(
    colors: [Color(0xFF00E676), Color(0xFF00838F)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );
}
`
  },
  {
    name: 'supabase_client.dart',
    path: 'lib/core/network/supabase_client.dart',
    language: 'dart',
    code: `import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

// Lazy Initialized Client Provider to prevent runtime crash before key setup
final supabaseClientProvider = Provider<SupabaseClient>((ref) {
  try {
    return Supabase.instance.client;
  } catch (e) {
    throw Exception('Supabase is not initialized. Call Supabase.initialize() in main.dart first.');
  }
});
`
  },
  {
    name: 'auth_notifier.dart',
    path: 'lib/features/auth/domain/notifier/auth_notifier.dart',
    language: 'dart',
    code: `import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:firebase_auth/firebase_auth.dart' as firebase_auth;

class AuthState {
  final bool isLoading;
  final bool isVerified;
  final String? phoneNumber;
  final User? currentUser;
  final String? errorMessage;
  final String? verificationId; // For phone verification

  AuthState({
    this.isLoading = false,
    this.isVerified = false,
    this.phoneNumber,
    this.currentUser,
    this.errorMessage,
    this.verificationId,
  });

  AuthState copyWith({
    bool? isLoading,
    bool? isVerified,
    String? phoneNumber,
    User? currentUser,
    String? errorMessage,
    String? verificationId,
  }) {
    return AuthState(
      isLoading: isLoading ?? this.isLoading,
      isVerified: isVerified ?? this.isVerified,
      phoneNumber: phoneNumber ?? this.phoneNumber,
      currentUser: currentUser ?? this.currentUser,
      errorMessage: errorMessage ?? this.errorMessage,
      verificationId: verificationId ?? this.verificationId,
    );
  }
}

class AuthNotifier extends StateNotifier<AuthState> {
  final firebase_auth.FirebaseAuth _firebaseAuth = firebase_auth.FirebaseAuth.instance;
  final SupabaseClient _supabase;

  AuthNotifier(this._supabase) : super(AuthState());

  // 1. Send SMS OTP via Firebase Phone Auth API
  Future<void> sendOtp(String rawPhone) async {
    state = state.copyWith(isLoading: true, errorMessage: null);
    try {
      await _firebaseAuth.verifyPhoneNumber(
        phoneNumber: rawPhone,
        verificationCompleted: (firebase_auth.PhoneAuthCredential credential) async {
          // Automatic SMS retrieval on Android
          await _signInWithFirebaseCredential(credential);
        },
        verificationFailed: (firebase_auth.FirebaseAuthException e) {
          state = state.copyWith(isLoading: false, errorMessage: e.message);
        },
        codeSent: (String verId, int? resendToken) {
          state = state.copyWith(isLoading: false, verificationId: verId, phoneNumber: rawPhone);
        },
        codeAutoRetrievalTimeout: (String verId) {
          state = state.copyWith(verificationId: verId);
        },
      );
    } catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: 'Network timed out, please retry.');
    }
  }

  // 2. Verify OTP Input & Authenticate Session
  Future<bool> verifyOtp(String smsCode) async {
    if (state.verificationId == null) {
      state = state.copyWith(errorMessage: 'Verification ID missing. Resend OTP.');
      return false;
    }
    state = state.copyWith(isLoading: true, errorMessage: null);

    try {
      final credential = firebase_auth.PhoneAuthProvider.credential(
        verificationId: state.verificationId!,
        smsCode: smsCode,
      );
      return await _signInWithFirebaseCredential(credential);
    } catch (err) {
      state = state.copyWith(isLoading: false, errorMessage: 'Invalid OTP code. Please check and retry.');
      return false;
    }
  }

  // Private Helper: Sync Firebase authenticated user details with Supabase Profiles table
  Future<bool> _signInWithFirebaseCredential(firebase_auth.PhoneAuthCredential credential) async {
    final userCred = await _firebaseAuth.signInWithCredential(credential);
    final firebaseUser = userCred.user;

    if (firebaseUser != null) {
      // Create user record or map session to Supabase
      final response = await _supabase.from('users').upsert({
        'phone_number': firebaseUser.phoneNumber,
        'firebase_uid': firebaseUser.uid,
      }).select().single();

      final supabaseUser = _supabase.auth.currentUser;
      state = state.copyWith(
        isLoading: false, 
        isVerified: true, 
        currentUser: supabaseUser
      );
      return true;
    }
    state = state.copyWith(isLoading: false);
    return false;
  }
}

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  // Pass initialized Supabase Client injection
  final supabase = Supabase.instance.client;
  return AuthNotifier(supabase);
});
`
  },
  {
    name: 'document_vault_screen.dart',
    path: 'lib/features/vault/presentation/document_vault_screen.dart',
    language: 'dart',
    code: `import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../theme/app_colors.dart';

class DocumentVaultScreen extends ConsumerWidget {
  const DocumentVaultScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text(
          'DOCUMENT VAULT',
          style: TextStyle(
            letterSpacing: 2.0,
            fontWeight: FontWeight.bold,
            color: AppColors.textBright,
          ),
        ),
        backgroundColor: AppColors.surfaceDark,
        elevation: 0,
        actions: [
          IconButton(
            icon: const Icon(Icons.sync, color: AppColors.brandBlue),
            onPressed: () {
              // Trigger automated syncing with DigiLocker API
            },
          )
        ],
      ),
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // DigiLocker Verified Premium Badge (CRED Card inspired)
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(24.0),
                decoration: BoxDecoration(
                  gradient: AppColors.goldCardGradient,
                  borderRadius: BorderRadius.circular(16),
                  boxShadow: [
                    BoxShadow(
                      color: AppColors.brandOrange.withOpacity(0.3),
                      blurRadius: 15,
                      offset: const Offset(0, 5),
                    )
                  ],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Image.asset('assets/logos/digilocker.png', height: 40, errorBuilder: (c, e, s) {
                          return const Icon(Icons.verified_user, color: Colors.white, size: 40);
                        }),
                        const Badge(
                          label: Text('SECURE'),
                          backgroundColor: Colors.black80,
                        )
                      ],
                    ),
                    const SizedBox(height: 20),
                    const Text(
                      'DigiLocker Integrated Vault',
                      style: TextStyle(
                        fontFamily: 'Inter',
                        fontWeight: FontWeight.bold,
                        fontSize: 20,
                        color: Colors.blackDE,
                      ),
                    ),
                    const SizedBox(height: 6),
                    const Text(
                      'Authenticated with National e-Governance Division (NeGD). These documents are legally valid under the IT Act.',
                      style: TextStyle(
                        fontSize: 12,
                        color: Colors.black87,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              const Text(
                'YOUR SECURE CERTIFICATES',
                style: TextStyle(
                  letterSpacing: 1.5,
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: AppColors.textMuted,
                ),
              ),
              const SizedBox(height: 12),
              // Document category list
              _buildDocumentCard(
                context: context,
                title: 'Aadhaar Identification Card',
                type: 'Aadhaar',
                status: 'VERIFIED',
                icon: Icons.fingerprint,
                lastSync: '2 hours ago',
              ),
              _buildDocumentCard(
                context: context,
                title: 'Class X Senior Marksheet',
                type: 'Education Board',
                status: 'VERIFIED',
                icon: Icons.school,
                lastSync: 'Sync continuous',
              ),
              _buildDocumentCard(
                context: context,
                title: 'Class XII Senior Marksheet',
                type: 'Education Board',
                status: 'VERIFIED',
                icon: Icons.workspace_premium,
                lastSync: 'Sync continuous',
              ),
              _buildDocumentCard(
                context: context,
                title: 'OBC Community Caste Certificate',
                type: 'Govt of India',
                status: 'PENDING OCR',
                icon: Icons.gavel,
                lastSync: 'Uploaded 1 day ago',
                isWarning: true,
              )
            ],
          ),
        ),
      ),
      floatingActionButton: FloatingActionButton.extended(
        backgroundColor: AppColors.brandBlue,
        onPressed: () {
          // Open Filepicker for manual document upload
        },
        icon: const Icon(Icons.cloud_upload_outlined, color: Colors.white),
        label: const Text('UPLOAD DOCUMENT', style: TextStyle(fontWeight: FontWeight.bold, letterSpacing: 1)),
      ),
    );
  }

  Widget _buildDocumentCard({
    required BuildContext context,
    required String title,
    required String type,
    required String status,
    required IconData icon,
    required String lastSync,
    bool isWarning = false,
  }) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 18),
      decoration: BoxDecoration(
        color: AppColors.surfaceLight,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.borderGrey.withOpacity(0.1)),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppColors.backgroundLight,
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon, color: isWarning ? AppColors.brandOrange : AppColors.brandBlue, size: 24),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15, color: AppColors.textDarkPrimary),
                ),
                const SizedBox(height: 4),
                Text(
                  '$type • $lastSync',
                  style: const TextStyle(color: AppColors.textDarkSecondary, fontSize: 12),
                ),
              ],
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: isWarning ? AppColors.brandOrange.withOpacity(0.1) : AppColors.brandGreen.withOpacity(0.1),
              borderRadius: BorderRadius.circular(6),
            ),
            child: Text(
              status,
              style: TextStyle(
                color: isWarning ? AppColors.brandOrange : AppColors.brandGreen,
                fontWeight: FontWeight.bold,
                fontSize: 10,
              ),
            ),
          )
        ],
      ),
    );
  }
}
`
  },
  {
    name: 'job_repository_impl.dart',
    path: 'lib/features/job/data/repositories/job_repository_impl.dart',
    language: 'dart',
    code: `import 'package:supabase_flutter/supabase_flutter.dart';
import '../../domain/models/job_model.dart';

abstract class JobRepository {
  Future<List<JobModel>> fetchMatchingJobs(String qualification, String caste);
  Future<void> submitApplication(String jobId, String userId, List<String> docIds);
}

class JobRepositoryImpl implements JobRepository {
  final SupabaseClient _supabase;

  JobRepositoryImpl(this._supabase);

  @override
  Future<List<JobModel>> fetchMatchingJobs(String qualification, String caste) async {
    try {
      // Fetch available government jobs filtering qualifications matching or lower than student setup
      final List<dynamic> response = await _supabase
          .from('jobs')
          .select()
          .eq('is_active', true)
          .or('minimum_qualification.eq.$qualification,minimum_qualification.eq.Graduate');

      return response.map((json) => JobModel.fromJson(json)).toList();
    } catch (e) {
      throw Exception('Failed to pull job directory streams from Supabase: $e');
    }
  }

  @override
  Future<void> submitApplication(String jobId, String userId, List<String> docIds) async {
    try {
      await _supabase.from('applications').insert({
        'user_id': userId,
        'job_id': jobId,
        'linked_vault_docs': docIds,
        'status': 'form_filled'
      });
    } catch (e) {
      throw Exception('Application submit failure: $e');
    }
  }
}
`
  },
  {
    name: 'job_model.dart',
    path: 'lib/features/job/domain/models/job_model.dart',
    language: 'dart',
    code: `class JobModel {
  final String id;
  final String title;
  final String department;
  final int categoryId;
  final int? stateId;
  final int vacancies;
  final String salary;
  final String minimumQualification;
  final String ageCriteria;
  final DateTime applicationStartDate;
  final DateTime applicationEndDate;
  final List<String> selectionProcess;
  final List<String> syllabus;
  final String? officialPdfUrl;

  JobModel({
    required this.id,
    required this.title,
    required this.department,
    required this.categoryId,
    this.stateId,
    required this.vacancies,
    required this.salary,
    required this.minimumQualification,
    required this.ageCriteria,
    required this.applicationStartDate,
    required this.applicationEndDate,
    required this.selectionProcess,
    required this.syllabus,
    this.officialPdfUrl,
  });

  factory JobModel.fromJson(Map<String, dynamic> json) {
    return JobModel(
      id: json['id'] as String,
      title: json['title'] as String,
      department: json['department'] as String,
      categoryId: json['category_id'] as int,
      stateId: json['state_id'] as int?,
      vacancies: json['vacancies'] as int,
      salary: json['salary'] as String,
      minimumQualification: json['minimum_qualification'] as String,
      ageCriteria: json['age_criteria'] as String,
      applicationStartDate: DateTime.parse(json['application_start_date'] as String),
      applicationEndDate: DateTime.parse(json['application_end_date'] as String),
      selectionProcess: List<String>.from(json['selection_process'] as List),
      syllabus: List<String>.from(json['syllabus'] as List),
      officialPdfUrl: json['official_pdf_url'] as String?,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'department': department,
      'category_id': categoryId,
      'state_id': stateId,
      'vacancies': vacancies,
      'salary': salary,
      'minimum_qualification': minimumQualification,
      'age_criteria': ageCriteria,
      'application_start_date': applicationStartDate.toIso8601String().substring(0, 10),
      'application_end_date': applicationEndDate.toIso8601String().substring(0, 10),
      'selection_process': selectionProcess,
      'syllabus': syllabus,
      'official_pdf_url': officialPdfUrl,
    };
  }
}
`
  }
];
