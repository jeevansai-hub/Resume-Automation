import api from './api';

export interface Evaluation {
  id: number;
  resume_id: number;
  job_id: number;
  match_score: number;
  skills_score?: number;
  experience_score?: number;
  education_score?: number;
  analysis: string;
  strengths?: string;
  gaps?: string;
  recommendations?: string;
  raw_analysis_data?: string;
  created_at: string;
  updated_at: string;
}

export interface QuickCheckResult {
  match_score: number;
  skills_score: number;
  experience_score: number;
  education_score: number;
  analysis: string;
  strengths: string;
  gaps: string;
  recommendations: string;
  raw_analysis_data: string;
}

const evaluationService = {
  createEvaluation: async (resumeId: number, jobId: number): Promise<Evaluation> => {
    const response = await api.post<Evaluation>('/evaluations/', null, {
      params: {
        resume_id: resumeId,
        job_id: jobId,
      },
    });
    return response.data;
  },
  
  getEvaluations: async (): Promise<Evaluation[]> => {
    const response = await api.get<Evaluation[]>('/evaluations/');
    return response.data;
  },

  getEvaluation: async (id: number): Promise<Evaluation> => {
    const response = await api.get<Evaluation>(`/evaluations/${id}`);
    return response.data;
  },
  
  getEvaluationsByResume: async (resumeId: number): Promise<Evaluation[]> => {
    const response = await api.get<Evaluation[]>(`/evaluations/resume/${resumeId}`);
    return response.data;
  },
  
  getEvaluationsByJob: async (jobId: number): Promise<Evaluation[]> => {
    const response = await api.get<Evaluation[]>(`/evaluations/job/${jobId}`);
    return response.data;
  },
  
  deleteEvaluation: async (id: number): Promise<void> => {
    await api.delete(`/evaluations/${id}`);
  },
  
  quickCheck: async (resumeFile: File, jobDescription: string): Promise<QuickCheckResult> => {
    const formData = new FormData();
    formData.append('resume_file', resumeFile);
    formData.append('job_description', jobDescription);
    
    const response = await api.post<QuickCheckResult>('/evaluations/quick-check/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },
};

export default evaluationService;