import React from 'react';
import { Box } from '@mui/material'; 
import TeamBanner from './Components/TeamBanner';
import ContactsBanner from './Components/ContactBanner';
import ContactTeam from './Components/ContactTeam';
import ContributeBanner from './Components/ContributeBanner';
import RightsReserved from '../GlobalComponents/RightsReserved';
import ContactForm from '../GlobalComponents/Form';

function Contacts() {
  return (
    <div>
      <ContactsBanner />
      <Box sx={{ my: 4 }}>
        <ContactTeam />
      </Box>
      <Box sx={{ my: 4 }}> 
        <ContributeBanner />
      </Box>
      <Box sx={{ my: 4 }}> 
        <TeamBanner />
      </Box>
      <Box sx={{ my: 4 }}> 
        <ContactForm />
      </Box>
      <RightsReserved />
    </div>
  );
}

export default Contacts;