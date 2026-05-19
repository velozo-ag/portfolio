import React, { useState } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaCheck } from "react-icons/fa";

function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (copied) return;

    navigator.clipboard.writeText("agusvelozo04@gmail.com");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000); 
  };

  return (
    <section className="w-full h-full max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 flex flex-col justify-start md:justify-center overflow-y-auto animate-slide-in-left scrollbar-hide select-none">
      <div className="mb-8 md:mb-10 font-mono text-center md:text-left flex-shrink-0 mt-4 md:mt-0">
        <h2 className="text-2xl md:text-3xl font-sans font-bold text-gray-light">
          CONTACTAME!
        </h2>
        <div className="w-12 md:w-16 h-1 bg-cyber-orange mt-2 mx-auto md:mx-0"></div>
      </div>

      <div className="max-w-3xl w-full mx-auto flex flex-col items-center text-center space-y-8 md:space-y-12 pb-12">
        <p className="text-gray-muted text-sm sm:text-base md:text-lg leading-relaxed font-sans max-w-xl px-2">
          Si tienes un proyecto en mente, no dudes en contactarme y lo
          materializaremos. Me encuentro disponible para crear de ideas y nuevas
          oportunidades.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 w-full font-mono">
          <button
            onClick={handleCopyEmail}
            className={`flex flex-col items-center justify-center p-5 md:p-6 border bg-dark-800/40 rounded-xs transition-all duration-300 group
              active:scale-95 active:duration-75 cursor-pointer transform
              ${
                copied
                  ? "border-cyber-orange text-cyber-orange animate-pulse" 
                  : "border-dark-700 hover:border-cyber-orange text-gray-light hover:text-cyber-orange"
              }`}
          >
            {copied ? (
              <FaCheck className="text-xl md:text-2xl mb-2 md:mb-3" />
            ) : (
              <FaEnvelope className="text-xl md:text-2xl mb-2 md:mb-3 group-hover:scale-110 transition-transform" />
            )}

            <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1">
              Email
            </span>
            <span
              className={`text-[10px] md:text-[11px] truncate w-full px-2 transition-colors ${
                copied
                  ? "text-cyber-orange font-bold" 
                  : "text-gray-muted group-hover:text-gray-light"
              }`}
            >
              {copied ? "[ copiado al clipboard ]" : "agusvelozo04@gmail.com"}
            </span>
          </button>

          <a
            href="https://www.linkedin.com/in/agustin-velozo-b35849225/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-5 md:p-6 border border-dark-700 bg-dark-800/40 rounded-xs hover:border-cyber-orange text-gray-light hover:text-cyber-orange transition-all duration-300 group"
          >
            <FaLinkedin className="text-xl md:text-2xl mb-2 md:mb-3 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1">
              LinkedIn
            </span>
            <span className="text-[10px] md:text-[11px] text-gray-muted group-hover:text-gray-light">
              in/agustin-velozo
            </span>
          </a>

          <a
            href="https://github.com/velozo-ag"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-5 md:p-6 border border-dark-700 bg-dark-800/40 rounded-xs hover:border-cyber-orange text-gray-light hover:text-cyber-orange transition-all duration-300 group"
          >
            <FaGithub className="text-xl md:text-2xl mb-2 md:mb-3 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1">
              GitHub
            </span>
            <span className="text-[10px] md:text-[11px] text-gray-muted group-hover:text-gray-light">
              @velozo-ag
            </span>
          </a>
        </div>

        <div className="text-[9px] md:text-[10px] font-mono text-dark-600 uppercase tracking-widest pt-2 md:pt-4">
          // Corrientes, Argentina
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
