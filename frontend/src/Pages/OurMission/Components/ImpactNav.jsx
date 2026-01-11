import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import ImpactIllustration from '../../../assets/OurWorkBackground.jpg'; 

const ImpactNav = () => {
  return (
    <Box
      sx={{
        padding: '2rem',
        background: `white`,
        textAlign: 'center',
        borderRadius: '0 0 20px 20px',
        boxShadow: '0 4px 20px rgba(135, 105, 172, 0.15)',
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontFamily: '"Bebas Neue"',
          color: '#8769ac',
          marginBottom: '1rem',
          fontSize: { xs: '2.5rem', md: '3.5rem' },
          textShadow: '2px 2px 4px rgba(135, 105, 172, 0.2)',
        }}
      >
        Our Impact
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: '#678a6b',
          marginBottom: '2rem',
          maxWidth: '600px',
          mx: 'auto',
          fontSize: { xs: '1rem', md: '1.2rem' },
        }}
      >
        Discover how we are making a difference in the community. Learn more about our initiatives and success stories.
      </Typography>
      <Button
        component={Link}
        to="/impact"
        sx={{
          backgroundColor: '#8769ac',
          color: 'white',
          padding: '10px 30px',
          borderRadius: '25px',
          textTransform: 'none',
          fontSize: '1.1rem',
          transition: 'all 0.3s ease',
        }}
      >
        Read More
      </Button>
    </Box>
  );
};

export default ImpactNav;
