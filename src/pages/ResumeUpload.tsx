import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  CircularProgress,
  Alert,
  AlertTitle,
  TextField,
  Card,
  CardContent,
  useTheme,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Grid
} from '@mui/material';
import { 
  CloudUpload as UploadIcon,
  CheckCircle as SuccessIcon,
  Info as TipIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import resumeService from '../services/resumeService';

const ResumeUpload: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [resumeId, setResumeId] = useState<number | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
      setError(null);
      setSuccess(false);
      setResumeId(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    // Check file type
    const fileType = file.type;
    const validTypes = [
      'application/pdf', 
      'application/msword', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    
    if (!validTypes.includes(fileType)) {
      setError('Invalid file type. Please upload a PDF, DOC, DOCX, or TXT file.');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size exceeds 5MB. Please upload a smaller file.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await resumeService.uploadResume(file);
      setSuccess(true);
      setResumeId(response.id);
    } catch (err: any) {
      setError(err.response?.data?.detail || `Upload failed: ${err.message || 'Please check your connection'}`);
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handleViewResumes = () => {
    navigate('/resumes');
  };

  const handleEvaluateResume = () => {
    if (resumeId) {
      navigate(`/evaluations/new?resumeId=${resumeId}`);
    }
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Upload Resume
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, mb: 3 }}>
            {success ? (
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <SuccessIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Resume Uploaded Successfully!
                </Typography>
                <Typography variant="body1" paragraph>
                  Your resume has been uploaded and is ready for evaluation.
                </Typography>
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <Button 
                    variant="outlined" 
                    onClick={handleViewResumes}
                  >
                    View All Resumes
                  </Button>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={handleEvaluateResume}
                  >
                    Evaluate This Resume
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Upload Your Resume
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Upload your resume to get started with the evaluation process. We support PDF, DOC, DOCX, and TXT formats.
                </Typography>
                
                <Box sx={{ mt: 3, mb: 3 }}>
                  <input
                    accept=".pdf,.doc,.docx,.txt"
                    style={{ display: 'none' }}
                    id="resume-file-upload"
                    type="file"
                    onChange={handleFileChange}
                    disabled={loading}
                  />
                  <label htmlFor="resume-file-upload">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<UploadIcon />}
                      disabled={loading}
                      fullWidth
                      sx={{ 
                        py: 5, 
                        border: '2px dashed', 
                        borderColor: 'divider',
                        borderRadius: 2
                      }}
                    >
                      {file ? file.name : 'Select Resume File'}
                    </Button>
                  </label>
                </Box>
                
                {error && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    <AlertTitle>Upload Error</AlertTitle>
                    {error}
                  </Alert>
                )}
                
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleUpload}
                  disabled={!file || loading}
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  {loading ? <CircularProgress size={24} /> : 'Upload Resume'}
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%', backgroundColor: theme.palette.primary.light, color: 'white' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Resume Tips
              </Typography>
              <Divider sx={{ mb: 2, borderColor: 'rgba(255, 255, 255, 0.2)' }} />
              <List>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Use a clean, professional format" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Include relevant keywords from the job description" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Quantify your achievements with numbers" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Tailor your resume for each job application" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TipIcon sx={{ color: 'white' }} />
                  </ListItemIcon>
                  <ListItemText primary="Keep it concise - ideally 1-2 pages" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ResumeUpload;