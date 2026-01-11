import React from 'react';
import { Box, Container, Typography, Grid, useTheme, useMediaQuery } from '@mui/material';
import { MonitorHeart, School, Verified } from '@mui/icons-material';

const StatBox = ({ icon, number, text }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        p: 3,
        borderRadius: 2,
        backgroundColor: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        transition: 'transform 0.3s ease',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: `0 5px 15px ${theme.palette.secondary.main}40`
        }
      }}
    >
      <Box sx={{ color: theme.palette.secondary.light, mb: 2 }}>
        {icon}
      </Box>
      <Typography
        variant="h4"
        sx={{
          color: 'white',
          fontFamily: '"Bebas Neue"',
          mb: 1,
          fontSize: '2.5rem'
        }}
      >
        {number}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: theme.palette.secondary.light,
          textAlign: 'center',
          fontSize: '1rem'
        }}
      >
        {text}
      </Typography>
    </Box>
  );
};

const PlanBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const stats = [
    {
      icon: <MonitorHeart sx={{ fontSize: 40 }} />,
      number: "15+",
      text: "Vape Detectors"
    },
    {
      icon: <School sx={{ fontSize: 40 }} />,
      number: "5+",
      text: "Schools Protected"
    },
    {
      icon: <Verified sx={{ fontSize: 40 }} />,
      number: "100%",
      text: "Success Rate"
    }
  ];

  return (
    <Box
      sx={{
        bgcolor: theme.palette.primary.main,
        minHeight: '36vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1
        }
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            color: 'white',
            fontFamily: '"Bebas Neue"',
            fontSize: isMobile ? '3rem' : '5.5rem',
            fontWeight: 700,
            textAlign: 'center',
            mb: 4,
            textShadow: `2px 2px 4px ${theme.palette.secondary.dark}`
          }}
        >
          Our Plan for Change
        </Typography>
        <Grid container spacing={4} justifyContent="center" sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <StatBox {...stat} />
            </Grid>
          ))}
        </Grid>
        <Typography
          variant="body1"
          sx={{
            color: 'white',
            textAlign: 'center',
            maxWidth: '800px',
            mx: 'auto',
            fontSize: isMobile ? '1rem' : '1.2rem',
            lineHeight: 1.6,
            textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
          }}
        >
          We are committed to installing vape detectors in local high schools to combat the vaping epidemic. 
          These detectors will help identify and prevent vaping activities, creating a healthier environment for students.
        </Typography>
      </Container>
    </Box>
  );
};

export default PlanBanner;