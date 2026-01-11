import React from "react";
import { Box, Typography, Container, useTheme, useMediaQuery } from "@mui/material";

const DonateBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        bgcolor: theme.palette.secondary.main,
        color: theme.palette.background.paper,
        minHeight: "36vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: { xs: "56px", sm: "64px" }, // Add top padding to account for navbar
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-50%",
          left: "-50%",
          right: "-50%",
          bottom: "-50%",
          background: `radial-gradient(circle, ${theme.palette.secondary.light} 0%, ${theme.palette.secondary.main} 70%)`,
          opacity: 0.7,
          animation: "rotate 15s linear infinite",
        },
        "@keyframes rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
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
              textShadow: `2px 2px 4px ${theme.palette.secondary.dark}`,
              animation: "fadeIn 1s ease-out",
              "@keyframes fadeIn": {
                from: { opacity: 0 },
                to: { opacity: 1 },
              },
            }}
          >
            DONATE NOW
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: '"Bebas Neue"',
              fontSize: isMobile ? "1.2rem" : { sm: "3rem", md: "2rem" },
              color: theme.palette.background.paper,
              textShadow: `1px 1px 2px ${theme.palette.secondary.dark}`,
              animation: "fadeIn 1.5s ease-out",
              "@keyframes fadeIn": {
                from: { opacity: 0 },
                to: { opacity: 1 },
              },
            }}
          >
            Make a Difference. Your contributions help us a lot!
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default DonateBanner;