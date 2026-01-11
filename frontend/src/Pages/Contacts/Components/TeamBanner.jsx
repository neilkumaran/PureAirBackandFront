import React from "react";
import {
  Box,
  Typography,
  IconButton,
  Card,
  CardContent,
  Grid,
  ThemeProvider,
  Avatar,
  useMediaQuery,
} from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import InstagramIcon from "@mui/icons-material/Instagram";
import { lightTheme } from "../../../theme";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Anushka from "../../../../src/assets/Anushka.jpg";
import Tanvi from "../../../../src/assets/Tanvi.jpg";
import Shreeji from "../../../../src/assets/Shreeji.jpg";
import Aleena from "../../../../src/assets/Aleena.jpg";
import Bhav from "../../../../src/assets/Bhav.jpg";
import Shubh from "../../../../src/assets/Shubh.jpg";

const profiles = [
  {
    name: "Anushka Kamisetti",
    title: "Co-Founder/ CEO",
    description:
      "Hi, I'm Anushka! As CEO I lead the team with a vision of making a tangible impact on our communities. I also oversee most of the areas, and I am excited to work with many more people in the future. In my free time, I paint, binge Netflix, and spend time with my friends.",
    image: Anushka,
    linkedin: "http://www.linkedin.com/in/anushka-kamisetti-664216322",
    email: "anushka.kamisetti@gmail.com",
    instagram: "https://www.instagram.com/anushka.k105/",
  },
  {
    name: "Tanvi Nakirikanti",
    title: "Co-Founder/COO",
    description:
      "Hi, I'm Tanvi! As COO I oversee daily functions, optimize processes, and manage our schedule as an initiative. Additionally, I developed and launched our (old) website, enhancing our outreach and impact. I love to bake or cook in my free time, eat out with my friends, and play pickleball.",
    image: Tanvi,
    linkedin: "https://www.linkedin.com/in/tanvi-nakirikanti-7b3898320/",
    email: "mailto:mail2tanvin@gmail.com",
    instagram: "https://www.instagram.com/tanvi.nakirikanti",
  },
  {
    name: "Shreeji Patel",
    title: "Co-Founder/CMO",
    description:
      "Hello! I'm Shreeji, the Chief Marketing Officer. As CMO, I oversee design, communications, social media management, and public relations with other organizations and brands. I also handle communications with donors. In my free time, I enjoy painting and swimming.",
    image: Shreeji,
    linkedin: "https://www.linkedin.com/in/shreeji-patel-6130a1320/",
    email: "mailto:shreejipatel2026@gmail.com",
    instagram:
      "https://www.instagram.com/shreejipatel_08?igsh=bTA4YjQ0MGc0NWQw",
  },
  {
    name: "Aleena Mir",
    title: "Co-Founder/CSO",
    description:
      "Hey everyone! I'm Aleena & the CSO. I focus on the development, communication, and organization of the initiatives or ideas to produce future growth & expansion. I also oversee financial planning aspects. My hobbies include reading, baking, & spending time with loved ones.",
    image: Aleena,
    linkedin: "https://www.linkedin.com/in/aleena-mir-7264a0324?",
    email: "mailto:miraleena450@gmail.com",
    instagram:
      "https://www.instagram.com/aleena.mirr?igsh=MXhiZjBoOTJlcWtjdw==",
  },
  {
    name: "Bhavyansh Shivakoti",
    title: "CTO",
    description:
      "Hello! I'm Bhavyansh and the CTO of this organization. I focus on the development of the technical aspects of this platform. My role involves making advancements in the technologies used within this organization. In my free time, I like to go to the gym and spend time with friends and family. I look forward to enhancing this organization to the best it can be.",
    image: Bhav,
    linkedin: "https://www.linkedin.com/in/bhavyansh-shivakoti-3686b51b2/",
    email: "mailto:bhavyansh.shivakoti@mcvts.org",
    instagram:
      "https://www.instagram.com/oddstufs_bs/",
  },
  {
    name: "Shubh Potdar",
    title: "CFO",
    description:
      "Hello! I'm Shubh and the CFO of this organization. I direct the company financially, and I make sure we have the resources we need to support our mission.",
    image: Shubh,
    linkedin: "https://www.linkedin.com/in/bhavyansh-shivakoti-3686b51b2/",
    email: "mailto:bhavyansh.shivakoti@mcvts.org",
    instagram:
      "https://www.instagram.com/oddstufs_bs/",
  },
];

function ProfileCard({ profile }) {
  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Avatar
        src={profile.image}
        alt={profile.name}
        sx={{
          width: 150,
          height: 200,
          border: 3,
          borderColor: "primary.main",
          boxShadow: 3,
          mb: -6,
          mx: "auto",
          zIndex: 1,
          position: "relative",
          top:10
        }}
      />
      <Card
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column", pt: 8 }}
      >
        <CardContent
          sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}
        >
          <Typography variant="subtitle1" component="div" align="center">
            {profile.title}
          </Typography>
          <Typography variant="h6" component="div" align="center">
            {profile.name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ flexGrow: 1, overflow: "auto", fontSize: "0.75rem" }}
          >
            {profile.description}
          </Typography>
          <Box
            sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 1 }}
          >
            <IconButton
              href={profile.linkedin}
              target="_blank"
              aria-label="LinkedIn"
              size="small"
              sx={{ color: "primary.main" }}
            >
              <LinkedInIcon fontSize="small" />
            </IconButton>
            <IconButton
              href={`mailto:${profile.email}`}
              aria-label="Email"
              size="small"
              sx={{ color: "primary.main" }}
            >
              <EmailIcon fontSize="small" />
            </IconButton>
            <IconButton
              href={profile.instagram}
              target="_blank"
              aria-label="Instagram"
              size="small"
              sx={{ color: "primary.main" }}
            >
              <InstagramIcon fontSize="small" />
            </IconButton>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

function TeamBanner() {
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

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
    <ThemeProvider theme={lightTheme}>
      <Box
        sx={{
          bgcolor: "background.default",
          py: { xs: 4, md: 6 },
          px: { xs: 2, md: 4 },
        }}
      >
        <Typography
          variant="h3"
          component="div"
          align="center"
          sx={{
            color: "primary.dark",
            mb: { xs: 2, md: 3 },
            fontFamily: '"Bebas Neue"',
            fontSize: isMobile ? '3rem' : '5.5rem',
            fontWeight: 700,
          }}
        >
          Our Team
        </Typography>
        {isMobile ? (
          <Slider {...settings}>
            {profiles.map((profile, index) => (
              <Box key={index} sx={{ px: 1 }}>
                <ProfileCard profile={profile} />
              </Box>
            ))}
          </Slider>
        ) : (
          <Grid 
            container 
            spacing={4} 
            justifyContent="center"
            sx={{ maxWidth: '1200px', mx: 'auto' }}
          >
            {profiles.map((profile, index) => (
              <Grid item key={index} xs={12} sm={6} md={4}>
                <ProfileCard profile={profile} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </ThemeProvider>
  );
}

export default TeamBanner;
