import { Helmet } from "react-helmet-async";
import Gallery from "../components/Gallery";

function RealisationsPage() {
  return (
    <>
      <Helmet>
        <title>Nos Réalisations - NSK Group</title>
        <meta
          name="description"
          content="Découvrez les projets et réalisations de NSK Group dans le transport, la construction, l'agrobusiness, l'immobilier et plus encore."
        />
      </Helmet>
      <div className="pt-20 sm:pt-24 min-h-screen">
        <Gallery />
      </div>
    </>
  );
}

export default RealisationsPage;
