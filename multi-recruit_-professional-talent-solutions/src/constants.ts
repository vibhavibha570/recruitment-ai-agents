import { Candidate, CandidateStatus, Job } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: 'job_1',
    title: 'Senior Software Engineer (Backend)',
    department: 'Engineering',
    location: 'Bangalore, KA',
    type: 'Full-time',
    experienceRequired: { min: 5, max: 8 },
    salaryRange: { min: 25, max: 45, currency: 'LPA' },
    description: 'Looking for a Java developer with expertise in Spring Boot and Microservices.',
    requirements: ['Java', 'Spring Boot', 'AWS', 'Microservices', 'SQL'],
    status: 'Open',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'job_2',
    title: 'Frontend Developer',
    department: 'Product',
    location: 'Remote',
    type: 'Full-time',
    experienceRequired: { min: 3, max: 6 },
    salaryRange: { min: 18, max: 30, currency: 'LPA' },
    description: 'React expert needed to build modern dashboard interfaces.',
    requirements: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
    status: 'Open',
    createdAt: new Date().toISOString(),
  },
];

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: 'cand_1',
    name: 'Arjun Sharma',
    role: 'Senior Backend Engineer',
    email: 'arjun.sharma@example.com',
    phone: '+91 98765 43210',
    skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    experience: 6,
    education: {
      degree: 'B.Tech in Computer Science',
      institution: 'IIT Bombay',
      year: 2018,
    },
    experienceHistory: [
      {
        company: 'TechFlow Solutions',
        role: 'Senior Backend Engineer',
        period: '2021 - Present',
        description: 'Leading the architecture of high-throughput payment processing systems using Java and Micronaut.'
      },
      {
        company: 'CloudScale Systems',
        role: 'Software Engineer',
        period: '2018 - 2021',
        description: 'Developed microservices for a multi-tenant cloud platform.'
      }
    ],
    projects: [
      {
        title: 'OpenSource Gateway',
        description: 'An API gateway with built-in rate limiting and auth.',
        technologies: ['Java', 'Netty', 'Redis']
      }
    ],
    personalDetails: {
      location: 'Mumbai, Maharashtra',
      linkedIn: 'linkedin.com/in/arjun-sharma',
      github: 'github.com/arjun-backend',
      languages: ['English', 'Hindi', 'Marathi']
    },
    noticePeriod: 60,
    currentCTC: 22,
    expectedCTC: 30,
    status: CandidateStatus.INTERVIEWING,
    score: 85,
    appliedDate: '2024-03-15T10:00:00Z',
    source: 'Naukri',
    aiAnalysis: 'Strong technical background from a tier-1 institute. Deep expertise in JVM based languages.',
  },
  {
    id: 'cand_2',
    name: 'Priya Patel',
    role: 'Frontend Lead',
    email: 'priya.patel@example.com',
    phone: '+91 98234 56789',
    skills: ['React', 'TypeScript', 'Node.js', 'Figma'],
    experience: 4,
    education: {
      degree: 'B.E in Information Technology',
      institution: 'NSIT Delhi',
      year: 2020,
    },
    experienceHistory: [
      {
        company: 'DesignWorks India',
        role: 'Frontend Lead',
        period: '2022 - Present',
        description: 'Revamped the main user dashboard, improving page load times by 40%.'
      }
    ],
    projects: [
      {
        title: 'RecruitAI UI',
        description: 'A modern design system for recruitment platforms.',
        technologies: ['React', 'Tailwind', 'Framermotion']
      }
    ],
    personalDetails: {
      location: 'Pune, Maharashtra',
      linkedIn: 'linkedin.com/in/priya-patel-design',
      languages: ['English', 'Hindi', 'Gujarati']
    },
    noticePeriod: 30,
    currentCTC: 14,
    expectedCTC: 20,
    status: CandidateStatus.NEW,
    score: 92,
    appliedDate: '2024-04-10T14:30:00Z',
    source: 'LinkedIn',
    aiAnalysis: 'Outstanding frontend skills with a keen eye for design. Highly recommended for the Frontend role.',
  },
  {
    id: 'cand_3',
    name: 'Rohan Gupta',
    role: 'Full Stack Developer',
    email: 'rohan.gupta@example.com',
    phone: '+91 91234 56789',
    skills: ['Python', 'Django', 'React', 'AWS'],
    experience: 2,
    education: {
      degree: 'B.Tech in CSE',
      institution: 'BIT Mesra',
      year: 2022,
    },
    experienceHistory: [
      {
        company: 'FastTrack Startups',
        role: 'Full Stack Developer',
        period: '2022 - Present',
        description: 'Building MVP for early stage startups.'
      }
    ],
    projects: [],
    personalDetails: {
      location: 'Bangalore, Karnataka',
      languages: ['English', 'Hindi']
    },
    noticePeriod: 0,
    currentCTC: 9,
    expectedCTC: 15,
    status: CandidateStatus.SCREENING,
    score: 72,
    appliedDate: '2024-04-20T09:15:00Z',
    source: 'Hirist',
    aiAnalysis: 'Solid full-stack foundation. Eager to learn, but might need more experience for senior roles.',
  },
];
