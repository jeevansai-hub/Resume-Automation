import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  CircularProgress,
  Alert,
  Card,
  CardContent,
  useTheme,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import { 
  Description as ResumeIcon,
  Work as JobIcon,
  Assessment as EvaluationIcon,
  CheckCircle as SuccessIcon,
  Info as TipIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import resumeService, { Resume } from '../services/resumeService';
import jobService, { Job } from '../services/jobService';
import evaluationService from '../services/evaluationService';

const NewEvaluation: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<number | null>(null);
  const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [evaluationId, setEvaluationId] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setFetchingData(true);
        setError(null);
        
        // Fetch resumes and jobs in parallel
        const [resumesData, jobsData] = await Promise.all([
          resumeService.getResumes(),
          jobService.getJobs()
        ]);
        
        setResumes(resumesData);
        setJobs(jobsData);
        
        // Check for query parameters
        const params = new URLSearchParams(location.search);
        const resumeId = params.get('resumeId');
        const jobId = params.get('jobId');
        
        if (resumeId) {
          setSelectedResumeId(parseInt(resumeId));
        }
        
        if (jobId) {
          setSelectedJobId(parseInt(jobId));
        }
      } catch (err: any) {
        setError('Failed to load data. Please try again.');
        console.error(err);
      } finally {
        setFetchingData(false);
      }
    };

    fetchData();
  }, [location.search]);

  const handleResumeChange = (event: SelectChangeEvent<number>) => {
    setSelectedResumeId(event.target.value as number);
  };

  const handleJobChange = (event: SelectChangeEvent<number>) => {
    setSelectedJobId(event.target.value as number);
  };

  const handleCreateEvaluation = async () => {
    if (!selectedResumeId || !selectedJobId) {
      setError('Please select both a resume and a job description');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await evaluationService.createEvaluation(selectedResumeId, selectedJobId);
      setSuccess(true);
      setEvaluationId(response.id);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create evaluation. Please try again.');
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handleViewResults = () => {
    if (evaluationId) {
      navigate(`/evaluations/${evaluationId}`);
    }
  };

  const handleViewAllEvaluations = () => {
    navigate('/evaluations');
  };

  const getSelectedResume = () => {
    return resumes.find(resume => resume.id === selectedResumeId);
  };

  const getSelectedJob = () => {
    return jobs.find(job => job.id === selectedJobId);
  };

  if (fetchingData) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Create New Evaluation
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, mb: 3 }}>
            {success ? (
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <SuccessIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Evaluation Created Successfully!
                </Typography>
                <Typography variant="body1" paragraph>
                  Your resume evaluation has been created and is being processed.
                </Typography>
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <Button 
                    variant="outlined" 
                    onClick={handleViewAllEvaluations}
                  >
                    View All Evaluations
                  </Button>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={handleViewResults}
                  >
                    View Results
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Select Resume and Job
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Choose a resume and job description to evaluate how well they match.
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <FormControl fullWidth error={!selectedResumeId && error !== null}>
                      <InputLabel id="resume-select-label">Select Resume</InputLabel>
                      <Select
                        labelId="resume-select-label"
                        value={selectedResumeId || ''}
                        label="Select Resume"
                        onChange={handleResumeChange}
                        startAdornment={<ResumeIcon sx={{ mr: 1, ml: -0.5 }} />}
                      >
                        {resumes.length > 0 ? (
                          resumes.map((resume) => (
                            <MenuItem key={resume.id} value={resume.id}>
                              {resume.original_filename}
                            </MenuItem>
                          ))
                        ) : (
                          <MenuItem disabled value="">
                            No resumes available
                          </MenuItem>
                        )}
                      </Select>
                    </FormControl>
                    
                    {resumes.length === 0 && (
                      <Box sx={{ mt: 1 }}>
                        <Button 
                          variant="text" 
                          color="primary" 
                          onClick={() => navigate('/resumes/upload')}
                          size="small"
                        >
                          Upload a Resume
                        </Button>
                      </Box>
                    )}
                  </Grid>
                  
                  <Grid item xs={12}>
                    <FormControl fullWidth error={!selectedJobId && error !== null}>
                      <InputLabel id="job-select-label">Select Job</InputLabel>
                      <Select
                        labelId="job-select-label"
                        value={selectedJobId || ''}
                        label="Select Job"
                        onChange={handleJobChange}
                        startAdornment={<JobIcon sx={{ mr: 1, ml: -0.5 }} />}
                      >
                        {jobs.length > 0 ? (
                          jobs.map((job) => (
                            <MenuItem key={job.id} value={job.id}>
                              {job.title} - {job.company}
                            </MenuItem>
                          ))
                        ) : (
                          <MenuItem disabled value="">
                            No jobs available
                          </MenuItem>
                        )}
                      </Select>
                    </FormControl>
                    
                    {jobs.length === 0 && (
                      <Box sx={{ mt: 1 }}>
                        <Button 
                          variant="text" 
                          color="primary" 
                          onClick={() => navigate('/jobs/upload')}
                          size="small"
                        >
                          Add a Job
                        </Button>
                      </Box>
                    )}
                  </Grid>
                </Grid>
                
                {selectedResumeId && selectedJobId && (
                  <Box sx={{ mt: 3, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Selected Items:
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <ResumeIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
                          <Typography variant="body2">
                            Resume: {getSelectedResume()?.original_filename}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <JobIcon sx={{ mr: 1, color: theme.palette.secondary.main }} />
                          <Typography variant="body2">
                            Job: {getSelectedJob()?.title}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                )}
                
                {error && (
                  <Alert severity="error" sx={{ mt: 3, mb: 2 }}>
                    {error}
                  </Alert>
                )}
                
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleCreateEvaluation}
                  disabled={loading || !selectedResumeId || !selectedJobId}
                  fullWidth
                  sx={{ mt: 3 }}
                  startIcon={<EvaluationIcon />}
                >
                  {loading ? <CircularProgress size={24} /> : 'Create Evaluation'}
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%', backgroundColor: theme.palette.info.light, color: 'white' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Evaluation Tips
              </Typography>
              <Divider sx={{ mb: 2, borderColor: 'rgba(255, 255, 255, 0.2)' }} />
              <List>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Choose the most recent version of your resume" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Select a job that closely matches your career goals" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Evaluations analyze skills, experience, and education matches" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Use the recommendations to improve your resume" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Try multiple jobs to find the best match for your profile" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default NewEvaluation;