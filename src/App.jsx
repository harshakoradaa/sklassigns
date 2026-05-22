import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AIProjects from "./pages/AIProjects";

import EasyFindRide from "./pages/EasyFindRide";
import EasyFindLoan from "./pages/EasyFindLoan";
import WebDesigns from "./pages/WebDesigns";
import DesignDetail from "./pages/DesignDetail";
import OurWorks from "./pages/OurWorks";
import LMS from "./pages/LMS";
import Tutor from "./pages/Tutor";
import Workshops from "./pages/Workshops";
import Wedding from "./pages/Wedding";
import Profiles from "./pages/Profiles";

function App() {
  return (

    <BrowserRouter>

      <div className="bg-[#020817] min-h-screen text-white">

        {/* Navbar */}
        <Navbar />

        {/* Routes */}
        <Routes>

          {/* Main Pages */}

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          {/* Cards Pages */}

          <Route
            path="/easyfindride"
            element={<EasyFindRide />}
          />

          <Route
            path="/easyfindloan"
            element={<EasyFindLoan />}
          />

          <Route
            path="/webdesigns"
            element={<WebDesigns />}
          />

          <Route
            path="/webdesigns/:slug"
            element={<DesignDetail />}
          />

          <Route
            path="/ourworks"
            element={<OurWorks />}
          />

          <Route
            path="/lms"
            element={<LMS />}
          />

          <Route
            path="/tutor"
            element={<Tutor />}
          />

          <Route
            path="/workshops"
            element={<Workshops />}
          />

          <Route
            path="/aiprojects"
            element={<AIProjects />}
          />

          <Route
            path="/wedding"
            element={<Wedding />}
          />

          <Route
            path="/profiles"
            element={<Profiles />}
          />

        </Routes>

        {/* Footer */}
        <Footer />

        {/* Floating Buttons */}
        <FloatingButtons />

      </div>

    </BrowserRouter>

  );
}

export default App;