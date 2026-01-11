import React from "react";
import {
  Box,
  Typography,
  Container,
  useTheme,
  useMediaQuery,
} from "@mui/material";

const MissionBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        position: "relative",
        height: "36vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "black",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
        <Box sx={{ textAlign: "center" }}>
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
              fontWeight: 700,
              color: "#FFFFFF",
              textShadow: `
                0 0 10px #8A1B6A,
                0 0 20px #8A1B6A,
                0 0 30px #8A1B6A,
                0 0 40px #8A1B6A
              `,
              animation: "fadeIn 1s ease-out",
              "@keyframes fadeIn": {
                from: { opacity: 0 },
                to: { opacity: 1 },
              },
            }}
          >
            OUR MISSION
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default MissionBanner;
