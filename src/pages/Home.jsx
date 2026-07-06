import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";
import AboutPreview from "../components/AboutPreview";
import ServicesPreview from "../components/ServicesPreview";
import GalleryPreview from "../components/GalleryPreview";
import WhyChooseUs from "../components/WhyChooseUs";
import ContactCTA from "../components/ContactCTA";

function Home() {
  return (
    <>
      <Helmet>
        <title>NSK Group - Transport, Construction, Agrobusiness et plus</title>
        <meta
          name="description"
          content="NSK Group est une entreprise guinéenne spécialisée dans le transport, la construction, le commerce, l'immobilier, l'agrobusiness, la formation et le transit import-export."
        />
      </Helmet>

      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <GalleryPreview />
      <WhyChooseUs />
      <ContactCTA />
    </>
  );
}

export default Home;
