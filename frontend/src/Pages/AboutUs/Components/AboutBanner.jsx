import React from 'react';
import { useTheme, useMediaQuery } from '@mui/material';

const AboutBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <div
      className="relative h-[36vh] overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: theme.palette.primary.main }}
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="absolute"
            style={{
              backgroundColor: theme.palette.background.paper,
              width: `${Math.random() * 40 + 20}px`, // Random width between 20px and 60px
              height: `${Math.random() * 40 + 20}px`, // Random height between 20px and 60px
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.3, // Random opacity between 0.3 and 0.8
              transform: 'rotate(45deg)',
              animation: `float ${Math.random() * 10 + 10}s ease-in-out ${i * -0.7}s infinite`, // Random duration between 10s and 20s
            }}
          />
        ))}
      </div>

      {/* Mission text */}
      <h1
        className="relative z-10 text-center px-4 font-bebas"
        style={{
          color: theme.palette.background.paper,
          fontSize: isMobile ? '3rem' : '5.5rem',
          fontWeight: 700,
          textShadow: `2px 2px 4px ${theme.palette.primary.dark}`,
        }}
      >
        About Us
      </h1>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translate(0, 0) rotate(45deg);
          }
          50% {
            transform: translate(10px, 10px) rotate(45deg);
          }
          100% {
            transform: translate(0, 0) rotate(45deg);
          }
        }
      `}</style>
    </div>
  );
};

export default AboutBanner;