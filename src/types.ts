export type ViewType = 'jobs' | 'why-work' | 'submit-interest' | 'eeo' | 'recruiting' | 'profile';

export interface Job {
  id: string;
  title: string;
  location: string;
  country: string;
  timeType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  workplaceType: 'On-site' | 'Hybrid' | 'Remote';
  posted: string;
  refCode: string;
  department: string;
  description: string;
}

export interface SearchState {
  keyword: string;
  location: string[];
  timeType: string[];
  workplaceType: string[];
}
