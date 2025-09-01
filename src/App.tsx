import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Team from "./pages/Team";
import ExteriorDesign from "./subpages/exterior";
import CustomDesign from "./subpages/Custom";
import ConceptPlanning from "./subpages/ConceptPlanning";
import ProjectManagement from "./subpages/ProjectManagment";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/team" element={<Team />} />
            <Route path="/interior" element={<Services />} />

            <Route path="/exterior" element={<ExteriorDesign />} />
            <Route path="/custom" element={<CustomDesign />} />
            <Route path="/planning" element={<ConceptPlanning />} />
            <Route path="/management" element={<ProjectManagement />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
