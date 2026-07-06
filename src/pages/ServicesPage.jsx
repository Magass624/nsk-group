import { Helmet } from "react-helmet-async";
import Services from "../components/Services";

function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Nos Services - NSK Group</title>
        <meta
          name="description"
          content="Logistique, transport, construction, commerce, immobilier, agrobusiness, formation, transit import-export : découvrez tous les services de NSK Group."
        />
      </Helmet>
      <div className="pt-20 sm:pt-24 min-h-screen">
        <Services />
      </div>
    </>
  );
}

export default ServicesPage;
