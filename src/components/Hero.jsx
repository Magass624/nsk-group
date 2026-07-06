import heroImage from "../assets/images/hero.png";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 flex items-center px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Image : visible sur tous les écrans, plus petite sur mobile, au-dessus du texte */}
        <div
          className="flex justify-center order-first lg:order-last"
          data-aos="fade-left"
          data-aos-delay="150"
        >
          <img
            src={heroImage}
            alt="NSK Group"
            className="w-40 sm:w-56 md:w-72 lg:w-full lg:max-w-lg rounded-2xl shadow-2xl object-cover"
          />
        </div>

        {/* Texte */}
        <div className="text-white text-center lg:text-left" data-aos="fade-right">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
            Bienvenue chez NSK Group
          </h1>

          <p className="text-base sm:text-lg text-gray-200 mb-6 sm:mb-8 leading-7 sm:leading-8">
            NSK Group est une entreprise moderne spécialisée dans les solutions
            innovantes et le développement de projets professionnels dans
            plusieurs domaines clés.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
            <a
              href="#services"
              className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-center"
            >
              Nos services
            </a>

            <a
              href="#contact"
              className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-900 transition text-center"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;