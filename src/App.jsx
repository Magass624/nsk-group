import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import AProposPage from "./pages/AProposPage";
import ServicesPage from "./pages/ServicesPage";
import RealisationsPage from "./pages/RealisationsPage";
import ContactPage from "./pages/ContactPage";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/a-propos" element={<AProposPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/realisations" element={<RealisationsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/actualites" element={<Blog />} />
        <Route path="/actualites/:slug" element={<BlogPost />} />
      </Route>
    </Routes>
  );
}

export default App;
