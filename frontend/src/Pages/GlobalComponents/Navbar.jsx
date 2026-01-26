/**
 * Main Navigation Bar
 * 
 * Responsive navbar with:
 * - Desktop: Horizontal menu with animated buttons
 * - Mobile: Hamburger menu with drawer
 * - Logo with home link
 * - All major site sections
 */
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  useTheme,
  useMediaQuery,
  styled,
  alpha,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Info as InfoIcon,
  ContactMail as ContactMailIcon,
  Group as GroupIcon,
  PersonAdd as PersonAddIcon,
  Favorite as FavoriteIcon,
  Insights as InsightsIcon,
  VolunteerActivism as VolunteerIcon,
} from "@mui/icons-material";
import Logo from "../../assets/Logo.png";

// Styled button with hover animation and icon effects
const AnimatedButton = styled(Button)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  transition: "color 0.3s ease-in-out",
  color: theme.palette.background.paper,
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background: alpha(theme.palette.common.white, 0.2),
    transition: "left 0.3s ease-in-out",
    zIndex: 0,
  },
  "&:hover": {
    color: theme.palette.secondary.main,
    "&::before": { left: "100%" },
  },
  "& .MuiButton-startIcon": { transition: "transform 0.3s ease-in-out" },
  "&:hover .MuiButton-startIcon": { transform: "scale(1.2) rotate(10deg)" },
  "& .MuiButton-label": { zIndex: 1, position: "relative" },
}));

const CTAButton = styled(Button)(({ theme }) => ({
  marginLeft: theme.spacing(2),
  padding: theme.spacing(1, 3),
  fontSize: "1rem",
  fontWeight: "bold",
  textTransform: "uppercase",
  letterSpacing: "1px",
  borderRadius: "50px",
  transition: "all 0.3s ease",
  background: theme.palette.text.pink500,
  color: theme.palette.common.white,
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  "&:hover": {
    transform: "translateY(-3px) scale(1.05)",
    boxShadow: "0 6px 8px rgba(0, 0, 0, 0.2)",
    background: alpha(theme.palette.secondary.main, 0.8),
  },
  "&:active": {
    transform: "translateY(-1px)",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
}));

const LogoComponent = ({ maxHeight, maxWidth, marginY, onClick }) => (
  <Link to="/">
    <img
      style={{
        maxHeight,
        maxWidth,
        marginTop: marginY,
        marginBottom: marginY,
        cursor: "pointer",
      }}
      alt="Your Logo"
      src={Logo}
      onClick={onClick}
    />
  </Link>
);

const navItems = [
  {
    name: "Our Mission",
    icon: <InfoIcon />,
    id: "our-mission",
    link: "/our-mission",
  },
  { 
    name: "Our Story", 
    icon: <GroupIcon />, 
    id: "about-us", 
    link: "/about-us" 
  },
  { 
    name: "Join Us", 
    icon: <PersonAddIcon />, 
    id: "join-us", 
    link: "/join-us"
  },
  {
    name: "Our Impact",  
    icon: <InsightsIcon />,
    id: "impact",
    link: "/impact",
  },
  {
    name: "Contact",
    icon: <ContactMailIcon />,
    id: "contact",
    link: "/contacts",
  },
];

function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  const handleDrawerToggle = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = isMobile ? 60 : 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    if (isMobile) {
      handleDrawerToggle();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    if (isMobile) {
      handleDrawerToggle();
    }
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        display: "flex",
        justifyContent: "center",
        transition: "all 0.3s",
        padding: isMobile ? 0 : theme.spacing(1, 2),
      }}
    >
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: theme.palette.primary.light,
          borderRadius: isMobile ? 0 : "64px",
          maxWidth: isMobile ? "100%" : "calc(100% - 40px)",
          width: "100%",
          left: isMobile ? 0 : "50%",
          transform: isMobile ? "none" : "translateX(-50%)",
          top: isMobile ? 0 : theme.spacing(1),
          height: isMobile ? "60px" : "70px",
          transition: "all 0.3s",
          boxShadow: scrolled ? theme.shadows[4] : "none",
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            minHeight: isMobile ? "60px" : "70px",
            position: "relative",
          }}
        >
          <LogoComponent
            maxHeight={isMobile ? 60 : 70}
            maxWidth={isMobile ? "200px" : "250px"}
            marginY={theme.spacing(1)}
            onClick={scrollToTop}
          />

          {!isMobile && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 1,
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "center" }}>
                {navItems.map((item) =>
                  item.link ? (
                    <AnimatedButton
                      key={item.name}
                      startIcon={item.icon}
                      component={Link}
                      to={item.link}
                    >
                      {item.name}
                    </AnimatedButton>
                  ) : (
                    <AnimatedButton
                      key={item.name}
                      startIcon={item.icon}
                      onClick={() => scrollToSection(item.id)}
                    >
                      {item.name}
                    </AnimatedButton>
                  )
                )}
              </Box>
            </Box>
          )}

          {!isMobile && (
            <Box sx={{ display: "flex", gap: 2 }}>
              <Link to="/volunteer-portal">
                <CTAButton variant="contained" startIcon={<VolunteerIcon />}>
                  Volunteer Portal
                </CTAButton>
              </Link>
              <Link to="/donate">
                <CTAButton variant="contained" startIcon={<FavoriteIcon />}>
                  Donate Now
                </CTAButton>
              </Link>
            </Box>
          )}

          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              disableRipple
              sx={{
                padding: 0,
                width: "48px",
                height: "48px",
                color: theme.palette.common.white,
              }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
      <Drawer
        anchor="right"
        open={isDrawerOpen}
        onClose={handleDrawerToggle}
        sx={{
          "& .MuiDrawer-paper": {
            width: "100%",
            maxWidth: "300px",
            backgroundColor: theme.palette.primary.light,
          },
        }}
      >
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={scrollToTop}>
              <LogoComponent
                maxHeight={50}
                maxWidth="150px"
                marginY={theme.spacing(1)}
              />
            </ListItemButton>
          </ListItem>
          {navItems.map((item) => (
            <ListItem key={item.name} disablePadding>
              <ListItemButton
                component={item.link ? Link : "button"}
                to={item.link}
                onClick={item.link ? undefined : () => scrollToSection(item.id)}
                sx={{
                  transition: "background-color 0.3s",
                  "&:hover": {
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.name} />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem>
            <ListItemButton component={Link} to="/volunteer-portal">
              <CTAButton
                variant="contained"
                fullWidth
                startIcon={<VolunteerIcon />}
              >
                Volunteer Portal
              </CTAButton>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component={Link} to="/donate">
              <CTAButton
                variant="contained"
                fullWidth
                startIcon={<FavoriteIcon />}
              >
                Donate Now
              </CTAButton>
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </Box>
  );
}

export default Navbar;
