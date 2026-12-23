import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  AlertTriangle,
  Plus,
  Trash2,
  RotateCcw,
  Download,
  Upload,
  Sparkles,
  BookOpen,
  Briefcase,
  Sun,
  GraduationCap,
  Search,
  X,
  GripVertical,
  Info,
  CheckSquare,
  Square,
  FileSpreadsheet,
  Edit2,
  Check,
  ArrowLeft,
  ArrowRight,
  Link2,
  ExternalLink,
  Printer,
} from 'lucide-react';

const GENERAL_ELECTIVE_EXPLORER_URL =
  'https://script.google.com/a/macros/charlotte.edu/s/AKfycbxxBDXB-5afdyRagkW_sikdg0bLQaYfuX3-Yh601psSR7zIw2YGAiJnQin_g4jRgHwx/exec';

// ============================================================================
// 1. CAREER READINESS DATA WITH HYPERLINKS
// ============================================================================
const STANDARD_CAREER_ACTIVITIES = {
  'sem-1': [
    {
      text: 'Activate your Hire-A-Niner account',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Join a Career Community (Tech, Data, and Analytics or others)',
      url: 'https://career.charlotte.edu/communities/',
      linkLabel: 'Career Communities',
    },
    {
      text: 'Start building a basic resume',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Guide',
    },
    {
      text: 'Join at least one club (CCI clubs here!)',
      url: 'https://cci.charlotte.edu/student-life/student-organizations/',
      linkLabel: 'CCI Student Orgs',
    },
  ],
  'sem-2': [
    {
      text: 'Explore career options (Utilize PathwayU)',
      url: 'https://career.charlotte.edu/resources/pathwayu/',
      linkLabel: 'PathwayU',
    },
    {
      text: 'Create a LinkedIn profile (and start connecting!)',
      url: 'https://www.linkedin.com/',
      linkLabel: 'LinkedIn',
    },
    {
      text: 'Create a GitHub account',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Attend a CCI Professional Development Meet Up or Workshop',
      url: 'https://cci.charlotte.edu/events/',
      linkLabel: 'CCI Events',
    },
    {
      text: 'Draft a basic cover letter',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Cover Letter Guide',
    },
  ],
  'sem-3': [
    {
      text: 'Update your resume',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Templates',
    },
    {
      text: 'Connect with others on LinkedIn (students, professors, alumni, coaches)',
      url: 'https://www.linkedin.com/school/unc-charlotte/people/',
      linkLabel: 'UNCC Alumni Network',
    },
    {
      text: 'Add to your GitHub Profile',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Create your LeetCode and HackerRank accounts',
      url: 'https://leetcode.com/',
      linkLabel: 'LeetCode',
    },
    {
      text: 'Research internship opportunities and apply to summer internships',
      url: 'https://career.charlotte.edu/resources/internships/',
      linkLabel: 'Internship Hub',
    },
    {
      text: 'Meet with a career coach',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Schedule Coaching',
    },
  ],
  'sem-4': [
    {
      text: 'Contribute to open source projects',
      url: 'https://github.com/explore',
      linkLabel: 'GitHub Explore',
    },
    {
      text: 'Attend the STEM Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fairs',
    },
    {
      text: 'Attend a CCI Professional Development Meet Up or Workshop',
      url: 'https://cci.charlotte.edu/events/',
      linkLabel: 'CCI Events',
    },
    {
      text: 'Participate in hackathons, coding events, and CCI clubs to network',
      url: 'https://cci.charlotte.edu/student-life/student-organizations/',
      linkLabel: 'CCI Clubs & Events',
    },
  ],
  'sem-5': [
    {
      text: 'Update your resume',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Guide',
    },
    {
      text: 'Meet with a Career Coach for career prep',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Book Appointment',
    },
    {
      text: 'Apply for summer internships',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner Jobs',
    },
    {
      text: 'Practice verbal interview skills',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Interview Prep',
    },
    {
      text: 'Prepare for technical interviews (LeetCode and HackerRank)',
      url: 'https://www.hackerrank.com/',
      linkLabel: 'HackerRank',
    },
    {
      text: 'Attend a Career Trek',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Treks',
    },
  ],
  'sem-6': [
    {
      text: 'Attend STEM Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair Info',
    },
    {
      text: 'Continue adding to GitHub profile',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Attend Professional Development/Career Center events',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Center Events',
    },
    {
      text: 'Continue practicing verbal and technical interview skills',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Mock Interviews',
    },
    {
      text: "Apply to Early Entry Master's Program if interested",
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'UNCC Early Entry',
    },
  ],
  'sem-7': [
    {
      text: 'Apply! Tailor your application materials to each role',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Meet with a Career Coach to strategize your job search',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Career Coaching',
    },
    {
      text: 'Go to Career Meetups, Career Treks, etc. to network with employers',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Employer Events',
    },
    {
      text: 'Practice behavioral and technical interview scenarios',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Interview Guide',
    },
    {
      text: 'Attend Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair',
    },
    {
      text: 'Take graduate courses for Early Entry (if applicable)',
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'Early Entry Info',
    },
  ],
  'sem-8': [
    {
      text: 'Complete capstone course/project',
      url: 'https://cci.charlotte.edu/',
      linkLabel: 'CCI Capstone',
    },
    {
      text: 'Continue applying for jobs',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Attend STEM Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair',
    },
    {
      text: 'Polish and update GitHub, LinkedIn, and application materials',
      url: 'https://www.linkedin.com/',
      linkLabel: 'LinkedIn',
    },
    {
      text: 'Take graduate courses for Early Entry (if applicable)',
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'Graduate School',
    },
  ],
};

// Sports Analytics Career Readiness Plan
const SA_CAREER_ACTIVITIES = {
  'sem-1': [
    {
      text: 'Activate your Hire-A-Niner account',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Join a Career Community (Tech, Data, and Analytics or Sports Business)',
      url: 'https://career.charlotte.edu/communities/',
      linkLabel: 'Career Communities',
    },
    {
      text: 'Start building a basic resume',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Guide',
    },
    {
      text: 'Join at least one student organization or sports analytics club',
      url: 'https://ninerengage.charlotte.edu/',
      linkLabel: 'Niner Engage',
    },
  ],
  'sem-2': [
    {
      text: 'Explore career options (Utilize PathwayU)',
      url: 'https://career.charlotte.edu/resources/pathwayu/',
      linkLabel: 'PathwayU',
    },
    {
      text: 'Create a LinkedIn profile (and start connecting!)',
      url: 'https://www.linkedin.com/',
      linkLabel: 'LinkedIn',
    },
    {
      text: 'Create a GitHub account to showcase sports data projects',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Attend a Professional Development Meet Up or Workshop',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Workshops',
    },
    {
      text: 'Draft a basic cover letter',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Cover Letter Guide',
    },
  ],
  'sem-3': [
    {
      text: 'Update your resume',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Templates',
    },
    {
      text: 'Connect with others on LinkedIn (students, professors, alumni, coaches)',
      url: 'https://www.linkedin.com/school/unc-charlotte/people/',
      linkLabel: 'UNCC Alumni Network',
    },
    {
      text: 'Add sports analytics projects to your GitHub Profile',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Create your LeetCode and HackerRank accounts',
      url: 'https://leetcode.com/',
      linkLabel: 'LeetCode',
    },
    {
      text: 'Research internship opportunities and apply to summer internships',
      url: 'https://career.charlotte.edu/resources/internships/',
      linkLabel: 'Internship Hub',
    },
    {
      text: 'Meet with a career coach',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Schedule Coaching',
    },
  ],
  'sem-4': [
    {
      text: 'Contribute to open source or public sports analytics datasets',
      url: 'https://www.kaggle.com/datasets',
      linkLabel: 'Kaggle Datasets',
    },
    {
      text: 'Attend the Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fairs',
    },
    {
      text: 'Attend a Professional Development Meet Up or Workshop',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Events',
    },
    {
      text: 'Participate in hackathons, data competitions, and student clubs to network',
      url: 'https://ninerengage.charlotte.edu/',
      linkLabel: 'Student Orgs',
    },
  ],
  'sem-5': [
    {
      text: 'Update your resume',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Guide',
    },
    {
      text: 'Meet with a Career Coach for career prep',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Book Appointment',
    },
    {
      text: 'Apply for summer internships or team practicums',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Practice verbal interview skills',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Interview Prep',
    },
    {
      text: 'Prepare for technical and case interviews',
      url: 'https://www.hackerrank.com/',
      linkLabel: 'HackerRank',
    },
    {
      text: 'Attend a Career Trek',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Treks',
    },
  ],
  'sem-6': [
    {
      text: 'Attend Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair Info',
    },
    {
      text: 'Continue adding to GitHub profile',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Attend Professional Development/Career Center events',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Center Events',
    },
    {
      text: 'Continue practicing verbal and technical interview skills',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Mock Interviews',
    },
    {
      text: "Apply to Early Entry Master's Program if interested",
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'UNCC Early Entry',
    },
  ],
  'sem-7': [
    {
      text: 'Apply! Tailor your application materials to each role',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Meet with a Career Coach to strategize your job search',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Career Coaching',
    },
    {
      text: 'Go to Career Meetups, Career Treks, etc. to network with employers',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Employer Events',
    },
    {
      text: 'Practice behavioral and technical interview scenarios',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Interview Guide',
    },
    {
      text: 'Attend Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair',
    },
    {
      text: 'Take graduate courses for Early Entry (if applicable)',
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'Early Entry Info',
    },
  ],
  'sem-8': [
    {
      text: 'Complete senior modeling/practicum project',
      url: 'https://sds.charlotte.edu/',
      linkLabel: 'School of Data Science',
    },
    {
      text: 'Continue applying for full-time roles',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Attend Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair',
    },
    {
      text: 'Polish and update GitHub, LinkedIn, and application materials',
      url: 'https://www.linkedin.com/',
      linkLabel: 'LinkedIn',
    },
    {
      text: 'Take graduate courses for Early Entry (if applicable)',
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'Graduate School',
    },
  ],
};

const INITIAL_SUMMER_ACTIVITIES = [
  { text: 'Informational Interviews', url: 'https://career.charlotte.edu/resources/networking/', linkLabel: 'Networking Guide' },
  { text: 'Volunteer', url: 'https://ninerengage.charlotte.edu/', linkLabel: 'Niner Engage' },
  { text: 'Internship', url: 'https://career.charlotte.edu/resources/internships/', linkLabel: 'Internships' },
  { text: 'Research', url: 'https://our.charlotte.edu/', linkLabel: 'Undergraduate Research' },
  { text: 'Begin learning more coding skills through personal projects and tutorials', url: 'https://github.com/', linkLabel: 'GitHub' },
  { text: 'Practice your interview skills', url: 'https://career.charlotte.edu/resources/interviewing/', linkLabel: 'Interview Prep' },
  { text: 'Personal projects', url: 'https://github.com/', linkLabel: 'GitHub' },
  { text: 'Update application materials (resume, cover letter)', url: 'https://career.charlotte.edu/resources/resumes-cover-letters/', linkLabel: 'Resume Hub' },
  { text: 'Update LinkedIn and GitHub profiles', url: 'https://www.linkedin.com/', linkLabel: 'LinkedIn' },
  { text: 'Networking', url: 'https://www.linkedin.com/school/unc-charlotte/people/', linkLabel: 'Alumni Network' },
  { text: 'Study Abroad', url: 'https://edabroad.charlotte.edu/', linkLabel: 'Education Abroad' },
  { text: 'Earn microcredentials and/or certificates', url: 'https://www.coursera.org/', linkLabel: 'Coursera' },
];

const QUICK_SUMMER_TERM_ACTIVITIES = [
  {
    text: 'Complete summer internship, research, or practicum',
    url: 'https://career.charlotte.edu/resources/internships/',
    linkLabel: 'Internship Hub',
  },
  {
    text: 'Build a portfolio project and push code to GitHub',
    url: 'https://github.com/',
    linkLabel: 'GitHub',
  },
  {
    text: 'Conduct 2+ informational interviews and update resume/LinkedIn',
    url: 'https://career.charlotte.edu/resources/networking/',
    linkLabel: 'Networking Guide',
  },
];
const PREMED_CAREER_ACTIVITIES = {
  'sem-1': [
    {
      text: 'Enroll and complete the Canvas Pre-Health page',
      url: 'https://uncc.instructure.com/enroll/H9PCRX',
      linkLabel: 'Canvas Pre-Health',
    },
    {
      text: 'Activate your Hire-A-Niner account',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Join a Career Community (we recommend Tech, Data, and Analytics, but you can also join additional career communities based on your interests!)',
      url: 'https://career.charlotte.edu/communities/',
      linkLabel: 'Career Communities',
    },
    {
      text: 'Join the Pre-Health Listserv - located in the Canvas Pre-Health page',
      url: 'https://uncc.instructure.com/enroll/H9PCRX',
      linkLabel: 'Canvas Pre-Health',
    },
    {
      text: 'Join a club (CCI clubs here!) Search Pre Med for additional clubs',
      url: 'https://ninerengage.charlotte.edu/',
      linkLabel: 'Niner Engage',
    },
  ],
  'sem-2': [
    {
      text: 'Explore concentrations and career options for CS majors (Utilize PathwayU and What can I do with a major in Computer Science?)',
      url: 'https://career.charlotte.edu/resources/pathwayu/',
      linkLabel: 'PathwayU',
    },
    {
      text: 'Create a LinkedIn profile (and start connecting!)',
      url: 'https://www.linkedin.com/',
      linkLabel: 'LinkedIn',
    },
    {
      text: 'Create a GitHub account',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Attend a CCI Professional Development Meet Up or Workshop',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Workshops',
    },
    {
      text: 'Check out Pre-Health Professions Support',
      url: 'https://advising.charlotte.edu/pre-health/',
      linkLabel: 'Pre-Health Support',
    },
  ],
  'sem-3': [
    {
      text: 'Create your resume - The Career Center can help you',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Guide',
    },
    {
      text: 'Connect with others on LinkedIn (students, professors, industry professionals, career coaches, advisors, family, friends, etc.)',
      url: 'https://www.linkedin.com/school/unc-charlotte/people/',
      linkLabel: 'UNCC Alumni Network',
    },
    {
      text: 'Add to your GitHub Profile',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Create your LeetCode and HackerRank accounts',
      url: 'https://leetcode.com/',
      linkLabel: 'LeetCode',
    },
    {
      text: 'Research internship opportunities and apply to summer internships (yes, this early!)',
      url: 'https://career.charlotte.edu/resources/internships/',
      linkLabel: 'Internship Hub',
    },
    {
      text: 'Review helpful Pre-Medicine links',
      url: 'https://advising.charlotte.edu/pre-health/pre-medicine/',
      linkLabel: 'Pre-Med Links',
    },
  ],
  'sem-4': [
    {
      text: 'Prepare for Med School Interviews',
      url: 'https://advising.charlotte.edu/pre-health/pre-medicine/',
      linkLabel: 'Pre-Med Links',
    },
    {
      text: 'Contribute to open source projects',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Attend the STEM Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fairs',
    },
    {
      text: 'Attend a CCI Professional Development Meet Up or Workshop',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Events',
    },
    {
      text: 'Participate in hackathons, coding events, and CCI clubs to network with peers and build professional skills',
      url: 'https://ninerengage.charlotte.edu/',
      linkLabel: 'Student Orgs',
    },
  ],
  'sem-5': [
    {
      text: 'Update your resume',
      url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
      linkLabel: 'Resume Guide',
    },
    {
      text: 'Meet with a Career Coach',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Book Appointment',
    },
    {
      text: 'Apply for summer internships',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Practice verbal interview skills (answering questions, discussing previous experiences/projects, etc.)',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Interview Prep',
    },
    {
      text: 'Prepare for technical interviews (LeetCode and HackerRank)',
      url: 'https://www.hackerrank.com/',
      linkLabel: 'HackerRank',
    },
    {
      text: 'Attend a Career Trek',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Treks',
    },
  ],
  'sem-6': [
    {
      text: 'Attend STEM Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair Info',
    },
    {
      text: 'Continue adding to GitHub profile',
      url: 'https://github.com/',
      linkLabel: 'GitHub',
    },
    {
      text: 'Attend Professional Development/Career Center events',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Center Events',
    },
    {
      text: 'Prepare for the MCAT® Exam',
      url: 'https://students-residents.aamc.org/prepare-mcat-exam/prepare-mcat-exam',
      linkLabel: 'MCAT® Prep',
    },
    {
      text: "Apply to Early Entry Master's Program if interested",
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'UNCC Early Entry',
    },
  ],
  'sem-7': [
    {
      text: 'Apply! Make sure to tailor your application materials to each role, we find that mass applying with general materials is not as successful!',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Meet with a Career Coach to strategize your job search and strengthen application materials',
      url: 'https://career.charlotte.edu/about/schedule-appointment/',
      linkLabel: 'Career Coaching',
    },
    {
      text: 'Go to Career Meetups, Career Treks, etc. to network with employers',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Employer Events',
    },
    {
      text: 'Practice interview skills (answering questions, discussing previous experiences/projects, and technical interview scenarios)',
      url: 'https://career.charlotte.edu/resources/interviewing/',
      linkLabel: 'Interview Guide',
    },
    {
      text: 'Take graduate courses for Early Entry (if applicable)',
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'Early Entry Info',
    },
  ],
  'sem-8': [
    {
      text: 'Complete capstone course/project',
      url: 'https://sds.charlotte.edu/',
      linkLabel: 'Capstone Info',
    },
    {
      text: 'Continue applying for jobs',
      url: 'https://career.charlotte.edu/resources/hire-a-niner/',
      linkLabel: 'Hire-A-Niner',
    },
    {
      text: 'Attend STEM Career Fair',
      url: 'https://career.charlotte.edu/events/',
      linkLabel: 'Career Fair',
    },
    {
      text: 'Polish and update GitHub, LinkedIn, and application materials',
      url: 'https://www.linkedin.com/',
      linkLabel: 'LinkedIn',
    },
    {
      text: 'Take graduate courses for Early Entry (if applicable)',
      url: 'https://gradadmissions.charlotte.edu/admissions/early-entry',
      linkLabel: 'Graduate School',
    },
  ],
};

const PREMED_SUMMER_ACTIVITIES = [
  {
    text: 'Create Your MCAT® Exam Study Plan',
    url: 'https://students-residents.aamc.org/prepare-mcat-exam/creating-your-mcat-exam-study-plan',
    linkLabel: 'MCAT® Study Plan',
  },
  {
    text: 'Informational Interviews',
    url: 'https://career.charlotte.edu/resources/networking/',
    linkLabel: 'Networking Guide',
  },
  {
    text: 'Volunteer',
    url: 'https://ninerengage.charlotte.edu/',
    linkLabel: 'Niner Engage',
  },
  {
    text: 'Internship',
    url: 'https://career.charlotte.edu/resources/internships/',
    linkLabel: 'Internships',
  },
  {
    text: 'Research',
    url: 'https://our.charlotte.edu/',
    linkLabel: 'Undergraduate Research',
  },
  {
    text: 'Begin learning more coding skills through personal projects and tutorials',
    url: 'https://github.com/',
    linkLabel: 'GitHub',
  },
  {
    text: 'Practice your interview skills',
    url: 'https://career.charlotte.edu/resources/interviewing/',
    linkLabel: 'Interview Prep',
  },
  {
    text: 'Personal projects',
    url: 'https://github.com/',
    linkLabel: 'GitHub',
  },
  {
    text: 'Update application materials (resume, cover letter)',
    url: 'https://career.charlotte.edu/resources/resumes-cover-letters/',
    linkLabel: 'Resume Hub',
  },
  {
    text: 'Update LinkedIn and GitHub profiles',
    url: 'https://www.linkedin.com/',
    linkLabel: 'LinkedIn',
  },
  {
    text: 'Networking',
    url: 'https://www.linkedin.com/school/unc-charlotte/people/',
    linkLabel: 'Alumni Network',
  },
  {
    text: 'Study Abroad',
    url: 'https://edabroad.charlotte.edu/',
    linkLabel: 'Education Abroad',
  },
  {
    text: 'Earn microcredentials and/or certificates',
    url: 'https://www.coursera.org/',
    linkLabel: 'Coursera',
  },
];

// ============================================================================
// 2. ELECTIVE & CLUSTER RECOMMENDATIONS
// ============================================================================
const ELECTIVE_RECOMMENDATIONS = {
  aiSeTechElective: [
    { code: 'ITIS 3200', title: 'Introduction to Information Security and Privacy', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
    { code: 'ITIS 3300', title: 'Software Requirements, Analysis and Testing', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 4350', title: 'Design Prototyping', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITIS 3130', title: 'Introduction to Human-Centered Computing', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
  ],
  prosCluster: [
    { code: 'PROS 3000', title: 'Topics in Professional Studies', credits: 3, prereq: '', reqCodes: [] },
    { code: 'PROS 3101', title: 'Project Management: Foundations', credits: 3, prereq: '', reqCodes: [] },
    { code: 'PROS 3102', title: 'Project Management: Practitioner', credits: 3, prereq: 'PROS 3101', reqCodes: ['PROS 3101'] },
    { code: 'PROS 3103', title: 'Project Management: Specialist', credits: 3, prereq: 'PROS 3102', reqCodes: ['PROS 3102'] },
    { code: 'PROS 3105', title: 'Project Management: Process Improvement & Process Design', credits: 3, prereq: '', reqCodes: [] },
    { code: 'PROS 3201', title: 'Leadership Essentials: Foundations', credits: 3, prereq: '', reqCodes: [] },
    { code: 'PROS 3202', title: 'Leadership Essentials: Practitioner', credits: 3, prereq: 'PROS 3201', reqCodes: ['PROS 3201'] },
    { code: 'PROS 3203', title: 'Leadership Essentials: Specialist', credits: 3, prereq: 'PROS 3202', reqCodes: ['PROS 3202'] },
  ],
  hccCoreElective: [
    { code: 'ITIS 3216', title: 'Introduction to Cognitive Science', credits: 3, prereq: '', reqCodes: [] },
    { code: 'ITIS 4214', title: 'Usable Security and Privacy', credits: 3, prereq: 'ITIS 3130 or ITIS 3200', reqCodes: [] },
    { code: 'ITIS 4353', title: 'Social Technology Design', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITIS 4355', title: 'Accessible Design and Implementation', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITIS 4358', title: 'Physical Computing', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITIS 4360', title: 'Human-Centered Artificial Intelligence', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
  ],
  baBioSubarea1: [
    { code: 'BINF 4211', title: 'Applied Data Mining for Bioinformatics', credits: 4, prereq: 'BINF 2111', reqCodes: ['BINF 2111'] },
  ],
  baBioSubarea2: [
    { code: 'BINF 4171', title: 'Business of Biotechnology', credits: 3, prereq: 'Junior or Senior standing', reqCodes: [] },
    { code: 'BINF 4191', title: 'Life Sciences and the Law', credits: 3, prereq: 'Junior or Senior standing', reqCodes: [] },
  ],
  baBioSubarea3: [
    { code: 'BINF 3131', title: 'Bioinformatics Algorithms', credits: 4, prereq: 'BINF 2111', reqCodes: ['BINF 2111'] },
    { code: 'BINF 3201', title: 'Genomic Methods', credits: 4, prereq: 'BINF 2111', reqCodes: ['BINF 2111'] },
  ],
  webSeConcElective: [
    // Software Design Courses
    { code: 'ITCS 3112', title: 'Design and Implementation of Object-Oriented Systems', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 3130', title: 'Introduction to Human-Centered Computing', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
    { code: 'ITIS 4350', title: 'Design Prototyping', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    // Software Development Courses
    { code: 'ITIS 3300', title: 'Software Requirements and Project Management', credits: 3, prereq: 'ITSC 3155', reqCodes: ['ITSC 3155'] },
    { code: 'ITIS 3320', title: 'Introduction to Software Testing and Assurance', credits: 3, prereq: 'ITSC 3155', reqCodes: ['ITSC 3155'] },
    { code: 'ITIS 4166', title: 'Backend Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 4180', title: 'Mobile Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  sysTechElective: [
    { code: 'ITCS 3190', title: 'Introduction to Cloud Computing for Data Analysis', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3162', title: 'Introduction to Data Mining', credits: 3, prereq: 'ITSC 2214 & STAT 2122', reqCodes: ['ITSC 2214', 'STAT 2122'] },
    { code: 'ITIS 3135', title: 'Front-End Web Application Development', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
    { code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3153', title: 'Introduction to Artificial Intelligence', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  sysConcElective: [
    { code: 'ITCS 4102', title: 'Programming Languages', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 3200', title: 'Introduction to Information Security and Privacy', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
    { code: 'ITIS 4166', title: 'Backend Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3156', title: 'Introduction to Machine Learning', credits: 3, prereq: 'ITSC 2214 & STAT 2122', reqCodes: ['ITSC 2214', 'STAT 2122'] },
    { code: 'ITCS 3166', title: 'Introduction to Computer Networks', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3190', title: 'Introduction to Cloud Computing for Data Analysis', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 3246', title: 'IT Infrastructure and Security', credits: 3, prereq: 'ITIS 3200', reqCodes: ['ITIS 3200'] },
    { code: 'ITCS 4141', title: 'Computer Organization and Architecture', credits: 3, prereq: 'ITSC 2181', reqCodes: ['ITSC 2181'] },
  ],
  techElective: [
    {
      code: 'TECH ELEC',
      title: 'Any 3000+ level ITSC, ITCS, ITIS, ITAI, or BINF course not already on your plan of study',
      credits: 3,
      prereq: 'Varies by course',
      reqCodes: [],
    },
  ],
  aiClusters: [
    { code: 'ITCS 4101', title: '[Machine Learning Cluster] Intro to Natural Language Processing', credits: 3, prereq: 'Prerequisite(s): ITCS 3156 (C or better)', reqCodes: ['ITCS 3156'] },
    { code: 'ITCS 4152', title: '[Machine Learning Cluster] Intro to Computer Vision', credits: 3, prereq: 'Prerequisite(s): ITCS 3156', reqCodes: ['ITCS 3156'] },
    { code: 'ITCS 4150', title: '[Robotics & Decision Making] Mobile Robotics', credits: 3, prereq: 'Prerequisite(s): ITSC 2214 and MATH 2164', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4151', title: '[Robotics & Decision Making] Intelligent Robotics', credits: 3, prereq: 'Prerequisite(s): ITSC 2214 and MATH 2164', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3216', title: '[Human-AI Interaction] Intro to Cognitive Science', credits: 3, prereq: 'Prerequisite(s): PSYC 1101 (C or above) or permission of department', reqCodes: [] },
    { code: 'ITCS 4121', title: '[Human-AI Interaction] Information Visualization', credits: 3, prereq: 'Prerequisite(s): ITSC 1213 or permission of instructor', reqCodes: ['ITSC 1213'] },
    { code: 'ITCS 4122', title: '[Human-AI Interaction] Visual Analytics', credits: 3, prereq: 'Prerequisite(s): STAT 1220/1221/1222/2122/2223 or approval', reqCodes: [] },
    { code: 'ITCS 4123', title: '[Human-AI Interaction] Visualization & Visual Communication', credits: 3, prereq: 'Prerequisite(s): ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 4353', title: '[Human-AI Interaction] Social Technology Design', credits: 3, prereq: '', reqCodes: [] },
    { code: 'ITIS 4360', title: '[Human-AI Interaction] Human-Centered Artificial Intelligence', credits: 3, prereq: '', reqCodes: [] },
    { code: 'ITAI 4153', title: '[AI System Design] Intro to Machine Learning Operations', credits: 3, prereq: 'Prereq: ITSC 2214 (C or above); Pre/Coreq: ITCS 3156', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4145', title: '[AI System Design] Parallel Programming', credits: 3, prereq: 'Prerequisite(s): ITSC 3146 or permission of instructor', reqCodes: [] },
    { code: 'ITAI 4154', title: '[AI System Design] AI-Driven Trustworthy Software Development', credits: 3, prereq: 'Prerequisite(s): ITSC 3155 and (ITAI 2153 or ITCS 3156)', reqCodes: ['ITSC 3155'] },
    { code: 'ITIS 4270', title: '[AI Security] Artificial Intelligence Risk Management', credits: 3, prereq: 'Prerequisite(s): ITAI 2153 or ITCS 3153', reqCodes: ['ITAI 2153'] },
    { code: 'ITIS 4271', title: '[AI Security] Secure and Trustworthy Artificial Intelligence', credits: 3, prereq: 'Prerequisite(s): ITCS 3156', reqCodes: ['ITCS 3156'] },
  ],
  spoaElectives: [
    { code: 'SPOA 2110', title: 'Sport Business Analytics', credits: 3, prereq: 'Restriction(s): Sophomore, Junior, or Senior standing', reqCodes: [] },
    { code: 'SPOA 2130', title: 'Intro to Baseball Analytics', credits: 3, prereq: 'Prerequisite(s): STAT 1220, STAT 1221, or STAT 1222', reqCodes: ['STAT 1220/1221/1222'] },
    { code: 'SPOA 4001', title: 'Advanced Topics in American Football Analytics', credits: 3, prereq: 'Prerequisite(s): DTSC 3601 & DTSC 3602 & STAT 2223', reqCodes: ['STAT 2223', "DTSC 3602"] },
    { code: 'SPOA 4210', title: 'Advanced Baseball Analytics', credits: 3, prereq: 'Prerequisite(s): ITSC 3160', reqCodes: ['ITSC 3160'] },
  ],
  aiRoboticsReq: [
    { code: 'ITCS 3153', title: 'Intro to Artificial Intelligence', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3156', title: 'Introduction to Machine Learning', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  aiRobotics: [
    { code: 'ITCS 3153', title: 'Intro to Artificial Intelligence', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3156', title: 'Introduction to Machine Learning', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3120', title: 'Introduction to Interactive Computer Graphics', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4101', title: 'Introduction to Natural Language Processing', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4114', title: 'Real World Algorithms', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4123', title: 'Visualization and Visual Communication', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4124', title: 'Advanced 3D Computer Graphics', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4150', title: 'Mobile Robotics', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4151', title: 'Intelligent Robotics', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4152', title: 'Introduction to Computer Vision', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4230', title: 'Introduction to Game Design and Development', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4231', title: 'Advanced Game Design and Development', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4236', title: 'Artificial Intelligence for Computer Games', prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  cybersecurity: [
    { code: 'ITIS 3200', title: 'Intro to Info Security & Privacy', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 3246', title: 'Competitive Cyber Defense', credits: 3, prereq: 'ITIS 3200', reqCodes: ['ITIS 3200'] },
    { code: 'ITIS 4214', title: 'Usable Security and Privacy', credits: 3, },
    { code: 'ITIS 4221', title: 'Secure Programming & Penetration Testing', credits: 3, prereq: 'ITIS 3200 & ITSC 3146', reqCodes: ['ITIS 3200'] },
    { code: 'ITIS 4246', title: 'Network Security', credits: 3, prereq: 'ITIS 3200', reqCodes: ['ITIS 3200'] },
    { code: 'ITIS 4250', title: 'Computer Forensics', credits: 3, prereq: 'ITIS 2214', reqCodes: ['ITSC 2214'] },
  ],
  dataScience: [
    { code: 'ITCS 3162', title: 'Intro to Data Mining', credits: 3, prereq: 'ITSC 2214 & STAT 2122', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4122', title: 'Visual Analytics', credits: 3, prereq: 'ITSC 2214 & STAT 2122', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 3156', title: 'Intro to Machine Learning', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4101', title: 'Intro to Natural Language Processing', credits: 3, prereq: 'ITCS 3156', reqCodes: ['ITCS 3156'] },
    { code: 'DTSC 3601', title: 'Predictive Analytics', credits: 3, prereq: 'DTSC 2301 & STAT 2223', reqCodes: ['DTSC 2301'] },
    { code: 'ITCS 3160', title: 'Database Design & Implementation', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  webMobileSoftEng: [
    { code: 'ITIS 3135', title: 'Web-Based Application Design & Development', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
    { code: 'ITIS 4166', title: 'Network-Based Application Development', credits: 3, prereq: 'ITSC 3155', reqCodes: ['ITSC 3155'] },
    { code: 'ITIS 4180', title: 'Mobile Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 4350', title: 'Design Prototyping', credits: 3, prereq: 'ITSC 3155', reqCodes: ['ITSC 3155'] },
    { code: 'ITSC 4155', title: 'Software Development Projects', credits: 3, prereq: 'ITSC 3155', reqCodes: ['ITSC 3155'] },
    { code: 'ITIS 3130', title: 'Human-Centered Design', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
  ],
  systemsNetworks: [
    { code: 'ITCS 3145', title: 'Parallel & Distributed Computing', credits: 3, prereq: 'ITSC 3146', reqCodes: ['ITSC 3146'] },
    { code: 'ITCS 3166', title: 'Intro to Computer Networks', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITCS 4141', title: 'Computer Organization & Architecture', credits: 3, prereq: 'ITSC 2181', reqCodes: ['ITSC 2181'] },
    { code: 'ITIS 4246', title: 'Network Security', credits: 3, prereq: 'ITIS 3200', reqCodes: ['ITIS 3200'] },
    { code: 'ITCS 4180', title: 'Mobile Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  hci: [
    { code: 'ITIS 3130', title: 'Human-Centered Design', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
    { code: 'ITIS 4350', title: 'Design Prototyping', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITIS 4353', title: 'Social Technology Design', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITIS 4390', title: 'Interaction Design Projects', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITCS 4121', title: 'Information Visualization', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  infoTech: [
    { code: 'ITCS 3160', title: 'Database Design & Implementation', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 3200', title: 'Intro to Info Security & Privacy', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 3135', title: 'Web-Based Application Design & Development', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'] },
    { code: 'ITIS 4166', title: 'Network-Based Application Development', credits: 3, prereq: 'ITSC 3155', reqCodes: ['ITSC 3155'] },
    { code: 'ITCS 3166', title: 'Intro to Computer Networks', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
  ],
  aiAssistedSoftEng: [
    { code: 'ITAI 2153', title: 'Introduction to Artificial Intelligence and Ethics', credits: 3, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'] },
    { code: 'ITAI 4154', title: 'AI-Driven Trustworthy Software Development', credits: 3, prereq: 'ITSC 3155 & ITAI 2153', reqCodes: ['ITSC 3155'] },
    { code: 'ITIS 4360', title: 'Human-Centered Artificial Intelligence', credits: 3, prereq: 'ITIS 3130', reqCodes: ['ITIS 3130'] },
    { code: 'ITCS 3156', title: 'Intro to Machine Learning', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'] },
    { code: 'ITIS 4166', title: 'Network-Based Application Development', credits: 3, prereq: 'ITSC 3155', reqCodes: ['ITSC 3155'] },
  ],
  bioSubarea1: [
    { code: 'BINF 4211', title: 'Applied Data Mining for Bioinformatics', credits: 3, prereq: 'BINF 2111 or ITSC 2214', reqCodes: ['BINF 2111'] },
  ],
  bioSubarea2: [
    { code: 'BINF 4171', title: 'Business of Biotechnology', credits: 3, prereq: '', reqCodes: [] },
    { code: 'BINF 4191', title: 'Life Sciences and the Law (Junior or Senior standing)', credits: 3, prereq: 'Junior or Senior standing', reqCodes: [] },
  ],
  bioSubarea3: [
    { code: 'BINF 3131', title: 'Bioinformatics Algorithms', credits: 3, prereq: 'BINF 2111 & ITSC 2214', reqCodes: ['BINF 2111', 'ITSC 2214'] },
    { code: 'BINF 3201', title: 'Genomic Methods', credits: 3, prereq: 'BINF 3101', reqCodes: ['BINF 3101'] },
  ],
  preMedBioinformatics: [
    { code: 'BIOL 2130', title: 'General Biology II', credits: 3, prereq: 'BIOL 2120', reqCodes: ['BIOL 2120'] },
    { code: 'CHEM 1252', title: 'General Chemistry II', credits: 3, prereq: 'CHEM 1251', reqCodes: ['CHEM 1251'] },
    { code: 'CHEM 2131', title: 'Organic Chemistry I', credits: 3, prereq: 'CHEM 1252', reqCodes: ['CHEM 1252'] },
    { code: 'CHEM 2132', title: 'Organic Chemistry II', credits: 3, prereq: 'CHEM 2131', reqCodes: ['CHEM 2131'] },
    { code: 'PHYS 1101', title: 'Introductory Physics I', credits: 3, prereq: 'MATH 1100', reqCodes: [] },
    { code: 'BINF 3101', title: 'Sequence Analysis', credits: 3, prereq: 'BINF 2111', reqCodes: ['BINF 2111'] },
  ],
};

// Helper to determine if a course can be double-clicked for quick inline editing
const isDoubleClickEditableCourse = (course) => {
  const codeUpper = (course.code || '').toUpperCase();
  const titleUpper = (course.title || '').toUpperCase();
  return (
    !!course.isElectiveSlot ||
    codeUpper.includes('ELECTIVE') ||
    codeUpper.includes('ELEC') ||
    codeUpper.includes('GEN ED') ||
    titleUpper.includes('ELECTIVE') ||
    titleUpper.includes('GENERAL EDUCATION') ||
    titleUpper.includes('THEME COURSE') ||
    titleUpper.includes('SCIENCE') ||
    titleUpper.includes('FOUNDATIONS OF AMERICAN DEMOCRACY')
  );
};

// Helper to determine if a course is an Unrestricted Elective
const isUnrestrictedElectiveCourse = (course) => {
  const codeUpper = (course.code || '').toUpperCase();
  const titleUpper = (course.title || '').toUpperCase();
  return (
    titleUpper.includes('UNRESTRICTED ELECTIVE') ||
    (codeUpper === 'ELECTIVE' && titleUpper === 'ELECTIVE')
  );
};

// ============================================================================
// 3. EXACT OFFICIAL DEGREE TEMPLATES (AI B.S. + ALL 13 REQUESTED MAJORS)
// ============================================================================
const makeCSBSPlan = ({
  id,
  name,
  concLabel,
  electiveKey,
  concCourses,
}) => ({
  id,
  group: 'Computer Science, B.S.',
  name,
  catalog: '2026–2027 Catalog',
  targetCredits: 120,
  summerActivities: INITIAL_SUMMER_ACTIVITIES,
  semesters: [
    {
      id: 'sem-1', title: 'Semester One', activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
      courses: [
        { id: `${id}-101`, code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-102`, code: 'MATH 1241', title: 'Calculus I', credits: 3, prereq: 'MATH 1103 (C or above) or Placement', reqCodes: [], completed: false },
        { id: `${id}-103`, code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-104`, code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-105`, code: 'ITSC 1600', title: 'Computing Professionals', credits: 2, prereq: '', reqCodes: [], completed: false },
      ],
    },
    {
      id: 'sem-2', title: 'Semester Two', activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
      courses: [
        { id: `${id}-201`, code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
        { id: `${id}-202`, code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
        { id: `${id}-203`, code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-204`, code: 'GEN ED', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-205`, code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
      ],
    },
    {
      id: 'sem-3', title: 'Semester Three', activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
      courses: [
        { id: `${id}-301`, code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above) & ITSC 2175', reqCodes: ['ITSC 1213'], completed: false },
        { id: `${id}-302`, code: 'ITSC 2175', title: 'Logic and Algorithms', credits: 3, prereq: 'ITSC 1212 & MATH 1241', reqCodes: ['ITSC 1212', 'MATH 1241'], completed: false },
        { id: `${id}-303`, code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-304`, code: 'GEN ED', title: 'Science with lab (General Education)', credits: 4, prereq: '', reqCodes: [], completed: false },
      ],
    },
    {
      id: 'sem-4', title: 'Semester Four', activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
      courses: [
        { id: `${id}-401`, code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
        { id: `${id}-402`, code: 'MATH 2164', title: 'Matrices & Linear Algebra', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
        { id: `${id}-403`, code: 'CTCM 2530', title: 'Critical Thinking & Communication', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
        { id: `${id}-404`, code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-405`, code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
      ],
    },
    {
      id: 'sem-5', title: 'Semester Five', activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
      courses: [
        { id: `${id}-501`, code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
        { id: `${id}-502`, code: 'ITSC 3146', title: 'Intro to Operating Systems & Networking', credits: 3, prereq: 'ITSC 2214 & ITSC 2181', reqCodes: ['ITSC 2214', 'ITSC 2181'], completed: false },
        { id: `${id}-503`, code: 'STAT 2122', title: 'Intro to Probability & Statistics', credits: 3, prereq: 'MATH 1242 (C or above)', reqCodes: ['MATH 1242'], completed: false },
        { id: `${id}-504`, code: concCourses[0].code, title: concCourses[0].title, credits: 3, prereq: concCourses[0].prereq, reqCodes: concCourses[0].reqCodes, isElectiveSlot:concCourses[0].isSlot ? (concCourses[0].electiveKey || electiveKey) : undefined, completed: false },
        { id: `${id}-505`, code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
      ],
    },
    {
      id: 'sem-6', title: 'Semester Six', activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
      courses: [
        { id: `${id}-601`, code: 'ITSC 3688', title: 'Computers & Their Impact on Society', credits: 3, prereq: 'ITSC 2214 & CTCM 2530', reqCodes: ['ITSC 2214', 'CTCM 2530'], completed: false },
        { id: `${id}-602`, code: concCourses[1].code, title: concCourses[1].title, credits: 3, prereq: concCourses[1].prereq, reqCodes: concCourses[1].reqCodes, isElectiveSlot:concCourses[1].isSlot ? (concCourses[1].electiveKey || electiveKey) : undefined, completed: false },
        { id: `${id}-603`, code: concCourses[2].code, title: concCourses[2].title, credits: 3, prereq: concCourses[2].prereq, reqCodes: concCourses[2].reqCodes, isElectiveSlot:concCourses[2].isSlot ? (concCourses[2].electiveKey || electiveKey) : undefined, completed: false },
        { id: `${id}-604`, code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-605`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
      ],
    },
    {
      id: 'sem-7', title: 'Semester Seven', activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
      courses: [
        { id: `${id}-701`, code: concCourses[3].code, title: concCourses[3].title, credits: 3, prereq: concCourses[3].prereq, reqCodes: concCourses[3].reqCodes, isElectiveSlot:concCourses[3].isSlot ? (concCourses[3].electiveKey || electiveKey) : undefined, completed: false },
        { id: `${id}-702`, code: concCourses[4].code, title: concCourses[4].title, credits: 3, prereq: concCourses[4].prereq, reqCodes: concCourses[4].reqCodes, isElectiveSlot:concCourses[4].isSlot ? (concCourses[4].electiveKey || electiveKey) : undefined, completed: false },
        { id: `${id}-703`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-704`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-705`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
      ],
    },
    {
      id: 'sem-8', title: 'Semester Eight', activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
      courses: [
        { id: `${id}-801`, code: 'ITSC 4681/4990', title: 'Senior Design / Capstone Project', credits: 3, prereq: 'ITSC 3155 & Senior Standing', reqCodes: ['ITSC 3155'], completed: false },
        { id: `${id}-802`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-803`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-804`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        { id: `${id}-805`, code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 2, prereq: '', reqCodes: [], completed: false },
      ],
    },
  ],
});

const DEGREE_PLANS = {
  // ================= 1. ARTIFICIAL INTELLIGENCE, B.S. =================
  'ai-bs': {
    id: 'ai-bs',
    group: 'Artificial Intelligence, B.S.',
    name: 'Artificial Intelligence, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1', title: 'Semester One', activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'ai-101', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-102', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-103', code: 'MATH 1241', title: 'Calculus I (Foundational Math Track)', credits: 3, prereq: 'MATH 1103 (C or above) or placement', reqCodes: [], completed: false },
          { id: 'ai-104', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-105', code: 'ITAI 1600', title: 'Artificial Intelligence Literacy for Professional Success', credits: 3, prereq: 'AI major; Freshman standing', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2', title: 'Semester Two', activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'ai-201', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'Prereq: ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'ai-202', code: 'MATH 2112', title: 'Mathematics For Computer Science', credits: 3, prereq: 'Prereq: MATH 1241 (C or above) and ITSC 1212', reqCodes: ['MATH 1241', 'ITSC 1212'], completed: false },
          { id: 'ai-203', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-204', code: 'GEN ED', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-205', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3', title: 'Semester Three', activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'ai-301', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'ai-302', code: 'MATH/STAT ELEC', title: 'Elective MATH/STAT Course', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-303', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-304', code: 'GEN ED', title: 'Foundations of American Democracy', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-305', code: 'ITAI 2153', title: 'Introduction to Artificial Intelligence and Ethics', credits: 3, prereq: 'ITSC 1213 (C or above); Pre/Coreq: ITAI 1600', reqCodes: ['ITSC 1213'], completed: false },
        ],
      },
      {
        id: 'sem-4', title: 'Semester Four', activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'ai-401', code: 'ITCS 3156', title: 'Introduction to Machine Learning', credits: 3, prereq: 'ITSC 2214 & MATH 2112 (C or above)', reqCodes: ['ITSC 2214', 'MATH 2112'], completed: false },
          { id: 'ai-402', code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 3, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'ai-403', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 (C or higher) & 30+ cr', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'ai-404', code: 'GEN ED', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-405', code: 'GEN ED', title: 'Science Lab (General Education)', credits: 1, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-406', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5', title: 'Semester Five', activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'ai-501', code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'ai-502', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-503', code: 'ITAI 4160', title: 'Databases and Cloud for Artificial Intelligence', credits: 3, prereq: 'ITSC 1213 & ITSC 2181 (C or above)', reqCodes: ['ITSC 1213', 'ITSC 2181'], completed: false },
          { id: 'ai-504', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-505', code: 'ITCS 4101 / 4152', title: 'Intro to NLP or Intro to Computer Vision', credits: 3, prereq: 'ITCS 3156 (C or better)', reqCodes: ['ITCS 3156'], completed: false },
        ],
      },
      {
        id: 'sem-6', title: 'Semester Six', activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'ai-601', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-602', code: 'ITSC 2175', title: 'Logic and Algorithms', credits: 3, prereq: 'ITSC 1212 & MATH 1241', reqCodes: ['ITSC 1212', 'MATH 1241'], completed: false },
          { id: 'ai-603', code: 'CLUSTER ELEC', title: 'Cluster Elective', credits: 3, prereq: 'ML, Robotics, Human-AI, System Design, or AI Security', reqCodes: [], isElectiveSlot:'aiClusters', completed: false },
          { id: 'ai-604', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-605', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7', title: 'Semester Seven', activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'ai-701', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-702', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-703', code: 'CLUSTER ELEC', title: 'Cluster Elective', credits: 3, prereq: 'ML, Robotics, Human-AI, System Design, or AI Security', reqCodes: [], isElectiveSlot:'aiClusters', completed: false },
          { id: 'ai-704', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 2, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-705', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8', title: 'Semester Eight', activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'ai-801', code: 'CAPSTONE', title: 'Capstone (ITAI 4153/4155 or ITSC 4681/4990)', credits: 3, prereq: 'Speak with your advisor for guidance', reqCodes: ['ITSC 3155'], completed: false },
          { id: 'ai-802', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-803', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ai-804', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  // ================= 2. COMPUTER SCIENCE, B.S. CONCENTRATIONS =================
  'cs-bs-ai': {
    id: 'cs-bs-ai',
    group: 'Computer Science, B.S.',
    name: 'Computer Science, AI, Robotics, and Gaming Concentration, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-ai-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-1-3', code: 'MATH 1241', title: 'Calculus I (Foundational Math Track)', credits: 3, prereq: 'MATH 1103 (C or above) or Placement', reqCodes: [], completed: false },
          { id: 'c-ai-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-ai-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'c-ai-2-2', code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-ai-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-2-4', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-2-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-ai-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-ai-3-2', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-ai-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-3-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-3-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-ai-4-1', code: 'STAT 2122', title: 'Introduction to Probability and Statistics', credits: 3, prereq: 'MATH 1242 (C or above)', reqCodes: ['MATH 1242'], completed: false },
          { id: 'c-ai-4-2', code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 3, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-ai-4-3', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-4-4', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103 or WRDS 1104', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-ai-4-5', code: 'SCI LAB', title: 'Science Lab (General Education)', credits: 1, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-4-6', code: 'ITSC 2175', title: 'Logic and Algorithms (preferred) or MATH 2165', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-ai-5-1', code: 'ITSC 3146', title: 'Introduction to Operating Systems and Networking', credits: 3, prereq: 'ITSC 2214 & ITSC 2181', reqCodes: ['ITSC 2214', 'ITSC 2181'], completed: false },
          { id: 'c-ai-5-2', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-5-3', code: 'CONC REQ', title: 'ITCS 3156 (Intro to Machine Learning) OR ITCS 3153 (Intro to AI)', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'aiRoboticsReq', completed: false },
          { id: 'c-ai-5-4', code: 'CONC ELEC', title: 'Concentration Elective', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'aiRobotics', completed: false },
          { id: 'c-ai-5-5', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'techElective', completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-ai-6-1', code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-ai-6-2', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'ITSC 2214 & CTCM 2530', reqCodes: ['ITSC 2214', 'CTCM 2530'], completed: false },
          { id: 'c-ai-6-3', code: 'CONC ELEC', title: 'Concentration Elective', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'aiRobotics', completed: false },
          { id: 'c-ai-6-4', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'techElective', completed: false },
          { id: 'c-ai-6-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-ai-7-1', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-7-2', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'techElective', completed: false },
          { id: 'c-ai-7-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-7-4', code: 'CONC ELEC', title: 'Concentration Elective', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'aiRobotics', completed: false },
          { id: 'c-ai-7-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-ai-8-1', code: 'CAPSTONE', title: 'ITCS 4232 / 4238 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'ITSC 3155 & Senior Standing', reqCodes: ['ITSC 3155'], completed: false },
          { id: 'c-ai-8-2', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ai-8-3', code: 'CONC ELEC', title: 'Concentration Elective', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'aiRobotics', completed: false },
          { id: 'c-ai-8-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  'cs-bs-binf': {
    id: 'cs-bs-binf',
    group: 'Computer Science, B.S.',
    name: 'Computer Science, Bioinformatics Concentration, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-bio-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-1-3', code: 'MATH 1241', title: 'Calculus I', credits: 3, prereq: 'MATH 1103 (C or above) or ML4 Placement', reqCodes: [], completed: false },
          { id: 'c-bio-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-bio-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212 (C or above)'], completed: false },
          { id: 'c-bio-2-2', code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-bio-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-2-4', code: 'BINF 1101', title: 'Introduction to Bioinformatics and Genomics', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-2-5', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-bio-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-bio-3-2', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-bio-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-3-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-3-5', code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213 (C or above)'], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-bio-4-1', code: 'ITSC 2175', title: 'Logic and Algorithms (preferred) or MATH 2165', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212 & MATH 1241 or MATH 1120'], completed: false },
          { id: 'c-bio-4-2', code: 'STAT 2122', title: 'Introduction to Probability and Statistics', credits: 3, prereq: 'MATH 1242 (D or above)', reqCodes: ['MATH 1242'], completed: false },
          { id: 'c-bio-4-3', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-bio-4-4', code: 'SCIENCE', title: 'Science without a Lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-4-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-bio-5-1', code: 'ITSC 3146', title: 'Introduction to Operating Systems and Networking', credits: 3, prereq: 'ITSC 2214 & ITSC 2181', reqCodes: ['ITSC 2214', 'ITSC 2181'], completed: false },
          { id: 'c-bio-5-2', code: 'BINF 2111', title: 'Introduction to Bioinformatics Computing', credits: 4, prereq: 'BINF 1101', reqCodes: ['BINF 1101'], completed: false },
          { id: 'c-bio-5-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-5-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-5-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-bio-6-1', code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-bio-6-2', code: 'BINF 3101', title: 'Sequence Analysis', credits: 3, prereq: 'BINF 2111', reqCodes: ['BINF 2111'], completed: false },
          { id: 'c-bio-6-3', code: 'SUBAREA 1', title: 'Concentration Course - Subarea 1: Database/Analytics', credits: 3, prereq: 'BINF 2111 or ITSC 2214', reqCodes: ['BINF 2111'], isElectiveSlot:'bioSubarea1', completed: false },
          { id: 'c-bio-6-4', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
          { id: 'c-bio-6-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-bio-7-1', code: 'BINF 4600', title: 'Bioinformatics and Genomics Seminar', credits: 1, prereq: 'BINF 3101', reqCodes: ['BINF 3101'], completed: false },
          { id: 'c-bio-7-2', code: 'SUBAREA 2', title: 'Concentration Course - Subarea 2: Professional Development', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'bioSubarea2', completed: false },
          { id: 'c-bio-7-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-7-4', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bio-7-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-bio-8-1', code: 'CAPSTONE', title: 'BINF 4650 / 4900 / ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'ITSC 3155 & Senior Standing', reqCodes: ['ITSC 3155'], completed: false },
          { id: 'c-bio-8-2', code: 'SUBAREA 3', title: 'Concentration Course - Subarea 3: Upper-Division Elective', credits: 3, prereq: 'BINF 2111 or BINF 3101', reqCodes: [], isElectiveSlot:'bioSubarea3', completed: false },
          { id: 'c-bio-8-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-8-4', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'techElective', completed: false },
        ],
      },
    ],
  },

  'cs-bs-cyber': {
    id: 'cs-bs-cyber',
    group: 'Computer Science, B.S.',
    name: 'Computer Science, Cybersecurity Concentration, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-cyb-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-1-3', code: 'MATH 1241', title: 'Calculus I (Foundational Math Track)', credits: 3, prereq: 'MATH 1103 (C or above) or ML4 Placement', reqCodes: [], completed: false },
          { id: 'c-cyb-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-cyb-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'c-cyb-2-2', code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-cyb-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-2-4', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-2-5', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-cyb-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213 (C or above)'], completed: false },
          { id: 'c-cyb-3-2', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-cyb-3-3', code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213 (C or above)'], completed: false },
          { id: 'c-cyb-3-4', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-3-5', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-cyb-4-1', code: 'ITSC 2175', title: 'Logic and Algorithms (preferred) or MATH 2165', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212 & MATH 1241 or MATH 1120'], completed: false },
          { id: 'c-cyb-4-2', code: 'STAT 2122', title: 'Introduction to Probability and Statistics', credits: 3, prereq: 'MATH 1242 (D or above)', reqCodes: ['MATH 1242'], completed: false },
          { id: 'c-cyb-4-3', code: 'ITSC 3146', title: 'Introduction to Operating Systems and Networking', credits: 3, prereq: 'ITSC 2214 & ITSC 2181', reqCodes: ['ITSC 2214', 'ITSC 2181'], completed: false },
          { id: 'c-cyb-4-4', code: 'ITIS 3135', title: 'Front-End Web Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-cyb-4-5', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-4-6', code: 'SCIENCE LAB', title: 'Science Lab (General Education)', credits: 1, prereq: 'Science Course', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-cyb-5-1', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-cyb-5-2', code: 'ITIS 3200', title: 'Introduction to Information Security and Privacy', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-cyb-5-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-5-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-5-5', code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-cyb-6-1', code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-cyb-6-2', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
          { id: 'c-cyb-6-3', code: 'ITIS 3246', title: 'IT Infrastructure and Security', credits: 3, prereq: 'ITSC 3146', reqCodes: ['ITSC 3146'], completed: false },
          { id: 'c-cyb-6-4', code: 'ITIS 4221', title: 'Secure Programming and Penetration Testing', credits: 3, prereq: 'ITIS 3135', reqCodes: ['ITIS 3135'], completed: false },
          { id: 'c-cyb-6-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-cyb-7-1', code: 'CONC REQ', title: 'ITIS 4250 / ITIS 4214 / ITIS 4261', credits: 3, prereq: '', reqCodes: [''], isElectiveSlot:'cybersecurity', completed: false },
          { id: 'c-cyb-7-2', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-7-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-7-4', code: 'ITIS 4260', title: 'Introduction to Security Analytics', credits: 3, prereq: 'ITIS 3200 & ITIS 2181, & STAT 2122', reqCodes: ['ITIS 3200 & ITIS 2181, & STAT 2122'], completed: false },
          { id: 'c-cyb-7-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-cyb-8-1', code: 'CAPSTONE', title: 'ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
          { id: 'c-cyb-8-2', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-8-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-cyb-8-4', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'techElective', completed: false },
        ],
      },
    ],
  },
  'cs-bs-ds': {
    id: 'cs-bs-ds',
    group: 'Computer Science, B.S.',
    name: 'Computer Science, Data Science Concentration, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-ds-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-1-3', code: 'MATH 1241', title: 'Calculus I (Foundational Math Track)', credits: 3, prereq: 'MATH 1103 (C or above) or ML4 Placement', reqCodes: [], completed: false },
          { id: 'c-ds-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-ds-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'c-ds-2-2', code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-ds-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-2-4', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-2-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-ds-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-ds-3-2', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-ds-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-3-4', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-3-5', code: 'SCIENCE LAB', title: 'Science Lab (General Education)', credits: 1, prereq: 'Science Course', reqCodes: [], completed: false },
          { id: 'c-ds-3-6', code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-ds-4-1', code: 'ITSC 2175', title: 'Logic and Algorithms (preferred) or MATH 2165', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212 & MATH 1241 or MATH 1120'], completed: false },
          { id: 'c-ds-4-2', code: 'STAT 2122', title: 'Introduction to Probability and Statistics', credits: 3, prereq: 'MATH 1242 (D or above)', reqCodes: ['MATH 1242'], completed: false },
          { id: 'c-ds-4-3', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-ds-4-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-4-5', code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-ds-5-1', code: 'ITSC 3146', title: 'Introduction to Operating Systems and Networking', credits: 3, prereq: 'ITSC 2214 & ITSC 2181', reqCodes: ['ITSC 2214', 'ITSC 2181'], completed: false },
          { id: 'c-ds-5-2', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-5-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-5-4', code: 'ITCS 3162', title: 'Intro to Data Mining', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-ds-5-5', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'dataScience', completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-ds-6-1', code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-ds-6-2', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
          { id: 'c-ds-6-3', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'dataScience', completed: false },
          { id: 'c-ds-6-4', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'techElective', completed: false },
          { id: 'c-ds-6-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-ds-7-1', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-7-2', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-7-3', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'dataScience', completed: false },
          { id: 'c-ds-7-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-7-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-ds-8-1', code: 'CAPSTONE', title: 'ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [''], completed: false },
          { id: 'c-ds-8-2', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-ds-8-3', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'techElective', completed: false },
          { id: 'c-ds-8-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  'cs-bs-sys': {
    id: 'cs-bs-sys',
    group: 'Computer Science, B.S.',
    name: 'Computer Science, Systems and Networks Concentration, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-sys-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-1-2', code: 'MATH 1241', title: 'Calculus I (Foundational Math Track)', credits: 3, prereq: 'MATH 1103 (C or above) or ML4 Placement', reqCodes: [], completed: false },
          { id: 'c-sys-1-3', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-sys-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'c-sys-2-2', code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-sys-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-2-4', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-2-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-sys-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-sys-3-2', code: 'ITSC 2175', title: 'Logic and Algorithms (preferred) or MATH 2165', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212', 'MATH 1241'], completed: false },
          { id: 'c-sys-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-3-4', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-3-5', code: 'SCIENCE LAB', title: 'Science Lab (General Education)', credits: 1, prereq: 'Science Course', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-sys-4-1', code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-sys-4-2', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-sys-4-3', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-sys-4-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-4-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-sys-5-1', code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-sys-5-2', code: 'ITSC 3146', title: 'Introduction to Operating Systems and Networking', credits: 3, prereq: 'ITSC 2214 & ITSC 2181', reqCodes: ['ITSC 2214', 'ITSC 2181'], completed: false },
          { id: 'c-sys-5-3', code: 'STAT 2122', title: 'Introduction to Probability and Statistics', credits: 3, prereq: 'MATH 1242 (D or above)', reqCodes: ['MATH 1242'], completed: false },
          { id: 'c-sys-5-4', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'sysConcElective', completed: false },
          { id: 'c-sys-5-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-sys-6-1', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
          { id: 'c-sys-6-2', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'sysConcElective', completed: false },
          { id: 'c-sys-6-3', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'sysConcElective', completed: false },
          { id: 'c-sys-6-4', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-6-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-sys-7-1', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'sysConcElective', completed: false },
          { id: 'c-sys-7-2', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], isElectiveSlot:'sysConcElective', completed: false },
          { id: 'c-sys-7-3', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'techElective', completed: false },
          { id: 'c-sys-7-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-7-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-sys-8-1', code: 'CAPSTONE', title: 'ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
          { id: 'c-sys-8-2', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'techElective', completed: false },
          { id: 'c-sys-8-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-8-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-sys-8-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  'cs-bs-web-se': {
    id: 'cs-bs-web-se',
    group: 'Computer Science, B.S.',
    name: 'Computer Science, Web/Mobile Development and Software Engineering Concentration, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-wse-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-1-3', code: 'MATH 1241', title: 'Calculus I (Foundational Math Track)', credits: 3, prereq: 'MATH 1103 (C or above) or ML4 Placement', reqCodes: [], completed: false },
          { id: 'c-wse-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-wse-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'c-wse-2-2', code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-wse-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-2-4', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-2-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-wse-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-wse-3-2', code: 'ITSC 2175', title: 'Logic and Algorithms (preferred) or MATH 2165', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212', 'MATH 1241'], completed: false },
          { id: 'c-wse-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-3-4', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-3-5', code: 'SCIENCE LAB', title: 'Science Lab (General Education)', credits: 1, prereq: 'Science Course', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-wse-4-1', code: 'ITSC 2181', title: 'Intro to Computer Systems', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-wse-4-2', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-wse-4-3', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-wse-4-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-4-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-wse-5-1', code: 'ITSC 3155', title: 'Software Engineering', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-wse-5-2', code: 'ITSC 3146', title: 'Introduction to Operating Systems and Networking', credits: 3, prereq: 'ITSC 2214 & ITSC 2181', reqCodes: ['ITSC 2214', 'ITSC 2181'], completed: false },
          { id: 'c-wse-5-3', code: 'STAT 2122', title: 'Introduction to Probability and Statistics', credits: 3, prereq: 'MATH 1242 (D or above)', reqCodes: ['MATH 1242'], completed: false },
          { id: 'c-wse-5-4', code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-wse-5-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-wse-6-1', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
          { id: 'c-wse-6-2', code: 'ITIS 3135', title: 'Front-End Web Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-wse-6-3', code: 'ITIS 3310', title: 'Software Architecture and Design', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-wse-6-4', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-6-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-wse-7-1', code: 'ITIS 4221', title: 'Secure Programming and Penetration Testing', credits: 3, prereq: 'ITIS 3135', reqCodes: ['ITIS 3135'], completed: false },
          { id: 'c-wse-7-2', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'techElective', completed: false },
          { id: 'c-wse-7-3', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'techElective', completed: false },
          { id: 'c-wse-7-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-7-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-wse-8-1', code: 'CAPSTONE', title: 'ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
          { id: 'c-wse-8-2', code: 'CONC ELEC', title: 'Concentration Elective Course', credits: 3, prereq: 'Varies by course', reqCodes: [], isElectiveSlot: 'webSeConcElective', completed: false },
          { id: 'c-wse-8-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-8-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-wse-8-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  // ================= 3. COMPUTER SCIENCE, B.A. CONCENTRATIONS =================
  'cs-ba-binf': {
    id: 'cs-ba-binf',
    group: 'Computer Science, B.A.',
    name: 'Computer Science, Bioinformatics Concentration, B.A.',
      catalog: '2026–2027 Catalog',
      targetCredits: 120,
      summerActivities: INITIAL_SUMMER_ACTIVITIES,
      semesters: [
        {
          id: 'sem-1',
          title: 'Semester One',
          activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
          courses: [
            { id: 'c-babio-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-1-3', code: 'MATH 1120', title: 'Calculus', credits: 3, prereq: 'MATH 1101 or ML3/4 Placement', reqCodes: [], completed: false },
            { id: 'c-babio-1-4', code: 'BIOL 1110', title: 'Principles of Biology I', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-2',
          title: 'Semester Two',
          activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
          courses: [
            { id: 'c-babio-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212 (C or above)'], completed: false },
            { id: 'c-babio-2-2', code: 'BINF 1101', title: 'Introduction to Bioinformatics and Genomics', credits: 4, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-2-4', code: 'STAT 1222', title: 'Introduction to Statistics', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-3',
          title: 'Semester Three',
          activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
          courses: [
            { id: 'c-babio-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
            { id: 'c-babio-3-2', code: 'BINF 2111', title: 'Introduction to Bioinformatics Computing', credits: 3, prereq: 'BINF 1101', reqCodes: ['BINF 1101'], completed: false },
            { id: 'c-babio-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-3-4', code: 'BIOL 2120', title: 'General Biology I', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-4',
          title: 'Semester Four',
          activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
          courses: [
            { id: 'c-babio-4-1', code: 'ITSC 2175', title: 'Logic and Algorithms', credits: 3, prereq: 'ITSC 1212 & MATH 1120)', reqCodes: ['ITSC 1212', 'MATH 1120'], completed: false },
            { id: 'c-babio-4-2', code: 'CHEM 1251', title: 'General Chemistry I', credits: 3, prereq: 'MATH 1101 or higher', reqCodes: [], completed: false },
            { id: 'c-babio-4-3', code: 'CHEM 1251L', title: 'General Chemistry I Lab', credits: 1, prereq: 'Taken with CHEM 1251', reqCodes: [], completed: false },
            { id: 'c-babio-4-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-4-5', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-4-6', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-5',
          title: 'Semester Five',
          activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
          courses: [
            { id: 'c-babio-5-1', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
            { id: 'c-babio-5-2', code: 'BIOL 2130', title: 'General Biology II', credits: 3, prereq: 'BIOL 2120', reqCodes: ['BIOL 2120'], completed: false },
            { id: 'c-babio-5-3', code: 'BINF 3101', title: 'Sequence Analysis', credits: 3, prereq: 'BINF 2111', reqCodes: ['BINF 2111'], completed: false },
            { id: 'c-babio-5-4', code: 'CHEM 1252', title: 'General Chemistry II', credits: 3, prereq: 'CHEM 1251 (C or above)', reqCodes: ['CHEM 1251'], completed: false },
            { id: 'c-babio-5-5', code: 'CHEM 1252L', title: 'General Chemistry II Lab', credits: 1, prereq: 'Taken with CHEM 1252', reqCodes: [], completed: false },
            { id: 'c-babio-5-6', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-6',
          title: 'Semester Six',
          activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
          courses: [
            { id: 'c-babio-6-1', code: 'BINF 4600', title: 'Bioinformatics and Genomics Seminar', credits: 1, prereq: 'BINF 3101', reqCodes: ['BINF 3101'], completed: false },
            { id: 'c-babio-6-2', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
            { id: 'c-babio-6-3', code: 'BIOL 3111', title: 'Cell Biology', credits: 3, prereq: 'BIOL 2130 & CHEM 1252 & CHEM 1252L', reqCodes: ['BIOL 2130', 'CHEM 1252', 'CHEM 1252L'], completed: false },
            { id: 'c-babio-6-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-6-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-6-6', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-7',
          title: 'Semester Seven',
          activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
          courses: [
            { id: 'c-babio-7-1', code: 'BIOL 3166', title: 'Genetics', credits: 3, prereq: 'BIOL 2130 & CHEM 1252 & CHEM 1252L', reqCodes: ['BIOL 2130', 'CHEM 1252', 'CHEM 1252L'], completed: false },
            { id: 'c-babio-7-2', code: 'SUBAREA 1', title: 'Concentration Course - Subarea 1: Database/Analytics', credits: 4, prereq: '', reqCodes: [], isElectiveSlot: 'baBioSubarea1', completed: false },
            { id: 'c-babio-7-3', code: 'BINF 3121', title: 'Statistics for Bioinformatics', credits: 3, prereq: 'BINF 2111 &MATH 1101 or higher', reqCodes: ['BINF 2111'], completed: false },
            { id: 'c-babio-7-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-7-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-8',
          title: 'Semester Eight',
          activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
          courses: [
            { id: 'c-babio-8-1', code: 'CAPSTONE', title: 'BINF 4650 / 4900 / ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
            { id: 'c-babio-8-2', code: 'SUBAREA 3', title: 'Concentration Course - Subarea 3: Upper-Division Elective', credits: 4, prereq: 'Varies by course', reqCodes: [], isElectiveSlot: 'baBioSubarea3', completed: false },
            { id: 'c-babio-8-3', code: 'SUBAREA 2', title: 'Concentration Course - Subarea 2: Professional Development', credits: 3, prereq: 'Varies by course', reqCodes: [], isElectiveSlot: 'baBioSubarea2', completed: false },
            { id: 'c-babio-8-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'c-babio-8-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 1, prereq: '', reqCodes: [], completed: false },
          ],
        },
      ],
    },

    'cs-ba-hci': {
      id: 'cs-ba-hci',
      group: 'Computer Science, B.A.',
      name: 'Computer Science, Human-Computer Interaction, B.A.',
      catalog: '2026–2027 Catalog',
      targetCredits: 120,
      summerActivities: INITIAL_SUMMER_ACTIVITIES,
      semesters: [
        {
          id: 'sem-1',
          title: 'Semester One',
          activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
          courses: [
            { id: 'hci-101', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-102', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-103', code: 'MATH 1120', title: 'Calculus', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-104', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-105', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-2',
          title: 'Semester Two',
          activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
          courses: [
            { id: 'hci-201', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
            { id: 'hci-202', code: 'STAT 1222', title: 'Introduction to Statistics', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-203', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-204', code: 'PSYC 1101', title: 'General Psychology (Science for Gen Ed)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-205', code: 'PSYC 1101L', title: 'General Psychology Lab (Science for Gen Ed)', credits: 1, prereq: 'Take with PSYC 1101', reqCodes: [''], completed: false },
          ],
        },
        {
          id: 'sem-3',
          title: 'Semester Three',
          activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
          courses: [
            { id: 'hci-301', code: 'ITSC 2214', title: 'Data Structures', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
            { id: 'hci-302', code: 'STAT 2223', title: 'Elements of Statistics II', credits: 3, prereq: 'STAT 1222', reqCodes: ['STAT 1222'], completed: false },
            { id: 'hci-303', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-304', code: 'ITIS 3130', title: 'Introduction to Human-Centered Computing', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-305', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-4',
          title: 'Semester Four',
          activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
          courses: [
            { id: 'hci-401', code: 'ITSC 2175', title: 'Logic and Algorithms (preferred) or MATH 2165 - Introduction to Discrete Structures', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212', 'MATH 1120'], completed: false },
            { id: 'hci-402', code: 'ITIS 3135', title: 'Front-End Web Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
            { id: 'hci-403', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
            { id: 'hci-404', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-405', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-5',
          title: 'Semester Five',
          activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
          courses: [
            { id: 'hci-501', code: 'ITIS 3140', title: 'User Experience Methods', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-502', code: 'CORE ELEC', title: 'Core Elective Course', credits: 3, prereq: 'Varies by course', reqCodes: [], isElectiveSlot: 'hccCoreElective', completed: false },
            { id: 'hci-503', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-504', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-505', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-6',
          title: 'Semester Six',
          activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
          courses: [
            { id: 'hci-601', code: 'ITIS 4350', title: 'Design Prototyping', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-602', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
            { id: 'hci-603', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-604', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-605', code: 'CORE ELEC', title: 'Core Elective Course', credits: 3, prereq: 'Varies by course', reqCodes: [], isElectiveSlot: 'hccCoreElective', completed: false },
            { id: 'hci-606', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 1, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-7',
          title: 'Semester Seven',
          activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
          courses: [
            { id: 'hci-701', code: 'TECH ELEC', title: 'Technical Elective (3000+ ITSC/ITCS/ITIS/ITAI/BINF)', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-702', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-703', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-704', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-705', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          ],
        },
        {
          id: 'sem-8',
          title: 'Semester Eight',
          activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
          courses: [
            { id: 'hci-801', code: 'CAPSTONE', title: 'ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
            { id: 'hci-802', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-803', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-804', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
            { id: 'hci-805', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 2, prereq: '', reqCodes: [], completed: false },
          ],
        },
      ],
    },

  'cs-ba-it': {
    id: 'cs-ba-it',
    group: 'Computer Science, B.A.',
    name: 'Computer Science, Information Technology Concentration, B.A.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-bsit-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-1-3', code: 'MATH 1120', title: 'Calculus (Foundational Math Track)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-bsit-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212 (C or above)'], completed: false },
          { id: 'c-bsit-2-2', code: 'STAT 1222', title: 'Introduction to Statistics', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-2-4', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-2-5', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-bsit-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213 (C or above)'], completed: false },
          { id: 'c-bsit-3-2', code: 'STAT 2223', title: 'Elements of Statistics II', credits: 3, prereq: 'STAT 1222', reqCodes: ['STAT 1222'], completed: false },
          { id: 'c-bsit-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-3-4', code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-bsit-3-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-bsit-4-1', code: 'ITSC 2175', title: 'Logic and Algorithms', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212', 'MATH 1120'], completed: false },
          { id: 'c-bsit-4-2', code: 'ITIS 3130', title: 'Introduction to Human-Centered Computing', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-4-3', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-bsit-4-4', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-4-5', code: 'SCIENCE LAB', title: 'Science Lab (General Education)', credits: 1, prereq: 'Science Course', reqCodes: [], completed: false },
          { id: 'c-bsit-4-6', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-bsit-5-1', code: 'ITIS 3135', title: 'Front-End Web Application Development', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-bsit-5-2', code: 'ITIS 3200', title: 'Introduction to Information Security and Privacy', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-bsit-5-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-5-4', code: 'TECH ELEC', title: 'Technical Elective (3000/4000-level CCI, excl. core)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-5-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-bsit-6-1', code: 'ITIS 3300', title: 'Software Requirements, Analysis and Testing', credits: 3, prereq: 'ITSC 3160 & ITIS 3135', reqCodes: ['ITSC 3160', 'ITIS 3135'], completed: false },
          { id: 'c-bsit-6-2', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
          { id: 'c-bsit-6-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-6-4', code: 'TECH ELEC', title: 'Technical Elective (3000/4000-level CCI, excl. core)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-6-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-bsit-7-1', code: 'TECH ELEC', title: 'Technical Elective (3000/4000-level CCI, excl. core)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-7-2', code: 'TECH ELEC', title: 'Technical Elective (3000/4000-level CCI, excl. core)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-7-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-7-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-7-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-bsit-8-1', code: 'CAPSTONE', title: 'ITCS 4232 / ITIS 4390 / 4246 / ITSC 4155 / 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
          { id: 'c-bsit-8-2', code: 'TECH ELEC', title: 'Technical Elective (3000/4000-level CCI, excl. core)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-8-3', code: 'TECH ELEC', title: 'Technical Elective (3000/4000-level CCI, excl. core)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-bsit-8-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },
  'cs-ba-ai-se': {
    id: 'cs-ba-ai-se',
    group: 'Computer Science, B.A.',
    name: 'Computer Science, AI-Assisted Software Engineering Concentration, B.A.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-baaise-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-1-3', code: 'MATH 1120', title: 'Calculus', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-1-4', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'c-baaise-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'c-baaise-2-2', code: 'STAT 1222', title: 'Introduction to Statistics', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-2-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-2-4', code: 'SCIENCE', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-2-5', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-baaise-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-baaise-3-2', code: 'STAT 2223', title: 'Elements of Statistics II', credits: 3, prereq: 'STAT 1222', reqCodes: ['STAT 1222'], completed: false },
          { id: 'c-baaise-3-3', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-3-4', code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-baaise-3-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline (or PROS Cluster)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'prosCluster', completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-baaise-4-1', code: 'ITSC 2175', title: 'Logic and Algorithms', credits: 3, prereq: 'ITSC 1212 & MATH 1241 or MATH 1120', reqCodes: ['ITSC 1212', 'MATH 1120'], completed: false },
          { id: 'c-baaise-4-2', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & 30+ credits', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-baaise-4-3', code: 'SCIENCE', title: 'Science (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-4-4', code: 'SCIENCE LAB', title: 'Science Lab (General Education)', credits: 1, prereq: 'Science Course', reqCodes: [], completed: false },
          { id: 'c-baaise-4-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline (or PROS Cluster)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'prosCluster', completed: false },
          { id: 'c-baaise-4-6', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-baaise-5-1', code: 'ITIS 3135', title: 'Front-End Web Application Development', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-baaise-5-2', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-5-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline (or PROS Cluster)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'prosCluster', completed: false },
          { id: 'c-baaise-5-4', code: 'ITIS 3310', title: 'Software Architecture and Design', credits: 3, prereq: 'ITSC 2214', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'c-baaise-5-5', code: 'ELECTIVE', title: 'Elective Outside the Discipline (or PROS Cluster)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'prosCluster', completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-baaise-6-1', code: 'ITIS 4166', title: 'Backend App Development', credits: 3, prereq: 'ITSC 3160 & ITSC 2214', reqCodes: ['ITSC 3160', 'ITSC 2214'], completed: false },
          { id: 'c-baaise-6-2', code: 'ITSC 3688', title: 'Computing and AI: Ethics, Society & Communication', credits: 3, prereq: 'Junior or Senior Standing', reqCodes: [], completed: false },
          { id: 'c-baaise-6-3', code: 'ELECTIVE', title: 'Elective Outside the Discipline (or PROS Cluster)', credits: 3, prereq: '', reqCodes: [], isElectiveSlot: 'prosCluster', completed: false },
          { id: 'c-baaise-6-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-6-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-baaise-7-1', code: 'ITIS 4164', title: 'AI-Assisted Software Engineering', credits: 3, prereq: 'ITIS 3135', reqCodes: ['ITIS 3135'], completed: false },
          { id: 'c-baaise-7-2', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-7-3', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-7-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-7-5', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-baaise-8-1', code: 'CAPSTONE', title: 'ITSC 4681 / 4682 / 4750 / 4850 / 4851 / 4990 / 4991', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
          { id: 'c-baaise-8-2', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-baaise-8-3', code: 'TECH ELEC', title: 'Concentration Technical Elective (if 1-semester capstone)', credits: 3, prereq: 'Varies by course', reqCodes: [], isElectiveSlot: 'aiSeTechElective', completed: false },
          { id: 'c-baaise-8-4', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  'cs-ba-premed-binf': {
    id: 'cs-ba-premed-binf',
    group: 'Computer Science, B.A.',
    name: 'Computer Science, Pre-medical Bioinformatics Concentration, B.A.',
    catalog: '2026–2027 Catalog',
    targetCredits: 124,
    summerActivities: PREMED_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1',
        title: 'Semester One',
        activities: PREMED_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'c-pmbio-1-1', code: 'ITSC 1212', title: 'Intro to Computer Science I', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-pmbio-1-2', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-pmbio-1-3', code: 'MATH 1241', title: 'Calculus I (Foundational: MATH 1101 > 1103 > 1241)', credits: 3, prereq: 'MATH 1103 (C or above) or ML4 Placement', reqCodes: [], completed: false },
          { id: 'c-pmbio-1-4', code: 'THEME', title: 'Theme Course (General Education — Recommend PSYC 1101 for MCAT)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-pmbio-1-5', code: 'ITSC 1600', title: 'Computing Professionals (New Freshmen Only) or ITSC 2600 (Transfers)', credits: 2, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2',
        title: 'Semester Two',
        activities: PREMED_CAREER_ACTIVITIES['sem-2'],        
        courses: [
          { id: 'c-pmbio-2-1', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 (C or above)', reqCodes: ['ITSC 1212'], completed: false },
          { id: 'c-pmbio-2-2', code: 'MATH 1242', title: 'Calculus II', credits: 3, prereq: 'MATH 1241 (C or above)', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-pmbio-2-3', code: 'THEME', title: 'Theme Course (Recommend SOCY)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-pmbio-2-4', code: 'BINF 1101', title: 'Introduction to Bioinformatics and Genomics', credits: 4, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3',
        title: 'Semester Three',
        activities: PREMED_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'c-pmbio-3-1', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'c-pmbio-3-2', code: 'STAT 2122', title: 'Introduction to Probability and Statistics', credits: 3, prereq: 'MATH 1241', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-pmbio-3-3', code: 'BIOL 2120', title: 'General Biology I (Foundational: BIOL 1110 > 2120)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'c-pmbio-3-4', code: 'BIOL 2120L', title: 'General Biology I Laboratory', credits: 1, prereq: 'Take with BIOL 2120', reqCodes: [], completed: false },
          { id: 'c-pmbio-3-5', code: 'CHEM 1251', title: 'General Chemistry I', credits: 3, prereq: 'MATH 1101 or higher', reqCodes: [], completed: false },
          { id: 'c-pmbio-3-6', code: 'CHEM 1251L', title: 'General Chemistry I Laboratory', credits: 1, prereq: 'Take with CHEM 1251', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-4',
        title: 'Semester Four',
        activities: PREMED_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'c-pmbio-4-1', code: 'ITSC 2175', title: 'Logic and Algorithms', credits: 3, prereq: 'ITSC 1212 & MATH 1241', reqCodes: ['ITSC 1212', 'MATH 1241'], completed: false },
          { id: 'c-pmbio-4-2', code: 'CHEM 1252', title: 'General Chemistry II', credits: 3, prereq: 'CHEM 1251 (C or above)', reqCodes: ['CHEM 1251'], completed: false },
          { id: 'c-pmbio-4-3', code: 'CHEM 1252L', title: 'General Chemistry II Laboratory', credits: 1, prereq: 'Take with CHEM 1252', reqCodes: [], completed: false },
          { id: 'c-pmbio-4-4', code: 'BIOL 2130', title: 'General Biology II', credits: 3, prereq: 'BIOL 2120', reqCodes: ['BIOL 2120'], completed: false },
          { id: 'c-pmbio-4-5', code: 'BIOL 2130L', title: 'General Biology II Laboratory', credits: 1, prereq: 'Take with BIOL 2130', reqCodes: [], completed: false },
          { id: 'c-pmbio-4-6', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1241', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-pmbio-4-7', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5',
        title: 'Semester Five',
        activities: PREMED_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'c-pmbio-5-1', code: 'CTCM 2530', title: 'Critical Thinking (General Education)', credits: 3, prereq: 'WRDS 1103/1104 & Sophomore standing', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'c-pmbio-5-2', code: 'BINF 2111', title: 'Introduction to Bioinformatics Computing', credits: 4, prereq: 'BINF 1101', reqCodes: ['BINF 1101'], completed: false },
          { id: 'c-pmbio-5-3', code: 'BIOL 3111', title: 'Cell Biology', credits: 3, prereq: 'BIOL 2130 & CHEM 1252 & CHEM 1252L', reqCodes: ['BIOL 2130', 'CHEM 1252', 'CHEM 1252L'], completed: false },
          { id: 'c-pmbio-5-4', code: 'BINF 3101', title: 'Sequence Analysis', credits: 3, prereq: 'BINF 1101 or Permission from instructor', reqCodes: ['BINF 1101'], completed: false },
          { id: 'c-pmbio-5-5', code: 'BINF 3121', title: 'Statistics for Bioinformatics', credits: 3, prereq: 'STAT 2122 & BINF 1101', reqCodes: ['STAT 2122', 'BINF 1101'], completed: false },
        ],
      },
      {
        id: 'sem-6',
        title: 'Semester Six',
        activities: PREMED_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'c-pmbio-6-1', code: 'CHEM 2131', title: 'Organic Chemistry I', credits: 3, prereq: 'CHEM 1252', reqCodes: ['CHEM 1252'], completed: false },
          { id: 'c-pmbio-6-2', code: 'CHEM 2131L', title: 'Organic Chemistry I Laboratory', credits: 1, prereq: 'Taken with CHEM 2131', reqCodes: [], completed: false },
          { id: 'c-pmbio-6-3', code: 'BINF 3131', title: 'Bioinformatics Algorithms', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'c-pmbio-6-4', code: 'PHYS 2101', title: 'Physics for Science and Engineering I', credits: 3, prereq: 'MATH 1241', reqCodes: ['MATH 1241'], completed: false },
          { id: 'c-pmbio-6-5', code: 'PHYS 2101L', title: 'Physics for Science and Engineering I Laboratory', credits: 1, prereq: 'Take with PHYS 2101', reqCodes: [], completed: false },
          { id: 'c-pmbio-6-6', code: 'BINF 4600', title: 'Bioinformatics and Genomics Seminar', credits: 1, prereq: 'BINF 3101', reqCodes: ['BINF 3101'], completed: false },
          { id: 'c-pmbio-6-7', code: 'THEME', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7',
        title: 'Semester Seven',
        activities: PREMED_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'c-pmbio-7-1', code: 'BINF 3201', title: 'Genomic Methods', credits: 4, prereq: 'BIOL 2120', reqCodes: ['BIOL 2120'], completed: false },
          { id: 'c-pmbio-7-2', code: 'PHYS 2102', title: 'Physics for Science and Engineering II', credits: 3, prereq: 'PHYS 2101 & MATH 1242', reqCodes: ['PHYS 2101', 'MATH 1242'], completed: false },
          { id: 'c-pmbio-7-3', code: 'PHYS 2102L', title: 'Physics for Science and Engineering II Laboratory', credits: 1, prereq: 'Take with PHYS 2102', reqCodes: [], completed: false },
          { id: 'c-pmbio-7-4', code: 'CHEM 2132', title: 'Organic Chemistry II', credits: 3, prereq: 'CHEM 2131', reqCodes: ['CHEM 2131'], completed: false },
          { id: 'c-pmbio-7-5', code: 'CHEM 2132L', title: 'Organic Chemistry II Laboratory', credits: 1, prereq: 'Take with CHEM 2132', reqCodes: [], completed: false },
          { id: 'c-pmbio-7-6', code: 'BINF 4900', title: 'Principles of Team Science', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8',
        title: 'Semester Eight',
        activities: PREMED_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'c-pmbio-8-1', code: 'BINF 4191', title: 'Life Sciences and the Law', credits: 3, prereq: 'Junior or Senior standing', reqCodes: [], completed: false },
          { id: 'c-pmbio-8-2', code: 'BINF 4211', title: 'Applied Data Mining for Bioinformatics', credits: 4, prereq: 'BINF 2111 or ITSC 2214', reqCodes: ['BINF 2111'], completed: false },
          { id: 'c-pmbio-8-3', code: 'BINF 4650', title: 'Senior Project (1–3)', credits: 3, prereq: 'Senior Standing', reqCodes: [], completed: false },
          { id: 'c-pmbio-8-4', code: 'CHEM 4165', title: 'Principles of Biochemistry I', credits: 3, prereq: 'CHEM 2132', reqCodes: ['CHEM 2132'], completed: false },
          { id: 'c-pmbio-8-5', code: 'BINF 4171', title: 'Business of Biotechnology', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  // ================= 4. DATA SCIENCE & SPORTS ANALYTICS =================
  'ds-bs': {
    id: 'ds-bs',
    group: 'Data Science & Sports Analytics',
    name: 'Data Science, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1', title: 'Semester One', activities: STANDARD_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'ds-101', code: 'DTSC 1301', title: 'Data and Society A', credits: 3, prereq: 'Coreq: DTSC 1302 & STAT 1220/1221/1222', reqCodes: [], coreqCodes: ['DTSC 1302', 'STAT 1220/1221/1222'], completed: false },
          { id: 'ds-102', code: 'DTSC 1302', title: 'Data and Society B', credits: 3, prereq: 'Coreq: DTSC 1301 & STAT 1220/1221/1222', reqCodes: [], coreqCodes: ['DTSC 1301', 'STAT 1220/1221/1222'], completed: false },
          { id: 'ds-103', code: 'STAT 1220/1221/1222', title: 'Elements of Statistics I', credits: 3, prereq: 'MATH Placement Level 2 or MATH 1100/1101/1103', reqCodes: [], completed: false },
          { id: 'ds-104', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-105', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2', title: 'Semester Two', activities: STANDARD_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'ds-201', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 or DTSC 1302 (C or above)', reqCodes: ['DTSC 1302'], completed: false },
          { id: 'ds-202', code: 'MATH 1120', title: 'Business Calculus', credits: 3, prereq: 'MATH Placement Level 3 or MATH 1100/1101/1103', reqCodes: [], completed: false },
          { id: 'ds-203', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-204', code: 'GEN ED', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3', title: 'Semester Three', activities: STANDARD_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'ds-301', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'ds-302', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-303', code: 'ITSC 2175', title: 'Logic and Algorithms (or MATH 2165)', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'ds-304', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-305', code: 'MATH 2164', title: 'Matrices and Linear Algebra', credits: 3, prereq: 'MATH 1120 or MATH 1241 (C or above)', reqCodes: ['MATH 1120'], completed: false },
        ],
      },
      {
        id: 'sem-4', title: 'Semester Four', activities: STANDARD_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'ds-401', code: 'DTSC 2301', title: 'Modeling and Society A', credits: 3, prereq: 'DTSC 1302 & STAT 1220/21/22; Coreq: DTSC 2302', reqCodes: ['DTSC 1302', 'STAT 1220/1221/1222'], coreqCodes: ['DTSC 2302'], completed: false },
          { id: 'ds-402', code: 'DTSC 2302', title: 'Modeling and Society B', credits: 3, prereq: 'DTSC 1301/1302 & STAT 1220/21/22; Coreq: DTSC 2301', reqCodes: ['DTSC 1301', 'DTSC 1302', 'STAT 1220/1221/1222'], coreqCodes: ['DTSC 2301'], completed: false },
          { id: 'ds-403', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-404', code: 'STAT 2223', title: 'Elements of Statistics II', credits: 3, prereq: 'STAT 1220, 1221, 1222, or 2122', reqCodes: ['STAT 1220/1221/1222'], completed: false },
          { id: 'ds-405', code: 'ELECTIVE', title: 'Unrestricted Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-5', title: 'Semester Five', activities: STANDARD_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'ds-501', code: 'DTSC 3601', title: 'Predictive Analytics A', credits: 3, prereq: 'DTSC 2301, 2302, ITSC 2214; Coreq: DTSC 3602', reqCodes: ['DTSC 2301', 'DTSC 2302', 'ITSC 2214'], coreqCodes: ['DTSC 3602'], completed: false },
          { id: 'ds-502', code: 'DTSC 3602', title: 'Predictive Analytics B', credits: 3, prereq: 'DTSC 2301, 2302, ITSC 2214; Coreq: DTSC 3601', reqCodes: ['DTSC 2301', 'DTSC 2302', 'ITSC 2214'], coreqCodes: ['DTSC 3601'], completed: false },
          { id: 'ds-503', code: 'GEN ED', title: 'Science with lab (General Education)', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-504', code: 'CTCM 2530', title: 'Critical Thinking and Communication', credits: 3, prereq: 'WRDS 1103/1104', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'ds-505', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-6', title: 'Semester Six', activities: STANDARD_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'ds-601', code: 'ITCS 3162', title: 'Intro to Data Mining', credits: 3, prereq: 'ITSC 2214 (C or above)', reqCodes: ['ITSC 2214'], completed: false },
          { id: 'ds-602', code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'ds-603', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-604', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-605', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7', title: 'Semester Seven', activities: STANDARD_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'ds-701', code: 'STAT 3160', title: 'Applied Multivariate Analysis', credits: 3, prereq: 'STAT 2223 or STAT 3110', reqCodes: ['STAT 2223'], completed: false },
          { id: 'ds-702', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-703', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-704', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-705', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8', title: 'Semester Eight', activities: STANDARD_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'ds-801', code: 'DTSC 4301', title: 'Data Science for Social Good A', credits: 3, prereq: 'DTSC 3602 & STAT 2223; Coreq: DTSC 4302', reqCodes: ['DTSC 3602', 'STAT 2223'], coreqCodes: ['DTSC 4302'], completed: false },
          { id: 'ds-802', code: 'DTSC 4302', title: 'Data Science for Social Good B', credits: 3, prereq: 'DTSC 3602 & STAT 2223; Coreq: DTSC 4301', reqCodes: ['DTSC 3602', 'STAT 2223'], coreqCodes: ['DTSC 4301'], completed: false },
          { id: 'ds-803', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-804', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'ds-805', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },

  'sa-bs': {
    id: 'sa-bs',
    group: 'Data Science & Sports Analytics',
    name: 'Sports Analytics, B.S.',
    catalog: '2026–2027 Catalog',
    targetCredits: 120,
    summerActivities: INITIAL_SUMMER_ACTIVITIES,
    semesters: [
      {
        id: 'sem-1', title: 'Semester One', activities: SA_CAREER_ACTIVITIES['sem-1'],
        courses: [
          { id: 'sa-101', code: 'DTSC 1301', title: 'Data and Society A', credits: 3, prereq: 'Coreq: DTSC 1302 & STAT 1220/1221/1222', reqCodes: [], coreqCodes: ['DTSC 1302', 'STAT 1220/1221/1222'], completed: false },
          { id: 'sa-102', code: 'DTSC 1302', title: 'Data and Society B', credits: 3, prereq: 'Coreq: DTSC 1301 & STAT 1220/1221/1222', reqCodes: [], coreqCodes: ['DTSC 1301', 'STAT 1220/1221/1222'], completed: false },
          { id: 'sa-103', code: 'SPOA 1120', title: 'Factors of Human Performance (Fall Only)', credits: 3, prereq: 'Fall Only', reqCodes: [], completed: false },
          { id: 'sa-104', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-105', code: 'STAT 1220/1221/1222', title: 'Elements of Statistics', credits: 3, prereq: 'MATH Placement Level 2 or MATH 1100/1101/1103', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-2', title: 'Semester Two', activities: SA_CAREER_ACTIVITIES['sem-2'],
        courses: [
          { id: 'sa-201', code: 'ITSC 1213', title: 'Intro to Computer Science II', credits: 4, prereq: 'ITSC 1212 or DTSC 1302 (C or above)', reqCodes: ['DTSC 1302'], completed: false },
          { id: 'sa-202', code: 'MATH 1101', title: 'College Algebra', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-203', code: 'WRDS 1103/1104', title: 'Writing and Inquiry', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-204', code: 'GEN ED', title: 'Science with lab (General Education)', credits: 4, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-3', title: 'Semester Three', activities: SA_CAREER_ACTIVITIES['sem-3'],
        courses: [
          { id: 'sa-301', code: 'ITSC 2214', title: 'Data Structures and Algorithms', credits: 4, prereq: 'ITSC 1213 (C or above)', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'sa-302', code: 'SPOA 1110', title: 'Sports Analytics', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-303', code: 'MATH 1120', title: 'Business Calculus', credits: 3, prereq: 'MATH Placement Level 3 or MATH 1100/1101/1103', reqCodes: ['MATH 1101'], completed: false },
          { id: 'sa-304', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-305', code: 'GEN ED', title: 'Science without lab (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-4', title: 'Semester Four', activities: SA_CAREER_ACTIVITIES['sem-4'],
        courses: [
          { id: 'sa-401', code: 'DTSC 2301', title: 'Modeling and Society A', credits: 3, prereq: 'DTSC 1302 & STAT 1220/21/22; Coreq: DTSC 2302', reqCodes: ['DTSC 1302', 'STAT 1220/1221/1222'], coreqCodes: ['DTSC 2302'], completed: false },
          { id: 'sa-402', code: 'DTSC 2302', title: 'Modeling and Society B', credits: 3, prereq: 'DTSC 1301/1302 & STAT 1220/21/22; Coreq: DTSC 2301', reqCodes: ['DTSC 1301', 'DTSC 1302', 'STAT 1220/1221/1222'], coreqCodes: ['DTSC 2301'], completed: false },
          { id: 'sa-403', code: 'SPOA 2120', title: 'Applied Human Performance (Spring Only)', credits: 3, prereq: 'Pre/Coreq: SPOA 1120 (Spring Only)', reqCodes: ['SPOA 1120'], completed: false },
          { id: 'sa-404', code: 'CTCM 2530', title: 'Critical Thinking and Communication', credits: 3, prereq: 'WRDS 1103/1104', reqCodes: ['WRDS 1103/1104'], completed: false },
          { id: 'sa-405', code: 'STAT 2223', title: 'Elements of Statistics II', credits: 3, prereq: 'STAT 1220, 1221, 1222, or 2122', reqCodes: ['STAT 1220/1221/1222'], completed: false },
        ],
      },
      {
        id: 'sem-5', title: 'Semester Five', activities: SA_CAREER_ACTIVITIES['sem-5'],
        courses: [
          { id: 'sa-501', code: 'DTSC 3601', title: 'Predictive Analytics A', credits: 3, prereq: 'DTSC 2301, 2302, ITSC 2214; Coreq: DTSC 3602', reqCodes: ['DTSC 2301', 'DTSC 2302', 'ITSC 2214'], coreqCodes: ['DTSC 3602'], completed: false },
          { id: 'sa-502', code: 'DTSC 3602', title: 'Predictive Analytics B', credits: 3, prereq: 'DTSC 2301, 2302, ITSC 2214; Coreq: DTSC 3601', reqCodes: ['DTSC 2301', 'DTSC 2302', 'ITSC 2214'], coreqCodes: ['DTSC 3601'], completed: false },
          { id: 'sa-503', code: 'SPOA ELEC', title: 'SPOA Elective Course', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'spoaElectives', completed: false },
          { id: 'sa-504', code: 'ITSC 3160', title: 'Database Design and Implementation', credits: 3, prereq: 'ITSC 1213', reqCodes: ['ITSC 1213'], completed: false },
          { id: 'sa-505', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-6', title: 'Semester Six', activities: SA_CAREER_ACTIVITIES['sem-6'],
        courses: [
          { id: 'sa-601', code: 'SPOA ELEC', title: 'SPOA Elective Course', credits: 3, prereq: '', reqCodes: [], isElectiveSlot:'spoaElectives', completed: false },
          { id: 'sa-602', code: 'GEN ED', title: 'Theme Course (General Education)', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-603', code: 'GEN ED', title: 'Science with lab (General Education)', credits: 4, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-604', code: 'SPOA 3300', title: 'Internship Preparation', credits: 1, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-605', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-7', title: 'Semester Seven', activities: SA_CAREER_ACTIVITIES['sem-7'],
        courses: [
          { id: 'sa-701', code: 'SPOA 3400 / EXER 3900', title: 'SPOA 3400 - Practicum or EXER 3900 - Research', credits: 3, prereq: 'May be repeated up to 3 times with permission', reqCodes: [], completed: false },
          { id: 'sa-702', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-703', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-704', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-705', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
      {
        id: 'sem-8', title: 'Semester Eight', activities: SA_CAREER_ACTIVITIES['sem-8'],
        courses: [
          { id: 'sa-801', code: 'SPOA 4120', title: 'Modeling of Human Performance (Spring Only)', credits: 3, prereq: 'SPOA 2120, ITSC 3160 (Spring Only)', reqCodes: ['SPOA 2120', 'ITSC 3160'], completed: false },
          { id: 'sa-802', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-803', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-804', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
          { id: 'sa-805', code: 'ELECTIVE', title: 'Elective', credits: 3, prereq: '', reqCodes: [], completed: false },
        ],
      },
    ],
  },
};

const STORAGE_KEY = 'uncc_cci_planner_v7';

// ============================================================================
// 4. URL HASH ENCODING / DECODING FOR ZERO-FILE BOOKMARK & ADVISOR SHARING
// ============================================================================
function encodeStateToHash(data) {
  try {
    const json = JSON.stringify(data);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  } catch {
    return '';
  }
}

function decodeStateFromHash(hashStr) {
  try {
    const clean = hashStr.replace(/^#plan=/, '');
    if (!clean) return null;
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  } catch {
    return null;
  }
}
const mergeProgressWithLatestPlan = (latestPlan, savedPlan) => {
  if (!savedPlan || !savedPlan.semesters) return latestPlan;

  // 1. Collect all completed course IDs from the saved/uploaded plan
  const completedCourseIds = new Set();
  const savedCoursesById = new Map();

  savedPlan.semesters.forEach((sem) => {
    (sem.courses || []).forEach((course) => {
      if (course.id) {
        if (course.completed) completedCourseIds.add(course.id);
        savedCoursesById.set(course.id, course);
      }
    });
  });

  // 2. Collect completed activity texts (works for both old & new activity formats)
  const completedActivityTexts = new Set();
  savedPlan.semesters.forEach((sem) => {
    (sem.activities || []).forEach((act) => {
      if (act && act.completed && act.text) {
        completedActivityTexts.add(act.text.trim());
      }
    });
  });

  // 3. Rebuild semesters using the LATEST template + student's progress
  const mergedSemesters = latestPlan.semesters.map((sem) => {
    const savedSem = savedPlan.semesters.find((s) => s.id === sem.id);

    // Keep latest course metadata (no stale isElectiveSlot), restore completed status
    const mergedCourses = sem.courses.map((course) => ({
      ...course,
      completed: completedCourseIds.has(course.id),
    }));

    // Keep any custom courses the student manually added to that semester
    if (savedSem && savedSem.courses) {
      const templateIds = new Set(sem.courses.map((c) => c.id));
      savedSem.courses.forEach((sc) => {
        if (sc.id && !templateIds.has(sc.id)) {
          mergedCourses.push(sc);
        }
      });
    }

    // Keep latest activities (with new url & linkLabel), restore completed status
    const mergedActivities = (sem.activities || []).map((act) => {
      if (typeof act === 'string') return act;
      return {
        ...act,
        completed: completedActivityTexts.has((act.text || '').trim()),
      };
    });

    return {
      ...sem,
      courses: mergedCourses,
      activities: mergedActivities,
    };
  });

  return {
    ...latestPlan,
    semesters: mergedSemesters,
  };
};

export default function App() {
  const [selectedMajor, setSelectedMajor] = useState('ai-bs');
  const [plans, setPlans] = useState({});
  const [completedActivities, setCompletedActivities] = useState({});
  const [customActivities, setCustomActivities] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [draggedItem, setDraggedItem] = useState(null);
  const [showAddCourseModal, setShowAddCourseModal] = useState(null);
  const [electivePickerSlot, setElectivePickerSlot] = useState(null);
  const [newCourse, setNewCourse] = useState({ code: '', title: '', credits: 3, prereq: '' });

  // Inline double-click editing states
  const [editingSemesterId, setEditingSemesterId] = useState(null);
  const [editingSemesterTitle, setEditingSemesterTitle] = useState('');
  const [inlineEditingCourse, setInlineEditingCourse] = useState(null);

  // Modal course editing state (includes keyboard-accessible semester & order relocation)
  const [editingCourse, setEditingCourse] = useState(null);
  const [toast, setToast] = useState(null);
  const [newCustomActivityText, setNewCustomActivityText] = useState({});

  // Semester Management
  const [showAddSemesterModal, setShowAddSemesterModal] = useState(false);
  const [newSemesterForm, setNewSemesterForm] = useState({
    title: 'Summer Term',
    insertAfterIdx: 3,
    includeSummerActivities: true,
  });
  const [deleteSemesterPrompt, setDeleteSemesterPrompt] = useState(null);

  // Global Escape key listener to close open modals (WCAG 2.1.1 / 2.1.2)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowAddSemesterModal(false);
        setDeleteSemesterPrompt(null);
        setShowAddCourseModal(null);
        setEditingCourse(null);
        setElectivePickerSlot(null);
        setEditingSemesterId(null);
        setInlineEditingCourse(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    try {
      const hashData = window.location.hash.startsWith('#plan=')
        ? decodeStateFromHash(window.location.hash)
        : null;

      if (hashData && hashData.plans && hashData.selectedMajor && DEGREE_PLANS[hashData.selectedMajor]) {
        setSelectedMajor(hashData.selectedMajor);
        setPlans(hashData.plans);
        if (hashData.completedActivities) setCompletedActivities(hashData.completedActivities);
        if (hashData.customActivities) setCustomActivities(hashData.customActivities);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        showToast('Loaded saved plan from link!');
        return;
      }

      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.selectedMajor && DEGREE_PLANS[parsed.selectedMajor]) {
          setSelectedMajor(parsed.selectedMajor);
        }
        if (parsed.plans) setPlans(parsed.plans);
        if (parsed.completedActivities) setCompletedActivities(parsed.completedActivities);
        if (parsed.customActivities) setCustomActivities(parsed.customActivities);
      }
    } catch (e) {
      console.error('Failed to load state', e);
    }
  }, []);

  useEffect(() => {
    if (Object.keys(plans).length > 0 || Object.keys(completedActivities).length > 0) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ selectedMajor, plans, completedActivities, customActivities })
      );
    }
  }, [selectedMajor, plans, completedActivities, customActivities]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleCopyShareLink = () => {
    const currentPlan = plans[selectedMajor] || DEGREE_PLANS[selectedMajor];
    const payload = {
      selectedMajor,
      plans: { [selectedMajor]: currentPlan },
      completedActivities,
      customActivities,
    };
    const encoded = encodeStateToHash(payload);
    const shareUrl = `${window.location.origin}${window.location.pathname}#plan=${encoded}`;
    navigator.clipboard
      .writeText(shareUrl)
      .then(() => {
        showToast('Shareable plan link copied! Bookmark it or send to your advisor.');
      })
      .catch(() => {
        showToast('Could not copy automatically — copy URL from address bar.');
      });
  };

  const handlePrintPlan = () => {
    setEditingSemesterId(null);
    setInlineEditingCourse(null);
    setTimeout(() => {
      window.print();
    }, 50);
  };

  const currentPlan = plans[selectedMajor] || DEGREE_PLANS[selectedMajor];

  const updateCurrentPlan = (updater) => {
    setPlans((prev) => {
      const base = prev[selectedMajor] || JSON.parse(JSON.stringify(DEGREE_PLANS[selectedMajor]));
      return {
        ...prev,
        [selectedMajor]: typeof updater === 'function' ? updater(base) : updater,
      };
    });
  };

  // ============================================================================
  // 5. PREREQUISITE & COREQUISITE VALIDATION ENGINE
  // ============================================================================
  const getPrerequisiteWarnings = (semesters) => {
    const warnings = {};
    const coursesBeforeThisSem = new Set();

    semesters.forEach((sem) => {
      const coursesInThisSem = new Set(sem.courses.map((c) => c.code.trim().toUpperCase()));

      sem.courses.forEach((course) => {
        const missing = [];

        if (course.reqCodes && course.reqCodes.length > 0) {
          course.reqCodes.forEach((req) => {
            const reqUpper = req.trim().toUpperCase();
            const isSatisfied = Array.from(coursesBeforeThisSem).some(
              (taken) => taken.includes(reqUpper) || reqUpper.includes(taken)
            );
            if (!isSatisfied) {
              missing.push(req);
            }
          });
        }

        if (course.coreqCodes && course.coreqCodes.length > 0) {
          course.coreqCodes.forEach((coreq) => {
            const coreqUpper = coreq.trim().toUpperCase();
            const inEarlier = Array.from(coursesBeforeThisSem).some(
              (taken) => taken.includes(coreqUpper) || coreqUpper.includes(taken)
            );
            const inSame = Array.from(coursesInThisSem).some(
              (same) => same.includes(coreqUpper) || coreqUpper.includes(same)
            );
            if (!inEarlier && !inSame) {
              missing.push(`${coreq} (Co-req)`);
            }
          });
        }

        if (missing.length > 0) {
          warnings[course.id] = missing;
        }
      });

      sem.courses.forEach((course) => {
        coursesBeforeThisSem.add(course.code.trim().toUpperCase());
      });
    });

    return warnings;
  };

  const prereqWarnings = getPrerequisiteWarnings(currentPlan.semesters);

  // ============================================================================
  // 6. SEMESTER MANAGEMENT
  // ============================================================================
  const handleMoveSemester = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= currentPlan.semesters.length) return;
    updateCurrentPlan((plan) => {
      const nextSemesters = [...plan.semesters];
      const [moved] = nextSemesters.splice(index, 1);
      nextSemesters.splice(targetIndex, 0, moved);
      return { ...plan, semesters: nextSemesters };
    });
    showToast(`Moved ${currentPlan.semesters[index].title}`);
  };

  const handleOpenAddSemester = () => {
    setNewSemesterForm({
      title: `Summer Term ${
        currentPlan.semesters.filter((s) => s.title.toLowerCase().includes('summer')).length + 1
      }`,
      insertAfterIdx: Math.min(3, currentPlan.semesters.length - 1),
      includeSummerActivities: true,
    });
    setShowAddSemesterModal(true);
  };

  const handleConfirmAddSemester = (e) => {
    e.preventDefault();
    if (!newSemesterForm.title.trim()) return;
    const newSem = {
      id: `sem-custom-${Date.now()}`,
      title: newSemesterForm.title.trim(),
      activities: newSemesterForm.includeSummerActivities ? [...QUICK_SUMMER_TERM_ACTIVITIES] : [],
      courses: [],
    };
    updateCurrentPlan((plan) => {
      const nextSemesters = [...plan.semesters];
      const insertPos = Math.max(
        0,
        Math.min(nextSemesters.length, Number(newSemesterForm.insertAfterIdx) + 1)
      );
      nextSemesters.splice(insertPos, 0, newSem);
      return { ...plan, semesters: nextSemesters };
    });
    setShowAddSemesterModal(false);
    showToast(`Added "${newSem.title}" to plan`);
  };

  const handleRequestDeleteSemester = (sem) => {
    if (currentPlan.semesters.length <= 1) {
      showToast('You must keep at least one semester in your plan.');
      return;
    }
    if (sem.courses.length === 0) {
      updateCurrentPlan((plan) => ({
        ...plan,
        semesters: plan.semesters.filter((s) => s.id !== sem.id),
      }));
      showToast(`Removed ${sem.title}`);
      return;
    }
    const fallbackTarget = currentPlan.semesters.find((s) => s.id !== sem.id);
    setDeleteSemesterPrompt({
      semId: sem.id,
      title: sem.title,
      courses: sem.courses,
      targetSemId: fallbackTarget ? fallbackTarget.id : '',
    });
  };

  const handleConfirmDeleteSemester = (moveCoursesFirst) => {
    if (!deleteSemesterPrompt) return;
    const { semId, title, courses, targetSemId } = deleteSemesterPrompt;
    updateCurrentPlan((plan) => {
      const updated = plan.semesters
        .map((s) => {
          if (moveCoursesFirst && s.id === targetSemId) {
            return { ...s, courses: [...s.courses, ...courses] };
          }
          return s;
        })
        .filter((s) => s.id !== semId);
      return { ...plan, semesters: updated };
    });
    setDeleteSemesterPrompt(null);
    showToast(
      moveCoursesFirst
        ? `Moved ${courses.length} course(s) and deleted ${title}`
        : `Deleted ${title}`
    );
  };

  // ============================================================================
  // 7. COURSE & DRAG-AND-DROP HANDLERS
  // ============================================================================
  const handleDragStart = (e, sourceSemId, courseIndex) => {
    setDraggedItem({ sourceSemId, courseIndex });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetSemId, targetIndex = null) => {
    e.preventDefault();
    if (!draggedItem) return;

    const { sourceSemId, courseIndex } = draggedItem;
    updateCurrentPlan((plan) => {
      const nextSemesters = plan.semesters.map((s) => ({ ...s, courses: [...s.courses] }));
      const sourceSem = nextSemesters.find((s) => s.id === sourceSemId);
      const targetSem = nextSemesters.find((s) => s.id === targetSemId);
      if (!sourceSem || !targetSem) return plan;

      const [movedCourse] = sourceSem.courses.splice(courseIndex, 1);
      if (targetIndex !== null) {
        targetSem.courses.splice(targetIndex, 0, movedCourse);
      } else {
        targetSem.courses.push(movedCourse);
      }
      return { ...plan, semesters: nextSemesters };
    });

    setDraggedItem(null);
  };

  const toggleCourseComplete = (semId, courseId) => {
    updateCurrentPlan((plan) => ({
      ...plan,
      semesters: plan.semesters.map((sem) =>
        sem.id !== semId
          ? sem
          : {
              ...sem,
              courses: sem.courses.map((c) =>
                c.id === courseId ? { ...c, completed: !c.completed } : c
              ),
            }
      ),
    }));
  };

  const deleteCourse = (semId, courseId) => {
    updateCurrentPlan((plan) => ({
      ...plan,
      semesters: plan.semesters.map((sem) =>
        sem.id !== semId
          ? sem
          : { ...sem, courses: sem.courses.filter((c) => c.id !== courseId) }
      ),
    }));
    showToast('Course removed');
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!newCourse.code.trim() || !newCourse.title.trim()) return;
    const courseObj = {
      id: `custom-${Date.now()}`,
      code: newCourse.code.toUpperCase().trim(),
      title: newCourse.title.trim(),
      credits: Number(newCourse.credits) || 3,
      prereq: newCourse.prereq.trim(),
      reqCodes: [],
      completed: false,
    };

    updateCurrentPlan((plan) => ({
      ...plan,
      semesters: plan.semesters.map((sem) =>
        sem.id === showAddCourseModal ? { ...sem, courses: [...sem.courses, courseObj] } : sem
      ),
    }));

    setNewCourse({ code: '', title: '', credits: 3, prereq: '' });
    setShowAddCourseModal(null);
    showToast(`Added ${courseObj.code}`);
  };

  const handleSelectRecommendedElective = (rec) => {
    if (!electivePickerSlot) return;
    const { semId, courseId } = electivePickerSlot;
    updateCurrentPlan((plan) => ({
      ...plan,
      semesters: plan.semesters.map((sem) =>
        sem.id !== semId
          ? sem
          : {
              ...sem,
              courses: sem.courses.map((c) =>
                c.id === courseId
                  ? {
                      ...c,
                      code: rec.code,
                      title: rec.title,
                      credits: rec.credits,
                      prereq: rec.prereq,
                      reqCodes: rec.reqCodes,
                      isElectiveSlot:undefined,
                    }
                  : c
              ),
            }
      ),
    }));
    setElectivePickerSlot(null);
    showToast(`Selected ${rec.code}: ${rec.title}`);
  };

  const saveSemesterTitle = (semId) => {
    if (!editingSemesterTitle.trim()) {
      setEditingSemesterId(null);
      return;
    }
    updateCurrentPlan((plan) => ({
      ...plan,
      semesters: plan.semesters.map((sem) =>
        sem.id === semId ? { ...sem, title: editingSemesterTitle.trim() } : sem
      ),
    }));
    setEditingSemesterId(null);
    showToast('Semester title updated');
  };

  const saveInlineCourse = () => {
    if (!inlineEditingCourse) return;
    const { semId, id, code, title, credits } = inlineEditingCourse;
    if (!code.trim() || !title.trim()) {
      setInlineEditingCourse(null);
      return;
    }
    updateCurrentPlan((plan) => ({
      ...plan,
      semesters: plan.semesters.map((sem) =>
        sem.id !== semId
          ? sem
          : {
              ...sem,
              courses: sem.courses.map((c) =>
                c.id === id
                  ? {
                      ...c,
                      code: code.toUpperCase().trim(),
                      title: title.trim(),
                      credits: Number(credits) || 3,
                      isElectiveSlot:undefined,
                    }
                  : c
              ),
            }
      ),
    }));
    setInlineEditingCourse(null);
    showToast(`Saved ${code.toUpperCase().trim()}`);
  };

  const handleSaveEditedCourse = (e) => {
    e.preventDefault();
    if (!editingCourse || !editingCourse.code.trim() || !editingCourse.title.trim()) return;
    const { semId, targetSemId, targetIndex, id, code, title, credits, prereq } = editingCourse;
    const destinationSemId = targetSemId || semId;

    updateCurrentPlan((plan) => {
      const nextSemesters = plan.semesters.map((s) => ({ ...s, courses: [...s.courses] }));
      const sourceSem = nextSemesters.find((s) => s.id === semId);
      const destSem = nextSemesters.find((s) => s.id === destinationSemId);
      if (!sourceSem || !destSem) return plan;

      const existingIdx = sourceSem.courses.findIndex((c) => c.id === id);
      if (existingIdx === -1) return plan;

      const [courseObj] = sourceSem.courses.splice(existingIdx, 1);
      const updatedCourse = {
        ...courseObj,
        code: code.toUpperCase().trim(),
        title: title.trim(),
        credits: Number(credits) || 3,
        prereq: (prereq || '').trim(),
        isElectiveSlot:undefined,
      };

      const insertIdx =
        typeof targetIndex === 'number'
          ? Math.max(0, Math.min(destSem.courses.length, targetIndex))
          : destSem.courses.length;
      destSem.courses.splice(insertIdx, 0, updatedCourse);

      return { ...plan, semesters: nextSemesters };
    });

    setEditingCourse(null);
    showToast(`Updated ${code.toUpperCase().trim()}`);
  };

  // Career Activity Handlers
  const toggleActivity = (key) => {
    setCompletedActivities((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const addCustomActivity = (groupKey) => {
    const text = (newCustomActivityText[groupKey] || '').trim();
    if (!text) return;
    setCustomActivities((prev) => ({
      ...prev,
      [groupKey]: [...(prev[groupKey] || []), text],
    }));
    setNewCustomActivityText((prev) => ({ ...prev, [groupKey]: '' }));
    showToast('Career activity added');
  };

  const removeCustomActivity = (groupKey, index) => {
    setCustomActivities((prev) => ({
      ...prev,
      [groupKey]: (prev[groupKey] || []).filter((_, i) => i !== index),
    }));
  };

  // ============================================================================
  // 8. STATS, RESET, JSON & CSV EXPORT
  // ============================================================================
  const allCourses = currentPlan.semesters.flatMap((s) => s.courses);
  const totalPlannedCredits = allCourses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
  const completedCredits = allCourses
    .filter((c) => c.completed)
    .reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
  const progressPercent = Math.min(
    100,
    Math.round((completedCredits / (currentPlan.targetCredits || 120)) * 100)
  );

  const allActivitiesKeys = [
    ...currentPlan.semesters.flatMap((sem) => [
      ...sem.activities.map((_, i) => `${selectedMajor}-${sem.id}-${i}`),
      ...(customActivities[`${selectedMajor}-${sem.id}`] || []).map(
        (_, i) => `${selectedMajor}-${sem.id}-custom-${i}`
      ),
    ]),
    ...currentPlan.summerActivities.map((_, i) => `${selectedMajor}-summer-${i}`),
    ...(customActivities[`${selectedMajor}-summer`] || []).map(
      (_, i) => `${selectedMajor}-summer-custom-${i}`
    ),
  ];
  const completedActivityCount = allActivitiesKeys.filter((k) => completedActivities[k]).length;
  const careerPercent = allActivitiesKeys.length
    ? Math.round((completedActivityCount / allActivitiesKeys.length) * 100)
    : 0;

  const handleResetMajor = () => {
    if (window.confirm(`Reset "${currentPlan.name}" back to the default catalog template?`)) {
      setPlans((prev) => {
        const copy = { ...prev };
        delete copy[selectedMajor];
        return copy;
      });
      showToast('Plan reset to catalog default');
    }
  };

  const handleExportJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(
        JSON.stringify({ selectedMajor, plans, completedActivities, customActivities }, null, 2)
      );
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `UNC-Charlotte-CCI-Plan-${selectedMajor}.json`;
    a.click();
    showToast('Plan downloaded as JSON');
  };

  const handleExportCSV = () => {
    const rows = [
      ['Degree Program', 'Semester', 'Course Code', 'Course Title', 'Credits', 'Completed', 'Prerequisites'],
    ];
    currentPlan.semesters.forEach((sem) => {
      sem.courses.forEach((c) => {
        rows.push([
          `"${currentPlan.name}"`,
          `"${sem.title}"`,
          `"${c.code}"`,
          `"${c.title}"`,
          c.credits,
          c.completed ? 'Yes' : 'No',
          `"${c.prereq || ''}"`,
        ]);
      });
    });
    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((r) => r.join(',')).join('\n');
    const a = document.createElement('a');
    a.href = encodeURI(csvContent);
    a.download = `UNC-Charlotte-CCI-Schedule-${selectedMajor}.csv`;
    a.click();
    showToast('Schedule exported as CSV');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        if (parsed.plans) {
          const mergedPlans = { ...DEGREE_PLANS };
          Object.keys(parsed.plans).forEach((majorKey) => {
            if (DEGREE_PLANS[majorKey]) {
              mergedPlans[majorKey] = mergeProgressWithLatestPlan(
                DEGREE_PLANS[majorKey],
                parsed.plans[majorKey]
              );
            }
          });
          setPlans(mergedPlans);
        }
        if (parsed.selectedMajor && DEGREE_PLANS[parsed.selectedMajor]) {
          setSelectedMajor(parsed.selectedMajor);
        }
        if (parsed.completedActivities) setCompletedActivities(parsed.completedActivities);
        if (parsed.customActivities) setCustomActivities(parsed.customActivities);
        showToast('Plan loaded & updated with latest catalog!');
      } catch {
        alert('Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };
  const groupedMajors = Object.values(DEGREE_PLANS).reduce((acc, plan) => {
    if (!acc[plan.group]) acc[plan.group] = [];
    acc[plan.group].push(plan);
    return acc;
  }, {});

  // ============================================================================
  // 9. RENDER UI (WCAG 2.0 LEVEL AA COMPLIANT)
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans print:bg-white">
      <style>{`
        @media print {
          @page {
            size: landscape;
            margin: 0.4in;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .print-break-inside-avoid {
            break-inside: avoid;
            page-break-inside: avoid;
          }
        }
      `}</style>

      {/* WCAG 2.4.1 Bypass Blocks: Skip Link */}
      <a
        href="#main-planner-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:text-[#005035] focus:font-bold focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:ring-2 focus:ring-[#005035]"
      >
        Skip to semester planner
      </a>

      {/* WCAG 4.1.3 Status Messages */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 bg-[#005035] text-white px-4 py-3 rounded-lg shadow-xl border border-[#E6D9A8] flex items-center gap-2 text-sm font-medium"
        >
          <Sparkles className="w-4 h-4 text-[#E6D9A8]" aria-hidden="true" />
          {toast}
        </div>
      )}

      {/* TOP NAVIGATION HEADER */}
      <header className="bg-[#005035] text-white border-b-4 border-[#A49665] sticky top-0 z-30 shadow-md print:static print:shadow-none">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Aligned Graduation Cap Icon directly beside Main Title */}
          <div className="text-left">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#E6D9A8]">
                UNC Charlotte • College of Computing & Informatics
              </span>
              <span className="no-print text-[11px] bg-emerald-950/80 border border-emerald-600/70 text-emerald-100 px-2 py-0.5 rounded-full">
                Auto-Saved in Browser
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div
                className="bg-[#A49665] text-[#005035] p-2.5 rounded-xl font-bold shadow-inner shrink-0 flex items-center justify-center"
                aria-hidden="true"
              >
                <GraduationCap className="w-7 h-7" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight">
                CCI Academic & Career Readiness Planner
              </h1>
            </div>
          </div>

          {/* Toolbar Buttons */}
          <div className="no-print flex flex-wrap items-center gap-2" role="toolbar" aria-label="Plan actions">
            <button
              type="button"
              onClick={handlePrintPlan}
              className="flex items-center gap-1.5 bg-white text-[#005035] hover:bg-emerald-50 font-bold px-3 py-2 rounded-lg text-xs transition shadow-sm focus:outline-none focus:ring-2 focus:ring-white"
              title="Print plan or save as PDF"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white px-3 py-2 rounded-lg text-xs font-semibold transition border border-white/25 focus:outline-none focus:ring-2 focus:ring-white"
              title="Copies a link containing your current courses and progress so you can bookmark it or share with an advisor"
            >
              <Link2 className="w-3.5 h-3.5 text-[#E6D9A8]" aria-hidden="true" /> Copy Link
            </button>
            <button
              type="button"
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-white"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" /> Export CSV
            </button>
            <button
              type="button"
              onClick={handleExportJSON}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" /> Save File
            </button>
            <label className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer focus-within:ring-2 focus-within:ring-white">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" /> Load File
              <input
                type="file"
                accept=".json"
                onChange={handleImportJSON}
                aria-label="Load saved plan JSON file"
                className="sr-only"
              />
            </label>
            <button
              type="button"
              onClick={handleOpenAddSemester}
              className="flex items-center gap-1.5 bg-[#A49665] hover:bg-[#b5a776] text-[#005035] font-bold px-3 py-2 rounded-lg text-xs transition shadow-sm focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Plus className="w-4 h-4" aria-hidden="true" /> Add Semester
            </button>
            <button
              type="button"
              onClick={handleResetMajor}
              className="flex items-center gap-1.5 bg-red-900/75 hover:bg-red-800 text-white px-3 py-2 rounded-lg text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-white"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
            </button>
          </div>
        </div>
      </header>

      {/* DEGREE SELECTOR & DASHBOARD METRICS */}
      <section aria-label="Degree Selection and Progress Summary" className="bg-white border-b border-slate-200 shadow-sm print:shadow-none">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 text-left">
            <label
              htmlFor="major-select"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Select CCI Major / Concentration
            </label>
            <select
              id="major-select"
              value={selectedMajor}
              onChange={(e) => setSelectedMajor(e.target.value)}
              className="no-print w-full bg-slate-50 border-2 border-slate-300 focus:border-[#005035] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none transition"
            >
              {Object.entries(groupedMajors).map(([groupName, groupPlans]) => (
                <optgroup key={groupName} label={groupName}>
                  {groupPlans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div className="hidden print:block text-base font-bold text-slate-900">
              {currentPlan.name}
            </div>
            <p className="text-xs text-slate-600 mt-1.5 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#005035]" aria-hidden="true" />
              {currentPlan.catalog} • Progress saves automatically in this browser
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>DEGREE CREDITS</span>
                <BookOpen className="w-4 h-4 text-[#005035]" aria-hidden="true" />
              </div>
              <div className="text-2xl font-bold text-slate-900">
                {completedCredits}{' '}
                <span className="text-sm font-normal text-slate-600">
                  / {currentPlan.targetCredits} hrs
                </span>
              </div>
              <div
                className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden"
                role="progressbar"
                aria-label="Degree credit completion"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="bg-[#005035] h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-600 mt-1 flex justify-between">
                <span>{progressPercent}% completed</span>
                <span>{totalPlannedCredits} planned</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>CAREER READINESS</span>
                <Briefcase className="w-4 h-4 text-[#73663B]" aria-hidden="true" />
              </div>
              <div className="text-2xl font-bold text-slate-900">
                {completedActivityCount}{' '}
                <span className="text-sm font-normal text-slate-600">
                  / {allActivitiesKeys.length} tasks
                </span>
              </div>
              <div
                className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden"
                role="progressbar"
                aria-label="Career readiness milestone completion"
                aria-valuenow={careerPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="bg-[#73663B] h-full transition-all duration-300"
                  style={{ width: `${careerPercent}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-600 mt-1">
                {careerPercent}% milestones completed
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between">
              <label
                htmlFor="course-filter-input"
                className="text-xs font-semibold text-slate-700 mb-1"
              >
                FILTER & ADVISING
              </label>
              <div className="no-print relative">
                <Search
                  className="w-4 h-4 text-slate-500 absolute left-2.5 top-2.5"
                  aria-hidden="true"
                />
                <input
                  id="course-filter-input"
                  type="text"
                  placeholder="Filter courses (e.g. ITAI 2153)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:border-[#005035] outline-none text-slate-900"
                />
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-[11px]" aria-live="polite">
                {Object.keys(prereqWarnings).length > 0 ? (
                  <span className="text-amber-800 font-semibold flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                    {Object.keys(prereqWarnings).length} prerequisite alert(s)
                  </span>
                ) : (
                  <span className="text-emerald-800 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    All prerequisites in valid order
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN WORKABLE SPACE: 2 SEMESTERS PER ROW, SUMMER SEMESTERS ON THEIR OWN ROW */}
      <main id="main-planner-content" className="max-w-[1680px] mx-auto px-4 sm:px-6 py-6">
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
          <p>
            <strong>Tip:</strong> Drag courses across semesters (or use the course Edit button to
            move with keyboard), hover or focus on any course for full title & prerequisites, or{' '}
            <strong>double-click</strong> any Semester Title, Elective, or General Education course
            to type in your own.
          </p>
          <span className="text-slate-600 italic">
            Advising guide only — always verify official progress in DegreeWorks.
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 print:grid-cols-2 gap-5">
          {currentPlan.semesters.map((sem, semIdx) => {
            const isSummerSemester = sem.title.toLowerCase().includes('summer');
            const semCredits = sem.courses.reduce((s, c) => s + (Number(c.credits) || 0), 0);
            const isCreditOverload = semCredits > 18;
            const customSemActs = customActivities[`${selectedMajor}-${sem.id}`] || [];
            const allSemActs = [
              ...sem.activities.map((item, idx) => {
                const normalized =
                  typeof item === 'string'
                    ? { text: item, url: null, linkLabel: null }
                    : item;
                return {
                  ...normalized,
                  key: `${selectedMajor}-${sem.id}-${idx}`,
                  isCustom: false,
                };
              }),
              ...customSemActs.map((text, idx) => ({
                text,
                url: null,
                linkLabel: null,
                key: `${selectedMajor}-${sem.id}-custom-${idx}`,
                isCustom: true,
                customIdx: idx,
              })),
            ];
            const semActDone = allSemActs.filter((a) => completedActivities[a.key]).length;
            const semActPct = allSemActs.length
              ? Math.round((semActDone / allSemActs.length) * 100)
              : 0;

            return (
              <section
                key={sem.id}
                aria-label={sem.title}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, sem.id)}
                className={`print-break-inside-avoid bg-white rounded-2xl border border-slate-300 shadow-sm print:shadow-none flex flex-col ${
                  isSummerSemester ? 'xl:col-span-2 print:col-span-2' : ''
                }`}
              >
                {/* Semester Header */}
                <div className="bg-[#005035] text-white px-4 py-2.5 rounded-t-2xl flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="no-print flex items-center bg-black/25 rounded-lg p-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMoveSemester(semIdx, -1)}
                        disabled={semIdx === 0}
                        aria-label={`Move ${sem.title} earlier`}
                        className="p-1 rounded text-white hover:bg-white/15 disabled:opacity-40 transition focus:outline-none focus:ring-2 focus:ring-white"
                        title="Move semester earlier"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveSemester(semIdx, 1)}
                        disabled={semIdx === currentPlan.semesters.length - 1}
                        aria-label={`Move ${sem.title} later`}
                        className="p-1 rounded text-white hover:bg-white/15 disabled:opacity-40 transition focus:outline-none focus:ring-2 focus:ring-white"
                        title="Move semester later"
                      >
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    {editingSemesterId === sem.id ? (
                      <div className="flex items-center gap-1.5 flex-1">
                        <input
                          type="text"
                          aria-label="Semester title"
                          value={editingSemesterTitle}
                          onChange={(e) => setEditingSemesterTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveSemesterTitle(sem.id);
                            if (e.key === 'Escape') setEditingSemesterId(null);
                          }}
                          autoFocus
                          className="bg-white text-slate-900 text-sm font-bold px-2 py-0.5 rounded outline-none w-full"
                        />
                        <button
                          type="button"
                          onClick={() => saveSemesterTitle(sem.id)}
                          aria-label="Save semester title"
                          className="p-1 bg-[#A49665] text-[#005035] rounded hover:opacity-90"
                          title="Save title"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <div
                        className="flex items-center gap-1.5 group min-w-0 cursor-pointer"
                        onDoubleClick={() => {
                          setEditingSemesterId(sem.id);
                          setEditingSemesterTitle(sem.title);
                        }}
                        title="Double-click to rename semester"
                      >
                        <h2 className="font-bold text-base tracking-wide truncate text-white">
                          {sem.title}
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingSemesterId(sem.id);
                            setEditingSemesterTitle(sem.title);
                          }}
                          aria-label={`Rename ${sem.title}`}
                          className="no-print opacity-85 hover:opacity-100 text-white p-1 rounded hover:bg-white/15 transition shrink-0 focus:outline-none focus:ring-2 focus:ring-white"
                          title="Rename semester (or double-click title)"
                        >
                          <Edit2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full transition-colors ${
                        isCreditOverload
                          ? 'bg-red-700 text-white border border-red-200'
                          : 'bg-[#A49665] text-[#005035]'
                      }`}
                      title={
                        isCreditOverload
                          ? 'Warning: Exceeds 18 credit hours (credit overload approval required)'
                          : 'Total semester credit hours'
                      }
                    >
                      {semCredits} Cr{isCreditOverload ? ' (>18!)' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAddCourseModal(sem.id)}
                      aria-label={`Add course to ${sem.title}`}
                      className="no-print text-xs bg-white/15 hover:bg-white/25 text-white px-2 py-1 rounded-lg flex items-center gap-1 transition focus:outline-none focus:ring-2 focus:ring-white"
                      title="Add a course to this semester"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" /> Course
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRequestDeleteSemester(sem)}
                      aria-label={`Delete ${sem.title}`}
                      className="no-print p-1 text-red-100 hover:text-white hover:bg-red-800/80 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-white"
                      title="Delete semester (with option to move courses)"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Split Body: Career Readiness Activities (LEFT) & Courses (RIGHT) */}
                <div className="flex flex-col lg:flex-row print:flex-row flex-1 divide-y lg:divide-y-0 lg:divide-x print:divide-y-0 print:divide-x divide-slate-200">
                  {/* LEFT COLUMN: CAREER READINESS PLAN */}
                  <div className="lg:w-[44%] print:w-[44%] bg-slate-50/90 rounded-bl-2xl p-3 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-200">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-[#73663B]" aria-hidden="true" />
                          Career Readiness Plan
                        </span>
                        <span className="text-xs font-bold text-[#005035]">{semActPct}%</span>
                      </div>

                      <div className="space-y-1.5 text-left">
                        {allSemActs.map((act) => {
                          const checked = !!completedActivities[act.key];
                          return (
                            <div
                              key={act.key}
                              className="flex items-start justify-start gap-1.5 group text-left"
                            >
                              <button
                                type="button"
                                onClick={() => toggleActivity(act.key)}
                                aria-pressed={checked}
                                aria-label={`Mark "${act.text}" as ${checked ? 'incomplete' : 'complete'}`}
                                className="mt-0.5 shrink-0 text-left focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
                                title="Mark milestone complete"
                              >
                                {checked ? (
                                  <CheckSquare className="w-3.5 h-3.5 text-[#005035]" aria-hidden="true" />
                                ) : (
                                  <Square className="w-3.5 h-3.5 text-slate-500 hover:text-slate-800" aria-hidden="true" />
                                )}
                              </button>
                              <div className="flex-1 text-left text-xs leading-snug">
                                <span
                                  onClick={() => toggleActivity(act.key)}
                                  className={`cursor-pointer ${
                                    checked
                                      ? 'line-through text-slate-600'
                                      : 'text-slate-800 hover:text-slate-950'
                                  }`}
                                >
                                  {act.text}
                                </span>
                                {act.url && (
                                  <a
                                    href={act.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    aria-label={`${act.linkLabel || 'Open resource'} (opens in new tab)`}
                                    className="no-print ml-1.5 inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#005035] hover:text-[#003d28] underline decoration-[#73663B] underline-offset-2 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
                                  >
                                    {act.linkLabel || 'Open'}
                                    <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                                  </a>
                                )}
                              </div>
                              {act.isCustom && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeCustomActivity(
                                      `${selectedMajor}-${sem.id}`,
                                      act.customIdx
                                    )
                                  }
                                  aria-label={`Remove custom task: ${act.text}`}
                                  className="no-print opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 text-slate-600 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 rounded"
                                  title="Delete custom task"
                                >
                                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Add Custom Career Milestone */}
                    <div className="no-print mt-2.5 pt-2 border-t border-slate-200 flex gap-1.5">
                      <input
                        type="text"
                        aria-label={`Add personal career task for ${sem.title}`}
                        placeholder="Add personal career task..."
                        value={newCustomActivityText[`${selectedMajor}-${sem.id}`] || ''}
                        onChange={(e) =>
                          setNewCustomActivityText((prev) => ({
                            ...prev,
                            [`${selectedMajor}-${sem.id}`]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) =>
                          e.key === 'Enter' && addCustomActivity(`${selectedMajor}-${sem.id}`)
                        }
                        className="flex-1 min-w-0 text-xs bg-white border border-slate-300 rounded-lg px-2 py-1 outline-none focus:border-[#005035] text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => addCustomActivity(`${selectedMajor}-${sem.id}`)}
                        aria-label={`Save career task to ${sem.title}`}
                        className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-900 font-semibold px-2.5 py-1 rounded-lg transition shrink-0 focus:outline-none focus:ring-2 focus:ring-[#005035]"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: COMPACT COURSES WITH HOVER & KEYBOARD FOCUS POPOVER */}
                  <div className="lg:w-[56%] print:w-[56%] p-3 space-y-1.5 flex-1 text-left">
                    <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#005035]" aria-hidden="true" />
                        Courses ({sem.courses.length})
                      </span>
                    </div>

                    {sem.courses.map((course, idx) => {
                      const missingReqs = prereqWarnings[course.id];
                      const matchesSearch =
                        !searchTerm ||
                        course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        course.title.toLowerCase().includes(searchTerm.toLowerCase());

                      const isInlineEditing =
                        inlineEditingCourse &&
                        inlineEditingCourse.semId === sem.id &&
                        inlineEditingCourse.id === course.id;

                      const canDoubleClickEdit = isDoubleClickEditableCourse(course);
                      const showElectiveExplorerLink =
  ['ELECTIVE', 'ELECTIVE', 'ELECTIVE'].includes(course.code) ||
  /unrestricted elective|ELECTIVEtive|outside the discipline|outside elective/i.test(course.title || '');

                      if (isInlineEditing) {
                        return (
                          <div
                            key={course.id}
                            className="rounded-lg border-2 border-[#005035] bg-emerald-50/50 p-2 space-y-1.5"
                          >
                            <div className="flex gap-1.5">
                              <input
                                type="text"
                                aria-label="Course code"
                                placeholder="Course Code (e.g. PSYC 1101)"
                                value={inlineEditingCourse.code}
                                onChange={(e) =>
                                  setInlineEditingCourse({
                                    ...inlineEditingCourse,
                                    code: e.target.value,
                                  })
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') saveInlineCourse();
                                  if (e.key === 'Escape') setInlineEditingCourse(null);
                                }}
                                autoFocus
                                className="w-2/3 text-xs font-bold uppercase bg-white border border-slate-300 rounded px-2 py-0.5 outline-none focus:border-[#005035] text-slate-900"
                              />
                              <input
                                type="number"
                                aria-label="Course credits"
                                min="1"
                                max="6"
                                value={inlineEditingCourse.credits}
                                onChange={(e) =>
                                  setInlineEditingCourse({
                                    ...inlineEditingCourse,
                                    credits: e.target.value,
                                  })
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') saveInlineCourse();
                                  if (e.key === 'Escape') setInlineEditingCourse(null);
                                }}
                                className="w-1/3 text-xs font-semibold bg-white border border-slate-300 rounded px-2 py-0.5 outline-none focus:border-[#005035] text-slate-900"
                              />
                            </div>
                            <input
                              type="text"
                              aria-label="Course title"
                              placeholder="Course Title (e.g. General Psychology)"
                              value={inlineEditingCourse.title}
                              onChange={(e) =>
                                setInlineEditingCourse({
                                  ...inlineEditingCourse,
                                  title: e.target.value,
                                })
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveInlineCourse();
                                if (e.key === 'Escape') setInlineEditingCourse(null);
                              }}
                              className="w-full text-xs bg-white border border-slate-300 rounded px-2 py-0.5 outline-none focus:border-[#005035] text-slate-900"
                            />
                            <div className="flex justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => setInlineEditingCourse(null)}
                                className="text-[11px] px-2 py-0.5 rounded text-slate-700 hover:bg-slate-200"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={saveInlineCourse}
                                className="text-[11px] px-2.5 py-0.5 rounded bg-[#005035] text-white font-semibold"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={course.id}
                          tabIndex={0}
                          aria-label={`${course.code}: ${course.title}, ${course.credits} credits${
                            course.completed ? ', completed' : ''
                          }${course.prereq ? `. ${course.prereq}` : ''}`}
                          draggable
                          onDragStart={(e) => handleDragStart(e, sem.id, idx)}
                          onDragOver={handleDragOver}
                          onDrop={(e) => {
                            e.stopPropagation();
                            handleDrop(e, sem.id, idx);
                          }}
                          onDoubleClick={() => {
                            if (canDoubleClickEdit) {
                              setInlineEditingCourse({
                                semId: sem.id,
                                id: course.id,
                                code: course.code,
                                title: course.title,
                                credits: course.credits,
                              });
                            }
                          }}
                          className={`group relative rounded-lg border px-2.5 py-1.5 transition-all cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-[#005035] ${
                            !matchesSearch ? 'opacity-35' : 'opacity-100'
                          } ${
                            course.completed
                              ? 'bg-emerald-50/80 border-emerald-300'
                              : missingReqs
                              ? 'bg-amber-50 border-amber-400'
                              : course.isElectiveSlot
                              ? 'bg-indigo-50/50 border-indigo-200 hover:border-indigo-400'
                              : 'bg-white border-slate-200 hover:border-[#005035]/60'
                          }`}
                        >
                          {/* HOVER & FOCUS POPUP WITH FULL NAME & GRAY PREREQ/RESTRICTION BOX */}
                          <div
                            role="tooltip"
                            className="no-print pointer-events-none opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-150 absolute left-3 right-3 bottom-full mb-1.5 z-40 bg-white border border-slate-300 shadow-xl rounded-xl p-2.5 text-left"
                          >
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span className="text-[11px] font-extrabold text-[#005035]">
                                {course.code}
                              </span>
                              <span className="text-[10px] font-semibold text-slate-700">
                                {course.credits} Credits
                              </span>
                            </div>
                            <div className="text-xs font-bold text-slate-900 leading-snug">
                              {course.title}
                            </div>
                            {(course.prereq ||
                              (course.coreqCodes && course.coreqCodes.length > 0)) && (
                              <div className="mt-1.5 bg-slate-100 border border-slate-300 rounded-md px-2 py-1 text-[10px] text-slate-700 leading-tight">
                                {course.prereq
                                  ? course.prereq
                                  : `Corequisite(s): ${course.coreqCodes.join(', ')}`}
                              </div>
                            )}
                            {canDoubleClickEdit && (
                              <div className="mt-1 text-[10px] text-[#005035] font-semibold">
                                Double-click or use Edit button to customize course
                              </div>
                            )}
                          </div>

                          <div className="flex items-start gap-1.5">
                            <GripVertical
                              className="no-print w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0 group-hover:text-slate-600"
                              aria-hidden="true"
                            />
                            <button
                              type="button"
                              onClick={() => toggleCourseComplete(sem.id, course.id)}
                              aria-pressed={course.completed}
                              aria-label={`Mark ${course.code} as ${
                                course.completed ? 'incomplete' : 'completed'
                              }`}
                              className="mt-0.5 shrink-0 text-[#005035] hover:scale-110 transition focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
                              title="Mark course as completed"
                            >
                              {course.completed ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                              ) : (
                                <Circle className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                              )}
                            </button>

                            <div className="flex-1 min-w-0 text-left">
                              {/* Line 1: Code + Title inline with Credits & Actions */}
                              <div className="flex items-baseline justify-between gap-1.5">
                                <div className="text-xs leading-tight truncate">
                                  <span
                                    className={`font-extrabold tracking-wide mr-1.5 ${
                                      course.completed
                                        ? 'line-through text-emerald-900'
                                        : course.isElectiveSlot
                                        ? 'text-indigo-800'
                                        : 'text-[#005035]'
                                    }`}
                                  >
                                    {course.code}
                                  </span>
                                  <span
                                    className={`font-medium ${
                                      course.completed
                                        ? 'line-through text-slate-600'
                                        : 'text-slate-900'
                                    }`}
                                  >
                                    {course.title}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded">
                                    {course.credits} cr
                                  </span>
                                  <div className="no-print flex items-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setEditingCourse({
                                          semId: sem.id,
                                          targetSemId: sem.id,
                                          targetIndex: idx,
                                          ...course,
                                        })
                                      }
                                      aria-label={`Edit or move ${course.code}`}
                                      className="text-slate-600 hover:text-[#005035] p-0.5 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
                                      title="Edit or move course"
                                    >
                                      <Edit2 className="w-3 h-3" aria-hidden="true" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => deleteCourse(sem.id, course.id)}
                                      aria-label={`Remove ${course.code} from ${sem.title}`}
                                      className="text-slate-600 hover:text-red-700 p-0.5 focus:outline-none focus:ring-2 focus:ring-red-600 rounded"
                                      title="Remove course"
                                    >
                                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Line 2 (Only when needed): Prereq text, Elective Picker, or General Elective Explorer Link */}
                              {(course.prereq ||
                                course.isElectiveSlot ||
                                showElectiveExplorerLink ||
                                missingReqs) && (
                                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] leading-tight">
                                  {course.isElectiveSlot && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setElectivePickerSlot({
                                          semId: sem.id,
                                          courseId: course.id,
                                          slotKey: course.isElectiveKey || course.isElectiveSlot,
                                        });
                                      }}
                                      className="no-print inline-flex items-center gap-0.5 font-semibold text-indigo-800 hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-600 rounded"
                                    >
                                      <Sparkles className="w-2.5 h-2.5" aria-hidden="true" /> Pick Approved Course
                                    </button>
                                  )}

                                  {showElectiveExplorerLink && (
                                    <a
                                      href={GENERAL_ELECTIVE_EXPLORER_URL}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      aria-label="Open General Elective Explorer (opens in new tab)"
                                      className="no-print inline-flex items-center gap-0.5 font-semibold text-[#005035] hover:underline focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
                                    >
                                      General Elective Explorer
                                      <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                                    </a>
                                  )}

                                  {course.prereq && (
                                    <span className="text-slate-600 truncate">{course.prereq}</span>
                                  )}

                                  {missingReqs && (
                                    <span className="inline-flex items-center gap-0.5 font-semibold text-amber-900 bg-amber-100 border border-amber-300 px-1.5 rounded">
                                      <AlertTriangle className="w-2.5 h-2.5 text-amber-700" aria-hidden="true" />
                                      Missing req: {missingReqs.join(', ')}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {sem.courses.length === 0 && (
                      <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center text-xs text-slate-600">
                        Drag courses here or click "+ Course"
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* RECOMMENDED SUMMER ACTIVITIES SECTION */}
        <section
          aria-label="Recommended Summer Activities"
          className="print-break-inside-avoid mt-8 bg-white rounded-2xl border border-slate-300 shadow-sm print:shadow-none overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#005035] to-[#006b47] text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-left">
              <Sun className="w-5 h-5 text-[#E6D9A8]" aria-hidden="true" />
              <div>
                <h2 className="font-bold text-base text-white">Recommended Summer Activities</h2>
                <p className="text-xs text-emerald-50">
                  Track internships, research, coding projects, and networking between academic
                  years
                </p>
              </div>
            </div>
            <span className="text-xs font-bold bg-[#A49665] text-[#005035] px-3 py-1 rounded-full">
              {
                [
                  ...currentPlan.summerActivities.map((_, i) => `${selectedMajor}-summer-${i}`),
                  ...(customActivities[`${selectedMajor}-summer`] || []).map(
                    (_, i) => `${selectedMajor}-summer-custom-${i}`
                  ),
                ].filter((k) => completedActivities[k]).length
              }{' '}
              /{' '}
              {currentPlan.summerActivities.length +
                (customActivities[`${selectedMajor}-summer`] || []).length}{' '}
              Completed
            </span>
          </div>

          <div className="p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 gap-3">
              {[
                ...currentPlan.summerActivities.map((act, idx) => {
                  const normalized =
                    typeof act === 'string'
                      ? { text: act, url: null, linkLabel: null }
                      : act;
                  return {
                    ...normalized,
                    key: `${selectedMajor}-summer-${idx}`,
                    isCustom: false,
                  };
                }),
                ...(customActivities[`${selectedMajor}-summer`] || []).map((act, idx) => ({
                  text: act,
                  url: null,
                  linkLabel: null,
                  key: `${selectedMajor}-summer-custom-${idx}`,
                  isCustom: true,
                  customIdx: idx,
                })),
              ].map((item) => {
                const checked = !!completedActivities[item.key];
                return (
                  <div
                    key={item.key}
                    className={`flex items-center justify-between p-3 rounded-xl border transition text-left ${
                      checked
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 hover:border-[#005035]/50 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-left text-xs font-medium flex-1">
                      <button
                        type="button"
                        onClick={() => toggleActivity(item.key)}
                        aria-pressed={checked}
                        aria-label={`Mark summer activity "${item.text}" as ${
                          checked ? 'incomplete' : 'complete'
                        }`}
                        className="shrink-0 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
                        title="Toggle completion"
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-[#005035]" aria-hidden="true" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        )}
                      </button>
                      <span
                        onClick={() => toggleActivity(item.key)}
                        className={`cursor-pointer ${checked ? 'line-through text-slate-600' : ''}`}
                      >
                        {item.text}
                      </span>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.linkLabel || 'Resource'} (opens in new tab)`}
                          className="no-print inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#005035] underline decoration-[#73663B] shrink-0 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
                        >
                          {item.linkLabel || 'Link'}
                          <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() =>
                          removeCustomActivity(`${selectedMajor}-summer`, item.customIdx)
                        }
                        aria-label={`Remove summer goal: ${item.text}`}
                        className="no-print text-slate-600 hover:text-red-700 ml-2 focus:outline-none focus:ring-2 focus:ring-red-600 rounded"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="no-print mt-4 flex gap-2 max-w-md">
              <input
                type="text"
                aria-label="Add custom summer goal"
                placeholder="Add custom summer goal (e.g. AWS Cloud Practitioner cert)..."
                value={newCustomActivityText[`${selectedMajor}-summer`] || ''}
                onChange={(e) =>
                  setNewCustomActivityText((prev) => ({
                    ...prev,
                    [`${selectedMajor}-summer`]: e.target.value,
                  }))
                }
                onKeyDown={(e) => e.key === 'Enter' && addCustomActivity(`${selectedMajor}-summer`)}
                className="flex-1 text-xs bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-[#005035] text-slate-900"
              />
              <button
                type="button"
                onClick={() => addCustomActivity(`${selectedMajor}-summer`)}
                className="text-xs bg-[#005035] hover:bg-[#003d28] text-white font-semibold px-4 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-[#005035]"
              >
                + Add Goal
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ADD SEMESTER MODAL */}
      {showAddSemesterModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-semester-modal-title"
          className="no-print fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 id="add-semester-modal-title" className="text-lg font-bold text-slate-900">
                Add New Semester / Term
              </h3>
              <button
                type="button"
                onClick={() => setShowAddSemesterModal(false)}
                aria-label="Close modal"
                className="text-slate-500 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleConfirmAddSemester} className="space-y-4">
              <div>
                <label
                  htmlFor="new-semester-name"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Semester / Term Name
                </label>
                <input
                  id="new-semester-name"
                  type="text"
                  required
                  placeholder="e.g. Summer Term 1 or Semester Nine"
                  value={newSemesterForm.title}
                  onChange={(e) =>
                    setNewSemesterForm({ ...newSemesterForm, title: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="new-semester-position"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Insert Position
                </label>
                <select
                  id="new-semester-position"
                  value={newSemesterForm.insertAfterIdx}
                  onChange={(e) =>
                    setNewSemesterForm({
                      ...newSemesterForm,
                      insertAfterIdx: Number(e.target.value),
                    })
                  }
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                >
                  <option value={-1}>
                    At the very beginning (Before {currentPlan.semesters[0]?.title})
                  </option>
                  {currentPlan.semesters.map((s, idx) => (
                    <option key={s.id} value={idx}>
                      After {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <label
                htmlFor="include-summer-tasks"
                className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer"
              >
                <input
                  id="include-summer-tasks"
                  type="checkbox"
                  checked={newSemesterForm.includeSummerActivities}
                  onChange={(e) =>
                    setNewSemesterForm({
                      ...newSemesterForm,
                      includeSummerActivities: e.target.checked,
                    })
                  }
                  className="mt-0.5 accent-[#005035]"
                />
                <div className="text-xs text-slate-800">
                  <div className="font-bold text-slate-900">
                    Include quick summer career readiness tasks
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    Adds internship/research, GitHub portfolio project, and informational interview
                    checklists to this term.
                  </div>
                </div>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddSemesterModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-[#005035] text-white hover:bg-[#003d28] rounded-lg"
                >
                  Create Semester
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE SEMESTER & MOVE COURSES MODAL */}
      {deleteSemesterPrompt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-semester-modal-title"
          className="no-print fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-left">
            <div className="flex items-center justify-between mb-3">
              <h3 id="delete-semester-modal-title" className="text-lg font-bold text-slate-900">
                Delete {deleteSemesterPrompt.title}?
              </h3>
              <button
                type="button"
                onClick={() => setDeleteSemesterPrompt(null)}
                aria-label="Close modal"
                className="text-slate-500 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs text-slate-700 mb-4">
              This semester currently has{' '}
              <strong>{deleteSemesterPrompt.courses.length} course(s)</strong> (
              {deleteSemesterPrompt.courses.map((c) => c.code).join(', ')}). Where would you like to
              move them before removing this semester?
            </p>

            <div className="mb-5">
              <label
                htmlFor="move-courses-target"
                className="block text-xs font-bold uppercase text-slate-700 mb-1"
              >
                Move Courses To
              </label>
              <select
                id="move-courses-target"
                value={deleteSemesterPrompt.targetSemId}
                onChange={(e) =>
                  setDeleteSemesterPrompt({
                    ...deleteSemesterPrompt,
                    targetSemId: e.target.value,
                  })
                }
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
              >
                {currentPlan.semesters
                  .filter((s) => s.id !== deleteSemesterPrompt.semId)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
              </select>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-2">
              <button
                type="button"
                onClick={() => handleConfirmDeleteSemester(false)}
                className="px-3.5 py-2 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 hover:bg-red-100 rounded-lg"
              >
                Delete Semester & Courses
              </button>
              <button
                type="button"
                onClick={() => handleConfirmDeleteSemester(true)}
                className="px-4 py-2 text-xs font-semibold bg-[#005035] text-white hover:bg-[#003d28] rounded-lg"
              >
                Move Courses & Delete Semester
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD COURSE MODAL */}
      {showAddCourseModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-course-modal-title"
          className="no-print fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 id="add-course-modal-title" className="text-lg font-bold text-slate-900">
                Add Course to Plan
              </h3>
              <button
                type="button"
                onClick={() => setShowAddCourseModal(null)}
                aria-label="Close modal"
                className="text-slate-500 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleAddCourse} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label
                    htmlFor="add-course-code"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Course Code
                  </label>
                  <input
                    id="add-course-code"
                    type="text"
                    required
                    placeholder="e.g. ITAI 4153"
                    value={newCourse.code}
                    onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="add-course-credits"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Credits
                  </label>
                  <input
                    id="add-course-credits"
                    type="number"
                    min="1"
                    max="6"
                    value={newCourse.credits}
                    onChange={(e) => setNewCourse({ ...newCourse, credits: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="add-course-title"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Course Title
                </label>
                <input
                  id="add-course-title"
                  type="text"
                  required
                  placeholder="e.g. Intro to Machine Learning Operations"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="add-course-notes"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Notes / Prerequisites (Optional)
                </label>
                <input
                  id="add-course-notes"
                  type="text"
                  placeholder="e.g. Counts toward Minor or Cluster Elective"
                  value={newCourse.prereq}
                  onChange={(e) => setNewCourse({ ...newCourse, prereq: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCourseModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-[#005035] text-white hover:bg-[#003d28] rounded-lg"
                >
                  Add Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT EXISTING COURSE MODAL (WITH KEYBOARD-ACCESSIBLE SEMESTER/POSITION MOVE) */}
      {editingCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-course-modal-title"
          className="no-print fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 id="edit-course-modal-title" className="text-lg font-bold text-slate-900">
                Edit or Move Course
              </h3>
              <button
                type="button"
                onClick={() => setEditingCourse(null)}
                aria-label="Close modal"
                className="text-slate-500 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedCourse} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label
                    htmlFor="edit-course-code"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Course Code
                  </label>
                  <input
                    id="edit-course-code"
                    type="text"
                    required
                    value={editingCourse.code}
                    onChange={(e) =>
                      setEditingCourse({ ...editingCourse, code: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-course-credits"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Credits
                  </label>
                  <input
                    id="edit-course-credits"
                    type="number"
                    min="1"
                    max="6"
                    value={editingCourse.credits}
                    onChange={(e) =>
                      setEditingCourse({ ...editingCourse, credits: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-course-title"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Course Title
                </label>
                <input
                  id="edit-course-title"
                  type="text"
                  required
                  value={editingCourse.title}
                  onChange={(e) =>
                    setEditingCourse({ ...editingCourse, title: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="edit-course-semester"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Semester
                  </label>
                  <select
                    id="edit-course-semester"
                    value={editingCourse.targetSemId || editingCourse.semId}
                    onChange={(e) =>
                      setEditingCourse({
                        ...editingCourse,
                        targetSemId: e.target.value,
                        targetIndex: 0,
                      })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                  >
                    {currentPlan.semesters.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="edit-course-order"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Position in Semester
                  </label>
                  <select
                    id="edit-course-order"
                    value={editingCourse.targetIndex ?? 0}
                    onChange={(e) =>
                      setEditingCourse({
                        ...editingCourse,
                        targetIndex: Number(e.target.value),
                      })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                  >
                    {Array.from({
                      length:
                        (
                          currentPlan.semesters.find(
                            (s) => s.id === (editingCourse.targetSemId || editingCourse.semId)
                          )?.courses.length || 0
                        ) + 1,
                    }).map((_, posIdx) => (
                      <option key={posIdx} value={posIdx}>
                        Position {posIdx + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-course-notes"
                  className="block text-xs font-bold uppercase text-slate-700 mb-1"
                >
                  Notes / Prerequisites
                </label>
                <input
                  id="edit-course-notes"
                  type="text"
                  value={editingCourse.prereq || ''}
                  onChange={(e) =>
                    setEditingCourse({ ...editingCourse, prereq: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#005035] outline-none text-slate-900"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingCourse(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-[#005035] text-white hover:bg-[#003d28] rounded-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RECOMMENDED ELECTIVE PICKER MODAL */}
      {electivePickerSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="elective-picker-modal-title"
          className="no-print fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[85vh] flex flex-col text-left">
            <div className="flex items-center justify-between mb-2">
              <h3 id="elective-picker-modal-title" className="text-lg font-bold text-slate-900">
                Select Approved Elective
              </h3>
              <button
                type="button"
                onClick={() => setElectivePickerSlot(null)}
                aria-label="Close modal"
                className="text-slate-500 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#005035] rounded"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              Select any recommended course below to place it into your semester plan.
            </p>

            <div className="space-y-2 overflow-y-auto pr-1">
            {(ELECTIVE_RECOMMENDATIONS[electivePickerSlot.electiveKey || electivePickerSlot.slotKey] || []).map((rec) => (
                <button
                  key={rec.code}
                  type="button"
                  onClick={() => handleSelectRecommendedElective(rec)}
                  className="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-[#005035] hover:bg-emerald-50/50 transition flex items-start justify-between gap-3 focus:outline-none focus:ring-2 focus:ring-[#005035]"
                >
                  <div>
                    <div className="text-xs font-extrabold text-[#005035]">{rec.code}</div>
                    <div className="text-sm font-semibold text-slate-900">{rec.title}</div>
                    {rec.prereq && (
                      <div className="text-[11px] text-slate-600 mt-0.5">{rec.prereq}</div>
                    )}
                  </div>
                  <span className="text-xs font-bold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md shrink-0">
                    {rec.credits} cr
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
