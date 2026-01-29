function Contact() {
  return (
    <section className="bg-gray-800 py-12 px-6 text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Contactez-nous</h2>
      
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Infos de contact */}
        <div className="space-y-4">
          <p>📍 Adresse : 123 Rue du Bon Goût, Cotonou</p>
          <p>📞 Téléphone : +229 123 456 789</p>
          <p>✉️ Email : contact@monrestaurant.com</p>
        </div>

        {/* Formulaire simple */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Votre nom"
            className="w-full px-4 py-2 rounded text-gray-800"
          />
          <input
            type="email"
            placeholder="Votre email"
            className="w-full px-4 py-2 rounded text-gray-800"
          />
          <textarea
            placeholder="Votre message"
            className="w-full px-4 py-2 rounded text-gray-800"
            rows="4"
          ></textarea>
          <button className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition">
            Envoyer
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
