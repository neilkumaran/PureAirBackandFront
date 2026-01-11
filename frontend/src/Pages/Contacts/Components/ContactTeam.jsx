import React from "react";
import {
  Box,
  Typography,
  Container,
  Link,
  Grid,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import InstagramIcon from "@mui/icons-material/Instagram";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ContactItem = ({ icon, title, description, info, link }) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      p: 2,
      bgcolor: "background.paper",
      borderRadius: 2,
      boxShadow: 1,
      transition: "all 0.3s",
      "&:hover": { boxShadow: 3 },
      height: "100%",
      maxHeight: "200px",
    }}
  >
    <Box sx={{ bgcolor: "secondary.light", p: 1, borderRadius: "50%", mb: 1 }}>
      {icon}
    </Box>
    <Typography
      variant="h6"
      sx={{ color: "text.primary", fontWeight: "bold", mb: 1 }}
    >
      {title}
    </Typography>
    <Typography
      variant="body2"
      sx={{ mb: 1, color: "text.secondary", fontSize: "0.8rem" }}
    >
      {description}
    </Typography>
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      underline="hover"
      sx={{
        color: "text.pink500",
        fontWeight: "bold",
        "&:hover": { color: "secondary.dark" },
        fontSize: "0.9rem",
      }}
    >
      {info}
    </Link>
  </Box>
);

const ContactTeam = () => {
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
  };

  return (
    <Box
      sx={{
        height: "auto", // Adjust height to auto
        bgcolor: "linear-gradient(to right, #e0f7fa, #fce4ec)", // Original gradient color
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
        py: 4,
            }}
          >
            <Container
        maxWidth="lg"
        sx={{ display: "flex", flexDirection: "column" }}
            >
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontFamily: '"Bebas Neue"',
            color: "text.primary",
            mb: 2,
            fontSize: { xs: "2rem", md: "4rem" },
          }}
        >
          Get in Touch
        </Typography>
        <Box sx={{ flexGrow: 1, overflow: "hidden" }}>
          {" "}
          {isMobile ? (
            <Slider {...settings}>
              {[
                {
                  icon: (
                    <EmailIcon
                      sx={{ color: "secondary.main", fontSize: "2rem" }}
                    />
                  ),
                  title: "Email",
                  description:
                    "Drop us an email to spark change and join our mission of empowerment.",
                  info: "pureairprojectteam@gmail.com",
                  link: "mailto:pureairprojectteam@gmail.com",
                },
                {
                  icon: (
                    <PhoneIcon
                      sx={{ color: "secondary.main", fontSize: "2rem" }}
                    />
                  ),
                  title: "Phone",
                  description:
                    "Reach out to connect, support, and transform lives with just one call.",
                  info: "646-691-4577",
                  link: "tel:+16466914577",
                },
                {
                  icon: (
                    <InstagramIcon
                      sx={{ color: "secondary.main", fontSize: "2rem" }}
                    />
                  ),
                  title: "Socials",
                  description:
                    "Drop us a follow and be sure to DM us with any questions you have.",
                  info: "@pure.airproject",
                  link: "https://www.instagram.com/pure.airproject",
                },
              ].map((item, index) => (
                <Box key={index} sx={{ px: 1 }}>
                  <ContactItem {...item} />
                </Box>
              ))}
            </Slider>
          ) : (
            <Grid container spacing={2}>
              {[
                {
                  icon: (
                    <EmailIcon
                      sx={{ color: "secondary.main", fontSize: "2rem" }}
                    />
                  ),
                  title: "Email",
                  description:
                    "Drop us an email to spark change and join our mission of empowerment.",
                  info: "pureairprojectteam@gmail.com",
                  link: "mailto:pureairprojectteam@gmail.com",
                },
                {
                  icon: (
                    <PhoneIcon
                      sx={{ color: "secondary.main", fontSize: "2rem" }}
                    />
                  ),
                  title: "Phone",
                  description:
                    "Reach out to connect, support, and transform lives with just one call.",
                  info: "646-691-4577",
                  link: "tel:+16466914577",
                },
                {
                  icon: (
                    <InstagramIcon
                      sx={{ color: "secondary.main", fontSize: "2rem" }}
                    />
                  ),
                  title: "Socials",
                  description:
                    "Drop us a follow and be sure to DM us with any questions you have.",
                  info: "@pure.airproject",
                  link: "https://www.instagram.com/pure.airproject",
                },
              ].map((item, index) => (
                <Grid item xs={12} sm={4} key={index}>
                  <ContactItem {...item} />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default ContactTeam;
