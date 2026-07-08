import { useEffect, useState } from "react";
import Papa from "papaparse";

// Colle ici le lien "Publier sur le web" au format CSV de ton Google Sheet
const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTkNY1aRAFkJNZAnLcMqdqKBJ8yKJK8e89tOhPxDWKewQWmIsrLf9glfalfUih0Sxg_UBosStee9DID/pub?output=csv";

// Transforme une ligne brute du Sheet en objet article utilisable par le site
function normalizePost(row) {
  return {
    slug: (row.slug || "").trim(),
    title: (row.titre || "").trim(),
    excerpt: (row.resume || "").trim(),
    category: (row.categorie || "").trim(),
    date: (row.date || "").trim(),
    image: (row.image || "").trim(),
    // Alt+Entrée dans Google Sheets crée un retour à la ligne dans la cellule :
    // on découpe le texte en paragraphes sur ces retours à la ligne.
    content: (row.contenu || "")
      .split("\n")
      .map((p) => p.trim())
      .filter(Boolean),
    published: (row.publie || "").trim().toLowerCase() === "oui",
  };
}

function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    Papa.parse(SHEET_CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (!isMounted) return;
        const parsed = results.data
          .map(normalizePost)
          .filter((post) => post.published && post.slug && post.title)
          // Tri du plus récent au plus ancien
          .sort((a, b) => new Date(b.date) - new Date(a.date));
        setPosts(parsed);
        setLoading(false);
      },
      error: (err) => {
        if (!isMounted) return;
        setError(err.message || "Erreur lors du chargement des articles.");
        setLoading(false);
      },
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return { posts, loading, error };
}

export default usePosts;