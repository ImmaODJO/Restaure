import MenuItem from "../components/MenuItem";

function Menu() {
  const plats = [
    {
      name: "Pizza Margherita",
      description: "Tomates fraîches, mozzarella, basilic",
      price: "3500",
      image: "/images/image3.jpg"
    },
    {
      name: "Burger Spécial",
      description: "Double steak, fromage, sauce maison",
      price: "5000",
      image: "/images/image2.png"
    },
    {
      name: "Salade César",
      description: "Poulet grillé, croûtons, parmesan",
      price: "2500",
      image: "/images/image1.webp"
    }
  ];

  return (
    <section className="py-12 px-6 bg-white">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Notre Menu</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {plats.map((plat, index) => (
          <MenuItem
            key={index}
            name={plat.name}
            description={plat.description}
            price={plat.price}
            image={plat.image}
          />
        ))}
      </div>
    </section>
  );
}

export default Menu;
