import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./templates/Navbar.jsx";
import Home from "./containers/Home.jsx";
import Footer from "./templates/Footer.jsx";
import ContactSection from "./containers/ContactSection.jsx";
import AboutSection from "./containers/AboutSection.jsx";
import ProjectsSection from "./containers/ProjectsSection.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import { Analytics } from "@vercel/analytics/react";

import "./i18n/i18n.jsx";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col h-screen max-h-screen overflow-hidden bg-dark-900 text-gray-light font-mono">
        <Navbar />
        <main className="flex-1 w-full overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutSection />} />
            <Route path="/projects" element={<ProjectsSection />} />
            <Route path="/contact" element={<ContactSection />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
