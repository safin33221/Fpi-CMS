export interface DepartmentInfo {
  slug: string;
  name: string;
  shortName: string;
  code: string;
  isDiplomaTechnology: boolean;
  morningSeats: number;
  daySeats: number;
  totalSeats: number;
  groups: string;
  summary: string;
  overview: string;
  coreSubjects: string[];
  labsAndWorkshops: string[];
  careerPaths: string[];
}

export interface LeadershipMember {
  name: string;
  designation: string;
  dutyNote?: string;
  phone?: string;
  email?: string;
  office: string;
  initials: string;
}

export interface PublicNotice {
  id: string;
  slug: string;
  day: string;
  month: string;
  year: string;
  isoDate: string;
  title: string;
  titleBn?: string;
  category: "Academic" | "Exam" | "Admission" | "General";
  referenceNo: string;
  summary: string;
  officialPortalUrl: string;
}

export interface QuickServiceItem {
  label: string;
  description: string;
  href: string;
  external?: boolean;
  category: "academic" | "campus" | "official";
}

export interface CampusFacility {
  title: string;
  detail: string;
  category: string;
}

export interface HistoricalMilestone {
  year: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

export const INSTITUTE_INFO = {
  name: "Feni Polytechnic Institute",
  nameBn: "ফেনী সরকারি পলিটেকনিক ইনস্টিটিউট",
  shortName: "FPI",
  instituteCode: "69015",
  affiliation: "Bangladesh Technical Education Board (BTEB), Dhaka",
  ministry: "Ministry of Education (Technical & Madrasah Education Division)",
  directorate: "Directorate of Technical Education (DTE)",
  programTitle: "4-Year Diploma-in-Engineering (8 Semesters)",
  establishedNote:
    "Government technical institution under the Directorate of Technical Education (DTE), affiliated with BTEB.",
  heritage: {
    foundedDate: "29 February 1964",
    foundedShort: "EST. 29 FEB 1964",
    foundedYear: 1964,
    upgradedYear: 1972,
    legacyYearsLabel: "62+",
    originalName: "Feni Technical Institute",
    motto: "Come for technology, go out for growth.",
    campusAreaAcres: "15.97",
    campusAreaSqm: "64,600 m²",
    workshopsCount: "~20",
    residentialHallsCount: 3,
    auditoriumSeats: 600,
    scoutUnitsSummary: "2 Rover Scout Units + 1 Girls-in-Rover Unit",
  },
  address: {
    postal: "Post: Malipur, Post Code: 3900, Feni Sadar, Feni",
    short: "Malipur, Feni Sadar, Feni-3900, Bangladesh",
    landmark:
      "North side of Old Dhaka–Chattogram Highway, Faleshwar Mouza, approx. 0.5 km east of Feni Sadar Hospital",
    district: "Feni",
    postCode: "3900",
    country: "Bangladesh",
  },
  contact: {
    primaryPhone: "02334474030",
    secondaryPhone: "02-337734244",
    phones: ["02334474030", "02-337734244"] as const,
    email: "fenipoly69015@gmail.com",
    website: "https://feni.polytech.gov.bd",
    websiteDisplay: "feni.polytech.gov.bd",
    officeHours: "Sunday – Thursday, 9:00 AM – 5:00 PM (Govt. Holidays Closed)",
  },
  intake: {
    totalAnnualSeats: 1000,
    morningShiftSeats: 500,
    dayShiftSeats: 500,
    shiftsCount: 2,
    diplomaTechnologiesCount: 6,
    semestersCount: 8,
    durationYears: 4,
  },
  shifts: [
    {
      name: "1st Shift (Morning)",
      code: "Morning",
      seats: 500,
      schedule: "Morning Academic Session (8:00 AM – 1:15 PM)",
      description:
        "Conducted in the morning session across all 6 Diploma-in-Engineering technologies.",
    },
    {
      name: "2nd Shift (Day)",
      code: "Day",
      seats: 500,
      schedule: "Afternoon Academic Session (1:30 PM – 6:45 PM)",
      description:
        "Conducted in the day session with identical BTEB curriculum, laboratory access, and certification.",
    },
  ],
  campusPhotos: [
    {
      src: "/fpi1.jpeg",
      alt: "Administrative and Academic Building lawn of Feni Polytechnic Institute",
      caption: "Main Campus Lawn & Administrative Building — Malipur, Feni",
    },
    {
      src: "/about.jpg",
      alt: "Main Entrance Gate of Feni Polytechnic Institute",
      caption: "Main Entrance Gate — Feni Polytechnic Institute (Code: 69015)",
    },
  ],
} as const;

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: "Md. Zahedul Kabir Khan",
    designation: "Principal",
    phone: "01711-589488",
    email: "fenipoly69015@gmail.com",
    office: "Office of the Principal, Administrative Building",
    initials: "ZK",
  },
  {
    name: "Rupak Kanti Biswas",
    designation: "Vice Principal",
    dutyNote: "Routine Duty / Acting",
    email: "fenipoly69015@gmail.com",
    office: "Office of the Vice Principal, Administrative Building",
    initials: "RB",
  },
];

export const DIPLOMA_TECHNOLOGIES: DepartmentInfo[] = [
  {
    slug: "civil",
    name: "Civil Technology",
    shortName: "Civil",
    code: "64",
    isDiplomaTechnology: true,
    morningSeats: 100,
    daySeats: 100,
    totalSeats: 200,
    groups: "Groups A & B",
    summary:
      "Structural design, surveying, geotechnical fundamentals, transportation, and construction supervision.",
    overview:
      "The Department of Civil Technology trains Diploma-in-Engineering graduates in structural drafting, land surveying, construction materials testing, hydraulics, and project estimation aligned with BTEB Probidhan standards.",
    coreSubjects: [
      "Engineering Mechanics & Strength of Materials",
      "Surveying & Levelling Practice",
      "Theory of Structures & RCC Design",
      "Geotechnical & Transportation Engineering",
      "Estimating, Costing & Construction Management",
      "CAD Drafting & Building Drawing",
    ],
    labsAndWorkshops: [
      "Material Testing & Concrete Lab",
      "Surveying & Levelling Field Equipment Lab",
      "Hydraulics & Plumbing Workshop",
      "Civil CAD & Drafting Lab",
    ],
    careerPaths: [
      "Sub-Assistant Engineer (LGED, PWD, RHD, BWDB)",
      "Construction Site Supervisor & Structural Draftsperson",
      "Project Estimator & Quality Control Technologist",
    ],
  },
  {
    slug: "electrical",
    name: "Electrical Technology",
    shortName: "Electrical",
    code: "67",
    isDiplomaTechnology: true,
    morningSeats: 100,
    daySeats: 100,
    totalSeats: 200,
    groups: "Groups A & B",
    summary:
      "Power generation, electrical machines, transmission & distribution, switchgear, and industrial wiring.",
    overview:
      "The Department of Electrical Technology equips students with practical proficiency in AC/DC machines, power distribution networks, electrical measurement, protection systems, and PLC-based industrial controls.",
    coreSubjects: [
      "Electrical Circuits & Network Analysis",
      "AC & DC Electrical Machines",
      "Generation, Transmission & Distribution of Electrical Power",
      "Switchgear, Protection & Substation Practice",
      "Electrical Installation Planning & Estimating",
      "Industrial Electronics & PLC Fundamentals",
    ],
    labsAndWorkshops: [
      "Electrical Machines & Winding Workshop",
      "Electrical Measurement & Instrumentation Lab",
      "Power Wiring & Installation Practice Shop",
      "Switchgear & Control Lab",
    ],
    careerPaths: [
      "Sub-Assistant Engineer (BPDB, BREB, PGCB, DESCO, DPDC)",
      "Industrial Electrical Maintenance Technologist",
      "Substation & Power Plant Operations Technician",
    ],
  },
  {
    slug: "computer-science-and-technology",
    name: "Computer Science & Technology",
    shortName: "CST",
    code: "85",
    isDiplomaTechnology: true,
    morningSeats: 100,
    daySeats: 100,
    totalSeats: 200,
    groups: "Groups A & B",
    summary:
      "Programming, database systems, computer networking, web engineering, and hardware troubleshooting.",
    overview:
      "The Department of Computer Science & Technology prepares diploma engineers in software engineering fundamentals, operating systems, computer networks, microprocessor architecture, and digital systems.",
    coreSubjects: [
      "Programming Essentials (C, Python, Java)",
      "Data Structures, Algorithms & Database Management",
      "Web Design & Full-Stack Application Development",
      "Data Communication & Computer Networking",
      "Microprocessor, Interfacing & Digital Logic",
      "System Analysis, Cybersecurity & IT Support",
    ],
    labsAndWorkshops: [
      "Software & Programming Lab",
      "Computer Networking & Hardware Lab",
      "Digital Electronics & Microprocessor Lab",
      "Web & Database Computing Lab",
    ],
    careerPaths: [
      "Assistant Programmer / Junior Software Developer",
      "Network & System Support Engineer",
      "Government & Banking IT Technical Officer",
    ],
  },
  {
    slug: "mechanical",
    name: "Mechanical Technology",
    shortName: "Mechanical",
    code: "70",
    isDiplomaTechnology: true,
    morningSeats: 100,
    daySeats: 100,
    totalSeats: 200,
    groups: "Groups A & B",
    summary:
      "Manufacturing processes, machine shop practice, thermodynamics, fluid mechanics, and CAD/CAM.",
    overview:
      "The Department of Mechanical Technology focuses on precision machining, workshop fabrication, thermal engineering, metallurgy, and mechanical design for manufacturing and heavy industries.",
    coreSubjects: [
      "Machine Shop & Foundry Practice",
      "Engineering Thermodynamics & Heat Transfer",
      "Fluid Mechanics & Hydraulic Machinery",
      "Metallurgy & Strength of Materials",
      "Design of Machine Elements & CAD/CAM",
      "Production Planning & Industrial Management",
    ],
    labsAndWorkshops: [
      "Machine Shop & Lathe Workshop",
      "Welding, Sheet Metal & Foundry Shop",
      "Heat Engine & Fluid Mechanics Lab",
      "Mechanical Drawing & CAD Lab",
    ],
    careerPaths: [
      "Sub-Assistant Engineer (Manufacturing, Railways, Dockyard)",
      "CNC & Production Floor Supervisor",
      "Mechanical Maintenance & HVAC Technologist",
    ],
  },
  {
    slug: "power",
    name: "Power Technology",
    shortName: "Power",
    code: "71",
    isDiplomaTechnology: true,
    morningSeats: 50,
    daySeats: 50,
    totalSeats: 100,
    groups: "Single Group per Shift",
    summary:
      "Internal combustion engines, power plant engineering, automobile systems, and thermal energy.",
    overview:
      "The Department of Power Technology develops hands-on capability in IC engine diagnostics, automotive systems, steam & gas power plants, refrigeration, and energy conversion.",
    coreSubjects: [
      "Internal Combustion Engines & Fuel Systems",
      "Power Plant Engineering & Steam Turbines",
      "Automobile Chassis, Transmission & Diagnostics",
      "Fuels, Combustion & Thermal Engineering",
      "Refrigeration & Air-Conditioning Fundamentals",
      "Power Generation Maintenance & Safety",
    ],
    labsAndWorkshops: [
      "Heat Engine & IC Engine Workshop",
      "Automobile Servicing & Diagnostics Shop",
      "Power Generation & Boiler Practice Lab",
    ],
    careerPaths: [
      "Sub-Assistant Engineer (Power Plants & Energy Sector)",
      "Automotive Service & Fleet Maintenance Supervisor",
      "Utility & Generator Operations Technologist",
    ],
  },
  {
    slug: "architecture",
    name: "Architecture Technology",
    shortName: "Architecture",
    code: "61",
    isDiplomaTechnology: true,
    morningSeats: 50,
    daySeats: 50,
    totalSeats: 100,
    groups: "Single Group per Shift",
    summary:
      "Architectural design, building drafting, urban planning basics, interior design, and model making.",
    overview:
      "The Department of Architecture Technology nurtures spatial design, working drawings, architectural graphics, building services, and sustainable construction documentation.",
    coreSubjects: [
      "Architectural Design Studio & Spatial Planning",
      "Architectural Graphics, Perspective & Rendering",
      "Building Construction & Materials",
      "Working Drawings, Codes & Building Services",
      "History of Architecture & Urban Environment",
      "2D/3D CAD Modeling & Architectural Visualization",
    ],
    labsAndWorkshops: [
      "Architectural Design & Drafting Studio",
      "Model Making & Material Craft Studio",
      "CAD & 3D Visualization Lab",
    ],
    careerPaths: [
      "Sub-Assistant Architect (PWD, RAJUK, City Corporations)",
      "Architectural Technologist & BIM/CAD Specialist",
      "Interior Design & Site Documentation Associate",
    ],
  },
];

export const NON_TECH_DEPARTMENT: DepartmentInfo = {
  slug: "non-tech",
  name: "Non-Tech Department",
  shortName: "Non-Tech",
  code: "NT",
  isDiplomaTechnology: false,
  morningSeats: 0,
  daySeats: 0,
  totalSeats: 0,
  groups: "All 6 Diploma Technologies (1st & 2nd Shifts)",
  summary:
    "Foundational Mathematics, Physics, Chemistry, English, and Humanities supporting all engineering technologies.",
  overview:
    "The Non-Tech Department provides essential scientific, mathematical, and communication foundations across the first four semesters of all six Diploma-in-Engineering technologies under BTEB regulations.",
  coreSubjects: [
    "Engineering Mathematics I, II & III",
    "Applied Physics I & II",
    "Engineering Chemistry",
    "Communicative English & Technical Writing",
    "Bangla, Social Science & Bangladesh Studies",
    "Business Organization & Industrial Management",
  ],
  labsAndWorkshops: [
    "Applied Physics Laboratory",
    "Engineering Chemistry Laboratory",
    "Language & Communication Practice Room",
  ],
  careerPaths: [
    "Builds core analytical foundation for all BTEB Diploma technologies",
    "Prepares graduates for DUET admission and higher engineering studies",
  ],
};

export const ALL_DEPARTMENTS: DepartmentInfo[] = [
  ...DIPLOMA_TECHNOLOGIES,
  NON_TECH_DEPARTMENT,
];

export function getDepartmentBySlug(slug: string): DepartmentInfo | undefined {
  return ALL_DEPARTMENTS.find((dept) => dept.slug === slug);
}

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    year: "1964",
    title: "Foundation — Feni Technical Institute (29 Feb 1964)",
    detail:
      "Established as Feni Technical Institute with Civil and Mechanical Technology to expand skilled engineering education in the region.",
    highlight: true,
  },
  {
    year: "1972",
    title: "Polytechnic Upgrade",
    detail:
      "Upgraded to Feni Polytechnic Institute following the introduction of Power Technology.",
    highlight: true,
  },
  {
    year: "1978",
    title: "Electrical Expansion",
    detail:
      "Launched Electrical Technology, supporting Bangladesh's growing power and industrial grid.",
  },
  {
    year: "2002",
    title: "Digital Era",
    detail:
      "Introduced Computer Technology (now Computer Science & Technology), bridging regional students into IT and software.",
  },
  {
    year: "2006",
    title: "Present Six-Technology Structure",
    detail:
      "Launched Architecture & Interior Design Technology (AIDT), now Architecture Technology, completing the institute's 6 core engineering technologies.",
    highlight: true,
  },
];

export const INFRASTRUCTURE_FACILITIES: CampusFacility[] = [
  {
    title: "Administrative & Academic Buildings",
    detail:
      "2-story Administrative Building housing the Principal's office, Registrar, and Accounts branches alongside a 3-story Academic Building for Morning and Day shift classrooms.",
    category: "Core Buildings",
  },
  {
    title: "~20 Practical Workshops & Laboratories",
    detail:
      "Approximately 20 specialized workshops and laboratories supporting hands-on training across Civil, Electrical, CST, Mechanical, Power, Architecture, and Non-Tech sciences.",
    category: "Practical Training",
  },
  {
    title: "3 Residential Student Halls",
    detail:
      "Three on-campus residential student halls providing structured accommodation for learners from across Feni and neighboring districts.",
    category: "Residential",
  },
  {
    title: "600-Seat Campus Auditorium",
    detail:
      "Dedicated 600-seat auditorium hosting technical seminars, academic orientations, cultural assemblies, and national observances.",
    category: "Assembly & Events",
  },
  {
    title: "Campus Mosque, Pond, Playgrounds & Quarters",
    detail:
      "15.97-acre campus in Faleshwar Mouza featuring a campus mosque, scenic pond, open playgrounds, Principal's bungalow, and teacher/staff quarters.",
    category: "Campus Life",
  },
  {
    title: "Rover Scout & Girls-in-Rover Units",
    detail:
      "Active 2 Rover Scout units and 1 Girls-in-Rover Scout unit under Bangladesh Scouts, cultivating leadership, community service, and campus discipline.",
    category: "Co-Curricular",
  },
];

export const OFFICIAL_NOTICES: PublicNotice[] = [
  {
    id: "bteb-admission-circular",
    slug: "diploma-in-engineering-admission-circular",
    day: "15",
    month: "Jul",
    year: "2026",
    isoDate: "2026-07-15",
    title:
      "Diploma-in-Engineering Admission Information (1st & 2nd Shift — 1,000 Annual Seats) under BTEB",
    titleBn:
      "ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং শিক্ষাক্রমে ১ম ও ২য় শিফটে ভর্তি সংক্রান্ত নির্দেশনা (বাকাশিবো)",
    category: "Admission",
    referenceNo: "FPI/69015/ADM",
    summary:
      "Centralized admission across 6 technologies (Civil, Electrical, Computer Science & Technology, Mechanical, Power, and Architecture) via BTEB admission portal and designated Sonali Bank payment channels.",
    officialPortalUrl: "https://feni.polytech.gov.bd",
  },
  {
    id: "probidhan-2022-academic-calendar",
    slug: "bteb-probidhan-2022-academic-calendar",
    day: "10",
    month: "Jul",
    year: "2026",
    isoDate: "2026-07-10",
    title:
      "Semester Academic Calendar & Class Schedule for Morning (1st Shift) and Day (2nd Shift)",
    titleBn: "১ম ও ২য় শিফটের একাডেমিক ক্যালেন্ডার ও ক্লাস রুটিন প্রকাশ",
    category: "Academic",
    referenceNo: "FPI/69015/ACA",
    summary:
      "Published semester-wise academic calendar covering theory classes, workshop practicals, mid-term assessments, and continuous evaluation milestones under BTEB Probidhan-2022.",
    officialPortalUrl: "https://feni.polytech.gov.bd",
  },
  {
    id: "board-exam-form-fillup",
    slug: "bteb-board-examination-form-fillup-notice",
    day: "04",
    month: "Jul",
    year: "2026",
    isoDate: "2026-07-04",
    title:
      "BTEB Diploma-in-Engineering Board Final Examination Form Fill-up & Seat Plan Instructions",
    titleBn: "বোর্ড সমাপনী পরীক্ষার ফরম পূরণ ও আসন বিন্যাস সংক্রান্ত বিজ্ঞপ্তি",
    category: "Exam",
    referenceNo: "FPI/69015/EXM",
    summary:
      "Instructions for regular and irregular examinees regarding BTEB board examination registration, admit card collection, and practical examination schedules.",
    officialPortalUrl: "https://feni.polytech.gov.bd",
  },
  {
    id: "industrial-attachment-notice",
    slug: "industrial-attachment-training-8th-semester",
    day: "28",
    month: "Jun",
    year: "2026",
    isoDate: "2026-06-28",
    title:
      "8th Semester Industrial Attachment Placement & Logbook Submission Guidelines (All 6 Technologies)",
    category: "Academic",
    referenceNo: "FPI/69015/IND",
    summary:
      "Mandatory 8th-semester industrial training reporting instructions for Civil, Electrical, Computer Science & Technology, Mechanical, Power, and Architecture students.",
    officialPortalUrl: "https://feni.polytech.gov.bd",
  },
  {
    id: "erp-student-portal-activation",
    slug: "smart-campus-erp-portal-student-activation",
    day: "20",
    month: "Jun",
    year: "2026",
    isoDate: "2026-06-20",
    title:
      "Digital Attendance, Class Routine & Academic Records Access via FPI Campus ERP Portal",
    category: "General",
    referenceNo: "FPI/69015/ERP",
    summary:
      "Students and faculty members can sign in to the FPI Smart Campus ERP portal to view daily class routines, QR attendance records, and internal assessment marks.",
    officialPortalUrl: "https://feni.polytech.gov.bd",
  },
  {
    id: "rover-scouts-hostel-general",
    slug: "hostel-allotment-and-rover-scout-enrollment",
    day: "12",
    month: "Jun",
    year: "2026",
    isoDate: "2026-06-12",
    title:
      "Campus Discipline, Student Hostel Allotment Application & Rover Scout Enrollment Notice",
    category: "General",
    referenceNo: "FPI/69015/GEN",
    summary:
      "Applications are invited from eligible regular students for residential hostel seats and annual enrollment in the Feni Polytechnic Institute Rover Scout Unit.",
    officialPortalUrl: "https://feni.polytech.gov.bd",
  },
];

export const QUICK_SERVICES: QuickServiceItem[] = [
  {
    label: "Academic Calendar",
    description: "Semester timelines & BTEB milestones",
    href: "/academics#calendar",
    category: "academic",
  },
  {
    label: "Class Routine",
    description: "Morning & Day shift schedules",
    href: "/academics#routine",
    category: "academic",
  },
  {
    label: "Exam Results",
    description: "BTEB board & semester results",
    href: "https://bteb.gov.bd",
    external: true,
    category: "academic",
  },
  {
    label: "Citizen Charter",
    description: "Official public service standards",
    href: "https://feni.polytech.gov.bd",
    external: true,
    category: "official",
  },
  {
    label: "Forms & Downloads",
    description: "Syllabus, Probidhan & circulars",
    href: "/academics#downloads",
    category: "academic",
  },
  {
    label: "Hostel Info",
    description: "Residential facilities & guidelines",
    href: "/about#infrastructure",
    category: "campus",
  },
  {
    label: "Rover Scouts",
    description: "Co-curricular leadership & service",
    href: "/about#infrastructure",
    category: "campus",
  },
];
