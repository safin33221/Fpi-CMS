export interface IndustryHighlight {
  title: string;
  description: string;
}

export interface JobRole {
  title: string;
  sectorHint: string;
}

export interface LearningStage {
  step: string;
  semesters: string;
  title: string;
  milestone: string;
}

export interface DepartmentVisual {
  src: string;
  alt: string;
  caption: string;
}

export interface DepartmentRichContent {
  slug: string;
  tagline: string;
  editorialOverview: string;
  industryHighlights: [IndustryHighlight, IndustryHighlight, IndustryHighlight];
  publicSectorRoles: JobRole[];
  privateSectorRoles: JobRole[];
  coreSkills: string[];
  learningRoadmap: [LearningStage, LearningStage, LearningStage, LearningStage];
  higherStudyPathways: {
    summary: string;
    options: string[];
  };
  visuals: [DepartmentVisual, DepartmentVisual, DepartmentVisual];
}

export const DEPARTMENTS_RICH_DATA: Record<string, DepartmentRichContent> = {
  "computer-science-and-technology": {
    slug: "computer-science-and-technology",
    tagline:
      "Build production software, resilient networks, and digital infrastructure powering Bangladesh's economy.",
    editorialOverview:
      "Computer Science & Technology trains SSC graduates into hands-on software developers, network administrators, and IT support engineers under BTEB Probidhan-2022. Across 8 semesters of coding labs, database design, and hardware troubleshooting, students graduate ready for both government ICT roles and global tech teams.",
    industryHighlights: [
      {
        title: "Accelerating Digital Economy & ICT Expansion",
        description:
          "Government e-services, banking modernization, fintech, and telecom operators across Bangladesh continually recruit diploma IT technologists to build and maintain mission-critical systems.",
      },
      {
        title: "Global Remote Work & Software Export Demand",
        description:
          "Practical proficiency in web engineering, databases, and cloud infrastructure opens immediate pathways to local software firms, international outsourcing teams, and independent freelance engineering.",
      },
      {
        title: "Hardware, Networking & Cybersecurity Backbone",
        description:
          "Every enterprise, hospital, university, and ISP relies on trained technicians for structured cabling, router switching, server administration, and secure endpoint operations.",
      },
    ],
    publicSectorRoles: [
      {
        title: "Sub-Assistant Engineer (IT / ICT)",
        sectorHint: "BCC, ICT Division, BTCL, Ministries & Autonomous Bodies",
      },
      {
        title: "Assistant Programmer / Computer Operator",
        sectorHint: "Public Sector Banks, Bangladesh Bank & Govt. Directorates",
      },
      {
        title: "Junior Instructor (Computer Science)",
        sectorHint: "Government Polytechnic Institutes & Technical Schools (DTE)",
      },
      {
        title: "Network & Data Center Technician",
        sectorHint: "National Data Center, Power Grid & Railway IT Wings",
      },
    ],
    privateSectorRoles: [
      {
        title: "Junior Software & Full-Stack Web Developer",
        sectorHint: "Software Companies, SaaS Startups & Digital Agencies",
      },
      {
        title: "Network & System Administrator",
        sectorHint: "ISPs, Telecom Operators & Enterprise IT Departments",
      },
      {
        title: "Database & Technical Support Engineer",
        sectorHint: "Private Banks, E-Commerce Platforms & ERP Vendors",
      },
      {
        title: "UI/UX Developer, DevOps Intern & Freelance Engineer",
        sectorHint: "Global Remote Product Teams & International Marketplaces",
      },
    ],
    coreSkills: [
      "C, Python & Java",
      "Full-Stack Web Engineering",
      "SQL & Database Design",
      "Computer Networking (TCP/IP)",
      "Linux & Server Administration",
      "Microprocessor & Digital Logic",
      "Git & Software Testing",
      "Hardware Diagnostics",
    ],
    learningRoadmap: [
      {
        step: "01",
        semesters: "Semesters 1–2",
        title: "Foundations & Logic",
        milestone:
          "Engineering math, physics, computer fundamentals, C programming basics, and digital hardware assembly.",
      },
      {
        step: "02",
        semesters: "Semesters 3–5",
        title: "Core Tech & Labs",
        milestone:
          "Data structures, OOP with Java/Python, relational databases, web development, and routing/switching labs.",
      },
      {
        step: "03",
        semesters: "Semesters 6–7",
        title: "Specialization & Projects",
        milestone:
          "System analysis, cybersecurity fundamentals, microprocessor interfacing, and a live capstone software project.",
      },
      {
        step: "04",
        semesters: "Semester 8",
        title: "Industrial Attachment",
        milestone:
          "12–16 weeks of full-time supervised engineering placement at software firms, ISPs, or government IT centers.",
      },
    ],
    higherStudyPathways: {
      summary:
        "Graduates are eligible for direct admission into B.Sc. in Computer Science & Engineering (CSE) at DUET, Gazipur, as well as private universities with credit waivers and international vendor certifications.",
      options: [
        "B.Sc. in CSE at DUET (Dhaka University of Engineering & Technology)",
        "B.Sc. in CSE / Software Engineering at UGC-approved Universities",
        "Cisco CCNA, CompTIA Network+/Security+ & Cloud Practitioner Certifications",
      ],
    },
    visuals: [
      {
        src: "/images/departments/computer-science-and-technology-1.jpg",
        alt: "Computer networking and server rack laboratory",
        caption: "Structured networking rack, managed switches, and patch-panel infrastructure lab.",
      },
      {
        src: "/images/departments/computer-science-and-technology-2.jpg",
        alt: "Clean software engineering workstation desk",
        caption: "Software engineering workspace for full-stack web, database, and algorithm development.",
      },
      {
        src: "/images/departments/computer-science-and-technology-3.jpg",
        alt: "Microprocessor and digital electronics workbench",
        caption: "Digital logic, microprocessor interfacing, and embedded circuit prototyping bench.",
      },
    ],
  },

  civil: {
    slug: "civil",
    tagline:
      "Design, survey, and supervise the bridges, highways, buildings, and water systems shaping modern Bangladesh.",
    editorialOverview:
      "Civil Technology equips students with practical command over structural drafting, land surveying, concrete testing, and site supervision. Grounded in BTEB Probidhan-2022 laboratory work, graduates step directly into national infrastructure projects and construction management.",
    industryHighlights: [
      {
        title: "Continuous National Infrastructure Growth",
        description:
          "Highways, bridges, metro transit, river embankments, and municipal buildings create steady, long-term demand for skilled Sub-Assistant Civil Engineers across every district.",
      },
      {
        title: "Largest Public-Sector Recruitment Track",
        description:
          "Civil Technology consistently represents one of the highest government recruitment quotas across LGED, PWD, RHD, BWDB, Bangladesh Railway, and City Corporations.",
      },
      {
        title: "Real Estate, CAD Drafting & Overseas Careers",
        description:
          "Strong skills in AutoCAD, estimating, and quality control unlock careers in private developers, consulting firms, and major construction markets in the Middle East and Southeast Asia.",
      },
    ],
    publicSectorRoles: [
      {
        title: "Sub-Assistant Engineer (Civil)",
        sectorHint: "LGED, PWD, Roads & Highways (RHD) & BWDB",
      },
      {
        title: "Sub-Assistant Engineer (Infrastructure)",
        sectorHint: "Bangladesh Railway, DPHE, RAJUK & City Corporations",
      },
      {
        title: "Surveyor & Estimator",
        sectorHint: "Public Works, District Councils & Land Development Authorities",
      },
      {
        title: "Junior Instructor (Civil)",
        sectorHint: "Government Polytechnic Institutes & Technical Institutions",
      },
    ],
    privateSectorRoles: [
      {
        title: "Site Supervision & Execution Engineer",
        sectorHint: "Real Estate Developers & EPC Construction Contractors",
      },
      {
        title: "Structural CAD Draftsperson & BIM Modeler",
        sectorHint: "Engineering Consultancies & Structural Design Studios",
      },
      {
        title: "Quantity Surveyor & Project Estimator",
        sectorHint: "Commercial Builders, Steel Fabricators & Contracting Firms",
      },
      {
        title: "Concrete & Geotechnical QA/QC Technician",
        sectorHint: "Ready-Mix Plants, Testing Labs & Highway Projects",
      },
    ],
    coreSkills: [
      "Total Station & Levelling",
      "AutoCAD 2D/3D Drafting",
      "RCC & Steel Detailing",
      "Concrete Material Testing",
      "Estimating & Costing (BOQ)",
      "Hydraulics & Plumbing",
      "Soil Mechanics Basics",
      "Site Supervision & Safety",
    ],
    learningRoadmap: [
      {
        step: "01",
        semesters: "Semesters 1–2",
        title: "Foundations & Drawing",
        milestone:
          "Engineering mechanics, materials science, manual building drawing, and basic carpentry/plumbing workshops.",
      },
      {
        step: "02",
        semesters: "Semesters 3–5",
        title: "Core Tech & Labs",
        milestone:
          "Field surveying, strength of materials, concrete testing lab, hydraulics, and structural mechanics.",
      },
      {
        step: "03",
        semesters: "Semesters 6–7",
        title: "Specialization & Projects",
        milestone:
          "RCC design fundamentals, transportation & geotechnical engineering, BOQ estimating, and CAD design studio.",
      },
      {
        step: "04",
        semesters: "Semester 8",
        title: "Industrial Attachment",
        milestone:
          "12–16 weeks of on-site supervision and engineering office training with LGED, PWD, or major construction firms.",
      },
    ],
    higherStudyPathways: {
      summary:
        "Civil Technology graduates regularly advance to B.Sc. in Civil Engineering at DUET or accredited universities, expanding into chartered structural design and senior project management.",
      options: [
        "B.Sc. in Civil Engineering at DUET, Gazipur",
        "B.Sc. in Civil Engineering at UGC-approved Universities (Evening/Regular)",
        "Professional AutoCAD Civil 3D, ETABS & Project Management Certifications",
      ],
    },
    visuals: [
      {
        src: "/images/departments/civil-1.jpg",
        alt: "Surveying total station instrument on campus field",
        caption: "Precision total station and levelling instrumentation for land and highway surveying.",
      },
      {
        src: "/images/departments/civil-2.jpg",
        alt: "Structural blueprints and engineering drafting desk",
        caption: "Structural working drawings, scale detailing, and construction estimation studio.",
      },
      {
        src: "/images/departments/civil-3.jpg",
        alt: "Civil engineering concrete material testing laboratory",
        caption: "Concrete cylinder compression testing and aggregate sieve analysis laboratory.",
      },
    ],
  },

  electrical: {
    slug: "electrical",
    tagline:
      "Master power generation, substation protection, industrial motors, and automated electrical control systems.",
    editorialOverview:
      "Electrical Technology prepares students to install, test, and maintain power distribution networks, AC/DC machines, and industrial automation panels. Hands-on winding shops and switchgear labs build the diagnostic confidence demanded by power utilities and factories.",
    industryHighlights: [
      {
        title: "Backbone of National Power & Grid Utilities",
        description:
          "Expanded power generation, grid substations, and rural electrification keep Electrical Sub-Assistant Engineers in continuous demand across public utilities.",
      },
      {
        title: "Industrial Automation & Manufacturing Growth",
        description:
          "Textile mills, pharmaceuticals, steel plants, and food processing factories depend on electrical technologists for motor drives, PLC panels, and uninterrupted plant power.",
      },
      {
        title: "Renewable Energy & Smart Building Systems",
        description:
          "Solar mini-grids, energy-efficient switchgear, and modern commercial MEP installations offer high-growth career tracks both domestically and abroad.",
      },
    ],
    publicSectorRoles: [
      {
        title: "Sub-Assistant Engineer (Electrical)",
        sectorHint: "BPDB, PGCB, BREB, DESCO, DPDC, NESCO & WZPDCL",
      },
      {
        title: "Substation & Power Plant Operator",
        sectorHint: "APSCL, EGCB, NWPGCL & Public Power Stations",
      },
      {
        title: "Electrical Maintenance Technologist",
        sectorHint: "PWD, Bangladesh Railway, WASA & Public Hospitals",
      },
      {
        title: "Junior Instructor (Electrical)",
        sectorHint: "Government Polytechnic Institutes & Technical Training Centers",
      },
    ],
    privateSectorRoles: [
      {
        title: "Industrial Electrical Maintenance Engineer",
        sectorHint: "RMG, Textile, Cement, Steel & Pharmaceutical Plants",
      },
      {
        title: "Switchgear, Transformer & Panel Engineer",
        sectorHint: "Electrical Equipment Manufacturers & EPC Contractors",
      },
      {
        title: "PLC & Industrial Automation Technician",
        sectorHint: "Automated Manufacturing Lines & Packaging Industries",
      },
      {
        title: "MEP & Solar PV Installation Supervisor",
        sectorHint: "Commercial Building Contractors & Renewable Energy Firms",
      },
    ],
    coreSkills: [
      "AC & DC Machines",
      "Power Transmission & Grid",
      "Switchgear & Protection",
      "PLC & Relay Logic Control",
      "Industrial Wiring & Earthing",
      "Electrical Instrumentation",
      "AutoCAD Electrical",
      "Substation Safety & Testing",
    ],
    learningRoadmap: [
      {
        step: "01",
        semesters: "Semesters 1–2",
        title: "Foundations & Circuits",
        milestone:
          "DC/AC circuit analysis, electrical house wiring practice, safety protocols, and foundational sciences.",
      },
      {
        step: "02",
        semesters: "Semesters 3–5",
        title: "Core Tech & Labs",
        milestone:
          "Transformers, AC/DC machines, motor winding workshop, electrical measurements, and electronics labs.",
      },
      {
        step: "03",
        semesters: "Semesters 6–7",
        title: "Specialization & Projects",
        milestone:
          "Generation, transmission & distribution, switchgear protection, PLC controls, and installation estimating.",
      },
      {
        step: "04",
        semesters: "Semester 8",
        title: "Industrial Attachment",
        milestone:
          "12–16 weeks of supervised substation, power plant, or industrial electrical maintenance attachment.",
      },
    ],
    higherStudyPathways: {
      summary:
        "Electrical graduates have a direct, high-demand track into B.Sc. in Electrical & Electronic Engineering (EEE) at DUET and UGC-approved universities, plus government electrical supervisor licensing.",
      options: [
        "B.Sc. in EEE at DUET (Dhaka University of Engineering & Technology)",
        "B.Sc. in EEE at Private & Public Engineering Universities",
        "Electricity Licensing Board (ABC) Supervisor License & PLC Certifications",
      ],
    },
    visuals: [
      {
        src: "/images/departments/electrical-1.jpg",
        alt: "Industrial electrical switchgear control panel",
        caption: "Switchgear protection, circuit breaker training board, and industrial distribution wiring.",
      },
      {
        src: "/images/departments/electrical-2.jpg",
        alt: "Electrical machines and AC induction motor workshop",
        caption: "AC/DC electrical machines, stator winding diagnostics, and precision testing bench.",
      },
      {
        src: "/images/departments/electrical-3.jpg",
        alt: "Electrical instrumentation and PLC measurement workbench",
        caption: "Instrumentation, oscilloscope waveform analysis, and PLC automation laboratory.",
      },
    ],
  },

  mechanical: {
    slug: "mechanical",
    tagline:
      "Engineer precision machinery, manufacturing systems, thermal processes, and industrial production lines.",
    editorialOverview:
      "Mechanical Technology builds versatile diploma engineers skilled in precision machining, welding, thermodynamics, fluid mechanics, and CAD/CAM drafting. Through extensive machine shop and foundry training, students master how physical industrial systems are built and maintained.",
    industryHighlights: [
      {
        title: "Core Engine of Manufacturing & Heavy Industry",
        description:
          "Shipyards, railways, steel re-rolling mills, cement plants, and garment machinery lines all rely on mechanical technologists for production uptime and fabrication.",
      },
      {
        title: "CNC Precision Machining & CAD/CAM Modernization",
        description:
          "Modern factories increasingly adopt computer-aided design and CNC tooling, creating strong career growth for diploma graduates fluent in both shop-floor machining and CAD.",
      },
      {
        title: "Versatile Mobility Across Sectors & Abroad",
        description:
          "Mechanical fundamentals transfer seamlessly across energy, HVAC, maritime, automotive, and international industrial maintenance careers.",
      },
    ],
    publicSectorRoles: [
      {
        title: "Sub-Assistant Engineer (Mechanical)",
        sectorHint: "Bangladesh Railway, BIWTA, Chittagong Port & Dockyards",
      },
      {
        title: "Power Plant & Utility Mechanical Engineer",
        sectorHint: "BPDB, WASA, Petrobangla Subsidiaries & Sugar/Fertilizer Mills",
      },
      {
        title: "Workshop & Fleet Maintenance Officer",
        sectorHint: "BRTC, PWD Mechanical Division & Public Works Workshops",
      },
      {
        title: "Junior Instructor (Mechanical)",
        sectorHint: "Government Polytechnic Institutes & Technical Schools",
      },
    ],
    privateSectorRoles: [
      {
        title: "Production & CNC Machine Shop Supervisor",
        sectorHint: "Precision Engineering, Metal Fabrication & Agro-Machinery",
      },
      {
        title: "Plant Maintenance & Utility Engineer",
        sectorHint: "Cement, Steel, Ceramic, Textile & FMCG Factories",
      },
      {
        title: "CAD/CAM Draftsperson & Product Designer",
        sectorHint: "Industrial Design Houses & Component Manufacturers",
      },
      {
        title: "HVAC, Boiler & Refrigeration Technologist",
        sectorHint: "Commercial Complexes, Cold Storage & Industrial Plants",
      },
    ],
    coreSkills: [
      "Lathe & CNC Machining",
      "SolidWorks & AutoCAD",
      "Thermodynamics & Heat",
      "Fluid Mechanics & Pumps",
      "Welding & Foundry Practice",
      "Metallurgy & Metrology",
      "Machine Element Design",
      "Preventive Maintenance",
    ],
    learningRoadmap: [
      {
        step: "01",
        semesters: "Semesters 1–2",
        title: "Foundations & Fitting",
        milestone:
          "Engineering drawing, bench fitting, sheet metal, foundry basics, and applied physics/mathematics.",
      },
      {
        step: "02",
        semesters: "Semesters 3–5",
        title: "Core Tech & Labs",
        milestone:
          "Machine shop lathe operations, metallurgy, strength of materials, fluid mechanics, and welding practice.",
      },
      {
        step: "03",
        semesters: "Semesters 6–7",
        title: "Specialization & Projects",
        milestone:
          "Thermodynamics, design of machine elements, CAD/CAM modeling, industrial management, and capstone fabrication.",
      },
      {
        step: "04",
        semesters: "Semester 8",
        title: "Industrial Attachment",
        milestone:
          "12–16 weeks of hands-on floor training in manufacturing plants, railway workshops, or maritime dockyards.",
      },
    ],
    higherStudyPathways: {
      summary:
        "Mechanical graduates qualify for B.Sc. in Mechanical Engineering (ME) or Industrial & Production Engineering (IPE) at DUET and leading universities.",
      options: [
        "B.Sc. in Mechanical Engineering (ME) at DUET, Gazipur",
        "B.Sc. in Industrial & Production Engineering (IPE) at Accredited Universities",
        "SolidWorks CSWA/CSWP, CNC Programming & NDT Inspection Certifications",
      ],
    },
    visuals: [
      {
        src: "/images/departments/mechanical-1.jpg",
        alt: "Precision metalworking lathe and CNC workshop",
        caption: "Machine shop equipped with precision lathes, milling tools, and fabrication benches.",
      },
      {
        src: "/images/departments/mechanical-2.jpg",
        alt: "Precision steel gears, vernier caliper, and CAD sheet",
        caption: "Mechanical metrology, gear tolerances, and engineering CAD drafting standards.",
      },
      {
        src: "/images/departments/mechanical-3.jpg",
        alt: "Fluid mechanics and hydraulic test laboratory",
        caption: "Fluid mechanics, hydraulic pipe flow, and pressure measurement test rig.",
      },
    ],
  },

  power: {
    slug: "power",
    tagline:
      "Specialize in internal combustion engines, power plant turbines, automotive diagnostics, and thermal energy systems.",
    editorialOverview:
      "Power Technology combines mechanical energy conversion with automotive and power-generation engineering. Students gain direct workshop fluency in IC engine overhauling, generator sets, refrigeration, and plant utilities for energy and transport sectors.",
    industryHighlights: [
      {
        title: "Captive Power & Utility Generation Operations",
        description:
          "Industrial zones, private power plants, and public generation stations require dedicated Power technologists to operate and maintain gas, diesel, and steam prime movers.",
      },
      {
        title: "Modern Automotive & Heavy Fleet Diagnostics",
        description:
          "Expanding commercial fleets, modern EFI/hybrid vehicles, and authorized service centers offer immediate employment in automotive diagnostics and workshop supervision.",
      },
      {
        title: "HVAC, Refrigeration & Clean Energy Transition",
        description:
          "Industrial chillers, cold-chain logistics, and hybrid solar-thermal installations broaden career avenues across commercial utilities and Gulf-region energy firms.",
      },
    ],
    publicSectorRoles: [
      {
        title: "Sub-Assistant Engineer (Power / Mechanical)",
        sectorHint: "BPDB, APSCL, EGCB, NWPGCL & Public Power Plants",
      },
      {
        title: "Transport & Heavy Equipment Inspector",
        sectorHint: "BRTA, BRTC, Roads & Highways & Port Authorities",
      },
      {
        title: "Boiler, Pump & Utility Technician",
        sectorHint: "WASA, Public Hospitals, Railways & Petrobangla Units",
      },
      {
        title: "Junior Instructor (Power)",
        sectorHint: "Government Polytechnic Institutes & Technical Centers",
      },
    ],
    privateSectorRoles: [
      {
        title: "Captive Power Plant & Generator Engineer",
        sectorHint: "Textile Mills, Steel Plants & Industrial Estates",
      },
      {
        title: "Automotive Service & Diagnostics Supervisor",
        sectorHint: "Authorized Vehicle Dealerships & Heavy Fleet Workshops",
      },
      {
        title: "HVAC & Industrial Refrigeration Technician",
        sectorHint: "Cold Storage, Pharmaceuticals & Commercial Towers",
      },
      {
        title: "Energy Utility & Solar Hybrid Operator",
        sectorHint: "Independent Power Producers (IPPs) & EPC Contractors",
      },
    ],
    coreSkills: [
      "IC Engine Overhauling",
      "Power Plant & Turbines",
      "Automotive Diagnostics",
      "Gas & Diesel Generators",
      "HVAC & Refrigeration",
      "Fuels & Combustion",
      "Boiler & Steam Safety",
      "Thermal Energy Systems",
    ],
    learningRoadmap: [
      {
        step: "01",
        semesters: "Semesters 1–2",
        title: "Foundations & Workshop",
        milestone:
          "Engineering sciences, basic machine shop, hand tools, and foundational automotive chassis concepts.",
      },
      {
        step: "02",
        semesters: "Semesters 3–5",
        title: "Core Tech & Labs",
        milestone:
          "Petrol and diesel IC engines, fuel injection systems, transmission diagnostics, and thermal labs.",
      },
      {
        step: "03",
        semesters: "Semesters 6–7",
        title: "Specialization & Projects",
        milestone:
          "Steam and gas power plants, refrigeration & air-conditioning, energy auditing, and engine project work.",
      },
      {
        step: "04",
        semesters: "Semester 8",
        title: "Industrial Attachment",
        milestone:
          "12–16 weeks of supervised placement in power generation plants, IPPs, or major automotive service centers.",
      },
    ],
    higherStudyPathways: {
      summary:
        "Power Technology graduates can pursue B.Sc. in Mechanical Engineering or Energy Engineering at DUET and UGC-approved universities, alongside boiler and automotive diagnostics credentials.",
      options: [
        "B.Sc. in Mechanical Engineering (ME) at DUET, Gazipur",
        "B.Sc. in Mechanical / Automotive / Energy Engineering at Universities",
        "Government Boiler Operator Certification & Modern Automotive EFI Diagnostics",
      ],
    },
    visuals: [
      {
        src: "/images/departments/power-1.jpg",
        alt: "Cutaway internal combustion engine training stand",
        caption: "Sectioned multi-cylinder IC engine rig for valve timing, fuel, and combustion training.",
      },
      {
        src: "/images/departments/power-2.jpg",
        alt: "Power generator and turbine utility training bay",
        caption: "Industrial generator, steam piping, and power plant operational monitoring bay.",
      },
      {
        src: "/images/departments/power-3.jpg",
        alt: "Solar photovoltaic and HVAC refrigeration test bench",
        caption: "Thermal energy, HVAC refrigeration cycle, and solar photovoltaic testing bench.",
      },
    ],
  },

  architecture: {
    slug: "architecture",
    tagline:
      "Shape functional, climate-responsive buildings through studio design, working drawings, and 3D BIM visualization.",
    editorialOverview:
      "Architecture Technology nurtures spatial creativity paired with disciplined construction documentation. Students progress from hand-drafted architectural graphics and physical scale models to 2D/3D CAD, BIM detailing, and sustainable building codes.",
    industryHighlights: [
      {
        title: "Urbanization & Modern Building Standards",
        description:
          "Growing cities, educational campuses, hospitals, and commercial complexes require trained architectural technologists who translate concepts into compliant working drawings.",
      },
      {
        title: "High Demand for CAD, BIM & 3D Visualization",
        description:
          "Fluency in AutoCAD, Revit, SketchUp, and photorealistic rendering unlocks roles in top architectural studios as well as international remote BIM drafting teams.",
      },
      {
        title: "Interior Design & Sustainable Construction",
        description:
          "Commercial interiors, hospitality spaces, and green factory buildings offer vibrant creative and entrepreneurial pathways for diploma architecture graduates.",
      },
    ],
    publicSectorRoles: [
      {
        title: "Sub-Assistant Architect / Estimator",
        sectorHint: "Department of Architecture (DoA), PWD & RAJUK",
      },
      {
        title: "Architectural Draftsperson",
        sectorHint: "City Corporations, Municipalities & Housing Authorities",
      },
      {
        title: "Campus & Facility Planning Assistant",
        sectorHint: "Public Universities, Education Engineering Dept. (EED) & LGED",
      },
      {
        title: "Junior Instructor (Architecture)",
        sectorHint: "Government Polytechnic Institutes & Technical Institutions",
      },
    ],
    privateSectorRoles: [
      {
        title: "Architectural Technologist & CAD Specialist",
        sectorHint: "Architectural Consultancies & Engineering Design Firms",
      },
      {
        title: "BIM Modeler & 3D Visualization Artist",
        sectorHint: "Real Estate Developers & Global Remote BIM Studios",
      },
      {
        title: "Interior Design & Working Drawing Associate",
        sectorHint: "Interior Architecture Studios & Retail/Hospitality Brands",
      },
      {
        title: "Site Documentation & Model-Making Specialist",
        sectorHint: "Design-Build Firms & Exhibition/Landscape Consultancies",
      },
    ],
    coreSkills: [
      "Architectural Design Studio",
      "AutoCAD & Revit (BIM)",
      "3D Modeling & Rendering",
      "Working Drawings & BNBC",
      "Physical Scale Modeling",
      "Building Construction",
      "Interior Spatial Planning",
      "Architectural Graphics",
    ],
    learningRoadmap: [
      {
        step: "01",
        semesters: "Semesters 1–2",
        title: "Graphics & Foundations",
        milestone:
          "Architectural lettering, orthographic projection, freehand sketching, basic design principles, and model craft.",
      },
      {
        step: "02",
        semesters: "Semesters 3–5",
        title: "Design Studio & Construction",
        milestone:
          "Residential and civic design studios, building materials, construction detailing, and 2D/3D CAD workflows.",
      },
      {
        step: "03",
        semesters: "Semesters 6–7",
        title: "BIM, Codes & Portfolio",
        milestone:
          "Working drawings, BNBC building codes, environmental services, urban basics, and final architectural thesis.",
      },
      {
        step: "04",
        semesters: "Semester 8",
        title: "Studio Attachment",
        milestone:
          "12–16 weeks of professional practice inside architectural consultancies, real estate design teams, or public offices.",
      },
    ],
    higherStudyPathways: {
      summary:
        "Architecture Technology graduates can compete for B.Arch admission at DUET and accredited architecture schools, building toward full IAB-accredited architectural practice.",
      options: [
        "B.Arch (Bachelor of Architecture) at DUET, Gazipur",
        "B.Arch / B.Sc. in Interior Architecture at UGC-approved Universities",
        "Autodesk Revit BIM, Rhino/V-Ray & Sustainable Green Building Credentials",
      ],
    },
    visuals: [
      {
        src: "/images/departments/architecture-1.jpg",
        alt: "Architectural scale model on bright studio drafting table",
        caption: "Physical architectural scale modeling for spatial proportion and massing studies.",
      },
      {
        src: "/images/departments/architecture-2.jpg",
        alt: "Architectural drafting desk with T-square and elevation sketches",
        caption: "Manual architectural graphics, scale drafting, and material specification studio.",
      },
      {
        src: "/images/departments/architecture-3.jpg",
        alt: "Architectural CAD and 3D BIM visualization workstation",
        caption: "2D/3D CAD documentation and BIM building modeling studio workstation.",
      },
    ],
  },

  "non-tech": {
    slug: "non-tech",
    tagline:
      "Building the analytical mathematics, applied science, and technical communication backbone for every FPI engineer.",
    editorialOverview:
      "The Non-Tech Department delivers core Mathematics, Applied Physics, Engineering Chemistry, Communicative English, and Industrial Management across all six Diploma-in-Engineering technologies. It forms the rigorous scientific foundation students rely on for both BTEB board exams and DUET higher-study admission.",
    industryHighlights: [
      {
        title: "Scientific Foundation for All Six Technologies",
        description:
          "Every structural calculation, electrical circuit equation, thermodynamic cycle, and computer algorithm rests on the mathematics and physics mastered in the first four semesters.",
      },
      {
        title: "Competitive Edge for DUET & B.Sc. Admission",
        description:
          "Strong command over Engineering Mathematics, Physics, Chemistry, and English directly determines success in the DUET admission test and national engineering recruitment exams.",
      },
      {
        title: "Workplace Communication & Industrial Management",
        description:
          "Technical report writing, professional English, ethics, and business management prepare diploma engineers to lead teams and communicate clearly with clients and supervisors.",
      },
    ],
    publicSectorRoles: [
      {
        title: "DUET & Higher Engineering Readiness",
        sectorHint: "Core non-departmental syllabus (Math, Physics, Chemistry, English) for DUET",
      },
      {
        title: "BCS / PSC Technical Exam Foundation",
        sectorHint: "Analytical reasoning, Bangla, English & Bangladesh Studies preparation",
      },
      {
        title: "Laboratory & Quality Testing Literacy",
        sectorHint: "Scientific measurement standards across public engineering labs",
      },
    ],
    privateSectorRoles: [
      {
        title: "Technical Documentation & Reporting",
        sectorHint: "Clear engineering logs, BOQs, SOPs & client communication",
      },
      {
        title: "Industrial Supervision & Management",
        sectorHint: "Team coordination, workplace safety, ethics & project scheduling",
      },
      {
        title: "Global Career & English Fluency",
        sectorHint: "International interviews, remote collaboration & technical manuals",
      },
    ],
    coreSkills: [
      "Engineering Mathematics I–III",
      "Applied Physics I & II",
      "Engineering Chemistry",
      "Technical English Writing",
      "Analytical Problem Solving",
      "Lab Measurement Precision",
      "Industrial Management",
      "Professional Ethics",
    ],
    learningRoadmap: [
      {
        step: "01",
        semesters: "Semester 1",
        title: "Core Math & Science",
        milestone:
          "Algebra, trigonometry, applied physics mechanics, and foundational communicative English.",
      },
      {
        step: "02",
        semesters: "Semester 2",
        title: "Calculus & Chemistry",
        milestone:
          "Differential calculus, engineering chemistry lab titrations, electricity/optics physics, and Bangla.",
      },
      {
        step: "03",
        semesters: "Semesters 3–4",
        title: "Applied Analysis",
        milestone:
          "Integral calculus, vectors, social science, Bangladesh studies, and technical report writing.",
      },
      {
        step: "04",
        semesters: "Semesters 5–7",
        title: "Management & Readiness",
        milestone:
          "Business organization, industrial management, entrepreneurship, and professional career communication.",
      },
    ],
    higherStudyPathways: {
      summary:
        "Non-Tech faculty mentor students across all six technologies to build the analytical and scientific fluency needed for DUET admission and B.Sc. engineering success.",
      options: [
        "DUET Non-Departmental Admission Foundation (Mathematics, Physics, Chemistry, English)",
        "BTEB Board Examination Excellence across Semesters 1–4",
        "Technical Communication & Industrial Leadership Readiness",
      ],
    },
    visuals: [
      {
        src: "/images/departments/non-tech-1.jpg",
        alt: "Applied physics laboratory bench with optical instruments",
        caption: "Applied Physics laboratory for optics, mechanics, and precision measurement experiments.",
      },
      {
        src: "/images/departments/non-tech-2.jpg",
        alt: "Engineering chemistry laboratory titration bench",
        caption: "Engineering Chemistry laboratory for volumetric analysis and materials science.",
      },
      {
        src: "/images/departments/non-tech-3.jpg",
        alt: "Engineering mathematics and technical study library table",
        caption: "Mathematics, technical communication, and analytical study resources.",
      },
    ],
  },
};

export function getDepartmentRichContent(
  slug: string
): DepartmentRichContent | undefined {
  return DEPARTMENTS_RICH_DATA[slug];
}
