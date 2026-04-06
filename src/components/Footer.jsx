import { NavLink } from "react-router-dom";

const Footer = () => {
  const navLinkStyles = ({ isActive }) =>
    isActive
      ? "text-white transition-colors"
      : "hover:text-white transition-colors";

  return (
    <footer className="bg-[#0a1122] text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">LOGO</h2>
          <p className="text-gray-400 leading-relaxed max-w-xs">
            Discovering the perfect home is more than a search; it's a journey.
            We make it seamless.
          </p>
        </div>

        {/* Links Column 1 */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Company</h3>
          <ul className="space-y-4 text-gray-400">
            <li>
              <NavLink to="/about" className={navLinkStyles}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/process" className={navLinkStyles}>
                Our Process
              </NavLink>
            </li>
            <li>
              <NavLink to="/testimonials" className={navLinkStyles}>
                Testimonials
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={navLinkStyles}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Services</h3>
          <ul className="space-y-4 text-gray-400">
            <li>
              <NavLink to="/buy" className={navLinkStyles}>
                Buy a Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/sell" className={navLinkStyles}>
                Sell a Property
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
          <p className="text-gray-400 mb-4">
            Get the latest property listings sent to your inbox.
          </p>
          <form className="flex flex-col space-y-3">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-gray-800 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
            />
            <button
              type="submit"
              className="bg-[#1d4ed8] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all active:scale-95"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>© 2026 Your Real Maxx. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <NavLink to="/privacy" className="hover:text-white">
            Privacy Policy
          </NavLink>
          <NavLink to="/terms" className="hover:text-white">
            Terms of Use
          </NavLink>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
