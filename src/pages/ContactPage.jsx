import { Helmet } from "react-helmet-async";
import Contact from "../components/Contact";

function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact - NSK Group</title>
        <meta
          name="description"
          content="Contactez NSK Group pour vos projets de transport, construction, immobilier, agrobusiness et plus encore."
        />
      </Helmet>
      <div className="pt-20 sm:pt-24 min-h-screen">
        <Contact />
      </div>
    </>
  );
}

export default ContactPage;
