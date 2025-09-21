import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  CircularProgress,
  Alert,
  TextField,
  Card,
  CardContent,
  useTheme,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent
} from '@mui/material';
import { 
  Work as JobIcon,
  CheckCircle as SuccessIcon,
  Info as TipIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import jobService, { JobCreate } from '../services/jobService';

const JobUpload: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  
  const [jobData, setJobData] = useState<JobCreate>({
    title: '',
    company: '',
    location: '',
    job_type: 'full_time',
    description: '',
    requirements: '',
    responsibilities: '',
    salary_range: '',
    contact_email: '',
    application_url: '',
    is_active: true
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [jobId, setJobId] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setJobData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    setJobData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    // Basic validation
    if (!jobData.title || !jobData.company || !jobData.description || !jobData.requirements || !jobData.responsibilities) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await jobService.createJob(jobData);
      setSuccess(true);
      setJobId(response.id);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create job. Please try again.');
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handleViewJobs = () => {
    navigate('/jobs');
  };

  const handleCreateEvaluation = () => {
    if (jobId) {
      navigate(`/evaluations/new?jobId=${jobId}`);
    }
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Add Job Description
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, mb: 3 }}>
            {success ? (
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <SuccessIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Job Added Successfully!
                </Typography>
                <Typography variant="body1" paragraph>
                  Your job description has been added and is ready for resume evaluations.
                </Typography>
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <Button 
                    variant="outlined" 
                    onClick={handleViewJobs}
                  >
                    View All Jobs
                  </Button>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={handleCreateEvaluation}
                  >
                    Create Evaluation
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Job Details
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Enter the job details to add a new job description for resume evaluation.
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      name="title"
                      label="Job Title"
                      value={jobData.title}
                      onChange={handleInputChange}
                      fullWidth
                      required
                      error={!jobData.title && error !== null}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="company"
                      label="Company"
                      value={jobData.company}
                      onChange={handleInputChange}
                      fullWidth
                      required
                      error={!jobData.company && error !== null}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="location"
                      label="Location"
                      value={jobData.location}
                      onChange={handleInputChange}
                      fullWidth
                      required
                      error={!jobData.location && error !== null}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth required>
                      <InputLabel id="job-type-label">Job Type</InputLabel>
                      <Select
                        labelId="job-type-label"
                        name="job_type"
                        value={jobData.job_type}
                        label="Job Type"
                        onChange={handleSelectChange}
                      >
                        <MenuItem value="full_time">Full Time</MenuItem>
                        <MenuItem value="part_time">Part Time</MenuItem>
                        <MenuItem value="contract">Contract</MenuItem>
                        <MenuItem value="freelance">Freelance</MenuItem>
                        <MenuItem value="internship">Internship</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="salary_range"
                      label="Salary Range (Optional)"
                      value={jobData.salary_range || ''}
                      onChange={handleInputChange}
                      fullWidth
                      placeholder="e.g. $50,000 - $70,000"
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      name="description"
                      label="Job Description"
                      value={jobData.description}
                      onChange={handleInputChange}
                      fullWidth
                      required
                      multiline
                      rows={4}
                      error={!jobData.description && error !== null}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      name="requirements"
                      label="Requirements"
                      value={jobData.requirements}
                      onChange={handleInputChange}
                      fullWidth
                      required
                      multiline
                      rows={4}
                      error={!jobData.requirements && error !== null}
                      helperText="List the skills, qualifications, and experience required for this position"
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      name="responsibilities"
                      label="Responsibilities"
                      value={jobData.responsibilities}
                      onChange={handleInputChange}
                      fullWidth
                      required
                      multiline
                      rows={4}
                      error={!jobData.responsibilities && error !== null}
                      helperText="Describe the key responsibilities and duties of this position"
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="contact_email"
                      label="Contact Email (Optional)"
                      value={jobData.contact_email || ''}
                      onChange={handleInputChange}
                      fullWidth
                      type="email"
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="application_url"
                      label="Application URL (Optional)"
                      value={jobData.application_url || ''}
                      onChange={handleInputChange}
                      fullWidth
                      type="url"
                    />
                  </Grid>
                </Grid>
                
                {error && (
                  <Alert severity="error" sx={{ mt: 3, mb: 2 }}>
                    {error}
                  </Alert>
                )}
                
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSubmit}
                  disabled={loading}
                  fullWidth
                  sx={{ mt: 3 }}
                >
                  {loading ? <CircularProgress size={24} /> : 'Add Job'}
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%', backgroundColor: theme.palette.secondary.light, color: 'white' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Job Description Tips
              </Typography>
              <Divider sx={{ mb: 2, borderColor: 'rgba(255, 255, 255, 0.2)' }} />
              <List>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Be specific about required skills and qualifications" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Include both technical and soft skills needed" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Clearly define the experience level required" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="List specific technologies, tools, or methodologies" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Describe the day-to-day responsibilities accurately" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default JobUpload;