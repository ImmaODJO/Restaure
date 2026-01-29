import { NavLink } from "react-router-dom";


function Header ({ toggleDarkMode, darkMode }) {

    return(
        <header className="flex justify-between items-center p-4 bg-white shadow-md">
            {/* Logo */}
            <div className="text-2xl font-bold text-red-600">🍴Mon Restaurant</div>

            {/* Navigation */}
            <nav className="space-x-6 text-gray-700">
                <NavLink to="/"  className={({ isActive }) => isActive ? "text-red-600 font-bold" : "hover:text-yellow-300" }>Accueil</NavLink>
                <NavLink to="/Menu" className={({ isActive }) => isActive ? "text-red-600 font-bold" : "hover:text-yellow-300" }>Menu</NavLink>
                <NavLink to="/About" className={({ isActive }) => isActive ? "text-red-600 font-bold" : "hover:text-yellow-300" }>A propos</NavLink>
                <NavLink to="/Contact" className={({ isActive }) => isActive ? "text-red-600 font-bold" : "hover:text-yellow-300" }>Contact</NavLink>
            </nav>

             <div className="flex items-center space-x-4">
        <button
          onClick={toggleDarkMode}
          className="bg-yellow-400 dark:bg-yellow-600 text-black dark:text-white px-3 py-1 rounded"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
        
            {/* Bouton de réservation */}
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">Réserver</button>
            </div>
        </header>
    )
}

export default Header