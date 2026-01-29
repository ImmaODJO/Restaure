function About() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center py-12 px-6 bg-gray-50">
      {/* Texte */}
      <div className="md:w-1/2 space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">À propos de nous</h2>
        <p className="text-gray-600">
          Bienvenue dans notre restaurant 🍴, où chaque plat est préparé avec passion
          et des ingrédients frais. Notre objectif est de vous offrir une expérience
          culinaire inoubliable.
        </p>
        <button className="px-6 py-2 bg-yellow-500 text-white rounded-lg shadow-md hover:bg-yellow-600 transition">
          En savoir plus
        </button>
      </div>

      {/* Image */}
      <div className="md:w-1/2 mt-8 md:mt-0 md:ml-8">
        <img
          src="/images/image1.webp"
          alt="Notre restaurant"
          className="rounded-lg shadow-lg object-cover w-full h-80"
        />
      </div>
    </section>
  );
}

export default About;
