/**
 * Admin Dashboard
 * 
 * Comprehensive admin interface for:
 * - Viewing system-wide statistics
 * - Managing user accounts (add, delete, reset passwords)
 * - Reviewing and approving/rejecting volunteer submissions
 * - Viewing individual volunteer submission history
 * - Downloading CSV submissions
 */
import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Avatar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  TextField,
  InputAdornment,
  Modal,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Logout as LogoutIcon,
  People as PeopleIcon,
  Description as DescriptionIcon,
  Search as SearchIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  ArrowBack as BackIcon,
  Folder as FolderIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Schedule as PendingIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Lock as LockIcon,
  TrendingUp as TrendingUpIcon,
  Assessment as AssessmentIcon,
} from '@mui/icons-material';
import Logo from '../../assets/Logo.png';

const AdminDashboard = () => {
  // Navigation and UI state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedVolunteer, setSelectedVolunteer] = useState(null);
  const [adminName, setAdminName] = useState('');
  const [loading, setLoading] = useState(true);

  // Stats state
  const [stats, setStats] = useState({
    total_submissions: 0,
    pending_submissions: 0,
    approved_submissions: 0,
    rejected_submissions: 0,
    total_volunteers: 0,
    total_admins: 0,
  });

  // Password reset modal state (admin resetting other user's password)
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordResetUser, setPasswordResetUser] = useState(null);
  const [passwordForm, setPasswordForm] = useState({ newPassword: '', confirmPassword: '' });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [resettingPassword, setResettingPassword] = useState(false);

  // Validate session on component mount - redirect if not authenticated as admin
  useEffect(() => {
    const validateSession = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/validate', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        
        if (!data.valid || data.role !== 'admin') {
          window.location.href = '/volunteer-portal';
        } else {
          setAdminName(data.username);
          setLoading(false);
        }
      } catch (err) {
        window.location.href = '/volunteer-portal';
      }
    };
    validateSession();
  }, []);

  // Fetch stats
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
        console.error('Failed to fetch stats');
      }
    };
    if (!loading) {
      fetchStats();
    }
  }, [loading]);

  // Fetch users from API
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/users', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        if (data.users) {
          setUsers(data.users);
        }
      } catch (err) {
        console.error('Failed to fetch users');
      }
    };
    if (!loading) {
      fetchUsers();
    }
  }, [loading]);

  // Add User Modal state
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [addUserError, setAddUserError] = useState('');
  const [addingUser, setAddingUser] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '',
    name: '',
    password: '',
    confirmPassword: '',
    role: 'volunteer',
  });

  const handleOpenAddUser = () => setAddUserOpen(true);
  const handleCloseAddUser = () => {
    setAddUserOpen(false);
    setAddUserError('');
    setNewUser({ username: '', name: '', password: '', confirmPassword: '', role: 'volunteer' });
  };

  const handleAddUser = async () => {
    setAddUserError('');
    setAddingUser(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          username: newUser.username,
          name: newUser.name,
          password: newUser.password,
          role: newUser.role,
        }),
      });
      const data = await response.json();
      
      if (data.success) {
        handleCloseAddUser();
        // Refresh users list
        const usersResponse = await fetch('http://localhost:5000/api/users', {
          method: 'GET',
          credentials: 'include',
        });
        const usersData = await usersResponse.json();
        if (usersData.users) {
          setUsers(usersData.users);
        }
      } else {
        setAddUserError(data.message);
      }
    } catch (err) {
      setAddUserError('Failed to add user. Please try again.');
    } finally {
      setAddingUser(false);
    }
  };

  const handleDeleteUser = async (username) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"?`)) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:5000/api/users/${username}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await response.json();
      
      if (data.success) {
        // Refresh users list
        const usersResponse = await fetch('http://localhost:5000/api/users', {
          method: 'GET',
          credentials: 'include',
        });
        const usersData = await usersResponse.json();
        if (usersData.users) {
          setUsers(usersData.users);
        }
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('Failed to delete user. Please try again.');
    }
  };

  // Download submission handler
  const handleDownload = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/submissions/${id}/download`, {
        method: 'GET',
        credentials: 'include',
      });
      
      if (response.ok) {
        const contentDisposition = response.headers.get('Content-Disposition');
        let filename = 'submission.csv';
        if (contentDisposition) {
          const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
          if (filenameMatch) {
            filename = filenameMatch[1];
          }
        }
        
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (err) {
      console.error('Failed to download:', err);
    }
  };

  // Password reset handlers (admin resetting user password)
  const handleOpenPasswordModal = (user) => {
    setPasswordResetUser(user);
    setPasswordForm({ newPassword: '', confirmPassword: '' });
    setPasswordError('');
    setPasswordSuccess('');
    setPasswordModalOpen(true);
  };

  const handleClosePasswordModal = () => {
    setPasswordModalOpen(false);
    setPasswordResetUser(null);
    setPasswordForm({ newPassword: '', confirmPassword: '' });
    setPasswordError('');
    setPasswordSuccess('');
  };

  const handleResetPassword = async () => {
    setPasswordError('');
    setPasswordSuccess('');

    if (passwordForm.newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    setResettingPassword(true);
    try {
      const response = await fetch('http://localhost:5000/api/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          target_user_id: passwordResetUser.id,
          new_password: passwordForm.newPassword,
        }),
      });
      const data = await response.json();

      if (data.success) {
        setPasswordSuccess(`Password reset successfully for ${passwordResetUser.username}`);
        setTimeout(() => {
          handleClosePasswordModal();
        }, 2000);
      } else {
        setPasswordError(data.message || 'Failed to reset password');
      }
    } catch (err) {
      setPasswordError('Network error. Please try again.');
    } finally {
      setResettingPassword(false);
    }
  };

  // Volunteers and submissions state
  const [volunteers, setVolunteers] = useState([]);
  const [volunteerSearch, setVolunteerSearch] = useState('');
  const [volunteerSubmissions, setVolunteerSubmissions] = useState([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(false);

  // CSV View modal state
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewingSubmission, setViewingSubmission] = useState(null);
  const [csvData, setCsvData] = useState({ headers: [], rows: [] });

  // Fetch volunteers when submissions tab is active
  useEffect(() => {
    const fetchVolunteers = async () => {
      if (activeTab !== 'submissions') return;
      
      try {
        const response = await fetch('http://localhost:5000/api/volunteers', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        if (data.volunteers) {
          setVolunteers(data.volunteers);
        }
      } catch (err) {
        console.error('Failed to fetch volunteers:', err);
      }
    };
    if (!loading) {
      fetchVolunteers();
    }
  }, [activeTab, loading]);

  // Fetch submissions when a volunteer is selected
  useEffect(() => {
    const fetchVolunteerSubmissions = async () => {
      if (!selectedVolunteer) return;
      
      setSubmissionsLoading(true);
      try {
        const response = await fetch(`http://localhost:5000/api/volunteers/${selectedVolunteer.id}/submissions`, {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        if (data.submissions) {
          setVolunteerSubmissions(data.submissions);
        }
      } catch (err) {
        console.error('Failed to fetch submissions:', err);
      } finally {
        setSubmissionsLoading(false);
      }
    };
    fetchVolunteerSubmissions();
  }, [selectedVolunteer]);

  // Filter volunteers by search
  const filteredVolunteers = volunteers.filter(v => 
    v.name.toLowerCase().includes(volunteerSearch.toLowerCase()) ||
    v.username.toLowerCase().includes(volunteerSearch.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return { bg: '#22c55e', text: '#fff' };
      case 'pending': return { bg: '#f59e0b', text: '#fff' };
      case 'rejected': return { bg: '#ef4444', text: '#fff' };
      default: return { bg: '#6b7280', text: '#fff' };
    }
  };

  // CSV parsing function
  const parseCSVLine = (line) => {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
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

  const handleViewSubmission = async (submission) => {
    try {
      const response = await fetch(`http://localhost:5000/api/submissions/${submission.id}`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await response.json();
      
      if (data.success) {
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

  const handleApprove = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/submissions/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: 2 }), // approved
      });
      const data = await response.json();
      if (data.success) {
        setVolunteerSubmissions(prev => prev.map(s => 
          s.id === id ? { ...s, status: 2, status_text: 'approved' } : s
        ));
      }
    } catch (err) {
      console.error('Failed to approve:', err);
    }
  };

  const handleReject = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/submissions/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: 3 }), // rejected
      });
      const data = await response.json();
      if (data.success) {
        setVolunteerSubmissions(prev => prev.map(s => 
          s.id === id ? { ...s, status: 3, status_text: 'rejected' } : s
        ));
      }
    } catch (err) {
      console.error('Failed to reject:', err);
    }
  };

  const handlePending = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/submissions/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: 1 }), // pending
      });
      const data = await response.json();
      if (data.success) {
        setVolunteerSubmissions(prev => prev.map(s => 
          s.id === id ? { ...s, status: 1, status_text: 'pending' } : s
        ));
      }
    } catch (err) {
      console.error('Failed to set pending:', err);
    }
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
        setVolunteerSubmissions(prev => prev.filter(s => s.id !== id));
        // Update volunteer submission count
        setVolunteers(prev => prev.map(v => 
          v.id === selectedVolunteer.id 
            ? { ...v, submission_count: v.submission_count - 1 } 
            : v
        ));
      }
    } catch (err) {
      console.error('Failed to delete:', err);
    }
  };

  const handleLogout = async () => {
    await fetch('http://localhost:5000/api/logout', {
      method: 'POST',
      credentials: 'include',
    });
    window.location.href = '/volunteer-portal';
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <AssessmentIcon /> },
    { id: 'users', label: 'Manage Users', icon: <PeopleIcon /> },
    { id: 'submissions', label: 'View Submissions', icon: <DescriptionIcon /> },
  ];

  if (loading) {
    return null;
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Sidebar */}
      <Paper
        elevation={0}
        sx={{
          width: 260,
          backgroundColor: '#1a1a1a',
          borderRadius: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Logo */}
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <img src={Logo} alt="Pure Air" style={{ width: 40, height: 40 }} />
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, color: '#fff' }}>
              Admin Panel
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
              Pure Air Project
            </Typography>
          </Box>
        </Box>

        {/* Navigation */}
        <List sx={{ px: 2, flex: 1 }}>
          {sidebarItems.map((item) => (
            <ListItemButton
              key={item.id}
              selected={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
              sx={{
                borderRadius: 2,
                mb: 1,
                color: 'rgba(255,255,255,0.7)',
                '&.Mui-selected': {
                  backgroundColor: '#4a5568',
                  color: '#fff',
                  '&:hover': { backgroundColor: '#4a5568' },
                },
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.label} 
                sx={{ 
                  '& .MuiListItemText-primary': { color: 'inherit' } 
                }} 
              />
            </ListItemButton>
          ))}
        </List>

        {/* User Info */}
        <Box sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: '#4a5568', width: 36, height: 36, fontSize: '0.9rem' }}>
              {adminName.charAt(0)}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                {adminName}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                Administrator
              </Typography>
            </Box>
            <IconButton
              onClick={handleLogout}
              size="small"
              sx={{ color: 'rgba(255,255,255,0.5)', '&:hover': { color: '#ef4444' } }}
            >
              <LogoutIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </Paper>

      {/* Main Content */}
      <Box sx={{ flex: 1, p: 3, '& *': { color: 'inherit' } }}>
        {/* Override theme text color for this section */}
        <Box sx={{ color: '#1a1a1a' }}>
        
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 1 }}>
                Admin Dashboard
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.6)' }}>
                Welcome back, {adminName}! Here's an overview of the platform.
              </Typography>
            </Box>

            {/* Stats Cards */}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3, mb: 4 }}>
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
                <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.15 }}>
                  <DescriptionIcon sx={{ fontSize: 100 }} />
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5, color: '#fff' }}>
                  Total Submissions
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.total_submissions}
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
                <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.15 }}>
                  <PendingIcon sx={{ fontSize: 100 }} />
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5, color: '#fff' }}>
                  Pending Review
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.pending_submissions}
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
                <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.15 }}>
                  <ApproveIcon sx={{ fontSize: 100 }} />
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5, color: '#fff' }}>
                  Approved
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.approved_submissions}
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
                <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.15 }}>
                  <RejectIcon sx={{ fontSize: 100 }} />
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5, color: '#fff' }}>
                  Rejected
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.rejected_submissions}
                </Typography>
              </Paper>
            </Box>

            {/* User Stats */}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, mb: 4 }}>
              {/* Volunteers */}
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)',
                  color: '#fff',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.15 }}>
                  <PeopleIcon sx={{ fontSize: 100 }} />
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5, color: '#fff' }}>
                  Total Volunteers
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.total_volunteers}
                </Typography>
              </Paper>

              {/* Admins */}
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: '#fff',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <Box sx={{ position: 'absolute', right: -10, top: -10, opacity: 0.15 }}>
                  <LockIcon sx={{ fontSize: 100 }} />
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5, color: '#fff' }}>
                  Administrators
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.total_admins}
                </Typography>
              </Paper>
            </Box>

            {/* Progress Overview */}
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                Submission Status Overview
              </Typography>
              
              {stats.total_submissions > 0 ? (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.7)' }}>
                      Progress: {stats.approved_submissions + stats.rejected_submissions} of {stats.total_submissions} reviewed
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#4a5568' }}>
                      {Math.round(((stats.approved_submissions + stats.rejected_submissions) / stats.total_submissions) * 100)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={((stats.approved_submissions + stats.rejected_submissions) / stats.total_submissions) * 100}
                    sx={{
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: 'rgba(0,0,0,0.1)',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 6,
                        background: 'linear-gradient(90deg, #22c55e, #16a34a)',
                      },
                    }}
                  />
                  
                  {/* Status breakdown bars */}
                  <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#f59e0b' }} />
                        <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.7)' }}>
                          Pending ({stats.pending_submissions})
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(stats.pending_submissions / stats.total_submissions) * 100}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 3,
                            backgroundColor: '#f59e0b',
                          },
                        }}
                      />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#22c55e' }} />
                        <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.7)' }}>
                          Approved ({stats.approved_submissions})
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(stats.approved_submissions / stats.total_submissions) * 100}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 3,
                            backgroundColor: '#22c55e',
                          },
                        }}
                      />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ef4444' }} />
                        <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.7)' }}>
                          Rejected ({stats.rejected_submissions})
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(stats.rejected_submissions / stats.total_submissions) * 100}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 3,
                            backgroundColor: '#ef4444',
                          },
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              ) : (
                <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.5)', textAlign: 'center', py: 4 }}>
                  No submissions yet
                </Typography>
              )}
            </Paper>
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                Manage Users
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleOpenAddUser}
                sx={{
                  backgroundColor: '#4a5568',
                  color: '#fff',
                  textTransform: 'none',
                  '&:hover': { backgroundColor: '#374151' },
                }}
              >
                Add User
              </Button>
            </Box>

            <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <Box sx={{ p: 2, borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                <TextField
                  placeholder="Search users..."
                  size="small"
                  sx={{ 
                    width: 300,
                    '& .MuiInputBase-input': { color: '#1a1a1a' },
                    '& .MuiInputBase-input::placeholder': { color: 'rgba(0,0,0,0.4)' },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: 'rgba(0,0,0,0.4)' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
                      <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Username</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Name</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Role</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Created At</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Last Login</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.username} hover>
                        <TableCell sx={{ color: '#1a1a1a' }}>{user.username}</TableCell>
                        <TableCell sx={{ color: '#1a1a1a' }}>{user.name}</TableCell>
                        <TableCell>
                          <Chip
                            label={user.role}
                            size="small"
                            sx={{
                              backgroundColor: user.role === 'admin' ? '#8A1B6A' : '#4a90a4',
                              color: '#fff',
                              textTransform: 'capitalize',
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ color: '#1a1a1a' }}>{user.created_at}</TableCell>
                        <TableCell sx={{ color: '#1a1a1a' }}>{user.last_login || 'Never'}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            {user.username !== 'admin' && (
                              <>
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleOpenPasswordModal(user)}
                                  sx={{ color: '#4a5568', '&:hover': { color: '#8b5cf6' } }}
                                  title="Reset Password"
                                >
                                  <LockIcon fontSize="small" />
                                </IconButton>
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleDeleteUser(user.username)}
                                  sx={{ color: '#ef4444' }}
                                  title="Delete User"
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </>
                            )}
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

        {/* Submissions Tab */}
        {activeTab === 'submissions' && !selectedVolunteer && (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                View Submissions
              </Typography>
            </Box>

            <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.6)', mb: 2 }}>
              Select a volunteer to view their submitted CSV files.
            </Typography>

            {/* Search Volunteers */}
            <TextField
              placeholder="Search volunteers..."
              size="small"
              value={volunteerSearch}
              onChange={(e) => setVolunteerSearch(e.target.value)}
              sx={{ 
                mb: 3,
                width: 300,
                '& .MuiInputBase-input': { color: '#1a1a1a' },
                '& .MuiInputBase-input::placeholder': { color: 'rgba(0,0,0,0.4)' },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'rgba(0,0,0,0.4)' }} />
                  </InputAdornment>
                ),
              }}
            />

            {filteredVolunteers.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
                <Typography sx={{ color: 'rgba(0,0,0,0.5)' }}>
                  {volunteers.length === 0 ? 'No volunteers found.' : 'No volunteers match your search.'}
                </Typography>
              </Paper>
            ) : (
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 2 }}>
                {filteredVolunteers.map((volunteer) => (
                  <Paper
                    key={volunteer.id}
                    onClick={() => setSelectedVolunteer(volunteer)}
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      border: '1px solid rgba(0,0,0,0.1)',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                        borderColor: '#1a1a1a',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: '#4a5568', width: 48, height: 48 }}>
                        {volunteer.name.charAt(0)}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                          {volunteer.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                          @{volunteer.username}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <FolderIcon sx={{ fontSize: 18, color: 'rgba(0,0,0,0.4)' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                            {volunteer.submission_count}
                          </Typography>
                        </Box>
                        <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                          files
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                ))}
              </Box>
            )}
          </>
        )}

        {/* Selected Volunteer's Submissions */}
        {activeTab === 'submissions' && selectedVolunteer && (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <IconButton
                onClick={() => {
                  setSelectedVolunteer(null);
                  setVolunteerSubmissions([]);
                }}
                sx={{
                  backgroundColor: 'rgba(0,0,0,0.05)',
                  '&:hover': { backgroundColor: 'rgba(0,0,0,0.1)' },
                }}
              >
                <BackIcon />
              </IconButton>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                  {selectedVolunteer.name}'s Submissions
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                  @{selectedVolunteer.username} · {volunteerSubmissions.length} files
                </Typography>
              </Box>
            </Box>

            <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
              {submissionsLoading ? (
                <Box sx={{ p: 4, textAlign: 'center' }}>
                  <Typography sx={{ color: 'rgba(0,0,0,0.5)' }}>Loading submissions...</Typography>
                </Box>
              ) : volunteerSubmissions.length === 0 ? (
                <Box sx={{ p: 4, textAlign: 'center' }}>
                  <Typography sx={{ color: 'rgba(0,0,0,0.5)' }}>No submissions found.</Typography>
                </Box>
              ) : (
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
                      {volunteerSubmissions.map((sub) => (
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
                              onClick={() => handleViewSubmission(sub)}
                              sx={{ color: 'rgba(0,0,0,0.6)', mr: 0.5 }}
                              title="View"
                            >
                              <ViewIcon fontSize="small" />
                            </IconButton>
                            <IconButton 
                              size="small" 
                              onClick={() => handleDownload(sub.id)}
                              sx={{ color: '#4a5568', mr: 0.5, '&:hover': { color: '#667eea' } }}
                              title="Download"
                            >
                              <DownloadIcon fontSize="small" />
                            </IconButton>
                            <IconButton 
                              size="small" 
                              onClick={() => handleApprove(sub.id)}
                              disabled={sub.status_text === 'approved'}
                              sx={{ 
                                color: sub.status_text === 'approved' ? 'rgba(34,197,94,0.3)' : '#22c55e', 
                                mr: 0.5,
                                '&.Mui-disabled': { color: 'rgba(34,197,94,0.3)' },
                              }}
                              title="Approve"
                            >
                              <ApproveIcon fontSize="small" />
                            </IconButton>
                            <IconButton 
                              size="small" 
                              onClick={() => handleReject(sub.id)}
                              disabled={sub.status_text === 'rejected'}
                              sx={{ 
                                color: sub.status_text === 'rejected' ? 'rgba(239,68,68,0.3)' : '#ef4444', 
                                mr: 0.5,
                                '&.Mui-disabled': { color: 'rgba(239,68,68,0.3)' },
                              }}
                            >
                              <RejectIcon fontSize="small" />
                            </IconButton>
                            <IconButton 
                              size="small" 
                              onClick={() => handlePending(sub.id)}
                              disabled={sub.status_text === 'pending'}
                              sx={{ 
                                color: sub.status_text === 'pending' ? 'rgba(245,158,11,0.3)' : '#f59e0b', 
                                mr: 0.5,
                                '&.Mui-disabled': { color: 'rgba(245,158,11,0.3)' },
                              }}
                            >
                              <PendingIcon fontSize="small" />
                            </IconButton>
                            <IconButton 
                              size="small" 
                              onClick={() => handleDeleteSubmission(sub.id)}
                              sx={{ color: '#ef4444' }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </>
        )}
        </Box>
      </Box>

      {/* Add User Modal */}
      <Modal
        open={addUserOpen}
        onClose={handleCloseAddUser}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 450,
            bgcolor: '#fff',
            borderRadius: 3,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
            Add New User
          </Typography>

          {addUserError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {addUserError}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Username"
            value={newUser.username}
            onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
            sx={{ mb: 2, '& .MuiInputBase-input': { color: '#1a1a1a' }, '& .MuiInputLabel-root': { color: 'rgba(0,0,0,0.6)' } }}
          />

          <TextField
            fullWidth
            label="Full Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            sx={{ mb: 2, '& .MuiInputBase-input': { color: '#1a1a1a' }, '& .MuiInputLabel-root': { color: 'rgba(0,0,0,0.6)' } }}
          />

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel sx={{ color: 'rgba(0,0,0,0.6)' }}>Role</InputLabel>
            <Select
              value={newUser.role}
              label="Role"
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              sx={{ '& .MuiSelect-select': { color: '#1a1a1a' } }}
            >
              <MenuItem value="volunteer">Volunteer</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            sx={{ mb: 2, '& .MuiInputBase-input': { color: '#1a1a1a' }, '& .MuiInputLabel-root': { color: 'rgba(0,0,0,0.6)' } }}
          />

          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            value={newUser.confirmPassword}
            onChange={(e) => setNewUser({ ...newUser, confirmPassword: e.target.value })}
            error={newUser.confirmPassword !== '' && newUser.password !== newUser.confirmPassword}
            helperText={newUser.confirmPassword !== '' && newUser.password !== newUser.confirmPassword ? 'Passwords do not match' : ''}
            sx={{ mb: 3, '& .MuiInputBase-input': { color: '#1a1a1a' }, '& .MuiInputLabel-root': { color: 'rgba(0,0,0,0.6)' } }}
          />

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={handleCloseAddUser}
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
              onClick={handleAddUser}
              disabled={
                addingUser ||
                !newUser.username ||
                !newUser.name ||
                !newUser.password ||
                !newUser.confirmPassword ||
                newUser.password !== newUser.confirmPassword
              }
              sx={{
                backgroundColor: '#4a5568',
                color: '#fff',
                textTransform: 'none',
                '&:hover': { backgroundColor: '#374151' },
                '&.Mui-disabled': { backgroundColor: 'rgba(74,85,104,0.3)', color: 'rgba(255,255,255,0.5)' },
              }}
            >
              {addingUser ? 'Adding...' : 'Add User'}
            </Button>
          </Box>
        </Box>
      </Modal>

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

          {/* Modal Footer with Actions */}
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
                startIcon={<ApproveIcon />}
                onClick={() => {
                  handleApprove(viewingSubmission.id);
                  setViewingSubmission(prev => ({ ...prev, status_text: 'approved' }));
                }}
                disabled={viewingSubmission?.status_text === 'approved'}
                sx={{
                  backgroundColor: '#22c55e',
                  '&:hover': { backgroundColor: '#16a34a' },
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                startIcon={<RejectIcon />}
                onClick={() => {
                  handleReject(viewingSubmission.id);
                  setViewingSubmission(prev => ({ ...prev, status_text: 'rejected' }));
                }}
                disabled={viewingSubmission?.status_text === 'rejected'}
                sx={{
                  backgroundColor: '#ef4444',
                  '&:hover': { backgroundColor: '#dc2626' },
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Reject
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

      {/* Password Reset Modal */}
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
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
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
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
                Reset Password
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                {passwordResetUser?.username}
              </Typography>
            </Box>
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

            <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.6)', mb: 2 }}>
              Enter a new password for <strong>{passwordResetUser?.name}</strong>. They will be able to log in with this new password.
            </Typography>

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
                onClick={handleResetPassword}
                disabled={
                  resettingPassword ||
                  !passwordForm.newPassword ||
                  !passwordForm.confirmPassword ||
                  passwordForm.newPassword !== passwordForm.confirmPassword
                }
                sx={{
                  backgroundColor: '#8b5cf6',
                  color: '#fff',
                  textTransform: 'none',
                  '&:hover': { backgroundColor: '#7c3aed' },
                  '&.Mui-disabled': { backgroundColor: 'rgba(139,92,246,0.3)', color: 'rgba(255,255,255,0.5)' },
                }}
              >
                {resettingPassword ? 'Resetting...' : 'Reset Password'}
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default AdminDashboard;
