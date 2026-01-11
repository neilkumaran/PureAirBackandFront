import React from "react";
import { Box, Typography, Container, useTheme, useMediaQuery } from "@mui/material";

const ContactBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
  bgcolor: theme.palette.primary.main,
  color: theme.palette.background.paper,
  height: "36vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-50%",
          left: "-50%",
          right: "-50%",
          bottom: "-50%",
          background: `radial-gradient(circle, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 70%)`,
          opacity: 0.7,
          animation: "pulse 15s ease-in-out infinite alternate",
        },
        "@keyframes pulse": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
      }}
    >
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          sx={{
            textAlign: "center",
            position: "relative",
          }}
        >
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.05em",
              lineHeight: 1.2,
              mb: 3,
              fontFamily: '"Bebas Neue"',
              fontSize: isMobile ? '3rem' : '5.5rem',
              color: theme.palette.background.paper,
              textShadow: `2px 2px 4px ${theme.palette.primary.dark}`,
              animation: "slideIn 0.5s ease-out",
              "@keyframes slideIn": {
                from: { transform: "translateY(-20px)", opacity: 0 },
                to: { transform: "translateY(0)", opacity: 1 },
              },
            }}
          >
            CONTACT US
          </Typography>
        </Box>
      </Container>
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
          overflow: "hidden",
          opacity: 0.5, // Increase opacity for better visibility
        }}
      >
        {[...Array(20)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: "2px",
              top: 0,
              bottom: 0,
              left: `${i * 5}%`,
              background: `linear-gradient(to bottom, transparent, ${theme.palette.secondary.main}, transparent)`, // Use secondary main color for purple
              animation: `moveVertical ${10 + i * 0.5}s ease-in-out infinite`,
              "@keyframes moveVertical": {
                "0%, 100%": { transform: "translateY(-100%)" },
                "50%": { transform: "translateY(100%)" },
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ContactBanner;