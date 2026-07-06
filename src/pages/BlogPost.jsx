import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import posts from "../data/posts";
import FallbackImage from "../components/FallbackImage";
import { FaArrowLeft } from "react-icons/fa";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  // Si l'article n'existe pas (mauvaise URL), redirige vers la liste des actualités
  if (!post) {
    return <Navigate to="/actualites" replace />;
  }

  const otherPosts = posts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{post.title} - NSK Group</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="pt-32 pb-14 sm:pb-20 px-4 sm:px-6 bg-white min-h-screen">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-blue-900 font-medium mb-8 hover:underline"
          >
            <FaArrowLeft size={14} /> Retour aux actualités
          </Link>

          <span className="inline-block text-xs font-semibold text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-4">
            {post.category}
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
            {post.title}
          </h1>

          <p className="text-sm text-gray-400 mb-8">{formatDate(post.date)}</p>

          <div className="h-64 sm:h-96 rounded-xl overflow-hidden mb-10">
            <FallbackImage
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 leading-8 space-y-5">
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        {otherPosts.length > 0 && (
          <div className="max-w-3xl mx-auto mt-16 pt-10 border-t">
            <h2 className="text-xl font-bold text-blue-900 mb-6">
              À lire aussi
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  to={`/actualites/${p.slug}`}
                  className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition"
                >
                  <p className="font-semibold text-gray-900">{p.title}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatDate(p.date)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}

export default BlogPost;
