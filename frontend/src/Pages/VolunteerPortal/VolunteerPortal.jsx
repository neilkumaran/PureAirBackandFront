/**
 * Volunteer Portal Login Page
 * 
 * Handles authentication for both volunteers and admins
 * Redirects to appropriate dashboard based on user role
 */
import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  IconButton,
  Alert,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  LockOutlined,
} from '@mui/icons-material';
import Logo from '../../assets/Logo.png';

const VolunteerPortal = () => {
  // Form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle login submission and role-based redirect
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      
      if (data.success) {
        setSuccess('Login successful!');
        if (data.role === 'admin') {
          window.location.href = '/volunteer-portal/admin';
        } else {
          window.location.href = '/volunteer-portal/volunteer';
        }
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #71B793 0%, #3d7042 50%, #507060 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, md: 5 },
          borderRadius: 3,
          maxWidth: 400,
          width: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid rgba(61, 112, 66, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
        }}
      >
        {/* Logo */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <img
            src={Logo}
            alt="Pure Air Project"
            style={{ width: 64, height: 64, marginBottom: 16, display: 'block' }}
          />
          <Typography
            variant="h5"
            sx={{
              color: '#1a1a1a',
              fontWeight: 600,
              mb: 0.5,
            }}
          >
            Volunteer Portal
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'rgba(0,0,0,0.5)' }}
          >
            Sign in to continue
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert 
            severity="error" 
            sx={{ 
              mb: 3,
            }}
          >
            {error}
          </Alert>
        )}

        {/* Success Alert */}
        {success && (
          <Alert 
            severity="success" 
            sx={{ 
              mb: 3,
            }}
          >
            {success}
          </Alert>
        )}

        {/* Login Form */}
        <Box component="form" onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            sx={{
              mb: 2.5,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '& input': { color: '#000' },
                '&.Mui-focused fieldset': { borderColor: '#3d7042' },
              },
              '& .MuiInputLabel-root.Mui-focused': { color: '#3d7042' },
            }}
          />

          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '& input': { color: '#000' },
                '&.Mui-focused fieldset': { borderColor: '#3d7042' },
              },
              '& .MuiInputLabel-root.Mui-focused': { color: '#3d7042' },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              py: 1.5,
              borderRadius: 2,
              fontWeight: 600,
              fontSize: '0.95rem',
              textTransform: 'none',
              backgroundColor: '#3d7042',
              '&:hover': {
                backgroundColor: '#2d5432',
              },
              '&:disabled': {
                backgroundColor: 'rgba(61, 112, 66, 0.5)',
                color: 'rgba(255,255,255,0.7)',
              },
            }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </Box>

        {/* Footer */}
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 4,
            color: 'rgba(0,0,0,0.4)',
          }}
        >
          Pure Air Project Inc. · Internal Use Only
        </Typography>
      </Paper>
    </Box>
  );
};

export default VolunteerPortal;
