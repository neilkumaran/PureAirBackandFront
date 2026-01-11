import React from 'react';
import { useTheme, useMediaQuery } from '@mui/material';

const JoinUsBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <div
      className="relative h-[36vh] overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: "#71B793" }}
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        {(() => {
          const COUNT = 20;
          const cols = isMobile ? 3 : 6;
          const rows = Math.ceil(COUNT / cols);
          const jitter = isMobile ? 0.6 : 0.45;

          return Array.from({ length: COUNT }).map((_, i) => {
            const row = Math.floor(i / cols);
            const col = i % cols;
            const stagger = (row % 2) * 0.5;
            const top = Math.min(
              95,
              ((row + 0.5 + (Math.random() - 0.5) * jitter) / rows) * 100
            );
            const left = Math.min(
              95,
              ((col + 0.5 + (Math.random() - 0.5) * jitter + stagger) / cols) * 100
            );
            const size = Math.round((isMobile ? 36 : 48) + Math.random() * 40);
            const opacity = +(Math.random() * 0.45 + 0.3).toFixed(2);
            const duration = +(7 + Math.random() * 9).toFixed(2);
            const delay = +(Math.random() * -6).toFixed(2);
            const rotation = Math.round((Math.random() * 90) - 45);

            return (
              <div
                key={i}
                className="absolute"
                style={{
                  backgroundColor: '#044d27',
                  width: `${size}px`,
                  height: `${size}px`,
                  top: `${top}%`,
                  left: `${left}%`,
                  opacity,
                  ['--rot']: `${rotation}deg`,
                  animation: `float ${duration}s ease-in-out ${delay}s infinite`,
                }}
              />
            );
          });
        })()}
      </div>

      {/* Mission text */}
      <h1
        className="relative z-10 text-center px-4 font-bebas"
        style={{
          color: theme.palette.background.paper,
          fontSize: isMobile ? '3rem' : '5.5rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
          textShadow: `2px 2px 4px ${theme.palette.primary.dark}`,
        }}
      >
        Join Us
      </h1>

      <style>{`
        @keyframes float {
          0% {
            transform: translate(0, 0) rotate(var(--rot,45deg));
          }
          50% {
            transform: translate(10px, 10px) rotate(var(--rot,45deg));
          }
          100% {
            transform: translate(0, 0) rotate(var(--rot,45deg));
          }
        }
      `}</style>
    </div>
  );
};

export default JoinUsBanner;