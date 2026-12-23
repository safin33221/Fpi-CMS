export type BtebRegulation = "REGULATION_2022" | "REGULATION_2016";
export type ResultStatus =
  | "PASSED"
  | "REFERRED"
  | "DROPPED"
  | "WITHHELD"
  | "ABSENT"
  | "EXPELLED";
export type ResultPublishStatus = "DRAFT" | "PUBLISHED";
export type BacklogFailType = "T" | "P" | "TP" | "TC" | "PC";
export type BacklogStatus = "PENDING" | "CLEARED";
export type PromotionOutcome =
  | "PROMOTED"
  | "PROMOTED_WITH_REFERRED"
  | "DROPPED_RETAINED"
  | "HELD_PENDING_RESULT"
  | "GRADUATED"
  | "COMPLETED_WITH_PENDING_REFERRED";

export interface ResultBatchSummary {
  id: string;
  examName: string;
  regulation: BtebRegulation;
  publishStatus: ResultPublishStatus;
  publishedAt?: string | null;
  createdAt: string;
  academicSession: { id: string; name: string };
  department: { id: string; name: string; code: string };
  semester: { id: string; name: string; number: number };
  _count?: { semesterResults: number };
}

export interface ResultBatchesDashboardData {
  kpis: {
    draftBatches: number;
    publishedBatches: number;
    totalPendingBacklogs: number;
    heldResults: number;
  };
  batches: ResultBatchSummary[];
}

export interface ReferredBacklogItem {
  id: string;
  studentId: string;
  semesterId: string;
  semesterResultId: string;
  subjectCode: string;
  subjectName?: string | null;
  failType: BacklogFailType;
  status: BacklogStatus;
  attemptCount: number;
  clearedAt?: string | null;
  clearedRemark?: string | null;
  semester?: { id: string; name: string; number: number };
  student?: {
    id: string;
    name: string;
    roll?: string | null;
    registrationNo?: string | null;
    department?: { id: string; name: string; code: string };
    semester?: { id: string; name: string; number: number };
  };
}

export interface SemesterResultItem {
  id: string;
  batchId: string;
  studentId: string;
  semesterId: string;
  rollSnapshot: string;
  status: ResultStatus;
  gpa?: number | null;
  totalSubjects: number;
  passedSubjects: number;
  referredCount: number;
  promotionOutcome?: PromotionOutcome | null;
  rawRemark?: string | null;
  revision: number;
  isReScrutinyUpdated: boolean;
  student: {
    id: string;
    name: string;
    roll?: string | null;
    registrationNo?: string | null;
    regulation: BtebRegulation;
    isIrregular: boolean;
    currentCgpa?: number | null;
  };
  referredBacklogs: ReferredBacklogItem[];
  _count?: { revisionLogs: number };
}

export interface ResultBatchDetail extends ResultBatchSummary {
  semesterResults: SemesterResultItem[];
}

export interface ResultRevisionLogItem {
  id: string;
  semesterResultId: string;
  previousStatus: ResultStatus;
  newStatus: ResultStatus;
  previousGpa?: number | null;
  newGpa?: number | null;
  reason: string;
  createdAt: string;
  changedBy: { id: string; name: string; role: string };
}

export interface PreviewCandidateRow {
  studentId: string;
  studentName: string;
  rollSnapshot: string;
  status: ResultStatus;
  gpa: number | null;
  totalSubjects: number;
  passedSubjects: number;
  referredCount: number;
  promotionOutcome: PromotionOutcome;
  rawRemark: string | null;
  referredSubjects: Array<{ subjectCode: string; failType: BacklogFailType }>;
}

export interface ImportPreviewResponse {
  batch: {
    id: string;
    examName: string;
    regulation: BtebRegulation;
    semesterNumber: number;
    departmentCode: string;
  };
  summary: {
    totalRows: number;
    matchedCount: number;
    passedCount: number;
    referredCount: number;
    droppedCount: number;
    heldCount: number;
    unmatchedCount: number;
  };
  passed: PreviewCandidateRow[];
  referred: PreviewCandidateRow[];
  dropped: PreviewCandidateRow[];
  held: PreviewCandidateRow[];
  unmatchedRolls: Array<{ roll: string; status: ResultStatus; rawRemark: string | null }>;
  commitCandidates: PreviewCandidateRow[];
}

export interface PromotionBucketStudent {
  semesterResultId: string;
  studentId: string;
  name: string;
  roll: string;
  status: ResultStatus;
  gpa: number | null;
  referredCount: number;
  outcome: PromotionOutcome;
}

export interface PromotionPreviewResponse {
  batchId: string;
  examName: string;
  regulation: BtebRegulation;
  semesterNumber: number;
  counts: Record<PromotionOutcome, number>;
  buckets: Record<PromotionOutcome, PromotionBucketStudent[]>;
}

export interface StudentBtebResultsData {
  student: {
    id: string;
    name: string;
    roll?: string | null;
    registrationNo?: string | null;
    regulation: BtebRegulation;
    isIrregular: boolean;
    currentCgpa?: number | null;
    status: string;
    department: { name: string; code: string };
    semester: { name: string; number: number };
  };
  cgpaProgress: {
    currentCgpa: number | null;
    completedSemestersCount: number;
    totalSemesters: number;
    pendingBacklogCount: number;
    isCgpaBlocked: boolean;
  };
  pendingBacklogs: ReferredBacklogItem[];
  clearedBacklogs: ReferredBacklogItem[];
  semesterResults: Array<{
    id: string;
    status: ResultStatus;
    gpa: number | null;
    totalSubjects: number;
    passedSubjects: number;
    referredCount: number;
    promotionOutcome: PromotionOutcome | null;
    isReScrutinyUpdated: boolean;
    revision: number;
    semester: { id: string; name: string; number: number };
    batch: {
      id: string;
      examName: string;
      regulation: BtebRegulation;
      publishedAt?: string | null;
    };
    referredBacklogs: ReferredBacklogItem[];
  }>;
}
