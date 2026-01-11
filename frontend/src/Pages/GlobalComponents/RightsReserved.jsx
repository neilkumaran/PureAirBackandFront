import React from 'react';
import { Box, Typography, Link, Container } from '@mui/material';

const RightsReserved = () => {
  return (
    <Box className="bg-gray-800 py-4">
      <Container maxWidth="lg">
        <Typography variant="body2" className="text-white text-center">
          © Pure Air Project Inc. All Rights Reserved.
        </Typography>
        <Typography variant="body2" className="text-white text-center mt-2">
          Pure Air Project Inc. is a 501(c)(3) non-profit organization. EIN #99-3569517
        </Typography>
        <Box className="text-center mt-2">
          <Link 
            href="../../../public/NON-PROFIT-BYLAWS.pdf" 
            className="text-white mx-2" 
            underline="hover" 
            download
            sx={{
              fontSize: { xs: '0.75rem', sm: '1rem' } // Smaller text on mobile
            }}
          >
            Non-Profit Bylaws
          </Link>
          <Link 
            href="../../../public/Tax-Exemption-Letter.pdf" 
            className="text-white mx-2" 
            underline="hover" 
            download
            sx={{
              fontSize: { xs: '0.75rem', sm: '1rem' }
            }}
          >
            Tax Exemption Letter
          </Link>
          <Link 
            href="../../../public/CertificateOfFormation.pdf" 
            className="text-white mx-2" 
            underline="hover" 
            download
            sx={{
              fontSize: { xs: '0.75rem', sm: '1rem' }
            }}
          >
            Certificate of Formation
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default RightsReserved;