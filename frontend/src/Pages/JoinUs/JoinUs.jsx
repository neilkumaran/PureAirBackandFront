import React from 'react';
import RightsReserved from '../GlobalComponents/RightsReserved';
import JoinBanner from './Components/JoinBanner';
import Initiative from './Components/Initiative';
import DonateBanner from './Components/DonateBanner';
import DonatePls from './Components/DonatePls';

const JoinUs = () => {
    return (
        <div>
            <JoinBanner />

            <DonateBanner />
            <Initiative />
            <DonatePls />
            <RightsReserved />
        </div>
    );
};

export default JoinUs;