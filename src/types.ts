/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface School {
  level: string;
  name: string;
  board: string;
  percentage: number;
  year: number;
}

export interface SemesterSGPA {
  semester: string;
  sgpa: number;
}

export interface College {
  institute: string;
  branch: string;
  currentSemester?: string;
  admissionYear: number;
  graduationYear: number;
  currentCgpa: number;
  semesters: SemesterSGPA[];
}

export interface Project {
  title: string;
  duration: string;
  role: string;
  description: string;
  techStack: string[];
  highlights: string[];
}

export interface FeaturedProjectDetails {
  id: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  cardCategory: string;
  fullCategory: string;
  duration: string;
  role: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  features: {
    title: string;
    detail: string;
  }[];
  techStack: {
    name: string;
    role: string;
  }[];
  workingProcess: {
    step: number;
    title: string;
    description: string;
  }[];
  githubUrl: string;
  liveDemoUrl: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  leetcode: string;
  hackerrank: string;
}

export interface PersonalDetails {
  dateOfBirth: string;
  gender: string;
  nationality: string;
  maritalStatus: string;
  languages: string[];
  motherTongue: string;
  fathersName: string;
}

export interface Reference {
  name: string;
  title: string;
  organization: string;
  email: string;
}

export interface Certification {
  name: string;
  issuer: string;
  description?: string;
}

export interface HackathonCertificate {
  name: string;
  year: string;
  type: string;
  description: string;
}

export interface Inquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  message: string;
  timestamp: string;
}
