/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { School, College, Project, FeaturedProjectDetails, ContactInfo, PersonalDetails, Reference, Certification, HackathonCertificate } from './types';

export const basicInfo = {
  fullName: "Ashmit Yadav",
  careerTitle: "Full-Time Web Development",
  objective: "Aspiring web developer with a strong foundation in programming (C++, Java, Python) and Data Structures & Algorithms, seeking a full-time role to build secure, scalable web applications. Combines hands-on project experience in cybersecurity-focused development with a disciplined, resilient work ethic honed through martial arts and NCC training. Eager to contribute technical skills and a quick-learning mindset to a growth-oriented team."
};

export const schools: School[] = [
  {
    level: "12th",
    name: "MGM Higher Secondary School, Itarsi (CBSE)",
    board: "CBSE",
    percentage: 71.00,
    year: 2023
  },
  {
    level: "10th",
    name: "MGM Higher Secondary School, Itarsi (CBSE)",
    board: "CBSE",
    percentage: 73.80,
    year: 2021
  }
];

export const collegeInfo: College = {
  institute: "Acropolis Institute of Technology and Research",
  branch: "B.Tech in Computer Science with Specialization in Cyber Security",
  currentSemester: "5th Semester",
  admissionYear: 2024,
  graduationYear: 2028,
  currentCgpa: 6.86,
  semesters: [
    { semester: "Sem 1", sgpa: 6.57 },
    { semester: "Sem 2", sgpa: 6.81 },
    { semester: "Sem 3", sgpa: 6.92 },
    { semester: "Sem 5", sgpa: 7.08 }
  ]
};

export const technicalSkills = [
  { name: "C++", category: "Languages", level: "Advanced", icon: "Code2" },
  { name: "Java", category: "Languages", level: "Intermediate", icon: "Coffee" },
  { name: "Python", category: "Languages", level: "Advanced", icon: "Terminal" },
  { name: "C", category: "Languages", level: "Intermediate", icon: "Cpu" },
  { name: "Spring Boot", category: "Frameworks", level: "Intermediate", icon: "Layers" },
  { name: "Data Structures & Algorithms (DSA)", category: "Core CS", level: "Advanced", icon: "Binary" },
  { name: "HTML5 / CSS3 / JS", category: "Frontend", level: "Advanced", icon: "Layout" },
  { name: "Flask (Python)", category: "Backend", level: "Intermediate", icon: "Server" }
];

export const softSkills = [
  { name: "Quick Learner", description: "Capable of rapidly digesting complex technical specifications, mastering new languages, frameworks, and patterns within short sprints." },
  { name: "Resilience & Discipline", description: "Honed through extensive Brazilian Jiu-Jitsu practice and military-style NCC discipline, maintaining focus under high-pressure scenarios." },
  { name: "Problem Solving", description: "Approaching algorithmic and development hurdles with a structured, step-by-step diagnostic analytical strategy." },
  { name: "Team Collaboration", description: "Fostered through camp duties, team-based hackathons, and multi-disciplinary college events." }
];

export const projects: Project[] = [
  {
    title: "Advanced Threat Scanner — Web-Based Local Security Utility",
    duration: "June 2026 – July 2026",
    role: "Lead Developer (Logic & Backend Architecture)",
    description: "Developed a lightweight, privacy-focused security utility for real-time file analysis and threat detection. Implemented SHA-256 cryptographic hashing to verify file integrity and Magic Bytes inspection to detect malicious executable files disguised as legitimate documents or images (spoofing detection).",
    techStack: ["Python", "Flask", "HTML5", "CSS3", "JavaScript", "Jinja2", "hashlib", "OS module"],
    highlights: [
      "Secured 100% offline file safety verification by doing processing purely locally",
      "Calculates instant SHA-256 signature to query known malicious files database",
      "Intercepts spoofed extensions by parsing underlying byte signatures (Magic Bytes)"
    ]
  },
  {
    title: "ProfileLock – AI-Powered Banking Security & Shoulder Surfing Detection",
    duration: "2026",
    role: "Lead Developer (AI Security & Full-Stack Architecture)",
    description: "AI-powered banking security application combining database-based facial recognition authentication with continuous computer vision monitoring to detect unauthorized faces, multiple people, and face obstruction, automatically blurring confidential banking information on shoulder surfing threats.",
    techStack: ["Python", "OpenCV", "Flask", "SQLite", "MediaPipe", "HTML5", "CSS3", "JavaScript"],
    highlights: [
      "Implemented database-based facial enrollment, real-time face recognition, and secure session management",
      "Engineered continuous webcam monitoring with OpenCV and MediaPipe for multi-face and obstruction detection",
      "Built automatic banking dashboard privacy blurring to shield confidential financial data from shoulder surfing"
    ]
  }
];

export const profileLockProject: FeaturedProjectDetails = {
  id: "profilelock",
  name: "ProfileLock",
  seoTitle: "ProfileLock – AI-Powered Banking Security & Shoulder Surfing Detection",
  seoDescription: "ProfileLock is an AI-powered banking security application combining facial recognition authentication with real-time shoulder surfing detection, multi-face monitoring, and automatic banking dashboard blurring built with Python, OpenCV, Flask, SQLite, and MediaPipe.",
  cardCategory: "AI & Cybersecurity",
  fullCategory: "AI-Powered Cybersecurity | Computer Vision | Banking Security",
  duration: "2026",
  role: "B.Tech Cyber Security Project",
  shortDescription: "ProfileLock is an AI-powered banking security application that combines facial recognition-based authentication with real-time shoulder surfing detection to protect sensitive user information. It uses computer vision to verify registered users, monitor webcam feeds, detect unauthorized faces, multiple people, and face obstruction, and automatically blur confidential banking information when potential privacy threats are detected.",
  overview: "ProfileLock addresses visual privacy vulnerabilities in digital banking by uniting biometric facial authentication with continuous post-login computer vision surveillance. Instead of stopping security checks after login, ProfileLock continuously analyzes live webcam frames to verify the authorized account holder and immediately shields sensitive financial screens whenever an unauthorized observer, multiple faces, or face obstruction is detected.",
  problemStatement: "Traditional password-based authentication does not prevent unauthorized people from visually observing confidential information displayed on a screen.",
  solution: "ProfileLock adds registered facial authentication and continuous computer vision monitoring to a simulated banking environment.",
  features: [
    {
      title: "Database-based Facial Registration and Authentication",
      detail: "Stores enrolled user facial templates in SQLite for verified biometric onboarding and login validation."
    },
    {
      title: "Real-Time Face Recognition",
      detail: "Continuously compares live webcam frames against registered user encodings with low-latency matching."
    },
    {
      title: "Multi-Face Detection",
      detail: "Detects when more than one face enters the camera field of view to catch potential shoulder surfers instantly."
    },
    {
      title: "Continuous Webcam Monitoring",
      detail: "Maintains active background vision checks throughout the entire authenticated banking session."
    },
    {
      title: "Face Obstruction and Disappearance Detection",
      detail: "Flags occluded, turned-away, or absent authorized faces so unattended screens stay protected."
    },
    {
      title: "AI-Powered Shoulder Surfing Detection",
      detail: "Uses OpenCV and MediaPipe vision pipelines to classify unauthorized visual eavesdropping events in real time."
    },
    {
      title: "Automatic Banking Dashboard Blurring",
      detail: "Applies an instant privacy blur overlay over account balances, numbers, and transactions when threats arise."
    },
    {
      title: "Secure Login and Session Management",
      detail: "Combines Flask session controls with biometric verification to protect sensitive banking routes."
    },
    {
      title: "Privacy Protection and Security Monitoring",
      detail: "Displays real-time security state indicators and enforces zero-delay screen shielding during anomalies."
    },
    {
      title: "Professional Banking Dashboard",
      detail: "Provides a clean, realistic banking interface engineered to demonstrate enterprise-grade privacy controls."
    }
  ],
  techStack: [
    { name: "Python", role: "Core Backend & Vision Logic" },
    { name: "OpenCV", role: "Real-Time Frame Processing" },
    { name: "Flask", role: "Web Framework & Session Auth" },
    { name: "SQLite", role: "User & Facial Template Database" },
    { name: "MediaPipe", role: "Face Detection & Landmark Mesh" },
    { name: "HTML5", role: "Banking Interface Structure" },
    { name: "CSS3", role: "Responsive Styling & Blur Shield" },
    { name: "JavaScript", role: "Live Monitoring & UI Triggers" }
  ],
  workingProcess: [
    {
      step: 1,
      title: "User Registration",
      description: "New users create a secure banking profile stored in SQLite with validated credentials."
    },
    {
      step: 2,
      title: "Facial Enrollment",
      description: "Webcam captures and encodes facial landmarks via OpenCV and MediaPipe into the user database."
    },
    {
      step: 3,
      title: "Database-Based Face Authentication",
      description: "During login, live facial recognition verifies identity against registered database templates."
    },
    {
      step: 4,
      title: "Secure Banking Dashboard Access",
      description: "Authenticated users enter a protected banking dashboard managed through secure Flask sessions."
    },
    {
      step: 5,
      title: "Continuous AI Monitoring",
      description: "Computer vision continuously inspects the webcam feed for unauthorized faces, multiple viewers, or obstruction."
    },
    {
      step: 6,
      title: "Automatic Privacy Protection",
      description: "On any detected privacy threat, confidential banking data is automatically blurred behind a privacy shield."
    }
  ],
  githubUrl: "https://github.com/lakshyabhatodra/DHANANJAY",
  // Configure your live deployment URL here when available
  liveDemoUrl: ""
};

export const hospitalReadmissionProject: FeaturedProjectDetails = {
  id: "hospital-readmission-ai",
  name: "Hospital Readmission AI",
  seoTitle: "Hospital Readmission AI – Automated Data Processing & 30-Day Readmission Risk Prediction",
  seoDescription: "An AI-powered hospital readmission risk prediction platform that automates hospital data processing, improves data quality, and estimates the likelihood of patient readmission within 30 days of discharge.",
  cardCategory: "AI & Healthcare Tech",
  fullCategory: "Artificial Intelligence | Machine Learning | Healthcare Technology",
  duration: "2026",
  role: "Top Featured Project · Full-Stack AI & Data Engineering",
  shortDescription: "An AI-powered hospital readmission risk prediction platform that automates hospital data processing, improves data quality, and estimates the likelihood of patient readmission within 30 days of discharge.",
  overview: "Hospital Readmission AI is a full-stack healthcare analytics platform engineered to ingest raw hospital admission datasets, clean and validate records through an automated Python ETL pipeline, persist structured clinical data in Microsoft SQL Server, and serve Scikit-learn machine learning predictions via FastAPI. A Java 17 Spring Boot backend and React TypeScript dashboard enable clinical teams to evaluate 30-day readmission risk levels, monitor upload data quality, review patient admission histories, manage follow-ups, and generate visual analytics reports.",
  problemStatement: "Unplanned 30-day hospital readmissions strain clinical resources and affect patient outcomes, yet raw hospital records often arrive with missing, inconsistent, or duplicate values—making manual cleaning slow and leaving care teams without timely data-driven signals to prioritize post-discharge follow-ups.",
  solution: "Combines an automated Python ETL and data-quality validation pipeline with a FastAPI Scikit-learn risk prediction service, a Spring Boot enterprise API backed by SQL Server, and an interactive React + Recharts analytics dashboard for clinical workflows and follow-up tracking.",
  features: [
    {
      title: "Automated ETL and Data Processing",
      detail: "Python ETL pipeline ingests uploaded hospital admission files and transforms raw records into structured tables loaded into SQL Server."
    },
    {
      title: "Hospital Data Cleaning and Validation",
      detail: "Applies automated cleaning, deduplication, range checks, and date-logic validation rules to catch malformed clinical records."
    },
    {
      title: "Data Quality Monitoring",
      detail: "Generates structured quality reports for uploads so teams can inspect missing values, anomalies, and validation outcomes directly in the interface."
    },
    {
      title: "Machine Learning-Based Readmission Risk Prediction",
      detail: "Serves a trained Scikit-learn model through a FastAPI inference service to estimate 30-day patient readmission likelihood."
    },
    {
      title: "Low, Medium, and High Risk Classification",
      detail: "Categorizes predicted readmission probabilities into Low, Medium, and High risk bands to help care teams prioritize attention."
    },
    {
      title: "Healthcare Analytics Dashboard",
      detail: "Interactive React and Recharts dashboard surfacing operational views of risk distributions, upload activity, and clinical indicators."
    },
    {
      title: "Patient Admission History",
      detail: "Dedicated patient records views for searching patients and reviewing historical admissions alongside risk assessments."
    },
    {
      title: "Follow-Up Management",
      detail: "Workflow module for scheduling, tracking, and managing post-discharge patient follow-up actions."
    },
    {
      title: "Reporting and Visualization",
      detail: "Visual analytics charts and structured reporting views built with Recharts for reviewing readmission trends and data quality."
    }
  ],
  techStack: [
    { name: "React", role: "Interactive Clinical UI" },
    { name: "TypeScript", role: "Type-Safe Frontend Tooling" },
    { name: "Vite", role: "Fast Frontend Build Tool" },
    { name: "Tailwind CSS", role: "Responsive UI Styling" },
    { name: "Java 17", role: "Enterprise Backend Runtime" },
    { name: "Spring Boot", role: "REST API & Security Layer" },
    { name: "Python", role: "ETL Pipeline & ML Core" },
    { name: "FastAPI", role: "ML Prediction Microservice" },
    { name: "Pandas", role: "Tabular Data Cleaning & ETL" },
    { name: "NumPy", role: "Numerical Feature Processing" },
    { name: "Scikit-learn", role: "Readmission Risk ML Model" },
    { name: "SQL Server", role: "Relational Clinical Database" },
    { name: "Recharts", role: "Healthcare Data Visualization" }
  ],
  workingProcess: [
    {
      step: 1,
      title: "Hospital Data Ingestion",
      description: "Raw admission CSV datasets are uploaded through the web platform for automated processing."
    },
    {
      step: 2,
      title: "Automated Cleaning & Validation",
      description: "Python ETL modules clean fields, remove duplicates, validate clinical constraints, and record data quality reports."
    },
    {
      step: 3,
      title: "SQL Server Persistence",
      description: "Validated patient, admission, and quality records are stored in Microsoft SQL Server with structured schemas and views."
    },
    {
      step: 4,
      title: "ML Readmission Risk Scoring",
      description: "The FastAPI service loads the Scikit-learn pipeline to output 30-day readmission probability and Low/Medium/High risk bands."
    },
    {
      step: 5,
      title: "Clinical Dashboard & Follow-Ups",
      description: "Spring Boot APIs power the React and Recharts interface for reviewing patient histories, analytics, and post-discharge follow-ups."
    }
  ],
  githubUrl: "https://github.com/AashiBindal/Hospital-Readmission-AI",
  liveDemoUrl: ""
};

export const certifications: Certification[] = [
  {
    name: "Deloitte Certification",
    issuer: "Deloitte",
    description: "Completed Deloitte certification covering industry-aligned technology, analytical problem solving, and professional engineering practices."
  },
  {
    name: "NSE-1: Network Security Associate",
    issuer: "Fortinet",
    description: "Foundational cybersecurity concept credential covering the threat landscape, secure operations, and vulnerability basics."
  },
  {
    name: "NSE-2: Network Security Associate",
    issuer: "Fortinet",
    description: "Intermediate associate certification on network security technologies, gateways, firewalls, and cloud-focused perimeter routing."
  },
  {
    name: "Software Engineering Job Simulation",
    issuer: "Forage",
    description: "Completed virtual development experience, implementing clean design patterns, solving algorithmic constraints, and debugging legacy code bases."
  }
];

export const hackathonCertificates: HackathonCertificate[] = [
  {
    name: "Agnetia 2026",
    year: "2026",
    type: "Hackathon Certificate",
    description: "Earned hackathon certificate for participating in Agnetia 2026, collaborating on rapid prototyping and practical software problem-solving."
  },
  {
    name: "Hackverse 2026",
    year: "2026",
    type: "Hackathon Certificate",
    description: "Earned hackathon certificate for participating in Hackverse 2026, designing and building innovative technical solutions under competitive timelines."
  }
];

export const contactInfo: ContactInfo = {
  email: "ashmityadav102005@gmail.com",
  phone: "8878012322",
  location: "Annex B, 27, Mangal Nagar Main Rd, DDU Nagar, Sukhliya, Indore, Madhya Pradesh 452010",
  linkedin: "linkedin.com/in/ashmit-yadav-4106441a6",
  github: "github.com/ashmityadav102005-cpu",
  leetcode: "leetcode.com/u/ashmityadav102005-cpu", // we format the username elegantly
  hackerrank: "hackerrank.com/profile/ashmityadav10201"
};

export const personalDetails: PersonalDetails = {
  dateOfBirth: "10/06/2005",
  gender: "Male",
  nationality: "Indian",
  maritalStatus: "Unmarried",
  languages: ["Hindi", "English"],
  motherTongue: "Hindi",
  fathersName: "Deepak Kumar Yadav"
};

export const extracurriculars = {
  bjj: {
    title: "Brazilian Jiu-Jitsu (BJJ)",
    rank: "Blue Belt",
    description: "Achieved the rank of Blue Belt. This rigorous martial arts journey has deeply honed personal discipline, high physical resilience, and situational problem-solving skills under intense, high-pressure sparring, reflecting a lifelong commitment to continuous self-improvement."
  },
  ncc: {
    title: "National Cadet Corps (NCC)",
    description: "Completed fundamental cadet training, cultivating robust qualities of teamwork, military discipline, situational leadership, and a profound sense of responsibility toward organizational missions and community guidelines."
  },
  hobbies: ["Martial Arts (BJJ)", "Strength Training & Fitness", "Algorithmic Problem Solving", "Reading Cyber Threat Intelligence"]
};

export const competitions = [
  {
    name: "Treasure Hunt",
    type: "College-level Competition",
    description: "Participated and solved complex riddles, cryptic logs, and geographical coordination puzzles inside college-wide hackathons."
  }
];

export const references: Reference[] = [
  {
    name: "Mr. Atul Bharat",
    title: "Group Director - CDC",
    organization: "Acropolis Group of Institutions",
    email: "atul@acropolis.in"
  },
  {
    name: "Mrs. Shilpa Bhalerao",
    title: "HOD - CSIT",
    organization: "AITR Indore",
    email: "hodcsit@acropolis.in"
  }
];

export const growthAreas = [
  {
    area: "Public Speaking",
    status: "Actively Improving",
    strategy: "Participating in NCC debate segments, presenting weekly project standups, and seeking student coordinate opportunities."
  },
  {
    area: "Time Management",
    status: "Highly Disciplined",
    strategy: "Applying martial arts sparring routines and NCC scheduling drills to divide B.Tech academic research, open-source work, and fitness training."
  }
];
