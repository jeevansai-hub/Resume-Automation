import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Grid, 
  CircularProgress,
  Card,
  CardContent,
  Divider,
  Chip,
  Button,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme
} from '@mui/material';
import { 
  CheckCircle as StrengthIcon,
  Cancel as GapIcon,
  Lightbulb as RecommendationIcon,
  Description as ResumeIcon,
  Work as JobIcon
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import evaluationService, { Evaluation } from '../services/evaluationService';
import resumeService, { Resume } from '../services/resumeService';
import jobService, { Job } from '../services/jobService';

const EvaluationResult: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const theme = useTheme();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [resume, setResume] = useState<Resume | null>(null);
  const [job, setJob] = useState<Job | null>(null);

  useEffect(() => {
    const fetchEvaluationData = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // Fetch evaluation data
        const evaluationData = await evaluationService.getEvaluation(parseInt(id));
        setEvaluation(evaluationData);
        
        // Fetch related resume
        const resumeData = await resumeService.getResume(evaluationData.resume_id);
        setResume(resumeData);
        
        // Fetch related job
        const jobData = await jobService.getJob(evaluationData.job_id);
        setJob(jobData);
      } catch (err: any) {
        setError(err.response?.data?.detail || 'Failed to load evaluation data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluationData();
  }, [id]);

  const ScoreCircle = ({ score, label, color }: { score: number; label: string; color: string }) => (
    <Box sx={{ textAlign: 'center' }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress
          variant="determinate"
          value={score}
          size={80}
          thickness={4}
          sx={{ color }}
        />
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="h6" component="div" color="text.primary">
            {`${score}%`}
          </Typography>
        </Box>
      </Box>
      <Typography variant="body1" sx={{ mt: 1 }}>
        {label}
      </Typography>
    </Box>
  );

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

  if (!evaluation || !resume || !job) {
    return (
      <Alert severity="warning" sx={{ mt: 2 }}>
        Evaluation data not found.
      </Alert>
    );
  }

  // Parse strengths, gaps, and recommendations from evaluation
  const strengths = evaluation.strengths?.split('\n').filter(item => item.trim()) || [];
  const gaps = evaluation.gaps?.split('\n').filter(item => item.trim()) || [];
  const recommendations = evaluation.recommendations?.split('\n').filter(item => item.trim()) || [];

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Evaluation Results
      </Typography>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <ResumeIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
              <Typography variant="h6">
                Resume: {resume.original_filename}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Uploaded: {new Date(resume.created_at).toLocaleDateString()}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <JobIcon sx={{ mr: 1, color: theme.palette.secondary.main }} />
              <Typography variant="h6">
                Job: {job.title}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              {job.company} - {job.location}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      <Typography variant="h5" gutterBottom>
        Match Scores
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Grid container spacing={3} justifyContent="center">
            <Grid item xs={6} sm={3}>
              <ScoreCircle 
                score={evaluation.match_score} 
                label="Overall Match" 
                color={theme.palette.primary.main} 
              />
            </Grid>
            {evaluation.skills_score !== undefined && (
              <Grid item xs={6} sm={3}>
                <ScoreCircle 
                  score={evaluation.skills_score} 
                  label="Skills" 
                  color={theme.palette.secondary.main} 
                />
              </Grid>
            )}
            {evaluation.experience_score !== undefined && (
              <Grid item xs={6} sm={3}>
                <ScoreCircle 
                  score={evaluation.experience_score} 
                  label="Experience" 
                  color={theme.palette.warning.main} 
                />
              </Grid>
            )}
            {evaluation.education_score !== undefined && (
              <Grid item xs={6} sm={3}>
                <ScoreCircle 
                  score={evaluation.education_score} 
                  label="Education" 
                  color={theme.palette.info.main} 
                />
              </Grid>
            )}