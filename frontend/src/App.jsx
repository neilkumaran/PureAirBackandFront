/**
 * Main App Component - Handles routing and layout for the entire application
 * 
 * Structure:
 * - Public pages with navbar (Home, About, Contact, etc.)
 * - Volunteer portal pages without navbar (login and dashboards)
 */
import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Contacts from './Pages/Contacts/Contacts';
import Home from './Pages/Home/Home';
import Navbar from './Pages/GlobalComponents/Navbar';
import Donate from './Pages/Donate/Donate';
import OurMission from './Pages/OurMission/OurMission';
import AboutUs from './Pages/AboutUs/AboutUs'
import JoinUs from './Pages/JoinUs/JoinUs'
import Impact from './Pages/Impact/Impact';
import DonationPage from './Pages/DonationPage/DonationPage';
import VolunteerPortal from './Pages/VolunteerPortal/VolunteerPortal';
import VolunteerDashboard from './Pages/VolunteerPortal/VolunteerDashboard';
import AdminDashboard from './Pages/VolunteerPortal/AdminDashboard';

/**
 * Layout wrapper that conditionally renders the navbar
 * Hides navbar for volunteer portal pages for a cleaner dashboard experience
 */
function Layout({ children }) {
  const location = useLocation();
  const hideNavbarRoutes = ['/volunteer-portal'];
  const shouldHideNavbar = hideNavbarRoutes.some(route => location.pathname.startsWith(route));

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
      {children}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/our-mission" element={<OurMission />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/join-us" element={<JoinUs />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/donation-page" element={<DonationPage />} />
          {/* Hidden Portal - No navbar */}
          <Route path="/volunteer-portal" element={<VolunteerPortal />} />
          <Route path="/volunteer-portal/volunteer" element={<VolunteerDashboard />} />
          <Route path="/volunteer-portal/admin" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;