import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectDetails from "./pages/ProjectDetails";
import ScrollToTop from "./components/ScrollToTop";
import Spotify from "./components/Spotify";

const MIN_LOAD_TIME = 900; // ms, tweak this to make it show longer/shorter

function Home() {
  const { hash } = useLocation();

  // Coming from a details page via /#work etc: scroll to the section once it exists.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
  }, [hash]);

  return (
    <main>
      <Hero />
      <Projects />
      <About />
      <Spotify />
      <Contact />
    </main>
  );
}

function PageLoader({ hidden }) {
  return (
    <div
      className={`page-loader${hidden ? " page-loader-hidden" : ""}`}
      role="status"
      aria-label="Loading"
    >
      <div className="page-loader-spinner"></div>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), MIN_LOAD_TIME);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageLoader hidden={!loading} />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}