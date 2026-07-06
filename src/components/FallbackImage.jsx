import { useState } from "react";

// Image avec repli automatique en placeholder texte si le fichier n'existe pas encore.
function FallbackImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 text-gray-400 text-sm text-center px-4 ${className}`}
      >
        Image / {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

export default FallbackImage;
