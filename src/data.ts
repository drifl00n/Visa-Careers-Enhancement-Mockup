import { Job } from './types';

export const INITIAL_JOBS: Job[] = [
  {
    id: '1',
    title: 'Software Engineer',
    location: 'San Francisco, CA',
    country: 'United States',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted Today',
    refCode: 'REF085078W',
    department: 'Software Engineering & Technology',
    description: 'Build robust scalable payment architectures and security systems supporting millions of transactions per day. Work with React, TypeScript, Go, and cloud platforms.'
  },
  {
    id: '2',
    title: 'Product Manager',
    location: 'London, UK',
    country: 'United Kingdom',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted Today',
    refCode: 'REF083316W',
    department: 'Product Management',
    description: 'Drive the product roadmap for cross-border money transfer APIs. Collaborate with engineering, design, and legal to build secure, frictionless global solutions.'
  },
  {
    id: '3',
    title: 'Data Analyst',
    location: 'Singapore',
    country: 'Singapore',
    timeType: 'Full-time',
    workplaceType: 'On-site',
    posted: 'Posted 1 Day Ago',
    refCode: 'REF084703W',
    department: 'Finance & Treasury',
    description: 'Conduct predictive modeling on merchant settlement records, build analytics dashboards, and assist high-growth markets in fraud risk reduction.'
  },
  {
    id: '4',
    title: 'UX Designer',
    location: 'Bangalore, India',
    country: 'India',
    timeType: 'Full-time',
    workplaceType: 'Remote',
    posted: 'Posted 2 Days Ago',
    refCode: 'REF080359W',
    department: 'Design & User Experience',
    description: 'Create elegant merchant terminal dashboards and mobile checkout SDK experiences used globally. Advocate for inclusive typography and user accessibility.'
  },
  {
    id: '5',
    title: 'Financial Analyst',
    location: 'Paris, France',
    country: 'France',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted Today',
    refCode: 'REF089210X',
    department: 'Finance & Treasury',
    description: 'Synthesize treasury flow statistics across Southern Europe. Assist in capital structures modeling and quarterly presentation reports for European leaders.'
  },
  {
    id: '6',
    title: 'Marketing Manager',
    location: 'São Paulo, Brazil',
    country: 'Brazil',
    timeType: 'Full-time',
    workplaceType: 'On-site',
    posted: 'Posted 3 Days Ago',
    refCode: 'REF087742Y',
    department: 'Marketing & Communications',
    description: 'Execute strategic advertising campaigns targeting small-and-medium enterprise card adoption. Analyze localized consumer spending behavior insights.'
  },
  {
    id: '7',
    title: 'Cybersecurity Lead',
    location: 'Austin, TX',
    country: 'United States',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted Today',
    refCode: 'REF081123Z',
    department: 'Software Engineering & Technology',
    description: 'Lead vulnerability scanning, code signing, and security posture auditing for core network authorizations. Coordinate threat detection responses.'
  },
  {
    id: '8',
    title: 'HR Specialist',
    location: 'Sydney, Australia',
    country: 'Australia',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted 4 Days Ago',
    refCode: 'REF084455A',
    department: 'Legal, Risk & Compliance',
    description: 'Manage onboarding, talent acquisition, and employee advocacy for South Pacific offices. Drive regional diversity, equity, and inclusion strategies.'
  },
  {
    id: '9',
    title: 'Solutions Architect',
    location: 'Berlin, Germany',
    country: 'Germany',
    timeType: 'Full-time',
    workplaceType: 'Remote',
    posted: 'Posted Today',
    refCode: 'REF082233B',
    department: 'Software Engineering & Technology',
    description: 'Architect customized banking integration systems for merchant acquiring partners. Bridge core APIs with customized enterprise cloud structures.'
  },
  {
    id: '10',
    title: 'Senior Frontend Developer',
    location: 'Amsterdam, Netherlands',
    country: 'Netherlands',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted 3 Days Ago',
    refCode: 'REF082491C',
    department: 'Software Engineering & Technology',
    description: 'Refine high-fidelity web dashboards with highly interactive charts using D3 and React. Maintain modular design libraries matching global standards.'
  },
  {
    id: '11',
    title: 'Compliance Counsel',
    location: 'Toronto, Canada',
    country: 'Canada',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted 5 Days Ago',
    refCode: 'REF081190D',
    department: 'Legal, Risk & Compliance',
    description: 'Advise executive leadership on payment services regulatory compliance in Canada and Europe. Structure anti-money laundering risk safeguards.'
  },
  {
    id: '12',
    title: 'Intern - Software Engineer',
    location: 'Austin, TX',
    country: 'United States',
    timeType: 'Internship',
    workplaceType: 'Hybrid',
    posted: 'Posted Today',
    refCode: 'REF081299E',
    department: 'Software Engineering & Technology',
    description: 'Join an agile payment platform squad. Develop testing suites, refactor state machinery, and present a capstone project to engineering leads.'
  },
  {
    id: '13',
    title: 'Contract UI Designer',
    location: 'London, UK',
    country: 'United Kingdom',
    timeType: 'Contract',
    workplaceType: 'Remote',
    posted: 'Posted 6 Days Ago',
    refCode: 'REF083299F',
    department: 'Design & User Experience',
    description: 'Design and prototype next-generation layout constructs for mobile checkout wizards. Ensure responsive layouts match modern geometric token sets.'
  },
  {
    id: '14',
    title: 'Treasury Analyst',
    location: 'Singapore',
    country: 'Singapore',
    timeType: 'Full-time',
    workplaceType: 'Hybrid',
    posted: 'Posted Today',
    refCode: 'REF084592G',
    department: 'Finance & Treasury',
    description: 'Optimize daily settlement liquidity flows across APAC clearing corridors. Liaise with institutional banks to track exchange rates and reserve assets.'
  },
  {
    id: '15',
    title: 'Lead System Integrator',
    location: 'Sydney, Australia',
    country: 'Australia',
    timeType: 'Full-time',
    workplaceType: 'On-site',
    posted: 'Posted 2 Days Ago',
    refCode: 'REF084223H',
    department: 'Software Engineering & Technology',
    description: 'Provide technical leadership on high-availability cloud networking. Design gateway protocols enabling zero-downtime ledger synchronizations.'
  }
];

export const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Singapore',
  'India',
  'France',
  'Brazil',
  'Australia',
  'Germany',
  'Netherlands',
  'Canada'
];

export const TIME_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];

export const WORKPLACE_TYPES = ['On-site', 'Hybrid', 'Remote'];

export const DEPARTMENTS = [
  'Software Engineering & Technology',
  'Product Management',
  'Sales & Business Development',
  'Marketing & Communications',
  'Finance & Treasury',
  'Design & User Experience',
  'Legal, Risk & Compliance'
];
