function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Copyright */}
        <p className="text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} Mon Restaurant. Tous droits réservés.
        </p>

        {/* Réseaux sociaux */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-yellow-500 transition">Facebook</a>
          <a href="#" className="hover:text-yellow-500 transition">Instagram</a>
          <a href="#" className="hover:text-yellow-500 transition">Twitter</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;