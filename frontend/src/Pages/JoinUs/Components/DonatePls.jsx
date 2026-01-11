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
import initiativeImage from "../../../assets/volunteer.jpg";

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

const DonatePls = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 1 }}>
      <StyledCard>
        <Grid container>
          <Grid item xs={12} md={6}>
            <ImageContainer>
              <StyledImg src={initiativeImage} alt="Initiative" />
            </ImageContainer>
          </Grid>

          {/* Right side - Content */}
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
                Donate!
              </Typography>
              <Typography variant="body1" sx={{ mb: 4, color: "text.secondary" }}>
              <strong>Donations</strong> are <strong>vital</strong> to the <strong>continuation</strong> of <strong>Pure Air Project</strong> programs. ALL of the funds we received are used towards the <strong>continuation</strong> of <strong>our mission</strong>. With your <strong>help</strong> we can help fund <strong>vape detectors</strong> to be installed in <strong>schools</strong>, and keep our <strong>communities safe</strong>. Without your <strong>support</strong>, we wouldn’t be able to <strong>impact lives globally</strong>. <strong>Join us</strong> in the fight <strong>against vaping</strong> and help protect our future by <strong>supporting</strong> our <strong>educational and prevention</strong> efforts.
              </Typography>
              <Button
                component={Link}
                to="/donate"
                variant="contained"
                color="secondary"
                size="large"
                sx={{
                  alignSelf: { xs: 'flex-start', md: 'flex-end' },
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
                Donate Now!
              </Button>
            </CardContent>
          </Grid>
        </Grid>
      </StyledCard>
    </Container>
  );
};

export default DonatePls;
