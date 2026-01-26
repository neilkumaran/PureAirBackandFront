/**
 * Volunteer Dashboard
 * 
 * Main interface for volunteers to:
 * - View personal statistics
 * - Upload CSV submissions
 * - View and manage their submissions
 * - Change their password
 */
import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Tabs,
  Tab,
  Modal,
  Button,
  TextField,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Logout as LogoutIcon,
  Description as DescriptionIcon,
  Visibility as ViewIcon,
  Close as CloseIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  CheckCircle as ApprovedIcon,
  Schedule as PendingIcon,
  Cancel as RejectedIcon,
  TrendingUp as TrendingUpIcon,
  Lock as LockIcon,
} from '@mui/icons-material';
import Logo from '../../assets/Logo.png';
import CSVViewer from './Components/CSVViewer';

const VolunteerDashboard = () => {
  // UI state
  const [activeTab, setActiveTab] = useState(0);
  const [volunteerName, setVolunteerName] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Submissions state
  const [submissions, setSubmissions] = useState([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewingSubmission, setViewingSubmission] = useState(null);
  const [csvData, setCsvData] = useState({ headers: [], rows: [] });

  // Stats state
  const [stats, setStats] = useState({
    total_submissions: 0,
    pending_submissions: 0,
    approved_submissions: 0,
    rejected_submissions: 0,
  });

  // Password change modal state
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);

  // Validate session on component mount - redirect if not authenticated as volunteer
  useEffect(() => {
    const validateSession = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/validate', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        
        if (!data.valid || data.role !== 'volunteer') {
          window.location.href = '/volunteer-portal';
        } else {
          setVolunteerName(data.username);
          setLoading(false);
        }
      } catch (err) {
        window.location.href = '/volunteer-portal';
      }
    };
    validateSession();
  }, []);

  // Fetch stats on load
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/stats', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        if (data.success) {
          setStats(data.stats);
        }
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      }
    };
    if (!loading) {
      fetchStats();
    }
  }, [loading]);

  // Fetch submissions when My Submissions tab is active
  useEffect(() => {
    const fetchSubmissions = async () => {
      if (activeTab !== 1) return;
      
      setSubmissionsLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/submissions', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        if (data.submissions) {
          setSubmissions(data.submissions);
        }
      } catch (err) {
        console.error('Failed to fetch submissions:', err);
      } finally {
        setSubmissionsLoading(false);
      }
    };
    fetchSubmissions();
  }, [activeTab]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return { bg: '#22c55e', text: '#fff' };
      case 'pending': return { bg: '#f59e0b', text: '#fff' };
      case 'rejected': return { bg: '#ef4444', text: '#fff' };
      default: return { bg: '#6b7280', text: '#fff' };
    }
  };

  const handleViewSubmission = async (submission) => {
    try {
      const response = await fetch(`http://localhost:5000/api/submissions/${submission.id}`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await response.json();
      
      if (data.success) {
        /**
         * Parse CSV content properly
         * Handles commas inside quoted fields (e.g., "Last, First" stays as one field)
         */
        const parseCSVLine = (line) => {
          const result = [];
          let current = '';
          let inQuotes = false;
          
          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            
            if (char === '"') {
              // Check for escaped quote (double quote)
              if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++; // Skip next quote
              } else {
                inQuotes = !inQuotes;
              }
            } else if (char === ',' && !inQuotes) {
              result.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          }
          result.push(current.trim());
          return result;
        };
        
        const lines = data.content.trim().split('\n');
        const headers = parseCSVLine(lines[0]);
        const rows = lines.slice(1).map(line => parseCSVLine(line));
        
        setCsvData({ headers, rows });
        setViewingSubmission(submission);
        setViewModalOpen(true);
      }
    } catch (err) {
      console.error('Failed to fetch submission:', err);
    }
  };

  const handleCloseViewModal = () => {
    setViewModalOpen(false);
    setViewingSubmission(null);
    setCsvData({ headers: [], rows: [] });
  };

  const handleDeleteSubmission = async (id) => {
    if (!window.confirm('Are you sure you want to delete this submission?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:5000/api/submissions/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await response.json();
      if (data.success) {
        setSubmissions(prev => prev.filter(s => s.id !== id));
        // Update stats
        setStats(prev => ({
          ...prev,
          total_submissions: prev.total_submissions - 1,
          pending_count: prev.pending_count - 1,
        }));
      } else {
        alert(data.message || 'Failed to delete submission');
      }
    } catch (err) {
      console.error('Failed to delete:', err);
      alert('Failed to delete submission');
    }
  };

  const handleDownload = (submissionId) => {
    window.open(`http://localhost:5000/api/submissions/${submissionId}/download`, '_blank');
  };

  const handleOpenPasswordModal = () => {
    setPasswordModalOpen(true);
    setPasswordError('');
    setPasswordSuccess('');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleClosePasswordModal = () => {
    setPasswordModalOpen(false);
    setPasswordError('');
    setPasswordSuccess('');
  };

  const handleChangePassword = async () => {
    setPasswordError('');
    setPasswordSuccess('');

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }

    setChangingPassword(true);
    try {
      const response = await fetch('http://localhost:5000/api/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          current_password: passwordForm.currentPassword,
          new_password: passwordForm.newPassword,
        }),
      });
      const data = await response.json();

      if (data.success) {
        setPasswordSuccess('Password changed successfully!');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setTimeout(() => handleClosePasswordModal(), 2000);
      } else {
        setPasswordError(data.message || 'Failed to change password');
      }
    } catch (err) {
      setPasswordError('Failed to change password. Please try again.');
    } finally {
      setChangingPassword(false);
    }
  };

  const handleLogout = async () => {
    await fetch('http://localhost:5000/api/logout', {
      method: 'POST',
      credentials: 'include',
    });
    window.location.href = '/volunteer-portal';
  };

  if (loading) {
    return null;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
      }}
    >
      {/* Top Navigation Bar */}
      <Paper
        elevation={0}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 1.5,
          backgroundColor: '#fff',
          borderBottom: '1px solid rgba(0,0,0,0.1)',
        }}
      >
        {/* Logo & Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <img src={Logo} alt="Pure Air" style={{ width: 40, height: 40 }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', lineHeight: 1.2 }}>
              Volunteer Portal
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.5)' }}>
              Upload your volunteer hours
            </Typography>
          </Box>
        </Box>

        {/* User Info & Logout */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
              {volunteerName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.5)' }}>
              Volunteer
            </Typography>
          </Box>
          <Avatar sx={{ bgcolor: '#4a5568', width: 36, height: 36, fontSize: '0.9rem' }}>
            {volunteerName.charAt(0)}
          </Avatar>
          <IconButton
            onClick={handleOpenPasswordModal}
            sx={{
              color: 'rgba(0,0,0,0.4)',
              '&:hover': { color: '#4a5568', backgroundColor: 'rgba(74,85,104,0.1)' },
            }}
            title="Change Password"
          >
            <LockIcon />
          </IconButton>
          <IconButton
            onClick={handleLogout}
            sx={{
              color: 'rgba(0,0,0,0.4)',
              '&:hover': { color: '#ef4444', backgroundColor: 'rgba(239,68,68,0.1)' },
            }}
          >
            <LogoutIcon />
          </IconButton>
        </Box>
      </Paper>

      {/* Stats Dashboard */}
      <Box sx={{ px: 3, pt: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, mb: 3 }}>
          {/* Total Submissions */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#fff',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.1 }}>
              <TrendingUpIcon sx={{ fontSize: 100 }} />
            </Box>
            <Typography variant="overline" sx={{ opacity: 0.8, fontWeight: 600, letterSpacing: 1 }}>
              <span style={{ color: '#fff' }}>Total Submissions</span>
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 700, mt: 1 }}>
              <span style={{ color: '#fff' }}>{stats.total_submissions}</span>
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              <span style={{ color: '#fff' }}>All time</span>
            </Typography>
          </Paper>

          {/* Pending */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              color: '#fff',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.1 }}>
              <PendingIcon sx={{ fontSize: 100 }} />
            </Box>
            <Typography variant="overline" sx={{ opacity: 0.8, fontWeight: 600, letterSpacing: 1 }}>
              <span style={{ color: '#fff' }}>Pending Review</span>
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 700, mt: 1 }}>
              <span style={{ color: '#fff' }}>{stats.pending_submissions}</span>
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              <span style={{ color: '#fff' }}>Awaiting approval</span>
            </Typography>
          </Paper>

          {/* Approved */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
              color: '#fff',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.1 }}>
              <ApprovedIcon sx={{ fontSize: 100 }} />
            </Box>
            <Typography variant="overline" sx={{ opacity: 0.8, fontWeight: 600, letterSpacing: 1 }}>
              <span style={{ color: '#fff' }}>Approved</span>
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 700, mt: 1 }}>
              <span style={{ color: '#fff' }}>{stats.approved_submissions}</span>
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              <span style={{ color: '#fff' }}>Hours verified</span>
            </Typography>
          </Paper>

          {/* Rejected */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#fff',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.1 }}>
              <RejectedIcon sx={{ fontSize: 100 }} />
            </Box>
            <Typography variant="overline" sx={{ opacity: 0.8, fontWeight: 600, letterSpacing: 1 }}>
              <span style={{ color: '#fff' }}>Rejected</span>
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 700, mt: 1 }}>
              <span style={{ color: '#fff' }}>{stats.rejected_submissions}</span>
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              <span style={{ color: '#fff' }}>Needs resubmission</span>
            </Typography>
          </Paper>
        </Box>

        {/* Progress Bar */}
        {stats.total_submissions > 0 && (
          <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              Submission Status Overview
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5, height: 12, borderRadius: 6, overflow: 'hidden' }}>
              <Box
                sx={{
                  width: `${(stats.approved_submissions / stats.total_submissions) * 100}%`,
                  backgroundColor: '#22c55e',
                  transition: 'width 0.5s ease',
                }}
              />
              <Box
                sx={{
                  width: `${(stats.pending_submissions / stats.total_submissions) * 100}%`,
                  backgroundColor: '#f59e0b',
                  transition: 'width 0.5s ease',
                }}
              />
              <Box
                sx={{
                  width: `${(stats.rejected_submissions / stats.total_submissions) * 100}%`,
                  backgroundColor: '#ef4444',
                  transition: 'width 0.5s ease',
                }}
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 12, height: 12, borderRadius: 1, backgroundColor: '#22c55e' }} />
                <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.6)' }}>
                  Approved ({Math.round((stats.approved_submissions / stats.total_submissions) * 100)}%)
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 12, height: 12, borderRadius: 1, backgroundColor: '#f59e0b' }} />
                <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.6)' }}>
                  Pending ({Math.round((stats.pending_submissions / stats.total_submissions) * 100)}%)
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 12, height: 12, borderRadius: 1, backgroundColor: '#ef4444' }} />
                <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.6)' }}>
                  Rejected ({Math.round((stats.rejected_submissions / stats.total_submissions) * 100)}%)
                </Typography>
              </Box>
            </Box>
          </Paper>
        )}
      </Box>

      {/* Tabs */}
      <Box sx={{ px: 3 }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, v) => setActiveTab(v)}
          sx={{
            '& .MuiTab-root': { 
              color: '#1a1a1a', 
              textTransform: 'none',
              fontWeight: 500,
            },
            '& .Mui-selected': { color: '#1a1a1a', fontWeight: 600 },
            '& .MuiTabs-indicator': { backgroundColor: '#4a5568' },
          }}
        >
          <Tab label="Upload Hours" />
          <Tab label="My Submissions" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      {activeTab === 0 && <CSVViewer />}
      
      {activeTab === 1 && (
        <Box sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 1 }}>
            My Submissions
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.6)', mb: 3 }}>
            View your submitted volunteer hours and their approval status.
          </Typography>

          <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
                    <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Submission Name</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Date Submitted</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {submissions.map((sub) => (
                    <TableRow key={sub.id} hover>
                      <TableCell sx={{ color: '#1a1a1a' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <DescriptionIcon sx={{ fontSize: 20, color: 'rgba(0,0,0,0.5)' }} />
                          {sub.display_name}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: '#1a1a1a' }}>{sub.submitted_at}</TableCell>
                      <TableCell>
                        <Chip
                          label={sub.status_text.charAt(0).toUpperCase() + sub.status_text.slice(1)}
                          size="small"
                          sx={{
                            backgroundColor: getStatusColor(sub.status_text).bg,
                            color: getStatusColor(sub.status_text).text,
                            fontWeight: 500,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton 
                          size="small" 
                          sx={{ color: 'rgba(0,0,0,0.6)', mr: 0.5 }}
                          onClick={() => handleViewSubmission(sub)}
                          title="View"
                        >
                          <ViewIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                          size="small" 
                          sx={{ color: '#4a5568', mr: 0.5 }}
                          onClick={() => handleDownload(sub.id)}
                          title="Download"
                        >
                          <DownloadIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                          size="small" 
                          onClick={() => handleDeleteSubmission(sub.id)}
                          sx={{ color: '#ef4444' }}
                          title="Delete"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {submissionsLoading ? (
              <Box sx={{ textAlign: 'center', py: 6 }}>
                <Typography variant="body1" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                  Loading submissions...
                </Typography>
              </Box>
            ) : submissions.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 6 }}>
                <Typography variant="body1" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                  You haven't submitted any volunteer hours yet.
                </Typography>
              </Box>
            )}
          </Paper>
        </Box>
      )}

      {/* View Submission Modal */}
      <Modal open={viewModalOpen} onClose={handleCloseViewModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '95%',
            maxWidth: 1400,
            height: '90vh',
            bgcolor: '#fff',
            borderRadius: 4,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Modal Header */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 4,
              py: 3,
              background: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <DescriptionIcon sx={{ color: '#fff', fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
                  {viewingSubmission?.display_name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Submitted on {viewingSubmission?.submitted_at}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {viewingSubmission && (
                <Chip
                  label={viewingSubmission.status_text?.charAt(0).toUpperCase() + viewingSubmission.status_text?.slice(1)}
                  size="small"
                  sx={{
                    backgroundColor: getStatusColor(viewingSubmission.status_text).bg,
                    color: '#fff',
                    fontWeight: 600,
                    px: 1,
                  }}
                />
              )}
              <IconButton 
                onClick={handleCloseViewModal}
                sx={{ 
                  color: 'rgba(255,255,255,0.8)',
                  '&:hover': { 
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Stats Bar */}
          <Box
            sx={{
              display: 'flex',
              gap: 4,
              px: 4,
              py: 2,
              backgroundColor: '#f8fafc',
              borderBottom: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.5)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.5 }}>
                Total Rows
              </Typography>
              <Typography variant="h6" sx={{ color: '#1a1a1a', fontWeight: 600 }}>
                {csvData.rows.length}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.5)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.5 }}>
                Columns
              </Typography>
              <Typography variant="h6" sx={{ color: '#1a1a1a', fontWeight: 600 }}>
                {csvData.headers.length}
              </Typography>
            </Box>
          </Box>

          {/* CSV Table */}
          <Box sx={{ flex: 1, overflow: 'auto', p: 3, backgroundColor: '#f8fafc' }}>
            <TableContainer 
              component={Paper} 
              sx={{ 
                maxHeight: '100%',
                borderRadius: 2,
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}
            >
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        backgroundColor: '#4a5568',
                        color: '#fff',
                        width: 50,
                        textAlign: 'center',
                      }}
                    >
                      #
                    </TableCell>
                    {csvData.headers.map((header, idx) => (
                      <TableCell
                        key={idx}
                        sx={{
                          fontWeight: 600,
                          backgroundColor: '#4a5568',
                          color: '#fff',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {header}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {csvData.rows.map((row, rowIdx) => (
                    <TableRow 
                      key={rowIdx} 
                      hover
                      sx={{
                        '&:nth-of-type(even)': { backgroundColor: 'rgba(0,0,0,0.02)' },
                      }}
                    >
                      <TableCell 
                        sx={{ 
                          color: 'rgba(0,0,0,0.4)', 
                          textAlign: 'center',
                          fontWeight: 500,
                          fontSize: '0.75rem',
                        }}
                      >
                        {rowIdx + 1}
                      </TableCell>
                      {row.map((cell, cellIdx) => (
                        <TableCell key={cellIdx} sx={{ color: '#1a1a1a' }}>
                          {cell}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Modal Footer */}
          <Box
            sx={{
              px: 4,
              py: 2.5,
              borderTop: '1px solid rgba(0,0,0,0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#fff',
            }}
          >
            <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.5)' }}>
              Viewing {csvData.rows.length} record{csvData.rows.length !== 1 ? 's' : ''}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                onClick={() => handleDownload(viewingSubmission?.id)}
                sx={{
                  color: '#4a5568',
                  borderColor: '#4a5568',
                  '&:hover': { borderColor: '#2d3748', backgroundColor: 'rgba(74,85,104,0.1)' },
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Download
              </Button>
              <Button
                variant="contained"
                onClick={handleCloseViewModal}
                sx={{
                  backgroundColor: '#4a5568',
                  '&:hover': { backgroundColor: '#2d3748' },
                  px: 4,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Close
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Password Change Modal */}
      <Modal open={passwordModalOpen} onClose={handleClosePasswordModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 420,
            bgcolor: '#fff',
            borderRadius: 3,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            overflow: 'hidden',
          }}
        >
          {/* Modal Header */}
          <Box
            sx={{
              px: 3,
              py: 2.5,
              background: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)',
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                backgroundColor: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LockIcon sx={{ color: '#fff' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
              Change Password
            </Typography>
          </Box>

          {/* Modal Body */}
          <Box sx={{ p: 3 }}>
            {passwordError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {passwordError}
              </Alert>
            )}
            {passwordSuccess && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {passwordSuccess}
              </Alert>
            )}

            <TextField
              fullWidth
              label="Current Password"
              type="password"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
              sx={{ mb: 2, '& .MuiInputBase-input': { color: '#1a1a1a' }, '& .MuiInputLabel-root': { color: 'rgba(0,0,0,0.6)' } }}
            />

            <TextField
              fullWidth
              label="New Password"
              type="password"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              helperText="Must be at least 6 characters"
              sx={{ mb: 2, '& .MuiInputBase-input': { color: '#1a1a1a' }, '& .MuiInputLabel-root': { color: 'rgba(0,0,0,0.6)' } }}
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
              error={passwordForm.confirmPassword !== '' && passwordForm.newPassword !== passwordForm.confirmPassword}
              helperText={passwordForm.confirmPassword !== '' && passwordForm.newPassword !== passwordForm.confirmPassword ? 'Passwords do not match' : ''}
              sx={{ mb: 3, '& .MuiInputBase-input': { color: '#1a1a1a' }, '& .MuiInputLabel-root': { color: 'rgba(0,0,0,0.6)' } }}
            />

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={handleClosePasswordModal}
                sx={{
                  color: '#4a5568',
                  borderColor: '#4a5568',
                  textTransform: 'none',
                  '&:hover': { borderColor: '#374151', backgroundColor: 'rgba(74,85,104,0.1)' },
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleChangePassword}
                disabled={
                  changingPassword ||
                  !passwordForm.currentPassword ||
                  !passwordForm.newPassword ||
                  !passwordForm.confirmPassword ||
                  passwordForm.newPassword !== passwordForm.confirmPassword
                }
                sx={{
                  backgroundColor: '#4a5568',
                  color: '#fff',
                  textTransform: 'none',
                  '&:hover': { backgroundColor: '#374151' },
                  '&.Mui-disabled': { backgroundColor: 'rgba(74,85,104,0.3)', color: 'rgba(255,255,255,0.5)' },
                }}
              >
                {changingPassword ? 'Changing...' : 'Change Password'}
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default VolunteerDashboard;
