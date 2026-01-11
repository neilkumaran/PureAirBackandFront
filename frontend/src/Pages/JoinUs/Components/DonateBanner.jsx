import React from "react";
import { Box, Typography, Button, Container, Grid, Card, CardContent } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Link } from 'react-router-dom';
import donateImage from "../../../assets/Donate.jpg";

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
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[5],
  height: '300px',
  [theme.breakpoints.down('md')]: {
    height: '200px',
  },
}));

const StyledImg = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

const DonateBanner = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <StyledCard>
        <Grid container>
          {/* Left side - Image */}
          <Grid item xs={12} md={6}>
            <ImageContainer>
              <StyledImg src={donateImage} alt="Donate" />
            </ImageContainer>
          </Grid>
          
          {/* Right side - Content */}
          <Grid item xs={12} md={6}>
            <CardContent sx={{ 
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <Typography 
                variant="h3" 
                component="h2" 
                sx={{ 
                  mb: 2,
                  fontFamily: '"Bebas Neue"',
                  color: 'primary.main'
                }}
              >
                Become a PVSA Volunteer!
              </Typography>
              <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
                Work with us to <strong>reach out, support</strong>, and <strong>educate</strong> more <strong>communities</strong> about <strong>vaping</strong> - all while earning <strong>Volunteer Hours</strong>.
                Rewrite the future and <strong>help us</strong> make a <strong>difference</strong> in your very own <strong>community!</strong>
              </Typography>
              <Button
                component={Link}
                to="https://docs.google.com/forms/d/e/1FAIpQLScSUQzco6JVs1-RabJd0B0y_tILAPXbb70_y1EedlAK02tmGw/viewform"
                variant="contained"
                color="secondary"
                size="large"
                sx={{
                    alignSelf: { xs: 'flex-start', md: 'flex-end' },
                    px: 4,
                    py: 1.5,
                    fontSize: '1.25rem',
                    fontFamily: '"Bebas Neue"',
                    borderRadius: '10px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 8px rgba(0,0,0,0.2)',
                    },
                  }}
              >
                Volunteer Now!
              </Button>
            </CardContent>
          </Grid>
        </Grid>
      </StyledCard>
    </Container>
  );
};

export default DonateBanner;