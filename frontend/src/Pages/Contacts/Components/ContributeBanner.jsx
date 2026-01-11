import React from "react";
import { Box, Typography, Button, Container, Grid, useMediaQuery, useTheme } from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import DonateImage from "../../../assets/Donate.jpg";
import VolunteerImage from "../../../assets/Volunteer.jpg";

const ContributeItem = ({ image, description, buttonText, buttonLink }) => (
  <Box sx={{
    bgcolor: 'background.paper',
    p: 2,
    borderRadius: 2,
    boxShadow: 1,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  }}>
    <img
      src={image}
      alt={description}
      style={{
        width: '100%',
        height: '120px',
        objectFit: 'cover',
        borderRadius: '4px',
        marginBottom: '8px',
      }}
    />
    <Typography
      variant="body2"
      sx={{
        color: 'text.primary',
        mb: 1,
        flexGrow: 1,
        fontSize: '0.8rem',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
      }}
    >
      {description}
    </Typography>
    <Button
      variant="contained"
      sx={{
        bgcolor: 'secondary.main',
        '&:hover': { bgcolor: 'secondary.dark' },
        color: 'white',
        fontWeight: 'bold',
        py: 1,
        px: 2,
        borderRadius: '9999px',
        alignSelf: 'flex-start',
        fontSize: '0.7rem',
      }}
      href={buttonLink}
    >
      {buttonText}
    </Button>
  </Box>
);

const ContributeBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <Box sx={{
      height: 'auto', // Adjust height to auto
      bgcolor: 'primary.dark',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      py: 4, // Added padding to top and bottom
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <Typography
              variant="h4"
              sx={{
                color: 'white',
                fontFamily: '"Bebas Neue"',
                mb: { xs: 2, md: 0 },
                fontSize: isMobile ? '3rem' : '5.5rem',
                fontWeight: 700,
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              CONTRIBUTE TO OUR MISSION
            </Typography>
          </Grid>
          <Grid item xs={12} md={8}>
            <Box sx={{ overflow: 'hidden' }}>
              {isMobile ? (
                <Slider {...settings}>
                  <ContributeItem
                    image={DonateImage}
                    description="Donating is one of the biggest ways you can help our cause. Your donation will contribute to buying vape detectors for schools, organizing outreaches, and more."
                    buttonText="DONATE"
                    buttonLink="/donate"
                  />
                  <ContributeItem
                    image={VolunteerImage}
                    description="Become a Pure Air Project volunteer today and make a difference in combating the ongoing vaping epidemic and educating the lives of today and tomorrow."
                    buttonText="VOLUNTEER"
                    buttonLink="#"
                  />
                </Slider>
              ) : (
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <ContributeItem
                      image={DonateImage}
                      description="Donating is one of the biggest ways you can help our cause. Your donation will contribute to buying vape detectors for schools, organizing outreaches, and more."
                      buttonText="DONATE"
                      buttonLink="/donate"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <ContributeItem
                      image={VolunteerImage}
                      description="Become a Pure Air Project volunteer today and make a difference in combating the ongoing vaping epidemic and educating the lives of today and tomorrow."
                      buttonText="VOLUNTEER"
                      buttonLink="#"
                    />
                  </Grid>
                </Grid>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ContributeBanner;