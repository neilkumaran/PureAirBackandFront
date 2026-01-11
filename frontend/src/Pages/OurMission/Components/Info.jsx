import React from 'react';
import OurMissionImage from '../../../assets/OurMission.jpg';

const InfoSection = () => {
    return (
        <section className="py-16" style={{ backgroundColor: '#ebe0fa' }}>
            <div className="container mx-auto flex flex-col md:flex-row items-center">
                {/* Text content section */}
                <div className="md:w-1/2 justify-center px-8">
                    <h1 className="text-black text-6xl font-bebas font-bold mb-6 text-center leading-tight">
                        Starting Conversations & Spreading Awareness For A Stronger Tomorrow
                    </h1>
                    <p className="text-black-300 text-lg leading-relaxed mb-6">
                        Pure Air Project Inc is a registered youth-led nonprofit working towards creating anti-vaping conversations and spreading awareness about drug abuse. As an initiative based in New Jersey, we are committed to helping and educating people of all ages in our community.
                    </p>
                    <p className="text-black-300 text-lg leading-relaxed mb-6">
                        Our mission is to lead the fight against the vaping epidemic by raising funds to install vaping detectors in schools. These detectors are crucial in creating a safer and healthier environment for students, helping to identify and address vaping activities early. By investing in this essential technology, we aim to curb the rise of vaping among youth and promote a healthier, smoke-free future. Join us in this vital effort to protect our children and foster a positive learning environment.
                    </p>
                    <a 
                        href="https://www.paypal.com/donate?hosted_button_id=FLUPUZC9J3TLL" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-block bg-[#71B793] text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-[#507060] transition-colors"
                    >
                        Help Our Cause
                    </a>
                </div>
                {/* Image section */}
                <div className="md:w-1/2 mt-8 md:mt-0 md:ml-8 border-8 rounded-3xl transition-transform duration-300 transform hover:scale-105">
                    <img
                        src={OurMissionImage}
                        alt="Our Mission"
                        className="w-full h-auto rounded-xl shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
};

export default InfoSection;
