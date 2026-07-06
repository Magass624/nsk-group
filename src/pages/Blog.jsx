import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import posts from "../data/posts";
import FallbackImage from "../components/FallbackImage";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Blog() {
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
                  <span className="inline-block text-xs font-semibold text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-3">
                    {post.category}
                  </span>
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
