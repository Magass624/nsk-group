import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import usePosts from "../hooks/usePosts";
import FallbackImage from "../components/FallbackImage";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Blog() {
  const { posts, loading, error } = usePosts();

  return (
    <>
      <Helmet>
        <title>Actualités - NSK Group</title>
        <meta
          name="description"
          content="Découvrez les dernières actualités, projets et annonces de NSK Group dans les domaines du transport, de la construction, de l'agrobusiness et plus encore."
        />
      </Helmet>

      <section className="pt-32 pb-14 sm:pb-20 px-4 sm:px-6 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-center text-blue-900 mb-4">
            Actualités
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Suivez les dernières nouvelles, projets et annonces de NSK Group.
          </p>

          {loading && (
            <p className="text-center text-gray-500">
              Chargement des actualités...
            </p>
          )}

          {error && (
            <p className="text-center text-red-600">
              Impossible de charger les actualités pour le moment. ({error})
            </p>
          )}

          {!loading && !error && posts.length === 0 && (
            <p className="text-center text-gray-500">
              Aucune actualité publiée pour le moment.
            </p>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/actualites/${post.slug}`}
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300"
              >
                <div className="h-48">
                  <FallbackImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  {post.category && (
                    <span className="inline-block text-xs font-semibold text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-3">
                      {post.category}
                    </span>
                  )}
                  <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatDate(post.date)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Blog;