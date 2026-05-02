/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Role {
  ADMIN = 'ADMIN',
  RECRUITER = 'RECRUITER',
  HIRING_MANAGER = 'HIRING_MANAGER',
}

export enum CandidateStatus {
  NEW = 'NEW',
  SCREENING = 'SCREENING',
  INTERVIEWING = 'INTERVIEWING',
  OFFERED = 'OFFERED',
  HIRED = 'HIRED',
  REJECTED = 'REJECTED',
  SCHEDULED = 'SCHEDULED',
}

export interface Interview {
  id: string;
  candidateId: string;
  jobId: string;
  managerId: string; // "m1", "m2" etc
  startTime: string; // ISO string
  endTime: string; // ISO string
  status: 'PROPOSED' | 'CONFIRMED' | 'CANCELLED';
  type: 'Technical' | 'Culture' | 'Managerial';
  meetingLink?: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatar?: string;
  resumeUrl?: string;
  resumeFile?: string;
  skills: string[];
  experience: number; // in years
  education: {
    degree: string;
    institution: string;
    year: number;
  };
  experienceHistory: WorkExperience[];
  projects: Project[];
  personalDetails: {
    location: string;
    linkedIn?: string;
    github?: string;
    languages: string[];
  };
  noticePeriod: number; // in days
  expectedCTC: number; // in LPA
  currentCTC: number; // in LPA
  status: CandidateStatus;
  score: number; // AI score 0-100
  aiAnalysis?: string;
  appliedDate: string;
  source: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Remote';
  experienceRequired: {
    min: number;
    max: number;
  };
  salaryRange: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  status: 'Open' | 'Closed' | 'Draft';
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface AppState {
  currentTab: 'dashboard' | 'jobs' | 'candidates' | 'analytics' | 'settings' | 'create-job' | 'simulation' | 'interviews';
  selectedJobId: string | null;
  selectedCandidateId: string | null;
  isChatOpen: boolean;
  chatMessages: ChatMessage[];
  filters: {
    status: CandidateStatus | 'ALL';
    search: string;
    minExperience: number;
    skills: string[];
    isSourcedOnly: boolean;
  };
  jobFilters: {
    type: 'ALL' | 'Full-time' | 'Contract' | 'Remote';
    status: 'ALL' | 'Open' | 'Closed' | 'Draft';
    minExperience: number;
  };
  jobMatches: Record<string, { 
    candidateId: string, 
    score: number, 
    reasoning: string,
    matchedSkills: string[],
    missingSkills: string[]
  }[]>;
  matchFilter: {
    minScore: number;
    requiredSkill: string;
  };
  interviews: Interview[];
  screenings: Record<string, {
    score: number;
    matchedSkills: string[];
    missingSkills: string[];
    strengths: string[];
    weaknesses: string[];
    summary: string;
    recommendations: string[];
  }>;
}
