import React from "react";

function Footer() {
  return (
    <footer className="w-full bg-dark-900 text-black-600 font-mono text-xs select-none">
      <div className="max-w-6xl mx-auto px-6 h-14 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="text-cyber-orange font-bold">[ v2.0 ]</span>
          <span>© {new Date().getFullYear()} Velozo Agustin</span>
        </div>
        <div className="flex items-center space-x-4">
          <span>agusvelozo04@gmail.com</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;