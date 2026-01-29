function MenuItem({ name, description, price, image }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-xl transform hover:scale-105 transition duration-300">
      <img src={image} alt={name} className="w-full h-40 object-cover rounded-lg hover:scale-105 transform transition-300" />
      <h3 className="text-xl font-bold mt-2">{name}</h3>
      <p className="text-gray-600">{description}</p>
      <span className="text-green-600 font-semibold">{price} FCFA</span> <br />
      <button className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
      Ajouter au panier
      </button>

    </div>
  );
}

export default MenuItem;
