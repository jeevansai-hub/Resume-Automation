import api from './api';

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  job_type: string;
  description: string;
  requirements: string;
  responsibilities: string;
  salary_range?: string;
  contact_email?: string;
  application_url?: string;
  is_active: boolean;
  creator_id: number;
  created_at: string;
  updated_at: string;
}

export interface JobCreate {
  title: string;
  company: string;
  location: string;
  job_type: string;
  description: string;
  requirements: string;
  responsibilities: string;
  salary_range?: string;
  contact_email?: string;
  application_url?: string;
  is_active?: boolean;
}

export interface JobUpdate {
  title?: string;
  company?: string;
  location?: string;
  job_type?: string;
  description?: string;
  requirements?: string;
  responsibilities?: string;
  salary_range?: string;
  contact_email?: string;
  application_url?: string;
  is_active?: boolean;
}

export interface JobListResponse {
  jobs: Job[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

const jobService = {
  createJob: async (jobData: JobCreate): Promise<Job> => {
    const response = await api.post<Job>('/jobs/', jobData);
    return response.data;
  },
  
  getJobs: async (): Promise<Job[]> => {
    const response = await api.get<Job[]>('/jobs/');
    return response.data;
  },
  
  getJob: async (id: number): Promise<Job> => {
    const response = await api.get<Job>(`/jobs/${id}`);
    return response.data;
  },
  
  updateJob: async (id: number, jobData: JobUpdate): Promise<Job> => {
    const response = await api.put<Job>(`/jobs/${id}`, jobData);
    return response.data;
  },
  
  deleteJob: async (id: number): Promise<void> => {
    await api.delete(`/jobs/${id}`);
  },
};

export default jobService;