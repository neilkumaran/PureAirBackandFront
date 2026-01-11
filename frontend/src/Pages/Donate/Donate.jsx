import React from 'react';
import DonateBanner from './Components/DonateBanner';
import Support from './Components/Support';
import FAQ from './Components/FAQ';
import FormNPie from './Components/FormNPie';
import RightsReserved from '../GlobalComponents/RightsReserved';

const Donate = () => {
    return (
        <div>
            <DonateBanner />
            <Support />
            <FormNPie />
            <FAQ />
            <RightsReserved />
        </div>
    );
};

export default Donate;