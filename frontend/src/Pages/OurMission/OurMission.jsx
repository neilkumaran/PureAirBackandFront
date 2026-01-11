import React from 'react';
import RightsReserved from '../GlobalComponents/RightsReserved';
import OurValues from './Components/OurValues';
import PlanBanner from './Components/PlanBanner';
import Info from './Components/Info';
import ImpactNav from './Components/ImpactNav';

const OurMission = () => {
    return (
        <div>
            <OurValues />
            <ImpactNav />
            <PlanBanner />
            <Info />
            <RightsReserved />
        </div>
    );
};

export default OurMission;