import { Box } from "@chakra-ui/react";
import Navbar from "./components/common/Navbar";
import HeroSection from "./pages/Home/Hero";
import ServicesSection from "./pages/Home/Services";
import DoctorsScreen from "./pages/Home/Doctors";
import FacilitiesScreen from "./pages/Home/Facilities";
import ContactPage from "./pages/Home/contact";
import Footer from "./components/common/Footer";

function App() {
  return (
    <Box display="flex" flexDirection="column" minH="100vh">
      <Navbar />
      <Box as="main" flex="1" pt="75px">
        {/* your page content goes here */}
        <HeroSection/>
        <ServicesSection/>
        <DoctorsScreen/>
        <FacilitiesScreen/>
        <ContactPage/>
      </Box>

      <Footer />
    </Box>
  );
}

export default App;