function Hero() {
  return (
    <section className="h-screen bg-cover bg-center bg-gray-100 flex flex-col justify-center items-center text-center px-6" style={{ backgroundImage: "url('/images/écran3.webp')" }}>
      <h1 className="text-5xl font-bold text-white mb-4">Bienvenue dans mon restaurant 🍴</h1>
      <p className="text-lg font-bold text-yellow-300 mb-6">Des plats délicieux préparés avec amour ❤️</p>
      <div className="flex gap-4">
        <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-yellow-300 transition">Voir le menu</button>
      </div>
    </section>
  )
}

export default Hero
