import React from 'react';
import { Box, Typography, Container, useTheme, useMediaQuery } from '@mui/material';

const FAQ = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        background: theme.palette.background.paper, 
        color: theme.palette.text.primary,
        py: isMobile ? 4 : 8,
        px: isMobile ? 2 : 4,
      }}
    >
      <Container maxWidth="lg">
        <Typography 
          variant="h4" 
          component="h2" 
          sx={{ 
            fontWeight: 800, 
            mb: 4,
            textAlign: 'center',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            letterSpacing: '0.5px',
          }}
        >
          Frequently Asked Questions
        </Typography>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Is my donation tax-deductible?
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
            Yes! Since we are an official New Jersey 501(c)(3) nonprofit organization, donations are tax deductible for federal income tax purposes.
          </Typography>
        </Box>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
            How can I maximize the impact of my donation?
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
            Consider signing up for a recurring donation or checking if your employer offers donation matching programs to double your impact. Sharing our cause with your network can also attract more support.
          </Typography>
        </Box>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
            How exactly does my monetary donation help further Pure Air Project’s mission?
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
            Your donation is crucial to help end the vaping epidemic. With your help we will be able to fund vape detectors for schools, educational programs to spread the awareness of the dangers of vaping, donate to lung cancer charities, create care packages to help aid the process of stopping addiction.
          </Typography>
        </Box>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
            How else can I support Pure Air Project?
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
            There are numerous ways to support the Pure Air Project beyond donations. Volunteering at our educational events, helping with awareness campaigns, or becoming a Pure Air Project ambassador in your community are all invaluable contributions to our mission.
          </Typography>
        </Box>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Sample Question
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
            Sample Answer
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default FAQ;