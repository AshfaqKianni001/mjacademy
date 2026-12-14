export type ForceSlug = "army" | "navy" | "paf";

export interface TestSectionPattern {
  title: string;
  mcqs: string; // e.g., "84 MCQs (Verify official)"
  time: string; // e.g., "30 Minutes (Verify official)"
  note: string;
}

export interface Course {
  force: ForceSlug;
  slug: string;
  name: string;
  shortName: string;
  categoryTag: string;
  tagline: string;
  image: string;
  popular?: boolean;
  overview: string;
  eligibilitySummary: {
    gender: string;
    education: string;
    age: string;
    maritalStatus: string;
  };
  selectionStages: string[];
  tips: string[];
  jobDetails: {
    ageLimit: string;
    education: string;
    physicalStandards: {
      height: string;
      weight: string;
      vision: string;
      running: string;
    };
    howToApply: string[];
    importantDates: {
      label: string;
      value: string;
    }[];
    officialSourceName: string;
    officialSourceUrl: string;
  };
  testPattern: {
    verbal: TestSectionPattern;
    nonVerbal: TestSectionPattern;
    academic: TestSectionPattern;
  };
}

export interface ForceInfo {
  slug: ForceSlug;
  name: string;
  shortName: string;
  hubSlug: "join-army" | "join-navy" | "join-paf";
  tagline: string;
  description: string;
  heroImage: string;
  officialPortal: string;
}

export const FORCES: Record<ForceSlug, ForceInfo> = {
  army: {
    slug: "army",
    name: "Pakistan Army",
    shortName: "Army",
    hubSlug: "join-army",
    tagline: "Lead with Honor — Commissioned, Medical, Technical & Soldier Entries",
    description:
      "Prepare for Pakistan Army initial intelligence tests, academic exams, physical standards, and ISSB interviews with structured study material from MJ Forces Academy.",
    heroImage: "/images/army/Kakul-RealImage.jpg",
    officialPortal: "https://www.joinpakarmy.gov.pk",
  },
  navy: {
    slug: "navy",
    name: "Pakistan Navy",
    shortName: "Navy",
    hubSlug: "join-navy",
    tagline: "Guardians of the Sea — PN Cadet, Sailors, FMT & Special Services",
    description:
      "Comprehensive preparation for Pakistan Navy computer-based initial tests, physical standards, medical screening, and officer selection.",
    heroImage: "/images/navy/images (3).jpg",
    officialPortal: "https://www.joinpaknavy.gov.pk",
  },
  paf: {
    slug: "paf",
    name: "Pakistan Air Force",
    shortName: "PAF",
    hubSlug: "join-paf",
    tagline: "Second to None — General Duty Pilot, Aeronautical Engineering & Airmen",
    description:
      "Focused preparation for PAF initial intelligence, physics, mathematics, English, and aviation-oriented screening tests.",
    heroImage: "/images/paf/images.jpg",
    officialPortal: "https://www.joinpaf.gov.pk",
  },
};

// TODO: verify exact test pattern numbers (MCQ counts & durations) with official AS&RC / PNRC / PAF I&S notices before publishing.
const DEFAULT_OFFICER_PATTERN = {
  verbal: {
    title: "Verbal Intelligence",
    mcqs: "84 MCQs (Verify official)",
    time: "30 Mins (Verify official)",
    note: "Analogy, series, coding-decoding, blood relations & logical reasoning.",
  },
  nonVerbal: {
    title: "Non-Verbal Intelligence",
    mcqs: "64 MCQs (Verify official)",
    time: "30 Mins (Verify official)",
    note: "Figure series, matrix completion, mirror/water images & odd-one-out.",
  },
  academic: {
    title: "Academic Test",
    mcqs: "50 MCQs (Verify official)",
    time: "25–30 Mins (Verify official)",
    note: "English, Mathematics, Pakistan Studies, Islamic Studies & General Knowledge.",
  },
};

const DEFAULT_SOLDIER_SAILOR_PATTERN = {
  verbal: {
    title: "Verbal Intelligence",
    mcqs: "50–60 MCQs (Verify official)",
    time: "25–30 Mins (Verify official)",
    note: "Basic verbal reasoning, sequences, and comprehension.",
  },
  nonVerbal: {
    title: "Non-Verbal Intelligence",
    mcqs: "40–50 MCQs (Verify official)",
    time: "20–25 Mins (Verify official)",
    note: "Pattern recognition, figure series, and visual classification.",
  },
  academic: {
    title: "Academic Test",
    mcqs: "50 MCQs (Verify official)",
    time: "30 Mins (Verify official)",
    note: "Matric-level English, Mathematics, Islamiat & Pakistan Studies.",
  },
};

export const COURSES: Course[] = [
  // ==================== PAKISTAN ARMY (8) ====================
  {
    force: "army",
    slug: "pma-long-course",
    name: "PMA Long Course",
    shortName: "PMA LC",
    categoryTag: "Permanent Commission",
    tagline: "Initial test, physical & ISSB preparation for Pakistan Military Academy Kakul.",
    image: "/images/army/hero-cadetsReal.jpg",
    popular: true,
    overview:
      "The Pakistan Military Academy (PMA) Long Course is the premier entry for young men seeking a permanent regular commission as an officer in the Pakistan Army. Selection begins with a computer-based initial intelligence and academic test at Army Selection & Recruitment Centres (AS&RC), followed by physical, medical, initial interview, and ISSB.",
    eligibilitySummary: {
      gender: "Male (Pakistani Citizens)",
      education: "FA / FSc / ICS / A-Levels or Equivalent (Minimum % per official notice)",
      age: "Verify current age bracket on official advertisement (typically late teens to early 20s)",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration at JoinPakArmy",
      "Initial Intelligence Test (Verbal & Non-Verbal)",
      "Initial Academic Test",
      "Physical Efficiency Test & Preliminary Medical",
      "AS&RC Initial Interview",
      "ISSB Psychological, GTO & Deputy President Tests",
      "Final Medical & Merit List",
    ],
    tips: [
      "Practice timed Verbal and Non-Verbal sets daily so you average under 20 seconds per question.",
      "Revise Matric & FSc basics in Mathematics, Pakistan Studies, Islamic Studies, and English grammar.",
      "Build stamina early for the physical test (running, push-ups, sit-ups, chin-ups).",
      "Prepare clear, honest self-description and current affairs knowledge for the AS&RC interview.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (typically 17–22 years for Inter; relaxation/brackets vary by qualification).",
      education: "Intermediate (FA/FSc/ICS/I.Com) or Equivalent / Graduate (check official percentage requirement).",
      physicalStandards: {
        height: "Minimum 5' 4\" (162.5 cm) — TODO: verify with official source",
        weight: "As per Body Mass Index (BMI) chart",
        vision: "As per Army medical standards",
        running: "1.6 km run + push-ups, sit-ups, chin-ups, ditch crossing (verify exact timings)",
      },
      howToApply: [
        "Visit the official Pakistan Army recruitment portal during the announced registration window.",
        "Fill out the online registration form accurately with CNIC/B-Form and academic details.",
        "Download your exam slip showing the AS&RC center, date, and reporting time.",
        "Appear at the AS&RC with original documents and required photographs.",
      ],
      importantDates: [
        { label: "Registration Window", value: "Announced biannually — TODO: verify with official source" },
        { label: "Initial Tests", value: "Scheduled on exam slip after registration" },
        { label: "ISSB Call Letters", value: "Issued to candidates clearing initial stages" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "army",
    slug: "lady-cadet-course",
    name: "Lady Cadet Course (LCC)",
    shortName: "LCC",
    categoryTag: "Female Officer",
    tagline: "Preparation for graduate female candidates joining Pakistan Army as officers.",
    image: "/images/army/ParadeSquad.jpg",
    popular: true,
    overview:
      "The Lady Cadet Course (LCC) offers a Short Service Commission for qualified female graduates in engineering, IT, management, and specialized disciplines. Candidates undergo initial intelligence and subject-specific academic tests before ISSB.",
    eligibilitySummary: {
      gender: "Female (Pakistani Citizens)",
      education: "BS / Masters (16 years education) in announced disciplines",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Initial Intelligence Test (Verbal & Non-Verbal)",
      "Academic / Subject-Relevant Test",
      "Physical & Initial Medical Screening",
      "ISSB Selection",
      "Final Medical & Training at PMA",
    ],
    tips: [
      "Balance general intelligence practice with core concepts from your degree discipline.",
      "Stay updated on Pakistan's current affairs and defense organization basics.",
      "Maintain regular cardio fitness for the physical screening.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source on official LCC advertisement.",
      education: "16 years of education (BS/MSc/MS) in announced Army Corps (Signals, EME, Engineers, Education, etc.).",
      physicalStandards: {
        height: "Minimum 5' 0\" (152.4 cm) — TODO: verify with official source",
        weight: "As per BMI standards",
        vision: "As per Army medical standards",
        running: "1.6 km walk/run within announced standard time",
      },
      howToApply: [
        "Check announced disciplines on the official JoinPakArmy portal.",
        "Complete online registration and print your roll number slip.",
        "Appear for computer-based initial tests at your selected AS&RC.",
      ],
      importantDates: [
        { label: "Registration", value: "Check official JoinPakArmy schedule — TODO: verify with official source" },
        { label: "Initial Test", value: "As printed on candidate slip" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "army",
    slug: "afns",
    name: "AFNS (Nursing Services)",
    shortName: "AFNS",
    categoryTag: "Medical / Nursing",
    tagline: "Armed Forces Nursing Services preparation for BSc Nursing & Trained Nurses.",
    image: "/images/army/GalleryReal.jpg",
    popular: true,
    overview:
      "Armed Forces Nursing Services (AFNS) prepares female candidates for BSc Nursing (4-year program) and commissioned nursing roles in Military Hospitals across Pakistan.",
    eligibilitySummary: {
      gender: "Female",
      education: "FSc (Pre-Medical) or BSc Nursing (for Trained Nurse entry)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried (for BSc Nursing cadets)",
    },
    selectionStages: [
      "Online Registration",
      "Initial Intelligence Test (Verbal & Non-Verbal)",
      "Academic Test (Biology, Chemistry, Physics, English)",
      "Initial Medical & Interview at AS&RC",
      "Final Selection by GHQ Medical Directorate",
    ],
    tips: [
      "Focus strongly on FSc Pre-Medical Biology, Chemistry, and Physics MCQs.",
      "Practice Verbal and Non-Verbal reasoning to secure high initial scores.",
      "Be confident and articulate during the GHQ selection interview.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (differs for BSc Nursing vs Trained Nurses).",
      education: "FSc Pre-Medical (minimum % per official notice) or registered BSc/Diploma Nursing.",
      physicalStandards: {
        height: "Minimum 5' 0\" (152.4 cm) — TODO: verify with official source",
        weight: "As per BMI chart",
        vision: "As per Army medical standards",
        running: "Medical fitness & physical screening as notified",
      },
      howToApply: [
        "Register online at JoinPakArmy when AFNS admissions open.",
        "Select your nearest AS&RC and download the test slip.",
        "Bring attested academic certificates and CNIC/B-Form on test day.",
      ],
      importantDates: [
        { label: "Admissions Notice", value: "Announced annually — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: {
      ...DEFAULT_OFFICER_PATTERN,
      academic: {
        title: "Academic Test",
        mcqs: "50 MCQs (Verify official)",
        time: "25–30 Mins (Verify official)",
        note: "Biology, Chemistry, Physics & English (FSc Pre-Medical level).",
      },
    },
  },
  {
    force: "army",
    slug: "army-medical-cadets",
    name: "Army Medical Cadets (AMC)",
    shortName: "AMC",
    categoryTag: "Medical / MBBS-BDS",
    tagline: "Preparation for Medical Cadet entry into Army Medical College & CMH institutes.",
    image: "/images/army/Kakul-RealImage.jpg",
    overview:
      "Army Medical Cadets (AMC) entry enables FSc (Pre-Medical) students to pursue MBBS or BDS at Army Medical College (AMC) Rawalpindi and affiliated CMH medical colleges, leading to commission in the Army Medical Corps.",
    eligibilitySummary: {
      gender: "Male (and announced categories per notice)",
      education: "FSc (Pre-Medical) / A-Levels with NUMS/MDCAT requirements",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration at JoinPakArmy & NUMS",
      "Initial Intelligence & Academic Test at AS&RC",
      "Medical & Physical Screening",
      "GHQ Selection Board Interview",
      "Final Merit with NUMS Entry Test Score",
    ],
    tips: [
      "Prepare simultaneously for NUMS/MDCAT science subjects and AS&RC intelligence tests.",
      "Review Physics, Chemistry, Biology, and English fundamentals.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source on AMC advertisement.",
      education: "FSc Pre-Medical with minimum marks required by PMDC/NUMS and Army.",
      physicalStandards: {
        height: "Minimum 5' 4\" (162.5 cm) — TODO: verify with official source",
        weight: "As per BMI standards",
        vision: "As per Army medical standards",
        running: "Physical efficiency test per AS&RC instructions",
      },
      howToApply: [
        "Apply separately on JoinPakArmy and NUMS portal as instructed in the official ad.",
        "Complete AS&RC initial tests and medical examination.",
      ],
      importantDates: [
        { label: "Registration", value: "Typically mid-year — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "army",
    slug: "dssc",
    name: "Direct Short Service (DSSC)",
    shortName: "DSSC",
    categoryTag: "Specialist Officer",
    tagline: "Direct Short Service Commission for Doctors, Engineers, Lawyers & Educationists.",
    image: "/images/army/ParadeSquad.jpg",
    overview:
      "Direct Short Service Commission (DSSC) inducts qualified professionals — including MBBS doctors, engineers, psychologists, legal officers, and education specialists — directly as Captains or Majors depending on qualification.",
    eligibilitySummary: {
      gender: "Male / Female (varies by corps)",
      education: "MBBS / BE / Masters / LLB in notified specialties",
      age: "TODO: verify with official source",
      maritalStatus: "Married / Unmarried (per official notice)",
    },
    selectionStages: [
      "Online Registration",
      "Initial Intelligence & Professional Academic Test",
      "Initial Medical & Physical Test",
      "GHQ / ISSB Selection Process",
    ],
    tips: [
      "Refresh core professional degree concepts alongside Verbal/Non-Verbal speed practice.",
      "Prepare clear explanations of your professional experience and motivation to serve.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (varies by corps & qualification).",
      education: "Professional degree recognized by HEC/PEC/PMDC in announced categories.",
      physicalStandards: {
        height: "Per Army standards (Male/Female) — TODO: verify with official source",
        weight: "As per BMI chart",
        vision: "As per Army medical rules",
        running: "1.6 km physical test",
      },
      howToApply: [
        "Select your relevant DSSC category on JoinPakArmy.",
        "Submit online application and appear at AS&RC with verified degree documents.",
      ],
      importantDates: [
        { label: "Induction Cycle", value: "Announced biannually — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "army",
    slug: "technical-cadet-course",
    name: "Technical Cadet Course (TCC)",
    shortName: "TCC",
    categoryTag: "Engineering Commission",
    tagline: "Become an Army Engineer Officer via NUST / MCS / CEME / MCE.",
    image: "/images/army/hero-cadetsReal.jpg",
    popular: true,
    overview:
      "The Technical Cadet Course (TCC) trains FSc (Pre-Engineering) and ICS students at premier military engineering institutions (MCS, CEME, MCE, CAE) for engineering degrees followed by a permanent commission in the Pakistan Army.",
    eligibilitySummary: {
      gender: "Male",
      education: "FSc (Pre-Engineering) / ICS / A-Levels (Physics, Maths, Chem/CS)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Initial Intelligence Test (Verbal & Non-Verbal)",
      "Academic Test (Maths, Physics, Chemistry/CS, English)",
      "Physical & Medical Screening",
      "ISSB & Final Selection",
    ],
    tips: [
      "Master FSc Physics and Mathematics formulas and quick problem-solving.",
      "Practice Non-Verbal spatial reasoning for strong technical aptitude scores.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (typically 17–21 years).",
      education: "FSc Pre-Engineering or ICS with minimum required marks per official ad.",
      physicalStandards: {
        height: "Minimum 5' 4\" (162.5 cm) — TODO: verify with official source",
        weight: "As per BMI standards",
        vision: "As per Army medical standards",
        running: "1.6 km run + physical exercises",
      },
      howToApply: [
        "Register online at JoinPakArmy when TCC induction opens.",
        "Appear at your assigned AS&RC for computer-based initial testing.",
      ],
      importantDates: [
        { label: "Registration", value: "Announced annually — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "army",
    slug: "ict-officers",
    name: "ICT Officers (ICTO)",
    shortName: "ICTO",
    categoryTag: "IT & Cyber",
    tagline: "Commissioned entry for Computer Science, Software Engineering & Cyber specialists.",
    image: "/images/army/GalleryReal.jpg",
    overview:
      "Information & Communication Technology Officers (ICTO) entry recruits BS/BE graduates in Computer Science, Software Engineering, Cyber Security, and IT into technical Army corps.",
    eligibilitySummary: {
      gender: "Male (check notice for specific wings)",
      education: "BS / BE (CS, SE, IT, Telecom, Cyber Security)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried / Married per notice",
    },
    selectionStages: [
      "Online Registration",
      "Initial Intelligence & Technical IT Academic Test",
      "Physical & Medical Screening",
      "ISSB / GHQ Selection Board",
    ],
    tips: [
      "Revise Data Structures, Networking, Databases, OS, and Cyber Security basics.",
      "Practice timed Verbal and Non-Verbal questions.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "4-year BS/BE in Computer Science, Software Engineering, IT, or related field.",
      physicalStandards: {
        height: "Minimum 5' 4\" (162.5 cm) — TODO: verify with official source",
        weight: "As per BMI standards",
        vision: "As per Army medical standards",
        running: "Standard AS&RC physical test",
      },
      howToApply: [
        "Apply online via JoinPakArmy under ICTO category.",
        "Bring HEC-verified transcripts and CNIC to AS&RC.",
      ],
      importantDates: [
        { label: "Schedule", value: "Check official announcements — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "army",
    slug: "soldier-clerk",
    name: "Soldier / Clerk",
    shortName: "Soldier / Clerk",
    categoryTag: "Matric / Inter",
    tagline: "Complete preparation for Sepoy (General Duty), Clerk, Cook & Technical Trades.",
    image: "/images/army/ParadeSquad.jpg",
    popular: true,
    overview:
      "Pakistan Army Soldier (Sepoy) and Clerk entries recruit dedicated Matric and Intermediate pass youth across Pakistan. MJ Forces Academy Karak provides focused coaching in Urdu and English for written, intelligence, and physical tests.",
    eligibilitySummary: {
      gender: "Male",
      education: "Matric (for Soldier) / Intermediate (for Clerk)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried / Married per trade rules",
    },
    selectionStages: [
      "Registration at AS&RC or Online",
      "Physical Measurement & Running Test",
      "Medical Examination",
      "Written & Intelligence Test",
      "Final Merit List",
    ],
    tips: [
      "Train daily for running and chest/height fitness requirements.",
      "Practice basic English, Maths, Islamiat, and Pakistan Studies MCQs.",
      "For Clerk entry, also practice typing speed and basic computer knowledge.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (relaxation applies for specific regions/categories).",
      education: "Matric (for Sepoy/Driver/Trades) or Intermediate (for Clerk).",
      physicalStandards: {
        height: "Minimum 5' 6\" for Soldier (relaxation per region/trade) — TODO: verify with official source",
        weight: "As per Army standard",
        vision: "6/6 or per trade standard",
        running: "1.6 km run within standard time",
      },
      howToApply: [
        "Register online or visit your nearest Army Selection & Recruitment Centre (AS&RC).",
        "Carry original Matric/Inter certificate, Domicile, CNIC, and parent's CNIC copy.",
      ],
      importantDates: [
        { label: "Recruitment Drives", value: "Held periodically across districts — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Army Official Portal",
      officialSourceUrl: "https://www.joinpakarmy.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },

  // ==================== PAKISTAN NAVY (6) ====================
  {
    force: "navy",
    slug: "pn-cadet",
    name: "PN Cadet (Permanent Commission)",
    shortName: "PN Cadet",
    categoryTag: "Naval Officer",
    tagline: "Join Pakistan Navy as a Permanent Commission Officer in Operations, Marine Engineering & Supply.",
    image: "/images/navy/images (1).jpg",
    popular: true,
    overview:
      "PN Cadet is the primary permanent commission entry for young men into the Pakistan Navy Executive, Marine Engineering, Weapon Engineering, and Supply branches. Training takes place at Pakistan Naval Academy (PNA) Manora, Karachi.",
    eligibilitySummary: {
      gender: "Male",
      education: "FSc (Pre-Engineering / Pre-Medical / ICS) or A-Levels",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration at JoinPakNavy",
      "Computer-Based Intelligence & Academic Test",
      "Preliminary Medical & Physical Test",
      "Initial Interview",
      "ISSB & Final Medical",
    ],
    tips: [
      "Prepare Physics, Mathematics, English, and General Knowledge thoroughly.",
      "Learn basic naval ranks, ships, and maritime geography of Pakistan.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (typically 16.5–21 years for civilian candidates).",
      education: "FSc / Equivalent with minimum 60% marks (verify current requirement).",
      physicalStandards: {
        height: "Minimum 5' 4\" (162.5 cm) — TODO: verify with official source",
        weight: "As per BMI standards",
        vision: "As per Pakistan Navy medical standards",
        running: "1.6 km run + push-ups, sit-ups, chin-ups",
      },
      howToApply: [
        "Apply online at JoinPakNavy during the announced registration dates.",
        "Download your registration slip and report to your chosen PNRC.",
      ],
      importantDates: [
        { label: "Registration", value: "Biannual (Term A & Term B) — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Navy Official Portal",
      officialSourceUrl: "https://www.joinpaknavy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "navy",
    slug: "navy-sailor",
    name: "Navy Sailor",
    shortName: "Navy Sailor",
    categoryTag: "Matric Entry",
    tagline: "Preparation for Pakistan Navy Sailor Technical, Marine & Regulating branches.",
    image: "/images/navy/images (2).jpg",
    overview:
      "Pakistan Navy Sailor recruitment offers Matric Science and Arts candidates a respected career across Technical, Operations, Marines, and Support branches.",
    eligibilitySummary: {
      gender: "Male",
      education: "Matric (Science / Arts depending on branch)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Entrance Test (Intelligence + Academic)",
      "Physical & Medical Screening",
      "Interview & Final Merit",
    ],
    tips: [
      "Focus on Matric Science (Physics, Maths, Chemistry) and English MCQs.",
      "Practice swimming basics if possible and build running endurance.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "Matric Science (min % per branch) or Matric Arts for specific trades.",
      physicalStandards: {
        height: "Minimum 5' 4\" to 5' 6\" depending on branch — TODO: verify with official source",
        weight: "As per Navy standard",
        vision: "6/6 without glasses (verify per branch)",
        running: "1.6 km run + push-ups/sit-ups",
      },
      howToApply: [
        "Register on JoinPakNavy and select your nearest Pakistan Navy Recruitment & Selection Centre.",
      ],
      importantDates: [
        { label: "Induction", value: "Announced periodically — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Navy Official Portal",
      officialSourceUrl: "https://www.joinpaknavy.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },
  {
    force: "navy",
    slug: "female-medical-technician",
    name: "Female Medical Technician (FMT)",
    shortName: "FMT",
    categoryTag: "Female Medical",
    tagline: "Preparation for Female Medical Technician (FMT) in Pakistan Navy.",
    image: "/images/navy/images (5).jpg",
    overview:
      "Female Medical Technician (FMT) allows Matric Science female candidates to join the Pakistan Navy medical cadre and serve in naval hospitals.",
    eligibilitySummary: {
      gender: "Female",
      education: "Matric (Science with Biology)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Computer-Based Intelligence & Academic Test",
      "Medical & Interview",
      "Final Selection",
    ],
    tips: [
      "Revise Matric Biology, Chemistry, Physics, and English grammar.",
      "Practice Verbal & Non-Verbal reasoning sets.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "Matric Science with Biology (minimum % per official notice).",
      physicalStandards: {
        height: "Minimum 5' 0\" (152.4 cm) — TODO: verify with official source",
        weight: "As per BMI standards",
        vision: "As per Navy medical rules",
        running: "Medical fitness screening",
      },
      howToApply: [
        "Apply online at JoinPakNavy when FMT induction opens.",
      ],
      importantDates: [
        { label: "Registration", value: "Check JoinPakNavy — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Navy Official Portal",
      officialSourceUrl: "https://www.joinpaknavy.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },
  {
    force: "navy",
    slug: "ssc",
    name: "Short Service Commission (SSC)",
    shortName: "Navy SSC",
    categoryTag: "Graduate Officer",
    tagline: "Short Service Commission for Engineers, Doctors, IT, Law & Education graduates.",
    image: "/images/navy/images (3).jpg",
    overview:
      "Pakistan Navy Short Service Commission (SSC) inducts graduates and postgraduates into Operations, Marine Engineering, Education, Medical, IT, and Special Branches.",
    eligibilitySummary: {
      gender: "Male / Female (branch dependent)",
      education: "BS / BE / MBBS / MS in notified fields",
      age: "TODO: verify with official source",
      maritalStatus: "Married / Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Intelligence & Professional Academic Test",
      "Physical & Preliminary Medical",
      "ISSB / Naval Selection Board",
    ],
    tips: [
      "Review core degree subjects alongside timed Verbal/Non-Verbal practice.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "16 years education / professional degree recognized by HEC/PEC/PMDC.",
      physicalStandards: {
        height: "Per Navy standards — TODO: verify with official source",
        weight: "As per BMI",
        vision: "Per branch medical rules",
        running: "Standard Navy physical test",
      },
      howToApply: [
        "Register on JoinPakNavy under the SSC advertisement.",
      ],
      importantDates: [
        { label: "Induction", value: "Biannual — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Navy Official Portal",
      officialSourceUrl: "https://www.joinpaknavy.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "navy",
    slug: "marines-ssgn",
    name: "Marines / SSG(N)",
    shortName: "Marines / SSG(N)",
    categoryTag: "Special Forces",
    tagline: "Preparation for Pakistan Navy Marines and Special Service Group (Navy).",
    image: "/images/navy/images (1).jpg",
    overview:
      "Pak Marines and SSG(N) represent the elite amphibious and special operations force of the Pakistan Navy. High physical endurance, discipline, and mental sharpness are essential.",
    eligibilitySummary: {
      gender: "Male",
      education: "Matric / Equivalent (or serving Navy personnel for SSG(N))",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Registration & Initial Screening",
      "Intelligence & Academic Test",
      "Rigorous Physical & Endurance Test",
      "Medical & Final Selection",
    ],
    tips: [
      "Build superior stamina for running, push-ups, pull-ups, and swimming.",
      "Stay sharp on Verbal and Non-Verbal intelligence tests.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "Matric (Science/Arts per notice).",
      physicalStandards: {
        height: "Minimum 5' 6\" — TODO: verify with official source",
        weight: "Athletic BMI",
        vision: "6/6 without glasses",
        running: "High-standard endurance run & physical drills",
      },
      howToApply: [
        "Apply via JoinPakNavy under Marines/Sailor recruitment.",
      ],
      importantDates: [
        { label: "Schedule", value: "Check JoinPakNavy — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Navy Official Portal",
      officialSourceUrl: "https://www.joinpaknavy.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },
  {
    force: "navy",
    slug: "navy-civilian",
    name: "Navy Civilian",
    shortName: "Navy Civilian",
    categoryTag: "Civilian BPS",
    tagline: "Preparation for Pakistan Navy Civilian staff, LDC, UDC, Data Entry & Technical posts.",
    image: "/images/navy/images (2).jpg",
    overview:
      "Pakistan Navy hires civilian staff across BPS-01 to BPS-15+ in administrative, clerical, technical, and workshop roles.",
    eligibilitySummary: {
      gender: "Male / Female",
      education: "Matric / Intermediate / Graduation (post dependent)",
      age: "TODO: verify with official source",
      maritalStatus: "Married / Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Written / Computer Screening Test",
      "Skill / Typing Test (for clerical/IT posts)",
      "Interview & Document Verification",
    ],
    tips: [
      "Practice General Knowledge, Pakistan Studies, English, and basic Computer/MS Office MCQs.",
    ],
    jobDetails: {
      ageLimit: "18–30 years (with government age relaxation) — TODO: verify with official source.",
      education: "Varies by BPS post (Matric to Masters).",
      physicalStandards: {
        height: "Standard civilian medical fitness",
        weight: "Standard",
        vision: "Standard",
        running: "Not applicable for most civilian posts",
      },
      howToApply: [
        "Apply online via JoinPakNavy Civilian recruitment portal.",
      ],
      importantDates: [
        { label: "Recruitment", value: "Announced periodically — TODO: verify with official source" },
      ],
      officialSourceName: "Join Pakistan Navy Official Portal",
      officialSourceUrl: "https://www.joinpaknavy.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },

  // ==================== PAKISTAN AIR FORCE (6) ====================
  {
    force: "paf",
    slug: "gdp",
    name: "GDP (General Duty Pilot)",
    shortName: "PAF GDP",
    categoryTag: "Flying Branch",
    tagline: "Prepare for Pakistan Air Force General Duty Pilot initial tests, Physics, English & ISSB.",
    image: "/images/paf/images.jpg",
    popular: true,
    overview:
      "The General Duty Pilot (GDP) course at PAF Academy Asghar Khan, Risalpur, is one of Pakistan's most prestigious officer entries. Selection emphasizes razor-sharp intelligence, Physics, English, and aviation medical fitness.",
    eligibilitySummary: {
      gender: "Male / Female (check current advertisement)",
      education: "FSc (Pre-Eng / Pre-Med / ICS) or A-Levels",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration at JoinPAF",
      "E-Testing: Intelligence (Verbal & Non-Verbal)",
      "E-Testing: Physics & English",
      "Initial Medical & Flying Physical",
      "ISSB & Flying Aptitude / CMB Medical",
    ],
    tips: [
      "Master FSc Physics concepts (mechanics, optics, electricity) and English grammar.",
      "Protect your eyesight (6/6 vision is critical for GDP).",
      "Practice fast, accurate Non-Verbal spatial reasoning.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (typically 16–22 years).",
      education: "FSc with minimum 60% marks (verify current advertisement).",
      physicalStandards: {
        height: "Minimum 5' 4\" (163 cm) — TODO: verify with official source",
        weight: "As per PAF BMI chart",
        vision: "6/6 without glasses (strictly enforced)",
        running: "Physical fitness per PAF I&S standards",
      },
      howToApply: [
        "Register online at JoinPAF during the open registration period.",
        "Select your nearest PAF Information & Selection Centre.",
        "Download your registration slip and appear for e-testing.",
      ],
      importantDates: [
        { label: "Registration", value: "Biannual — TODO: verify with official source" },
      ],
      officialSourceName: "Join PAF Official Portal",
      officialSourceUrl: "https://www.joinpaf.gov.pk",
    },
    testPattern: {
      ...DEFAULT_OFFICER_PATTERN,
      academic: {
        title: "Academic Test",
        mcqs: "50–75 MCQs (Verify official)",
        time: "25–40 Mins (Verify official)",
        note: "Physics & English (FSc level).",
      },
    },
  },
  {
    force: "paf",
    slug: "paf-officer-pc",
    name: "PAF Officer (PC)",
    shortName: "PAF Officer",
    categoryTag: "Permanent Commission",
    tagline: "Aeronautical Engineering (CAE), Air Defence, Admin & Special Duties & Logistics.",
    image: "/images/paf/images (2).jpg",
    overview:
      "PAF Permanent Commission (PC) covers Aeronautical Engineering (CAE), Air Defence, Logistics, and Admin & Special Duties courses at PAF Academy Asghar Khan.",
    eligibilitySummary: {
      gender: "Male / Female (branch dependent)",
      education: "FSc (Pre-Engineering / Pre-Medical / ICS)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Intelligence Test (Verbal & Non-Verbal)",
      "Academic Test (Physics, Maths, English)",
      "Initial Medical & Interview",
      "ISSB & Final Merit",
    ],
    tips: [
      "Focus on FSc Mathematics and Physics for Aeronautical Engineering.",
      "Prepare current affairs and aviation knowledge for interviews.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "FSc Pre-Engineering (min 65% for CAE, 60% for AD/Logistics — verify official ad).",
      physicalStandards: {
        height: "Minimum 5' 4\" (Male) / 5' 2\" (Female) — TODO: verify with official source",
        weight: "As per BMI",
        vision: "As per branch medical rules",
        running: "Physical test per PAF standards",
      },
      howToApply: [
        "Apply online at JoinPAF under your chosen PC branch.",
      ],
      importantDates: [
        { label: "Induction", value: "Biannual — TODO: verify with official source" },
      ],
      officialSourceName: "Join PAF Official Portal",
      officialSourceUrl: "https://www.joinpaf.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "paf",
    slug: "spssc",
    name: "SPSSC",
    shortName: "PAF SPSSC",
    categoryTag: "Specialist Commission",
    tagline: "Special Purpose Short Service Commission for Doctors, Engineers, IT & Educationists.",
    image: "/images/paf/images (4).jpg",
    overview:
      "PAF SPSSC inducts qualified professionals into Medical, Engineering, IT, Legal, and Education branches with a fast-track officer training program.",
    eligibilitySummary: {
      gender: "Male / Female",
      education: "BS / BE / MBBS / MS in announced fields",
      age: "TODO: verify with official source",
      maritalStatus: "Married / Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Intelligence & Subject Academic Test",
      "Initial Medical & Interview",
      "ISSB / Air Headquarters Selection",
    ],
    tips: [
      "Brush up on your degree core subjects and timed intelligence MCQs.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "HEC/PEC/PMDC recognized degree in notified discipline.",
      physicalStandards: {
        height: "Per PAF standards — TODO: verify with official source",
        weight: "As per BMI",
        vision: "Per branch rules",
        running: "Standard medical & physical screening",
      },
      howToApply: [
        "Apply via JoinPAF during the SPSSC induction window.",
      ],
      importantDates: [
        { label: "Registration", value: "Check JoinPAF — TODO: verify with official source" },
      ],
      officialSourceName: "Join PAF Official Portal",
      officialSourceUrl: "https://www.joinpaf.gov.pk",
    },
    testPattern: DEFAULT_OFFICER_PATTERN,
  },
  {
    force: "paf",
    slug: "paf-airman",
    name: "PAF Airman",
    shortName: "PAF Airman",
    categoryTag: "Aero Trade / Tech",
    tagline: "Preparation for PAF Aero Trade, PF&DI, GC, Sportsman & Aero Support.",
    image: "/images/paf/images (6).jpg",
    popular: true,
    overview:
      "PAF Airman (Aero Trade, PF&DI, Ground Combatant, Provost) is a respected Matric-based entry into the Pakistan Air Force with technical training and career growth.",
    eligibilitySummary: {
      gender: "Male",
      education: "Matric (Science)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "E-Testing: Intelligence, English, Physics, Mathematics",
      "Initial Medical & Physical",
      "Interview & Final Selection at AHQ",
    ],
    tips: [
      "Practice Matric Physics, Maths, and English MCQs thoroughly.",
      "Develop speed on computer-based intelligence tests.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source (typically 15.5–20 years).",
      education: "Matric Science with minimum 60% marks (verify trade-wise percentage).",
      physicalStandards: {
        height: "Minimum 5' 4\" to 5' 10\" depending on trade — TODO: verify with official source",
        weight: "As per PAF chart",
        vision: "6/6 (for Aero Trade / PF&DI)",
        running: "1.6 km run within standard time",
      },
      howToApply: [
        "Register online at JoinPAF and select your nearest I&S Centre.",
      ],
      importantDates: [
        { label: "Induction", value: "Announced periodically — TODO: verify with official source" },
      ],
      officialSourceName: "Join PAF Official Portal",
      officialSourceUrl: "https://www.joinpaf.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },
  {
    force: "paf",
    slug: "fma",
    name: "Female Medical Assistant (FMA)",
    shortName: "PAF FMA",
    categoryTag: "Female Medical",
    tagline: "Preparation for PAF Female Medical Assistant (FMA) Matric Science entry.",
    image: "/images/paf/images (4).jpg",
    overview:
      "Female Medical Assistant (FMA) enables Matric Science female candidates to join the Pakistan Air Force medical services.",
    eligibilitySummary: {
      gender: "Female",
      education: "Matric (Science with Biology)",
      age: "TODO: verify with official source",
      maritalStatus: "Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "E-Testing: Intelligence, Biology, Physics, Chemistry, English",
      "Medical & Interview",
      "Final Merit List",
    ],
    tips: [
      "Focus on Matric Biology, Chemistry, Physics, and English.",
    ],
    jobDetails: {
      ageLimit: "TODO: verify with official source.",
      education: "Matric Science (minimum % per official advertisement).",
      physicalStandards: {
        height: "Minimum 4' 10\" (147 cm) — TODO: verify with official source",
        weight: "As per BMI",
        vision: "As per PAF medical rules",
        running: "Medical screening",
      },
      howToApply: [
        "Register on JoinPAF when FMA induction is announced.",
      ],
      importantDates: [
        { label: "Registration", value: "Check JoinPAF — TODO: verify with official source" },
      ],
      officialSourceName: "Join PAF Official Portal",
      officialSourceUrl: "https://www.joinpaf.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },
  {
    force: "paf",
    slug: "paf-civilian",
    name: "PAF Civilian",
    shortName: "PAF Civilian",
    categoryTag: "Civilian BPS",
    tagline: "Preparation for PAF Civilian LDC, UDC, Assistant & Technical support jobs.",
    image: "/images/paf/images (2).jpg",
    overview:
      "PAF Civilian posts offer stable government employment across administrative, clerical, and technical departments.",
    eligibilitySummary: {
      gender: "Male / Female",
      education: "Matric / Intermediate / Graduation (post dependent)",
      age: "TODO: verify with official source",
      maritalStatus: "Married / Unmarried",
    },
    selectionStages: [
      "Online Registration",
      "Written / Computer Test",
      "Skill / Typing Test (where applicable)",
      "Interview",
    ],
    tips: [
      "Prepare General Knowledge, Pakistan Studies, English, and basic computer skills.",
    ],
    jobDetails: {
      ageLimit: "18–30 years (plus government relaxations) — TODO: verify with official source.",
      education: "Matric to Graduation depending on BPS post.",
      physicalStandards: {
        height: "Standard civilian medical fitness",
        weight: "Standard",
        vision: "Standard",
        running: "Not applicable",
      },
      howToApply: [
        "Apply online via JoinPAF Civilian jobs section.",
      ],
      importantDates: [
        { label: "Announcements", value: "Periodic — TODO: verify with official source" },
      ],
      officialSourceName: "Join PAF Official Portal",
      officialSourceUrl: "https://www.joinpaf.gov.pk",
    },
    testPattern: DEFAULT_SOLDIER_SAILOR_PATTERN,
  },
];

export function getCoursesByForce(force: ForceSlug): Course[] {
  return COURSES.filter((c) => c.force === force);
}

export function getCourse(force: string, slug: string): Course | undefined {
  return COURSES.find((c) => c.force === force && c.slug === slug);
}

export function getPopularCourses(): Course[] {
  return COURSES.filter((c) => c.popular);
}

