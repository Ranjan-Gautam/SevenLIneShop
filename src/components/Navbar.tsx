import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from "../data/navlink"
import { useCart } from '../hooks/useCart'
import { MdShoppingCart } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { cartCount } = useCart()

  return (
    <nav className="w-full bg-surface border-b border-gray-100 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

      
        <Link to="/" className="font-heading text-xl font-bold text-dark tracking-wide">
          Seven Line
        </Link>

       
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `font-body text-sm tracking-wide transition-colors duration-200
                  ${isActive
                    ? 'text-primary font-semibold border-b-2 border-primary pb-1'
                    : 'text-muted hover:text-dark'
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        
        <div className="flex items-center gap-4">

          <Link to="/Login" className="text-dark hover:text-primary transition-colors">
            <FaUserCircle size={20} />
          </Link>

          <Link to="/cart" className="relative text-dark hover:text-primary transition-colors">
            <MdShoppingCart  size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          

        </div>
      </div>

      
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-6 pt-4 pb-6 border-t border-gray-100 mt-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `font-body text-sm tracking-wide
                  ${isActive ? 'text-primary font-semibold' : 'text-muted'}`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar