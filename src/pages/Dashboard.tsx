import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  CardActions,
  Button, 
  Divider, 
  CircularProgress,
  Alert,
  useTheme,
  Paper
} from '@mui/material';
import { 
  Description as ResumeIcon, 
  Work as JobIcon, 
  Assessment as EvaluationIcon,
  Add as AddIcon,
  Upload as UploadIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import resumeService, { Resume } from '../services/resumeService';
import jobService, { Job } from '../services/jobService';
import evaluationService, { Evaluation } from '../services/evaluationService';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const theme = useTheme();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch user's resumes
        const resumesData = await resumeService.getResumes();
        setResumes(resumesData);
        
        // Fetch jobs
        const jobsData = await jobService.getJobs();
        setJobs(jobsData);
        
        // Fetch recent evaluations
        const evaluationsData = await evaluationService.getEvaluations();
        setEvaluations(evaluationsData);
      } catch (err: any) {
        setError(err.response?.data?.detail || 'Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Dashboard
        </Typography>
        <Button 
          variant="contained" 
          color="secondary" 
          startIcon={<UploadIcon />}
          component={RouterLink}
          to="/upload"
        >
          Upload Resume
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 4, backgroundColor: theme.palette.primary.light, color: 'white' }}>
        <Typography variant="h5" gutterBottom>
          Welcome, {user?.full_name || 'User'}!
        </Typography>
        <Typography variant="body1">
          Optimize your job search by uploading your resume and comparing it against job descriptions.
          Get instant feedback on how well your resume matches specific job requirements.
        </Typography>
      </Paper>

      <Grid container spacing={4}>
        {/* Resumes Section */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ResumeIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
                <Typography variant="h6">Your Resumes</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              {resumes.length > 0 ? (
                <Box>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    You have {resumes.length} resume{resumes.length !== 1 ? 's' : ''} uploaded.
                  </Typography>
                  {resumes.slice(0, 3).map((resume) => (
                    <Box key={resume.id} sx={{ mb: 1 }}>
                      <Typography variant="body2" noWrap>
                        {resume.original_filename}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Uploaded: {new Date(resume.created_at).toLocaleDateString()}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  You haven't uploaded any resumes yet.
                </Typography>
              )}
            </CardContent>
            <CardActions>
              <Button 
                size="small" 
                component={RouterLink} 
                to="/resumes"
                sx={{ ml: 'auto' }}
              >
                View All
              </Button>
              <Button 
                size="small" 
                color="primary" 
                startIcon={<AddIcon />}
                component={RouterLink}
                to="/upload"
              >
                Add New
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Jobs Section */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <JobIcon sx={{ mr: 1, color: theme.palette.secondary.main }} />
                <Typography variant="h6">Job Listings</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              {jobs.length > 0 ? (
                <Box>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {jobs.length} job{jobs.length !== 1 ? 's' : ''} available for evaluation.
                  </Typography>
                  {jobs.slice(0, 3).map((job) => (
                    <Box key={job.id} sx={{ mb: 1 }}>
                      <Typography variant="body2" noWrap>
                        {job.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {job.company} - {job.location}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No job listings available.
                </Typography>
              )}
            </CardContent>
            <CardActions>
              <Button 
                size="small" 
                component={RouterLink} 
                to="/jobs"
                sx={{ ml: 'auto' }}
              >
                View All
              </Button>
              <Button 
                size="small" 
                color="primary" 
                startIcon={<AddIcon />}
                component={RouterLink}
                to="/jobs/new"
              >
                Add New
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Evaluations Section */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <EvaluationIcon sx={{ mr: 1, color: theme.palette.warning.main }} />
                <Typography variant="h6">Recent Evaluations</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              {evaluations.length > 0 ? (
                <Box>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    You have {evaluations.length} evaluation{evaluations.length !== 1 ? 's' : ''}.
                  </Typography>
                  {evaluations.slice(0, 3).map((evaluation) => (
                    <Box key={evaluation.id} sx={{ mb: 1 }}>
                      <Typography variant="body2">
                        Match Score: {evaluation.match_score}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Created: {new Date(evaluation.created_at).toLocaleDateString()}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  You haven't created any evaluations yet.
                </Typography>
              )}
            </CardContent>
            <CardActions>
              <Button 
                size="small" 
                component={RouterLink} 
                to="/evaluations"
                sx={{ ml: 'auto' }}
              >
                View All
              </Button>
              <Button 
                size="small" 
                color="primary" 
                startIcon={<AddIcon />}
                component={RouterLink}
                to="/evaluations/new"
              >
                New Evaluation
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Quick Resume Check
        </Typography>
        <Paper sx={{ p: 3, backgroundColor: theme.palette.secondary.light }}>
          <Typography variant="body1" paragraph>
            Want to quickly check how your resume matches a specific job description?
          </Typography>
          <Button 
            variant="contained" 
            color="primary" 
            component={RouterLink}
            to="/quick-check"
          >
            Try Quick Check
          </Button>
        </Paper>
      </Box>
    </Box>
  );
};

export default Dashboard;