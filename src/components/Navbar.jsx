import logo from "../assets/logo.png";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <header
      className="
    sticky top-0 z-50 w-full
    bg-linear-to-r
    from-white/85
    via-indigo-50/75
    to-blue-100/70
    backdrop-blur-2xl
    border-b border-indigo-800/50
    shadow-sm shadow-indigo-100/50
    transition-all duration-300
  "
    >
      <nav className="w-full h-16 md:h-20 flex items-center justify-between px-3 md:px-6 lg:px-10">
        {/* For Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="LeadOS"
            className="w-28 sm:w-36 lg:w-48 h-14 object-contain"
          />
        </Link>

        {/* For Navigation */}
        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-18 text-lg font-medium text-red-700">

          <Link to="/#home"
            className="hover:text-blue-600 transition-colors duration-300">
            Home
          </Link>

          <Link to="/#features"
            className="hover:text-blue-600 transition-colors duration-300">
            Features
          </Link>

          <Link to="/#process"
            className="hover:text-blue-600 transition-colors duration-300">
            Process
          </Link>

          <Link to="/#pricing"
            className="hover:text-blue-600 transition-colors duration-300">
            Pricing
          </Link>

        </div>

        {/* For Login */}
        <div className="flex items-center gap-2 md:gap-5">

          <Link
            to="/login"
            className="text-sm md:text-lg font-medium"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-indigo-600 text-white px-2 py-1 md:px-6 md:py-3 text-sm md:text-base rounded-lg"
          >
            Register
          </Link>

          <button
            type="button"
            className="lg:hidden flex items-center justify-center
             w-10 h-10 rounded-lg text-slate-700
             hover:bg-indigo-50 hover:text-indigo-600
             transition-colors duration-300"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}

      {/* Mobile Navigation */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden
                 bg-linear-to-b
                 from-white/95 to-indigo-50/90
                 backdrop-blur-2xl
                 border-t border-indigo-200/50
                 shadow-lg"
          >
            <div className="flex flex-col gap-2 px-4 py-4">

              {[
                { name: "Home", href: "/#home" },
                { name: "Features", href: "/#features" },
                { name: "Process", href: "/#process" },
                { name: "Pricing", href: "/#pricing" }
              ].map((link, index) => (

                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                >

                  <Link
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-lg
                         font-medium text-slate-700
                         hover:bg-indigo-50
                         hover:text-indigo-600
                         transition-colors"
                  >
                    {link.name}
                  </Link>

                </motion.div>

              ))}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

  );
}

export default Navbar;