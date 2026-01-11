import React from 'react';
import Welcome from './Components/Welcome';
import RightsReserved from '../GlobalComponents/RightsReserved'
import News from './Components/News'
import NavigateBanner from './Components/NavigateBanner';

function Home() {
  return (
    <div style={{ position: 'relative' }}>
      <Welcome />
      <NavigateBanner />
      <News />
      <RightsReserved />
    </div>
  );
}

export default Home;