import React, { useState } from 'react';
import { Database, Table, Key, Search, FileCode, Check, Copy } from 'lucide-react';
import { FLUTTER_CODEBASE } from '../data/flutterCodeTemplates';

interface TableMetaData {
  name: string;
  description: string;
  columns: { name: string; type: string; constraints?: string; desc: string }[];
  indexes: string[];
}

const SCHEMAS: TableMetaData[] = [
  {
    name: 'states',
    description: 'Stores master record of all Indian States and Union Territories.',
    columns: [
      { name: 'id', type: 'SERIAL (PK)', desc: 'Unique auto-incrementing ID' },
      { name: 'name', type: 'VARCHAR(100) UNIQUE', constraints: 'NOT NULL', desc: 'Full name of state (e.g. Maharashtra, Goa)' },
      { name: 'code', type: 'VARCHAR(5) UNIQUE', constraints: 'NOT NULL', desc: 'Shorthand alphabet code (e.g. MH, GA)' },
      { name: 'created_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Auditing record creation time' }
    ],
    indexes: ['idx_states_name (B-Tree) on column (name)']
  },
  {
    name: 'job_categories',
    description: 'Syllabus and authority classification list (UPSC, SSC, Banking, Railways, State PSC).',
    columns: [
      { name: 'id', type: 'SERIAL (PK)', desc: 'Unique auto-incrementing category ID' },
      { name: 'name', type: 'VARCHAR(100) UNIQUE', constraints: 'NOT NULL', desc: 'Category label (e.g. Railways, UPSC)' },
      { name: 'icon_alias', type: 'VARCHAR(50)', constraints: 'NOT NULL', desc: 'Material design icon alias used in Flutter UI' },
      { name: 'created_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Creation auditor' }
    ],
    indexes: []
  },
  {
    name: 'users',
    description: 'Core credentials. Maps Supabase authentication tokens and Firebase Mobile Phone OTP UIDs.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Primary ID utilized across foreign relations' },
      { name: 'phone_number', type: 'VARCHAR(15) UNIQUE', constraints: 'NOT NULL, CHECK (phone_number ~ \'^\\+\\d{10,14}$\')', desc: 'Valid international standard E.164 phone formats' },
      { name: 'firebase_uid', type: 'VARCHAR(128) UNIQUE', desc: 'Matching unique key populated by Firebase Authentication SDK' },
      { name: 'created_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Registration epoch' },
      { name: 'updated_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'User telemetry modification track' }
    ],
    indexes: []
  },
  {
    name: 'profiles',
    description: 'Extended demographic & educational student profile mapping. Used for smart job match algorithms.',
    columns: [
      { name: 'id', type: 'UUID (PK, FK)', constraints: 'REFERENCES public.users(id) ON DELETE CASCADE', desc: 'Matches the parent authentication uuid' },
      { name: 'full_name', type: 'VARCHAR(255)', constraints: 'NOT NULL', desc: 'Student Legal Name (printed on Admit Cards)' },
      { name: 'state_id', type: 'INTEGER (FK)', constraints: 'REFERENCES public.states(id) ON DELETE RESTRICT', desc: 'Primary domicile state of origin' },
      { name: 'education_level', type: 'VARCHAR(50)', constraints: 'NOT NULL', desc: 'E.g. Graduate, 12th Pass, 10th Pass' },
      { name: 'caste_category', type: 'VARCHAR(10)', constraints: 'NOT NULL', desc: 'General, OBC, SC, ST, EWS (calculates relaxation and fees)' },
      { name: 'passing_year', type: 'INTEGER', constraints: 'CHECK >= 1990 AND <= 2035', desc: 'Secondary or Higher Secondary passing year' },
      { name: 'pref_categories', type: 'INTEGER[]', constraints: 'DEFAULT \'{}\'', desc: 'Target exam categories array for dashboard prioritization' },
      { name: 'is_digilocker_verified', type: 'BOOLEAN', constraints: 'DEFAULT FALSE NOT NULL', desc: 'True if e-verified via Government NeGD' },
      { name: 'onboarding_completed', type: 'BOOLEAN', constraints: 'DEFAULT FALSE NOT NULL', desc: 'Locks or exposes setup screens' },
      { name: 'updated_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Modification auditor' }
    ],
    indexes: [
      'idx_profiles_education (B-Tree) on column (education_level)',
      'idx_profiles_caste (B-Tree) on column (caste_category)',
      'idx_profiles_state (B-Tree) on column (state_id)'
    ]
  },
  {
    name: 'jobs',
    description: 'Centralised repository of live Government Job vacancies and syllabus lists.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Primary Key' },
      { name: 'title', type: 'VARCHAR(255)', constraints: 'NOT NULL', desc: 'Official examination title Name' },
      { name: 'department', type: 'VARCHAR(255)', constraints: 'NOT NULL', desc: 'Conducting Ministry/Authority name' },
      { name: 'category_id', type: 'INTEGER (FK)', constraints: 'REFERENCES public.job_categories(id)', desc: 'Links Category (e.g. UPSC, SSC)' },
      { name: 'state_id', type: 'INTEGER (FK)', constraints: 'REFERENCES public.states(id) ON DELETE SET NULL', desc: 'Target state constraint. NULL represents centralized exams' },
      { name: 'vacancies', type: 'INTEGER', constraints: 'CHECK > 0', desc: 'Physical open seats available to contest' },
      { name: 'salary', type: 'VARCHAR(100)', constraints: 'NOT NULL', desc: 'Basic scale pay classification grade' },
      { name: 'minimum_qualification', type: 'VARCHAR(50)', constraints: 'NOT NULL', desc: 'Mandatory benchmark qualification' },
      { name: 'age_criteria', type: 'VARCHAR(100)', constraints: 'NOT NULL', desc: 'Permissible boundaries' },
      { name: 'application_start_date', type: 'DATE', constraints: 'NOT NULL', desc: 'Form submission start portal' },
      { name: 'application_end_date', type: 'DATE', constraints: 'NOT NULL, CHECK >= start_date', desc: 'Absolute closure date' },
      { name: 'exam_date', type: 'DATE', desc: 'Proposed tentative test dates' },
      { name: 'fee_general', type: 'NUMERIC(8,2)', constraints: 'DEFAULT 0.00', desc: 'Application fee General quota' },
      { name: 'fee_obc_ews', type: 'NUMERIC(8,2)', constraints: 'DEFAULT 0.00', desc: 'Application fee OBC/EWS quota' },
      { name: 'fee_sc_st_pwd', type: 'NUMERIC(8,2)', constraints: 'DEFAULT 0.00', desc: 'Application fee SC/ST/Disabled quota' },
      { name: 'selection_process', type: 'JSONB', constraints: 'NOT NULL', desc: 'Milestone list: prelims, mains, etc.' },
      { name: 'syllabus', type: 'TEXT[]', constraints: 'DEFAULT \'{}\'', desc: 'Specific topics list' },
      { name: 'official_pdf_url', type: 'TEXT', desc: 'External link to Gazette' }
    ],
    indexes: [
      'idx_jobs_active_dates (B-Tree) on columns (is_active, application_end_date)',
      'idx_jobs_category_qualification (B-Tree) on columns (category_id, minimum_qualification)',
      'idx_jobs_state_id (B-Tree) on column (state_id)'
    ]
  },
  {
    name: 'documents',
    description: 'Document Vault items representing digital documents. Synchronized via DigiLocker OCR parameters.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Primary ID' },
      { name: 'user_id', type: 'UUID (FK)', constraints: 'REFERENCES public.users(id) ON DELETE CASCADE', desc: 'Owner profile reference' },
      { name: 'document_name', type: 'VARCHAR(150)', constraints: 'NOT NULL', desc: 'E.g. Class XII Passing Certificate' },
      { name: 'document_type', type: 'VARCHAR(50)', constraints: 'NOT NULL', desc: 'aadhar, marksheet_10, caste, income, etc.' },
      { name: 'storage_path', type: 'TEXT UNIQUE', constraints: 'NOT NULL', desc: 'Secure Object Storage bucket pointer keys' },
      { name: 'verification_status', type: 'VARCHAR(20)', constraints: 'DEFAULT \'pending\', CHECK IN (\'pending\', \'verified\', \'rejected\')', desc: 'Current standing of DigiLocker credentials' },
      { name: 'issuer', type: 'VARCHAR(255)', constraints: 'DEFAULT \'DigiLocker Authority\'', desc: 'Credential sign-off authority' },
      { name: 'metadata', type: 'JSONB', desc: 'Extracted variables from OCR scanner for fast-field filling' }
    ],
    indexes: [
      'idx_documents_user (B-Tree) on column (user_id)',
      'idx_documents_type_user (B-Tree) on columns (user_id, document_type)'
    ]
  },
  {
    name: 'applications',
    description: 'Live application dashboard connecting students with government recruitment targets.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Unique registration code' },
      { name: 'user_id', type: 'UUID (FK)', constraints: 'REFERENCES public.users(id) ON DELETE CASCADE', desc: 'Applicant verification reference' },
      { name: 'job_id', type: 'UUID (FK)', constraints: 'REFERENCES public.jobs(id) ON DELETE SET NULL', desc: 'Job reference applied for' },
      { name: 'status', type: 'VARCHAR(50)', constraints: 'DEFAULT \'form_filled\', CHECK matches statuses', desc: 'Current level: form_filled, doc_verified, admit_issued, exam_completed, etc.' },
      { name: 'fee_paid', type: 'NUMERIC(8,2)', constraints: 'DEFAULT 0.00', desc: 'Real transaction value' },
      { name: 'linked_vault_docs', type: 'UUID[]', constraints: 'DEFAULT \'{}\'', desc: 'Snapshot collection of documents submitted at filing time' },
      { name: 'exam_center_assigned', type: 'VARCHAR(255)', desc: 'Allocated physical test centers' },
      { name: 'exam_timings', type: 'TIMESTAMP WITH TZ', desc: 'Designated time slots' },
      { name: 'result_status', type: 'VARCHAR(20)', constraints: 'DEFAULT \'pending\', CHECK IN (\'pending\', \'qualified\', \'not_qualified\')', desc: 'Result scorecard marker' }
    ],
    indexes: [
      'idx_applications_user (B-Tree) on column (user_id)',
      'idx_applications_job (B-Tree) on column (job_id)'
    ]
  },
  {
    name: 'notifications',
    description: 'Saffron real-time alerts database tracking application progress and dates.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Alert identification ID' },
      { name: 'user_id', type: 'UUID (FK)', constraints: 'REFERENCES public.users(id) ON DELETE CASCADE', desc: 'Target student' },
      { name: 'title', type: 'VARCHAR(255)', constraints: 'NOT NULL', desc: 'Subject header' },
      { name: 'body', type: 'TEXT', constraints: 'NOT NULL', desc: 'Message content' },
      { name: 'type', type: 'VARCHAR(30)', constraints: 'DEFAULT \'info\'', desc: 'E.g. alert, success, info' },
      { name: 'is_read', type: 'BOOLEAN', constraints: 'DEFAULT FALSE NOT NULL', desc: 'Status of unread marker' }
    ],
    indexes: [
      'idx_notifications_user_read (B-Tree) on columns (user_id, is_read)'
    ]
  },
  {
    name: 'cyber_cafes',
    description: 'Master record of authorized, physical Cyber Cafes participating in the FormSaathi partner network.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Unique identification code' },
      { name: 'owner_name', type: 'VARCHAR(255)', constraints: 'NOT NULL', desc: 'Full legal name of cafe operator (matched with PAN/Aadhaar)' },
      { name: 'shop_name', type: 'VARCHAR(255)', constraints: 'NOT NULL', desc: 'Commercial name of physical location' },
      { name: 'phone_number', type: 'VARCHAR(15) UNIQUE', constraints: 'NOT NULL', desc: 'E.164 verified phone number' },
      { name: 'state_id', type: 'INTEGER (FK)', constraints: 'NOT NULL, REFERENCES public.states(id)', desc: 'State of physical operation' },
      { name: 'gps_coordinates', type: 'POINT', constraints: 'NOT NULL', desc: 'Physical geofenced longitude & latitude markers' },
      { name: 'wallet_balance', type: 'NUMERIC(12,2)', constraints: 'DEFAULT 0.00 NOT NULL', desc: 'Active escrow balance held for instant form fees payments' },
      { name: 'kyc_status', type: 'VARCHAR(30)', constraints: 'DEFAULT \'pending\', CHECK IN (\'pending\', \'docs_uploaded\', \'verified\', \'blacklisted\')', desc: 'Legal verification state' },
      { name: 'created_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Onboarding date' }
    ],
    indexes: [
      'idx_cafes_state_kyc (B-Tree) on columns (state_id, kyc_status)',
      'idx_cafes_wallet (B-Tree) on column (wallet_balance)'
    ]
  },
  {
    name: 'partner_verifications',
    description: 'Verification audits conducted by regional supervisors to validate cafe physical existence and trust standard.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Audit ID' },
      { name: 'cafe_id', type: 'UUID (FK)', constraints: 'REFERENCES public.cyber_cafes(id) ON DELETE CASCADE', desc: 'Target cafe reference' },
      { name: 'verifier_id', type: 'UUID', constraints: 'NOT NULL', desc: 'Admin/Supervisor ID who conducted biometric or physical visit check' },
      { name: 'verification_type', type: 'VARCHAR(30)', constraints: 'NOT NULL', desc: 'E.g. biometric, physical_visit, video_kyc' },
      { name: 'photo_proof_url', type: 'TEXT', constraints: 'NOT NULL', desc: 'S3 Link to geo-tagged verification photograph' },
      { name: 'status', type: 'VARCHAR(20)', constraints: 'NOT NULL', desc: 'APPROVED or REJECTED audit standing' },
      { name: 'remarks', type: 'TEXT', desc: 'Field-checking notes and details' },
      { name: 'verified_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Timestamp of verify action' }
    ],
    indexes: [
      'idx_verifications_cafe (B-Tree) on column (cafe_id)'
    ]
  },
  {
    name: 'form_assignments',
    description: 'Bilateral agreement mapping: Students delegating form-filling tasks to certified Cyber Cafe agents.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Assignment tracking ID' },
      { name: 'student_id', type: 'UUID (FK)', constraints: 'REFERENCES public.users(id) ON DELETE CASCADE', desc: 'Student user reference' },
      { name: 'cafe_id', type: 'UUID (FK)', constraints: 'REFERENCES public.cyber_cafes(id) ON DELETE SET NULL', desc: 'Assigned cyber cafe agent' },
      { name: 'job_id', type: 'UUID (FK)', constraints: 'REFERENCES public.jobs(id)', desc: 'Selected exam application' },
      { name: 'status', type: 'VARCHAR(50)', constraints: 'DEFAULT \'assigned\', CHECK IN (\'assigned\', \'docs_shared\', \'draft_ready\', \'revised\', \'submitted\', ' +
        '\'cancelled\')', desc: 'Lifecycle tracing state machine: student review is vital before submission' },
      { name: 'student_esign_token', type: 'VARCHAR(256)', desc: 'HMAC secure e-Sign hash verifying student signed the draft forms' },
      { name: 'commission_payable', type: 'NUMERIC(6,2)', constraints: 'NOT NULL', desc: 'Designated cafe commission rate for filing this form' },
      { name: 'draft_preview_url', type: 'TEXT', desc: 'S3 Link to PDF copy of draft application compiled by agent for student verification' },
      { name: 'assigned_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Assignment initiation epoch' },
      { name: 'completed_at', type: 'TIMESTAMP WITH TZ', desc: 'Time of official submission' }
    ],
    indexes: [
      'idx_assignments_student_cafe (B-Tree) on columns (student_id, cafe_id)',
      'idx_assignments_status (B-Tree) on column (status)'
    ]
  },
  {
    name: 'commissions',
    description: 'Double-entry matching Ledger detailing payments and commission tracks for cafes.',
    columns: [
      { name: 'id', type: 'UUID (PK)', constraints: 'DEFAULT gen_random_uuid()', desc: 'Commission entry transaction ID' },
      { name: 'assignment_id', type: 'UUID (FK)', constraints: 'REFERENCES public.form_assignments(id) ON DELETE RESTRICT', desc: 'Mapping assignment reference' },
      { name: 'cafe_id', type: 'UUID (FK)', constraints: 'REFERENCES public.cyber_cafes(id)', desc: 'Credited partner entity' },
      { name: 'amount_earned', type: 'NUMERIC(8,2)', constraints: 'NOT NULL', desc: 'Base commission value earned (INR)' },
      { name: 'system_cut', type: 'NUMERIC(8,2)', constraints: 'NOT NULL', desc: 'Platform charge retained by FormSaathi' },
      { name: 'transaction_ref', type: 'VARCHAR(255) UNIQUE', constraints: 'NOT NULL', desc: 'Escrow payment tracing reference from banking partner' },
      { name: 'status', type: 'VARCHAR(30)', constraints: 'DEFAULT \'escrowed\', CHECK IN (\'escrowed\', \'disbursed\', \'stopped_dispute\')', desc: 'Financial standing' },
      { name: 'created_at', type: 'TIMESTAMP WITH TZ', constraints: 'DEFAULT timezone(\'utc\', now())', desc: 'Earning timestamp' }
    ],
    indexes: [
      'idx_commissions_cafe_status (B-Tree) on columns (cafe_id, status)'
    ]
  }
];

export function DbSchemaViewer() {
  const [selectedTable, setSelectedTable] = useState<string>('users');
  const [copied, setCopied] = useState(false);

  const sqlFile = FLUTTER_CODEBASE.find(f => f.name === 'supabase_schema.sql');

  const copyToClipboard = () => {
    if (sqlFile) {
      navigator.clipboard.writeText(sqlFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const activeTable = SCHEMAS.find(t => t.name === selectedTable) || SCHEMAS[0];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col">
      {/* DB Header */}
      <div className="bg-zinc-950 p-4 border-b border-zinc-800 flex justify-between items-center flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-[#0F3DDE] to-[#00C288] p-2 rounded-xl text-white">
            <Database size={20} />
          </div>
          <div>
            <h3 className="font-sans font-bold text-sm tracking-widest text-zinc-100">
              SUPABASE POSTGRESQL SCHEMA
            </h3>
            <p className="text-xs text-zinc-400 font-mono">10 Million User Production Level Schema</p>
          </div>
        </div>
        
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-900 text-zinc-100 rounded-lg text-xs font-semibold transition"
        >
          {copied ? (
            <>
              <Check size={14} className="text-emerald-400" />
              <span className="text-emerald-400">Copied SQL!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy SQL Script</span>
            </>
          )}
        </button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-zinc-805 border-zinc-800 overflow-hidden">
        {/* Table Selector Sidebar */}
        <div className="w-full lg:w-60 bg-zinc-950/50 p-3 overflow-y-auto max-h-[180px] lg:max-h-none">
          <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase block mb-2 px-2">
            Tables List ({SCHEMAS.length})
          </span>
          <nav className="space-y-1">
            {SCHEMAS.map(table => (
              <button
                key={table.name}
                onClick={() => setSelectedTable(table.name)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-left transition ${
                  selectedTable === table.name
                    ? 'bg-[#0F3DDE]/10 border border-[#0F3DDE]/30 text-[#0F3DDE] font-semibold'
                    : 'text-zinc-400 hover:text-zinc-205 hover:bg-zinc-800/80 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Table size={14} className={selectedTable === table.name ? 'text-[#0F3DDE]' : 'text-zinc-500'} />
                  <span className="font-mono">{table.name}</span>
                </div>
                {table.name === 'users' || table.name === 'profiles' ? (
                  <Key size={10} className="text-yellow-500" />
                ) : null}
              </button>
            ))}
          </nav>
        </div>

        {/* Selected Table Metadata Details */}
        <div className="flex-1 p-5 overflow-y-auto flex flex-col">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs bg-[#0F3DDE]/10 border border-[#0F3DDE]/30 text-zinc-100 font-mono px-2 py-0.5 rounded-md">
                TABLE
              </span>
              <h4 className="font-mono font-bold text-lg text-zinc-100">{activeTable.name}</h4>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">{activeTable.description}</p>
          </div>

          {/* Columns Specifications */}
          <div className="flex-1">
            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase block mb-2">
              Columns Definitions
            </span>
            <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
              <div className="grid grid-cols-12 bg-zinc-900 border-b border-zinc-800 text-[10px] text-zinc-400 font-semibold py-2 px-3 font-mono">
                <div className="col-span-4">Name</div>
                <div className="col-span-3">Type</div>
                <div className="col-span-5">Key / Remarks</div>
              </div>
              <div className="divide-y divide-zinc-800/60 max-h-[220px] overflow-y-auto">
                {activeTable.columns.map((col, idx) => (
                  <div key={idx} className="grid grid-cols-12 key-table-row items-start text-xs py-2.5 px-3 font-mono hover:bg-zinc-900/30 transition">
                    <div className="col-span-4 font-semibold text-zinc-200 text-[11px] truncate">{col.name}</div>
                    <div className="col-span-3 text-[#FF8A00] text-[11px] truncate">{col.type}</div>
                    <div className="col-span-5 text-zinc-400 text-[11px]">
                      {col.constraints && (
                        <span className="text-[10px] text-zinc-300 border border-zinc-700 bg-zinc-800/40 px-1 py-0.5 rounded mr-1 leading-normal block mb-1">
                          {col.constraints}
                        </span>
                      )}
                      <span className="font-sans leading-tight text-zinc-400 text-[11px] block">{col.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Indexes Area if any */}
          {activeTable.indexes.length > 0 && (
            <div className="mt-4 pt-4 border-t border-zinc-800/50">
              <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase block mb-2">
                Performance Indexes
              </span>
              <div className="space-y-1.5 font-mono text-[10px]">
                {activeTable.indexes.map((idx, index) => (
                  <div key={index} className="flex items-center gap-2 text-[#00C288] bg-[#00C288]/5 border border-[#00C288]/10 p-2 rounded-lg">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00C288]" />
                    <span>{idx}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
