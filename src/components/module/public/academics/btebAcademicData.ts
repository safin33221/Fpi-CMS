export interface EvaluationComponent {
  code: "TC" | "TF" | "PC" | "PF";
  title: string;
  category: "Theory" | "Practical";
  description: string;
}

export interface SemesterWeight {
  semester: number;
  shortLabel: string;
  fullLabel: string;
  yearLabel: string;
  weight: number;
  isPeak: boolean;
  focus: string;
}

export interface GradingScaleRow {
  grade: string;
  marksRange: string;
  gradePoint: string;
  minGpa: number;
  isFail?: boolean;
}

export interface ResultCodeItem {
  code: string;
  title: string;
  meaning: string;
  action: string;
}

export interface AcademicFaqItem {
  id: string;
  index: string;
  question: string;
  answer: string;
}

export const EVALUATION_COMPONENTS: EvaluationComponent[] = [
  {
    code: "TC",
    title: "Theory Continuous",
    category: "Theory",
    description:
      "Class tests, quizzes, assignments, and attendance evaluated internally by course teachers.",
  },
  {
    code: "TF",
    title: "Theory Final",
    category: "Theory",
    description:
      "Written end-of-semester board examination conducted centrally by BTEB.",
  },
  {
    code: "PC",
    title: "Practical Continuous",
    category: "Practical",
    description:
      "Ongoing lab experiments, workshop jobs, practical notebooks, and continuous viva.",
  },
  {
    code: "PF",
    title: "Practical Final",
    category: "Practical",
    description:
      "End-of-semester board practical examination and external viva assessment.",
  },
];

export const CGPA_WEIGHTAGE: SemesterWeight[] = [
  {
    semester: 1,
    shortLabel: "Sem 1",
    fullLabel: "1st Semester",
    yearLabel: "Year 1",
    weight: 5,
    isPeak: false,
    focus: "Engineering Foundations & Basic Workshops",
  },
  {
    semester: 2,
    shortLabel: "Sem 2",
    fullLabel: "2nd Semester",
    yearLabel: "Year 1",
    weight: 5,
    isPeak: false,
    focus: "Applied Sciences & Technical Drawing",
  },
  {
    semester: 3,
    shortLabel: "Sem 3",
    fullLabel: "3rd Semester",
    yearLabel: "Year 2",
    weight: 10,
    isPeak: false,
    focus: "Core Technology Principles",
  },
  {
    semester: 4,
    shortLabel: "Sem 4",
    fullLabel: "4th Semester",
    yearLabel: "Year 2",
    weight: 10,
    isPeak: false,
    focus: "Departmental Labs & Instrumentation",
  },
  {
    semester: 5,
    shortLabel: "Sem 5",
    fullLabel: "5th Semester",
    yearLabel: "Year 3",
    weight: 20,
    isPeak: true,
    focus: "Applied Engineering & Design Systems",
  },
  {
    semester: 6,
    shortLabel: "Sem 6",
    fullLabel: "6th Semester",
    yearLabel: "Year 3",
    weight: 20,
    isPeak: true,
    focus: "Specialized Technology & Estimation",
  },
  {
    semester: 7,
    shortLabel: "Sem 7",
    fullLabel: "7th Semester",
    yearLabel: "Year 4",
    weight: 20,
    isPeak: true,
    focus: "Advanced Specialization & Capstone Project",
  },
  {
    semester: 8,
    shortLabel: "Sem 8",
    fullLabel: "8th Semester",
    yearLabel: "Year 4",
    weight: 10,
    isPeak: false,
    focus: "Mandatory Industrial Attachment Training",
  },
];

export const BTEB_GRADING_SCALE: GradingScaleRow[] = [
  { grade: "A+", marksRange: "80 – 100%", gradePoint: "4.00", minGpa: 4.0 },
  { grade: "A", marksRange: "75 – <80%", gradePoint: "3.75", minGpa: 3.75 },
  { grade: "A-", marksRange: "70 – <75%", gradePoint: "3.50", minGpa: 3.5 },
  { grade: "B+", marksRange: "65 – <70%", gradePoint: "3.25", minGpa: 3.25 },
  { grade: "B", marksRange: "60 – <65%", gradePoint: "3.00", minGpa: 3.0 },
  { grade: "B-", marksRange: "55 – <60%", gradePoint: "2.75", minGpa: 2.75 },
  { grade: "C+", marksRange: "50 – <55%", gradePoint: "2.50", minGpa: 2.5 },
  { grade: "C", marksRange: "45 – <50%", gradePoint: "2.25", minGpa: 2.25 },
  { grade: "D", marksRange: "40 – <45%", gradePoint: "2.00", minGpa: 2.0 },
  {
    grade: "F",
    marksRange: "<40%",
    gradePoint: "0.00",
    minGpa: 0.0,
    isFail: true,
  },
];

export function getBtebLetterGrade(cgpa: number): GradingScaleRow {
  const rounded = Math.round(cgpa * 100) / 100;
  for (const row of BTEB_GRADING_SCALE) {
    if (rounded >= row.minGpa) {
      return row;
    }
  }
  return BTEB_GRADING_SCALE[BTEB_GRADING_SCALE.length - 1];
}

export const RESULT_CODE_DECODER: ResultCodeItem[] = [
  {
    code: "(T)",
    title: "Theory Fail Only",
    meaning: "Below 40% in the Theory Final (TF) written examination.",
    action: "Retake only the Theory Final exam; practical marks remain valid.",
  },
  {
    code: "(P)",
    title: "Practical Fail Only",
    meaning: "Below 40% in the Practical Final (PF) lab or viva exam.",
    action: "Retake only the Practical Final exam; theory marks remain valid.",
  },
  {
    code: "(T,P)",
    title: "Both Theory & Practical",
    meaning: "Below 40% in both Theory Final (TF) and Practical Final (PF).",
    action: "Must retake both written theory and practical board exams.",
  },
  {
    code: "(TC/PC)",
    title: "Continuous Assessment Fail",
    meaning: "Below 40% in internal Theory Continuous or Practical Continuous.",
    action: "Requires internal continuous re-assessment under institute & BTEB rules.",
  },
];

export const ACADEMIC_FAQS: AcademicFaqItem[] = [
  {
    id: "cgpa-calculation",
    index: "01",
    question: "How is the final Diploma-in-Engineering CGPA calculated?",
    answer:
      "BTEB calculates the final CGPA on a 4.00 scale using weighted semester GPAs across all 8 semesters: Semester 1 (5%), Semester 2 (5%), Semester 3 (10%), Semester 4 (10%), Semester 5 (20%), Semester 6 (20%), Semester 7 (20%), and Semester 8 (10%) — totaling 100%. Because Semesters 5, 6, and 7 carry 60% of the total weight, strong performance in the 3rd and 4th years has the greatest impact on your final transcript.",
  },
  {
    id: "morning-vs-day-shift",
    index: "02",
    question: "What is the difference between Morning (1st) and Day (2nd) Shift?",
    answer:
      "Only the daily class schedule differs. 1st Shift (Morning) operates from 8:00 AM to 1:15 PM, while 2nd Shift (Day) operates from 1:30 PM to 6:45 PM. Both shifts follow the exact same BTEB curriculum, faculty standards, workshop/laboratory access, board examinations, and Diploma-in-Engineering certificate — there is no difference in degree value.",
  },
  {
    id: "shift-change-policy",
    index: "03",
    question: "Can a student change their Shift after admission?",
    answer:
      "No. Under Bangladesh Technical Education Board (BTEB) admission and registration regulations, a student's assigned shift (1st Shift Morning or 2nd Shift Day) is permanently locked upon admission and registration and cannot be changed afterward.",
  },
  {
    id: "result-codes-meaning",
    index: "04",
    question: "What do (T), (P), and (T,P) mean on a BTEB result sheet?",
    answer:
      "These codes indicate which component of a referred subject must be retaken. (T) means Theory Final fail only (your practical score is preserved), (P) means Practical Final fail only (your theory score is preserved), and (T,P) means you fell below the 40% pass threshold in both Theory and Practical components and must retake both.",
  },
  {
    id: "industrial-attachment",
    index: "05",
    question: "What happens during the 8th Semester Industrial Attachment?",
    answer:
      "The 8th Semester is a mandatory 12–16 week full-time industrial training program completed outside the campus at approved government agencies, power stations, construction projects, manufacturing plants, architectural firms, or technology enterprises. Students maintain a supervised logbook, submit a training report, and appear for an evaluation that accounts for 10% of their final CGPA.",
  },
];
