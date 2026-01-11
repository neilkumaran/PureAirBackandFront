import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import initiativeImage from "../../../assets/startChapter.png";

const StyledCard = styled(Card)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  transition: "all 0.3s",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: theme.shadows[10],
  },
}));

const ImageContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[5],
  height: "300px",
  [theme.breakpoints.down("md")]: {
    height: "200px",
  },
}));

const StyledImg = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

const Initiative = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <StyledCard>
        <Grid container>
          {/* Left side - Content */}
          <Grid item xs={12} md={6}>
            <CardContent
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h3"
                component="h2"
                sx={{
                  mb: 2,
                  fontFamily: '"Bebas Neue"',
                  color: "primary.main",
                }}
              >
                Start a Chapter!
              </Typography>
              <Typography variant="body1" sx={{ mb: 4, color: "text.secondary" }}>
              Are you <strong>passionate</strong> about making a <strong>difference</strong> in your <strong>community</strong>? We’re thrilled to help you start your own <strong>chapter</strong> of <strong>Pure Air Project</strong>. By launching a <strong>chapter</strong>, you’ll play a <strong>vital</strong> role in <strong>reaching out, supporting, and educating</strong> local communities about the <strong>dangers of vaping</strong>. Your <strong>leadership</strong> can help expand our <strong>mission</strong> and create lasting <strong>change</strong>.
              </Typography>
              <Button
                component={Link}
                to="https://docs.google.com/forms/d/e/1FAIpQLScmxsXh9yLWRe6JWmzvYFGwpeWRqGzEH-GKCOlnmlA7KIbTHQ/viewform"
                variant="contained"
                color="secondary"
                size="large"
                sx={{
                  alignSelf: "flex-start",
                  px: 4,
                  py: 1.5,
                  fontSize: "1.25rem",
                  fontFamily: '"Bebas Neue"',
                  borderRadius: "10px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 8px rgba(0,0,0,0.2)",
                  },
                }}
              >
                Start Your Own Chapter
              </Button>
            </CardContent>
          </Grid>

          {/* Right side - Image */}
          <Grid item xs={12} md={6}>
            <ImageContainer>
              <StyledImg src={initiativeImage} alt="Initiative" />
            </ImageContainer>
          </Grid>
        </Grid>
      </StyledCard>
    </Container>
  );
};

export default Initiative;
