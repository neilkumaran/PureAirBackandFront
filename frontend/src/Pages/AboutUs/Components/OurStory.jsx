import React from "react";
import {
  useTheme,
  useMediaQuery,
  Typography,
  Box,
  Card,
  CardContent,
  Button, 
} from "@mui/material";
import { Link } from "react-router-dom"; 
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import Logo from "../../../assets/Logo.png";
import Slider from 'react-slick';
// image imports
import Volunteer from "../../../assets/Volunteer.jpg";
import OurMission from "../../../assets/OurMission.jpg";
import Knollwood from "../../../assets/Knollwood.jpg";
import Donate from "../../../assets/Donate.jpg";
import OurWorkBackground from "../../../assets/OurWorkBackground.jpg";
import WelcomeBackground from "../../../assets/WelcomeBackground.jpg";
const OurStory = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const timelineItems = [
    {
      title: "The Beginning",
      content:
        "Pure Air Project Inc was founded by four high school students in New Jersey: Anushka, Tanvi, Shreeji, and Aleena. While brainstorming research topics in their college level AP Capstone class, they stumbled upon the topic of the rapidly growing vaping epidemic in their community.",
      img: Volunteer,
    },
    {
      title: "Research Phase",
      content:
        "As high school students, vaping was not a foreign topic. They constantly experienced their classmates or friends sneaking out of class to vape in the bathrooms or in the hallways. After doing some surface level research, they chose to continue with vaping as their topic after finding out the gruesome effects addiction has on the body.",
      img: OurMission,
    },
    {
      title: "In-Depth Study",
      content:
        "They dove into deeper research as they compiled over 40 different sources and studies into their four different research papers.",
      img: Knollwood,
    },
    {
      title: "Taking Action",
      content:
        "Eventually, vaping became more than just a topic for a research paper. They wanted to use all of their knowledge and findings into educating their peers of the dangers of vaping.",
      img: Donate,
    },
    {
      title: "Community Engagement",
      content:
        "Soon after they scheduled a meeting with the Parsippany Troy-Hills Board of Education and spoke with administration to possibly find a solution and put an end to vaping. It was amazing for them to have received support and praise from administration.",
      img: OurWorkBackground,
    },
    {
      title: "Ongoing Impact",
      content:
        "They were delighted to have teenagers share their perspectives on the ongoing vaping problem in the district. Since then Pure Air Project has hosted several anti-vaping seminars in the community; ranging from kids to teens to parents and grandparents!",
      img: WelcomeBackground,
    },
    {
      title: "Future Goals",
      content:
        "With your support, we aim to expand our impact by installing vape detectors in schools across New Jersey. These detectors are crucial in creating safer environments for students. Your donations will also help us conduct more educational seminars and develop comprehensive anti-vaping programs. Join us in making schools safer and healthier for everyone.",
      img: Donate,
      hasButton: true,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    appendDots: (dots) => (
      <div
        style={{
          position: "absolute",
          bottom: "-10px",
          width: "100%",
        }}
      >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
  };

  return (
    <>
      <div
        className="relative h-[36vh] overflow-hidden flex items-center justify-center mb-8"
        style={{ backgroundColor: "#8A1B6A", marginTop: '-2.5rem', width: '100%' }}
      >
        <div className="absolute inset-0">
          {(() => {
            const COUNT = 18;
            const cols = isMobile ? 3 : 6;
            const rows = Math.ceil(COUNT / cols);
            const jitter = isMobile ? 0.6 : 0.45;

            return Array.from({ length: COUNT }).map((_, i) => {
              const row = Math.floor(i / cols);
              const col = i % cols;
              const stagger = (row % 2) * 0.5;
              const top = Math.min(
                95,
                ((row + 0.5 + (Math.random() - 0.5) * jitter) / rows) * 100
              );
              const left = Math.min(
                95,
                ((col + 0.5 + (Math.random() - 0.5) * jitter + stagger) / cols) * 100
              );
              const size = Math.round((isMobile ? 32 : 44) + Math.random() * 36);
              const opacity = +(Math.random() * 0.45 + 0.25).toFixed(2);
              const duration = +(6 + Math.random() * 8).toFixed(2);
              const delay = +(Math.random() * -6).toFixed(2);
              const rotation = Math.round((Math.random() * 90) - 45);

              return (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    backgroundColor: '#5e0645',
                    width: `${size}px`,
                    height: `${size}px`,
                    top: `${top}%`,
                    left: `${left}%`,
                    opacity,
                    ['--rot']: `${rotation}deg`,
                    animation: `float ${duration}s ease-in-out ${delay}s infinite`,
                  }}
                />
              );
            });
          })()}
        </div>

        <Box
          className="relative z-10 text-center font-bebas"
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            justifyItems: 'center',
            gap: 2,
            color: '#fff',
            fontWeight: 700,
            letterSpacing: '0.05em',
            textShadow: `2px 2px 4px ${theme.palette.primary.dark}`,
            whiteSpace: 'nowrap',
            fontSize: isMobile ? '3rem' : '5.5rem',
            width: '100%',
            px: 2,
          }}
        >
          <Box component="span" sx={{ fontSize: 'inherit', lineHeight: 1, textAlign: 'right', width: '100%' }}>
            THE
          </Box>
          <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center' }}>
            <img src={Logo} alt="Pure Air Project Logo" style={{ width: isMobile ? 64 : 96, height: isMobile ? 64 : 96, display: 'block' }} />
          </Box>
          <Box component="span" sx={{ fontSize: 'inherit', lineHeight: 1, textAlign: 'left', width: '100%' }}>
            STORY
          </Box>
        </Box>

        <style>{`
          @keyframes float {
            0% { transform: translate(0, 0) rotate(var(--rot,45deg)); }
            50% { transform: translate(8px, 8px) rotate(var(--rot,45deg)); }
            100% { transform: translate(0, 0) rotate(var(--rot,45deg)); }
          }
        `}</style>
      </div>

      <Box className="p-4 md:p-8">
      {/* removed duplicate h1 under banner to keep single horizontal banner title */}
      {isMobile ? (
        <Box className="relative">
          <Slider {...settings}>
            {timelineItems.map((item, index) => (
              <Box key={index} className="p-4">
                <Card className="mb-4">
                  <CardContent>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        fontSize: "1.5rem",
                        textAlign: "justify",
                        color: "#71B793", // Light Green
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontSize: "1.2rem", textAlign: "justify", color: "#507060" }} // Darker Green
                    >
                      {item.content}
                    </Typography>
                    <img src={item.img} alt={item.title} />
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Slider>
        </Box>
      ) : (
        <Timeline position="alternate">
          {timelineItems.map((item, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot style={{ backgroundColor: "#71B793" }} />
                {index < timelineItems.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                <Card className="shadow-lg mb-4 border-4 border-[#507060] hover:scale-110 transition duration-300 ease-in-out">
                  <CardContent>
                    <div className="flex flex-col xl:flex-row">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="mb-4 xl:mb-0 xl:mr-4 w-full xl:w-1/2 xxl:w-3/4 object-cover"
                        width="400"
                      />
                      <div>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: "bold",
                            fontSize: "1.5rem",
                            textAlign: "justify",
                            margin: "25px",
                            color: "#8A1B6A", // Purple
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontSize: "1.2rem",
                            textAlign: "justify",
                            margin: "25px",
                            color: "#507060", // Darker Green
                          }}
                        >
                          {item.content}
                        </Typography>
                        {item.hasButton && (
                          <Button
                            component={Link}
                            to="/donate"
                            variant="contained"
                            sx={{
                              mt: 2,
                              bgcolor: "#2FAD3B", // Dark Green
                              color: "white",
                              "&:hover": {
                                bgcolor: "#71B793", // Light Green
                              },
                              margin: "25px",
                              fontFamily: '"Bebas Neue"',
                              fontSize: "1.2rem",
                              padding: "10px 30px",
                            }}
                          >
                            Support Our Mission
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      )}
    </Box>
    </>
  );
};

export default OurStory;
