import React from 'react';
import { Grid, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import WelcomeBackground from '../../../assets/WelcomeBackground.jpg';
import Volunteer from '../../../assets/Volunteer.jpg';

const NavigateSection = ({ title, image, buttonText, link }) => (
  <div className="relative h-[36vh] overflow-hidden border-4 border-solid border-white">
    <div
      className="absolute inset-0 bg-cover bg-center z-0"
      style={{ 
        backgroundImage: `url(${image})`,
        filter: 'brightness(0.3)'
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(135,105,172,0.7)] z-10" />
      <div className="relative z-20 h-full flex flex-col items-center justify-center">
      <Typography 
        variant="h2" 
        className="font-bebas text-white mb-8"
        sx={{ 
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
          fontFamily: '"Bebas Neue"',
          fontSize: { xs: '3rem', md: '5.5rem' },
          fontWeight: 700,
        }}
      >
        {title}
      </Typography>
      <Button
        component={Link}
        to={link}
        variant="contained"
        sx={{
          bgcolor: '#678a6b',
          color: 'white',
          padding: '12px 30px',
          fontSize: '1.2rem',
          borderRadius: '25px',
          fontFamily: '"Bebas Neue"',
          '&:hover': {
            bgcolor: '#4c6b4f',
            boxShadow: '0 4px 20px rgba(103,138,107,0.4)',
          }
        }}
      >
        {buttonText}
      </Button>
    </div>
  </div>
);

const NavigateBanner = () => {
  return (
    <Grid container>
      <Grid item xs={12} md={6}>
        <NavigateSection
          title="Our Mission"
          image={WelcomeBackground}
          buttonText="Learn More"
          link="/our-mission"
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <NavigateSection
          title="Contact Us"
          image={Volunteer}
          buttonText="Get In Touch"
          link="/contacts"
        />
      </Grid>
    </Grid>
  );
};

export default NavigateBanner;
