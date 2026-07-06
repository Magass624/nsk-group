import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import WhatsAppButton from "./WhatsAppButton";
import ScrollToHashOrTop from "./ScrollToHashOrTop";

function Layout() {
  return (
    <>
      <ScrollToHashOrTop />
      <Navbar />
      <Outlet />
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </>
  );
}

export default Layout;
