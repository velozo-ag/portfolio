import { Link } from "react-router-dom";
import React, { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full max-w-6xl mx-auto px-6 h-20 flex items-center justify-between border-b border-dark-700 font-mono select-none relative bg-dark-900">
      <Link
        to="/"
        className="text-2xl font-bold tracking-tighter text-gray-light hover:text-cyber-orange transition-colors duration-200"
      >
        velo<span className="text-cyber-orange">.</span>_
      </Link>

      <ul className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wider">
        <li>
          <Link
            to="/"
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            home
          </Link>
        </li>
        <li>
          <Link
            to="/projects"
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            projects
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            about
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            contact
          </Link>
        </li>
      </ul>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-gray-light hover:text-cyber-orange focus:outline-none text-sm uppercase tracking-wider"
      >
        {isOpen ? "close" : "menu"}
      </button>

      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-dark-900 border-b border-dark-700 md:hidden z-50 flex flex-col p-6 space-y-4 text-sm uppercase tracking-wider">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            home
          </Link>
          <Link
            to="/projects"
            onClick={() => setIsOpen(false)}
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            projects
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            about
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="text-gray-muted hover:text-cyber-orange transition-colors"
          >
            contact
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
