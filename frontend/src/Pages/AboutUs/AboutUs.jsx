import React from 'react';
import RightsReserved from '../GlobalComponents/RightsReserved'
import OurStory from './Components/OurStory';
import MoreInfo from './Components/MoreInfo';

function Home() {
  return (
    <div className="mt-10">
        <OurStory />
        <MoreInfo />
        <RightsReserved />
    </div>
  );
}

export default Home;