import React from 'react';
import { Box, Typography, Button, Container, useTheme, useMediaQuery } from '@mui/material';
import { CigaretteOff, Leaf, Heart } from 'lucide-react';
import { Link } from "react-router-dom";

const Support = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        height: 'auto',
        background: 'linear-gradient(135deg, #48BB78 0%, #38A169 100%)',
        position: 'relative',
        overflow: 'hidden',
        py: isMobile ? 4 : 8,
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: isMobile ? 'center' : 'left',
          }}
        >
          <Box 
            sx={{ 
              flex: 1, 
              color: 'white',
              mb: isMobile ? 4 : 0,
              pr: isMobile ? 0 : 4,
            }}
          >
            <Typography 
              variant="h4" 
              component="h2" 
              sx={{ 
                fontWeight: 800, 
                mb: 2,
                textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                letterSpacing: '0.5px',
                animation: 'fadeInUp 0.8s ease-out',
                '@keyframes fadeInUp': {
                  from: { opacity: 0, transform: 'translateY(20px)' },
                  to: { opacity: 1, transform: 'translateY(0)' },
                },
              }}
            >
              Breathe Life into Our Mission
            </Typography>
            <Typography 
              sx={{ 
                mb: 3,
                fontSize: '1rem',
                lineHeight: 1.6,
                maxWidth: '600px',
                mx: isMobile ? 'auto' : 0,
                animation: 'fadeInUp 1s ease-out 0.2s',
                animationFillMode: 'both',
                color: 'white',
              }}
            >
              Donations are vital to the continuation of Pure Air Project programs. ALL of the funds we received are used towards the continuation of our mission. With your help we can help fund vape detectors to be installed in schools, and keep our communities safe. Without your support, we wouldn’t be able to impact lives globally. Join us in the fight against vaping and help protect our future by supporting our vital educational and prevention efforts.
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/donation-page"
              sx={{
                mt: 2,
                bgcolor: 'white',
                color: '#38A169',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: '30px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  bgcolor: '#E2E8F0',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 8px rgba(0,0,0,0.15)',
                },
                animation: 'fadeInUp 1.2s ease-out 0.4s',
                animationFillMode: 'both',
              }}
            >
              Make a Difference Now
            </Button>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              width: isMobile ? '100%' : '300px',
              height: isMobile ? 'auto' : '300px',
              mt: isMobile ? 3 : 0,
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                animation: isMobile ? 'none' : 'rotate 20s linear infinite',
                '@keyframes rotate': {
                  '0%': { transform: 'rotate(0deg)' },
                  '100%': { transform: 'rotate(360deg)' },
                },
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}
            >
              <CigaretteOff size={isMobile ? 60 : 80} color="white" style={{ filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.2))' }} />
              <Leaf size={isMobile ? 60 : 80} color="white" style={{ filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.2))' }} />
              <Heart size={isMobile ? 60 : 80} color="white" style={{ filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.2))' }} />
            </Box>
          </Box>
        </Box>
      </Container>
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundSize: 'cover',
          opacity: 0.1,
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default Support;