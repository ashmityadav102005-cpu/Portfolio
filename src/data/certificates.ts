/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CertificateFileType = 'image' | 'pdf';
export type CertificateCategory = 'Certification' | 'Achievement';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  completionDate: string;
  category: CertificateCategory;
  skills: string[];
  /** Path to the certificate asset stored in /public/certificates/ (supports .jpg, .png, .webp, .pdf) */
  fileUrl: string;
  fileType: CertificateFileType;
  /** Optional preview image for PDF certificates; if omitted, a clean PDF preview frame is displayed */
  thumbnailUrl?: string;
  /** Optional subtitle or context printed directly on the certificate */
  summary?: string;
  /** Optional validity date if printed on the certificate */
  validUntil?: string;
  /** Optional credential validation number if printed on the certificate */
  credentialId?: string;
  /** Optional official verification URL if printed on the certificate */
  verificationUrl?: string;
}

/**
 * Centralized Certificate & Achievement Registry
 *
 * To add a new certificate:
 * 1. Place the image (.jpg, .png, .webp) or PDF (.pdf) file inside `/public/certificates/`.
 * 2. Append a new `CertificateItem` object to the `certificateItems` array below.
 * 3. Set `fileType` to `'image'` or `'pdf'` accordingly.
 */
export const certificateItems: CertificateItem[] = [
  {
    id: 'fortinet-certified-fundamentals-cybersecurity',
    title: 'Fortinet Certified Fundamentals in Cybersecurity',
    issuer: 'Fortinet Training Institute',
    completionDate: 'July 13, 2026',
    validUntil: 'July 13, 2028',
    credentialId: '7775213465AY',
    verificationUrl: 'https://training.fortinet.com/admin/tool/certificate/index.php',
    category: 'Certification',
    summary: 'Achieved Fortinet Certified Fundamentals in Cybersecurity credential.',
    skills: [
      'Cybersecurity Fundamentals',
      'Network Security',
      'Threat Awareness',
      'Security Operations',
    ],
    fileUrl: '/certificates/fortinet-certified-fundamentals-cybersecurity.jpg',
    fileType: 'image',
  },
  {
    id: 'fortinet-intro-threat-landscape-3',
    title: 'Introduction to the Threat Landscape 3.0',
    issuer: 'Fortinet Training Institute',
    completionDate: 'July 9, 2026',
    category: 'Certification',
    summary: 'Successfully completed the Fortinet Training Institute course Introduction to the Threat Landscape 3.0.',
    skills: [
      'Threat Landscape',
      'Threat Intelligence',
      'Cyber Defense',
      'Vulnerability Awareness',
    ],
    fileUrl: '/certificates/fortinet-intro-threat-landscape-3.jpg',
    fileType: 'image',
  },
  {
    id: 'tata-forage-genai-data-analytics',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'TATA · Forage',
    completionDate: 'September 28, 2025',
    category: 'Certification',
    summary:
      'Completed practical tasks in exploratory data analysis, risk profiling, predicting delinquency with AI, business reporting, and AI-driven collections strategy.',
    skills: [
      'Exploratory Data Analysis',
      'Risk Profiling',
      'AI Delinquency Prediction',
      'Data Storytelling',
      'GenAI Analytics',
    ],
    fileUrl: '/certificates/tata-forage-genai-data-analytics.png',
    fileType: 'image',
  },
  {
    id: 'deloitte-data-analytics-simulation',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    completionDate: 'June 15, 2025',
    category: 'Certification',
    summary: 'Completed practical tasks in data analysis and forensic technology.',
    skills: ['Data Analysis', 'Forensic Technology'],
    fileUrl: '/certificates/deloitte-data-analytics-simulation.png',
    fileType: 'image',
  },
  {
    id: 'agnitia-2026-piemr-hackathon',
    title: "AGNITIA '26 – 36-Hour National-Level Hackathon",
    issuer: 'Prestige Institute of Engineering Management & Research (PIEMR), Indore',
    completionDate: 'October 8–10, 2026',
    category: 'Achievement',
    summary:
      "Certificate of Participation for the Online PPT Submission Round of AGNITIA '26 as part of Urjotsav 2K26 (Powered by Unstop).",
    skills: ['Ideation', 'Innovation', 'Collaboration', 'Hackathon Pitching'],
    fileUrl: '/certificates/agnitia-2026-piemr-hackathon.jpg',
    fileType: 'image',
  },
  {
    id: 'hackverse-2026-innovation-hacks',
    title: 'HACKVERSE 2026',
    issuer: 'Innovation Hacks · Unstop',
    completionDate: '2026',
    category: 'Achievement',
    summary: 'Certificate of Participation as Team Tech Trojans in HACKVERSE 2026.',
    skills: ['Team Collaboration', 'Hackathon Prototyping', 'Problem Solving'],
    fileUrl: '/certificates/hackverse-2026-innovation-hacks.jpg',
    fileType: 'image',
  },
];
