import { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="h-[10vh] bg-[#0a1122] text-white fixed  z-50 w-full">
      <div className="flex justify-between items-center h-20 px-6 md:px-10 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-xl font-bold tracking-wider">LOGO</div>

        {/* Desktop Links - Hidden on Mobile */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-white font-black" : "hover:font-bold"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="about"
            className={({ isActive }) =>
              isActive ? "text-white font-bold" : "hover:font-bold"
            }
          >
            About
          </NavLink>
          <NavLink
            to="testimonials"
            className={({ isActive }) =>
              isActive ? "text-white font-bold " : "hover:font-bold "
            }
          >
            Testimonials
          </NavLink>
          <NavLink
            to="contact"
            className={({ isActive }) =>
              isActive ? "text-white font-bold" : "hover:font-bold"
            }
          >
            Contact us
          </NavLink>

          <button className="bg-white py-2 px-8 text-blue-950 font-bold rounded hover:bg-blue-50 transition-colors">
            Sign up
          </button>
        </div>

        {/* Hamburger Icon - Hidden on Desktop */}
        <button
          onClick={toggleMenu}
          className="flex flex-col gap-1.5 md:hidden cursor-pointer p-2 z-50"
          aria-label="Toggle Menu"
        >
          {/* Simple animated lines using Tailwind */}
          <div
            className={`h-0.5 w-7 bg-white transition-all ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></div>
          <div
            className={`h-0.5 w-7 bg-white transition-all ${
              isOpen ? "opacity-0" : ""
            }`}
          ></div>
          <div
            className={`h-0.5 w-7 bg-white transition-all ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {/* Logic: 'translate-x-0' when open, 'translate-x-full' to hide it off-screen.
          Using a full-screen fixed position for the best mobile experience.
      */}
      <div
        className={`
        fixed inset-0 bg-blue-950 flex flex-col items-center justify-center gap-8 text-2xl transition-transform duration-300 ease-in-out md:hidden
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
      >
        <NavLink to="/" onClick={toggleMenu} className="hover:text-blue-300">
          Home
        </NavLink>
        <NavLink
          to="about"
          onClick={toggleMenu}
          className="hover:text-blue-300"
        >
          About
        </NavLink>
        <NavLink
          to="testimonials"
          onClick={toggleMenu}
          className="hover:text-blue-300"
        >
          Testimonials
        </NavLink>
        <NavLink
          to="contact"
          onClick={toggleMenu}
          className="hover:text-blue-300"
        >
          Contact us
        </NavLink>
        <button className="bg-white py-3 px-10 text-blue-950 font-bold rounded mt-4">
          Sign up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
