import api from './api';

export interface Resume {
  id: number;
  filename: string;
  original_filename: string;
  file_path: string;
  file_type: string;
  content?: string;
  status: string;
  user_id: number;
  created_at: string;
  updated_at: string;
}

const resumeService = {
  uploadResume: async (file: File): Promise<Resume> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post<Resume>('/resumes/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },
  
  getResumes: async (): Promise<Resume[]> => {
    const response = await api.get<Resume[]>('/resumes/');
    return response.data;
  },
  
  getResume: async (id: number): Promise<Resume> => {
    const response = await api.get<Resume>(`/resumes/${id}`);
    return response.data;
  },
  
  deleteResume: async (id: number): Promise<void> => {
    await api.delete(`/resumes/${id}`);
  },
};

export default resumeService;