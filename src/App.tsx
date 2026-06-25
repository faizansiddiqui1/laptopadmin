import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import PricingSection from './components/PricingSection';
import LocationSection from './components/LocationSection';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import ServicesPage from './pages/ServicesPage';
import LaptopRepairPage from './pages/LaptopRepairPage';
import DesktopRepairPage from './pages/DesktopRepairPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ScrollToTop from './components/ScrollToTop';
import DeveloperInfo from './pages/DeveloperInfo';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <PricingSection />
      <LocationSection />
      <Testimonials />
      <ContactCTA />
    </>
  );
}

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className={`${isDark ? 'dark' : ''}`}>
        <div className="min-h-screen bg-white dark:bg-gray-900">
          <Navbar isDark={isDark} toggleTheme={toggleTheme} />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/laptoprepair" element={<LaptopRepairPage />} />
            <Route path="/desktoprepair" element={<DesktopRepairPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/developerinfo' element={<DeveloperInfo />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;