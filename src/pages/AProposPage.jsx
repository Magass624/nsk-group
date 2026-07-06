import { Helmet } from "react-helmet-async";
import About from "../components/About";

function AProposPage() {
  return (
    <>
      <Helmet>
        <title>À propos - NSK Group</title>
        <meta
          name="description"
          content="Découvrez NSK Group, entreprise guinéenne spécialisée dans le transport, la construction, le commerce, l'immobilier, l'agrobusiness, la formation et le transit import-export."
        />
      </Helmet>
      <div className="pt-20 sm:pt-24 min-h-screen">
        <About />
      </div>
    </>
  );
}

export default AProposPage;
