import React, { useState, useEffect } from 'react';
import { IconButton } from '@mui/material';
import { ArrowDownward as ArrowDownwardIcon } from '@mui/icons-material';
import WelcomeBackground from '../../../assets/WelcomeBackground.jpg'; // <-- Adjusted import

const Welcome = () => {
  const [showArrow, setShowArrow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowArrow(window.scrollY < 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative h-2/3 w-screen m-0 p-0 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url(${WelcomeBackground})` }} // <-- Use JS var
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(1,50,32,0.75)] to-[rgba(135,105,172,0.65)] z-10" />
      <div className="relative z-20 h-full w-full flex flex-col justify-start items-center pt-[15vh] px-4">
        <h1 
          className="text-white text-center text-7xl md:text-9xl lg:text-9xl font-bebas mb-4"
          style={{
            textShadow: '0 0 20px rgba(135,105,172,0.5)',
            animation: 'glow 2s ease-in-out infinite alternate'
          }}
        >
          Pure Air Project
        </h1>
        <br />
        <h1 
          className="text-white text-center text-4xl md:text-5xl lg:text-6xl font-bebas mb-2"
          style={{
            textShadow: '0 0 15px rgba(231,215,252,0.4)',
          }}
        >
          Rewrite the Future
        </h1>
        <h1 
          className="text-white text-center text-4xl md:text-5xl lg:text-6xl font-bebas mb-8"
          style={{
            textShadow: '0 0 15px rgba(231,215,252,0.4)',
          }}
        >
          Erase Vaping
        </h1>
        {showArrow && (
          <IconButton
            className="mt-8 animate-pulse"
            sx={{ 
              color: 'white',
              '&:hover': {
                color: '#e7d7fc',
                backgroundColor: 'rgba(135,105,172,0.2)'
              }
            }}
          >
            <ArrowDownwardIcon 
              sx={{ 
                fontSize: { xs: '3rem', sm: '5rem', md: '7rem' },
                filter: 'drop-shadow(0 0 10px rgba(135,105,172,0.5))'
              }} 
            />
          </IconButton>
        )}
      </div>
      <style jsx>{`
        @keyframes glow {
          from {
            text-shadow: 0 0 20px rgba(135,105,172,0.5);
          }
          to {
            text-shadow: 0 0 30px rgba(231,215,252,0.8);
          }
        }
      `}</style>
    </div>
  );
};

export default Welcome;
