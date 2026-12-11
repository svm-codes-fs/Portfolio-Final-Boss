import { Project, Experience, Achievement, Education, BuildDomain, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: 'SHIVAM RAJ',
  title: 'Computer Engineering Student & Software Developer',
  focusAreas: ['Backend & APIs', 'Databases & Performance', 'Real-Time Systems', 'Full-Stack'],
  location: 'Patiala / India',
  email: 'sraj.coe@gmail.com',
  phone: '+91 8210674035',
  github: 'https://github.com/svm-codes-fs',
  linkedin: 'https://www.linkedin.com/in/shivam-raj-qwertyuiop/',
  status: 'AVAILABLE FOR INTERNSHIPS & ROLES',
  batch: '2028',
  academicInstitution: 'Thapar Institute of Engineering & Technology',
  resumeUrl: 'https://drive.google.com/file/d/1GyRddfBDi_IVKZYXZAA0RAliM8F8oW56/view?usp=sharing',
  resumeDownloadUrl: 'https://drive.google.com/uc?export=download&id=1GyRddfBDi_IVKZYXZAA0RAliM8F8oW56',
  statement: 'I LIKE TURNING MESSY PROBLEMS INTO SOFTWARE THAT ACTUALLY WORKS.',
  bio: "I'm Shivam Raj, a Computer Engineering undergraduate at Thapar Institute of Engineering and Technology (Batch of 2028). I'm backend-focused: I build and measure production-style systems — multi-tenant Flask/PostgreSQL APIs, query tuning, background workers and real-time pipelines — and I've also shipped Android features in an industry internship.",
};

export const PROJECTS: Project[] = [
  {
    id: 'placeiq',
    number: '01',
    title: 'PLACEIQ',
    subtitle: 'AI-Powered Campus Placement Platform',
    tagline: 'Multi-tenant recruitment platform with AI resume parsing, semantic job matching and mock interviews.',
    description: 'Built a multi-tenant campus recruitment platform serving students, placement cells and platform admins on one deployment. Students upload a resume, get drives ranked by fit, see exactly why they can’t apply somewhere and practise AI mock interviews; placement cells run the pipeline, configure placement policies, bulk-import students and get ranked candidates per drive.',
    category: 'AI & Full-Stack Systems',
    year: '2026',
    tags: ['React', 'Flask', 'PostgreSQL + pgvector', 'Celery', 'Redis', 'Docker', 'Claude API'],
    role: 'Full-Stack & AI Engineer',
    highlights: [
      'Built a multi-tenant recruitment platform for students, placement cells and platform admins; isolated each college’s data with SQLAlchemy session hooks plus a PostgreSQL trigger, verified by tenant-isolation tests',
      'Implemented AI resume parsing with the Claude API (validated structured outputs) and semantic job matching with local embeddings in pgvector, reaching 0.95 precision@5 on a labelled synthetic set (0.89 skills-only); dropped an HNSW index after measuring only 0.26 recall under the per-college filter',
      'Designed async pipelines with Celery and Redis (resume parsing, interview scoring, bulk imports, scheduled offer expiry) with real-time Socket.IO notifications delivered from worker processes',
      'Profiled with EXPLAIN ANALYZE: composite indexes made the busiest admin query 38× faster and pagination cut an endpoint from 1,081 ms to 26 ms; load-tested with Locust on 5,000 students and 20,000 applications: 100 concurrent users at 47 req/s, p95 250 ms, zero errors',
      '58 tests (89% coverage) run on SQLite and PostgreSQL in GitHub Actions CI on every push',
      'Deployed live on Azure with Docker Compose and Caddy (HTTPS); the sign-in page has one-click demo logins for a student and a placement-cell admin'
    ],
    architectureOverview: 'React + Vite SPA behind nginx → Flask API (JWT cookies, Socket.IO, per-college tenancy hooks) → PostgreSQL 16 + pgvector, with Celery workers on Redis calling the Claude API and local fastembed embeddings.',
    metrics: [
      { label: 'Match Precision@5', value: '0.95' },
      { label: 'Query Speedup', value: '38×' },
      { label: 'p95 @ 100 Users', value: '250ms' },
      { label: 'Test Coverage', value: '89%' }
    ],
    githubUrl: 'https://github.com/svm-codes-fs/PlaceIQ',
    liveUrl: 'https://placeiq-svm.indiasouthcentral.cloudapp.azure.com',
    visualType: 'placeiq'
  },
  {
    id: 'alerta',
    number: '02',
    title: 'ALERTA',
    subtitle: 'Real-Time Driver Drowsiness Detection',
    tagline: 'Real-time computer-vision pipeline that escalates alarms as a driver’s eyes stay closed.',
    description: 'Extended an open-source drowsiness-detection base into a real-time monitoring system: OpenCV face and eye detection feeds a CNN eye-state classifier, and a Flask dashboard streams live video, escalating alarms and emergency alerts.',
    category: 'Real-Time Systems & Computer Vision',
    year: '2026',
    tags: ['Python', 'OpenCV', 'TensorFlow / Keras', 'Flask', 'Multithreading'],
    role: 'Developer',
    highlights: [
      'Built a real-time pipeline: OpenCV face/eye detection → CNN eye-state classifier → live MJPEG stream and JSON API on a Flask dashboard',
      'Ran the camera loop and alert delivery on separate threads with a lock around shared state, so detection never blocks on network I/O',
      'Designed a 3-level escalating alarm (1 s / 2 s / 3 s of eye closure), blink-rate tracking, a no-face distraction alert and per-driver threshold calibration',
      'Added low-light handling (automatic CLAHE contrast boost) and emergency alerts with a camera snapshot via Telegram and Gmail, with a cooldown to prevent spam',
      'Trained and compared 4 model variants (baseline, augmented, lower learning rate, fine-tuned) and exported a TFLite model for a Raspberry Pi prototype'
    ],
    architectureOverview: 'Webcam → detector thread (Haar face/eye cascades, CLAHE night mode, CNN eye-state model) → shared state under a lock → Flask server (dashboard, MJPEG stream, JSON API) + alert thread (pygame alarm, Telegram, Gmail).',
    metrics: [
      { label: 'Alarm Levels', value: '3' },
      { label: 'Escalation', value: '1s / 2s / 3s' },
      { label: 'Model Variants Compared', value: '4' },
      { label: 'Edge Export', value: 'TFLite' }
    ],
    githubUrl: 'https://github.com/svm-codes-fs/Alerta',
    liveUrl: 'https://github.com/svm-codes-fs/Alerta',
    visualType: 'alerta'
  },
  {
    id: 'kyc-portal',
    number: '03',
    title: 'KYC PORTAL',
    subtitle: 'Identity Verification Dashboard (Team Project)',
    tagline: 'Spring Boot REST API and Angular dashboard for creating, searching, updating and verifying KYC records.',
    description: 'A team-built KYC verification portal with a Spring Boot backend and an Angular front end. My part: the KYC search, the update-KYC flow and the dashboard’s recent-activity log.',
    category: 'Java Backend & Web (Team)',
    year: '2026',
    tags: ['Java', 'Spring Boot', 'Spring Data JPA', 'Angular', 'H2'],
    role: 'Team Member — Search, Update & Activity Log',
    highlights: [
      'Built the KYC search: a Spring Data JPA query matching ID type, ID number, date of birth and case-insensitive name, with optional gender and last-name filters, plus the Angular search page',
      'Built the update-KYC flow: a PUT endpoint and an Angular form that opens pre-filled from the records table; fixed a bug where the name prefix was dropped on update',
      'Built the dashboard’s recent-activity log, showing the 5 most recently changed records by their update timestamps'
    ],
    architectureOverview: 'Angular SPA → Spring Boot REST API (validation, global exception handler returning 400 / 404 / 409) → Spring Data JPA → H2 (file mode).',
    metrics: [
      { label: 'Backend', value: 'Spring Boot' },
      { label: 'Frontend', value: 'Angular' },
      { label: 'My Scope', value: 'Search · Update · Log' },
      { label: 'Team', value: 'Team Project' }
    ],
    githubUrl: 'https://github.com/svm-codes-fs/kyc-portal',
    liveUrl: 'https://github.com/svm-codes-fs/kyc-portal',
    visualType: 'kyc'
  },
  {
    id: 'loanlens',
    number: '04',
    title: 'LOANLENS',
    subtitle: 'Loan Approval Prediction System',
    tagline: 'End-to-end machine-learning workflow served as a live web app.',
    description: 'Built an end-to-end ML workflow on applicant data — cleaning, missing-value handling, categorical encoding and model training — and served the trained model through a Flask web app that returns a prediction in real time.',
    category: 'Machine Learning & Web',
    year: '2024',
    tags: ['Python', 'Pandas', 'scikit-learn', 'Flask', 'HTML / CSS'],
    role: 'Developer',
    highlights: [
      'Prepared applicant data (income, education, employment, loan amount and term, marital status, property area, credit history): handled missing values and encoded categorical features',
      'Trained a Logistic Regression classifier and compared it against a Random Forest, evaluating accuracy, precision, recall, F1 and ROC-AUC',
      'Served the pickled model through a Flask app with an HTML/CSS form for real-time predictions, deployed on Vercel'
    ],
    architectureOverview: 'HTML/CSS form → Flask route → preprocessing (same encoding as training) → pickled scikit-learn Logistic Regression → approve / reject prediction.',
    metrics: [
      { label: 'Model', value: 'Logistic Reg.' },
      { label: 'Compared With', value: 'Random Forest' },
      { label: 'Serving', value: 'Flask' },
      { label: 'Demo', value: 'Live' }
    ],
    githubUrl: 'https://github.com/svm-codes-fs/LoanLens',
    liveUrl: 'https://loan-lens-black.vercel.app/',
    visualType: 'loanlens'
  },
  {
    id: 'presentplus',
    number: '05',
    title: 'PRESENT PLUS',
    subtitle: 'Student Attendance Management App (Android)',
    tagline: 'Role-based Android app that moved a college’s paper attendance onto phones.',
    description: 'Diploma capstone built by a team of three that I led. Students, teachers, HODs and admins each log in to their own dashboard to take or view attendance, handle leave requests, check timetables and send announcements. Won 2nd place at a district-level hackathon.',
    category: 'Diploma Capstone (Team of 3)',
    year: '2024',
    tags: ['Java', 'Android SDK', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage'],
    role: 'Team Lead',
    featuredAward: '2ND PLACE — DISTRICT LEVEL HACKATHON',
    featuredAwardYear: '2024',
    highlights: [
      'Led a 3-person team building a role-based Android app (student, teacher, HOD, admin), each with its own dashboard',
      'Covered daily attendance, attendance records, leave applications and approvals, timetables, academic calendar and announcements, organised by department and year',
      'Used Firebase Authentication for sign-in and Cloud Firestore and Firebase Storage for app data',
      'Won 2nd place at a district-level, multi-college hackathon'
    ],
    architectureOverview: 'Android app in Java (Activities per role and feature) → Firebase Authentication → Cloud Firestore + Firebase Storage.',
    metrics: [
      { label: 'Roles', value: '4' },
      { label: 'Hackathon', value: '2nd Place' },
      { label: 'Team Size', value: '3' },
      { label: 'Backend', value: 'Firebase' }
    ],
    githubUrl: 'https://github.com/svm-codes-fs/svm-codes-fs-PresentPlus',
    liveUrl: 'https://github.com/svm-codes-fs/svm-codes-fs-PresentPlus',
    visualType: 'presentplus'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    year: '2024',
    period: 'June 2024 — July 2024',
    role: 'Android Application Development Intern',
    company: 'Code Infosystem Pvt. Ltd.',
    locationType: 'On-site',
    description: 'Shipped Android features in Java to a live client-facing app.',
    achievements: [
      'Shipped 5+ features in Java (Activities, Intents, XML layouts) to a live client-facing Android app',
      'Integrated backend REST APIs into the app, running network calls on background threads',
      'Fixed 15+ runtime crashes through root-cause analysis and targeted unit tests',
      'Opened 10+ pull requests and took part in code reviews within the team’s Git branching workflow'
    ],
    techStack: ['Java', 'Android SDK', 'XML', 'REST APIs', 'Git']
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    number: '01',
    place: 'MERIT',
    title: 'MERIT SCHOLARSHIP — ₹3,12,000',
    context: 'THAPAR INSTITUTE OF ENGINEERING AND TECHNOLOGY',
    subcontext: 'AWARDED ON LATERAL-ENTRY ADMISSION TO B.E.',
    year: '2025',
    description: 'Merit scholarship of ₹3,12,000 from Thapar Institute, awarded on lateral-entry admission to the B.E. in Computer Engineering.',
    tags: ['Scholarship', 'Merit', 'Thapar Institute', 'Lateral Entry']
  },
  {
    number: '02',
    place: '02ND PLACE',
    title: 'DISTRICT LEVEL HACKATHON',
    context: 'MULTI-COLLEGE COMPETITIVE ENGINEERING HACKATHON',
    subcontext: 'PRESENTPLUS — ANDROID ATTENDANCE MANAGEMENT SYSTEM',
    year: '2024',
    description: '2nd place at a district-level, multi-college hackathon with PresentPlus — a role-based Android attendance app (Java, Firebase) built by a 3-person team I led.',
    tags: ['Hackathon', 'Android', '2nd Place', 'Rapid Prototyping']
  },
  {
    number: '03',
    place: 'CERTIFIED',
    title: 'AGENTIC AI FOUNDATIONS ASSOCIATE',
    context: 'ORACLE UNIVERSITY',
    subcontext: 'CREDENTIAL ID: 330498011AAI26OFA',
    year: '2026',
    description: 'Oracle Certified Foundations Associate — Agentic AI: a foundations-level certification in agentic AI concepts.',
    tags: ['Oracle', 'Agentic AI', 'Certification', 'AI Systems'],
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=66578755EF293EBCAB385B4E29A875473005EC110011AAFF0149607F778F87EC'
  },
  {
    number: '04',
    place: 'COMPLETED',
    title: 'AWS CLOUD FOUNDATIONS',
    context: 'AWS ACADEMY — AMAZON WEB SERVICES',
    subcontext: 'AWS ACADEMY GRADUATE — CLOUD FOUNDATIONS (CREDLY)',
    year: '2026',
    description: 'Completed AWS Academy Cloud Foundations, covering core AWS services (EC2, S3, VPC, IAM, RDS), cloud architecture and security fundamentals, the shared responsibility model, and cloud pricing and support.',
    tags: ['AWS', 'Cloud Computing', 'Training Badge', 'Cloud Architecture'],
    link: 'https://www.credly.com/badges/47201e1f-6c8e-4621-8ed1-cbfdc0348895'
  }
];

export const EDUCATIONS: Education[] = [
  {
    period: '2025 — 2028 (Expected)',
    degree: 'Bachelor of Engineering — Computer Engineering',
    institution: 'Thapar Institute of Engineering and Technology',
    location: 'Patiala, Punjab, India',
    status: 'In Progress',
    details: 'Focus on Data Structures, Algorithms, Systems Architecture, Computer Networks, Operating Systems & Advanced Software Engineering.'
  },
  {
    period: '2022 — 2025',
    degree: 'Diploma in Computer Engineering',
    institution: 'Bajaj Chandrapur Polytechnic',
    location: 'India',
    status: 'Completed',
    details: 'Foundations in programming, object-oriented design, databases and mobile app development. Capstone: PresentPlus.'
  }
];

export const WHAT_I_BUILD: BuildDomain[] = [
  {
    number: '01',
    title: 'BACKEND & API DEVELOPMENT',
    tagline: 'REST APIs that are tested, measured and multi-tenant safe.',
    description: 'Designing REST APIs in Flask and Spring Boot with request validation, clean error responses, background workers (Celery + Redis) and live updates over Socket.IO.',
    capabilities: ['Flask & Spring Boot REST APIs', 'Celery / Redis Background Jobs', 'Multi-Tenant Data Isolation', 'pytest & CI on Every Push']
  },
  {
    number: '02',
    title: 'DATABASES & PERFORMANCE',
    tagline: 'Schemas and queries tuned with real measurements.',
    description: 'Designing PostgreSQL schemas, adding indexes only where EXPLAIN ANALYZE shows they help, fixing N+1 queries, and load-testing with Locust before calling something fast.',
    capabilities: ['PostgreSQL & pgvector', 'Indexing & Query Tuning', 'N+1 Fixes & Pagination', 'Load Testing (Locust)']
  },
  {
    number: '03',
    title: 'REAL-TIME SYSTEMS',
    tagline: 'Live pipelines that keep running while I/O happens elsewhere.',
    description: 'Building real-time pipelines with separate worker threads, shared state under locks, live video streaming and alerting — as in Alerta’s camera-to-dashboard pipeline.',
    capabilities: ['Multithreading', 'OpenCV Pipelines', 'MJPEG Streaming', 'Alerting with Cooldowns']
  },
  {
    number: '04',
    title: 'FULL-STACK & MOBILE',
    tagline: 'Front ends and apps on top of the APIs.',
    description: 'Building React and Angular front ends for my backends, and native Android features in Java from an industry internship.',
    capabilities: ['React & TypeScript', 'Angular', 'Android SDK (Java)', 'Docker']
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'LANGUAGES',
    skills: [
      { name: 'Java', level: 'Backend / Android', highlight: true },
      { name: 'Python', level: 'Backend', highlight: true },
      { name: 'C++', level: 'DSA', highlight: true },
      { name: 'SQL', level: 'PostgreSQL', highlight: true },
      { name: 'JavaScript', level: 'Web' },
      { name: 'TypeScript', level: 'React / Angular' }
    ]
  },
  {
    category: 'BACKEND & DATA',
    skills: [
      { name: 'Flask', level: 'REST APIs', highlight: true },
      { name: 'Spring Boot', level: 'REST APIs', highlight: true },
      { name: 'PostgreSQL', level: 'Indexing & Tuning', highlight: true },
      { name: 'pgvector', level: 'Vector Search' },
      { name: 'Redis & Celery', level: 'Background Jobs' },
      { name: 'SQLite', level: 'Local Storage' }
    ]
  },
  {
    category: 'FRONTEND & MOBILE',
    skills: [
      { name: 'React', level: 'SPA', highlight: true },
      { name: 'Angular', level: 'SPA' },
      { name: 'Android SDK', level: 'Java', highlight: true },
      { name: 'OpenCV', level: 'Computer Vision' },
      { name: 'TensorFlow / Keras', level: 'CNN Models' },
      { name: 'Claude API', level: 'LLM Integration' }
    ]
  },
  {
    category: 'TOOLS & PRACTICES',
    skills: [
      { name: 'Git & GitHub', level: 'Version Control', highlight: true },
      { name: 'GitHub Actions', level: 'CI/CD', highlight: true },
      { name: 'Docker', level: 'Containers' },
      { name: 'pytest', level: 'Testing' },
      { name: 'Locust', level: 'Load Testing' },
      { name: 'DSA & OOP', level: 'Fundamentals', highlight: true }
    ]
  }
];
