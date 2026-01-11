import React from "react";
import { Box, Button, Typography, Container, Grid, Fade } from "@mui/material";
import { styled } from "@mui/system";
import { Link } from "react-router-dom";

const StyledButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(1),
  padding: theme.spacing(1, 3),
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "scale(1.05)",
  },
}));

const MoreInfo = () => {
  return (
    <Box sx={{ backgroundColor: "background.default", py: 8 }}>
      <Container maxWidth="lg">
        <Fade in={true} timeout={1000}>
          <Typography
            variant="h2"
            sx={{
              textAlign: "center",
              mb: 6,
              color: "text.primary",
              fontFamily: "Bebas Neue, sans-serif",
              fontSize: { xs: "2.5rem", md: "3.5rem" },
            }}
          >
            More Information
          </Typography>
        </Fade>
        <Box display="flex" justifyContent="center" sx={{ mb: 4 }}>
          <StyledButton
            variant="contained"
            color="secondary"
            component={Link}
            to="/donate"
            rel="noopener noreferrer"
            sx={{ color: "white" }}
          >
            Donate Now
          </StyledButton>
        </Box>
        <Grid container spacing={4} justifyContent="center" sx={{ mb: 6 }}>
          <Grid item>
            <StyledButton
              variant="contained"
              color="primary"
              component="a"
              href="https://vapingresearch.tiiny.site/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: "white" }}
            >
              Read our Research
            </StyledButton>
          </Grid>
          <Grid item>
            <StyledButton
              variant="contained"
              color="primary"
              component={Link}
              to="/our-mission"
              sx={{ color: "white" }}
            >
              Read our Mission
            </StyledButton>
          </Grid>
          <Grid item>
            <StyledButton
              variant="contained"
              color="primary"
              component="a"
              href="https://www.canva.com/design/DAGFNONkCJg/IIn5BCMWyotce8lX3DgV_g/edit"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: "white" }}
            >
              Check out our Presentation
            </StyledButton>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MoreInfo;