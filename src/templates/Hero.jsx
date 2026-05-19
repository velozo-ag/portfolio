import React from "react";
import { useTranslation } from "react-i18next";
import PillTag from "../components/PillTag";
import { SiDocker, SiLinux, SiReact, SiSpringboot } from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import { Link } from "react-router-dom";

function Hero() {
  const { t } = useTranslation();

  return (
    // Sin overflow, centrado rígido y puro.
    <section className="w-full h-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center font-mono select-none">
      <div className="text-[10px] md:text-xs uppercase tracking-[.3em] text-dark-700 mb-6 md:mb-8 animate-fade-in">
        [ WELCOME ]
      </div>

      <h1 className="text-5xl sm:text-6xl md:text-8xl font-mono font-bold tracking-tighter text-gray-light leading-none mb-4 md:mb-6 flex flex-col md:flex-row items-center justify-center">
        <span>VELOZO,</span>
        <span className="relative inline-block p-2 md:p-4 text-cyber-orange hover:text-dark-900 transition-colors duration-300 group z-0 mt-2 md:mt-0 md:ml-2">
          <div className="absolute left-0 top-0 h-full w-0 bg-cyber-orange -z-10 transition-all duration-200 ease-in-out group-hover:w-full -rotate-1"></div>
          AGUSTIN
        </span>
      </h1>

      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-lg sm:text-xl md:text-2xl text-cyber-orange mb-6 md:mb-8">
        <span>
          &gt; Software Developer<span className="animate-pop">_</span>
        </span>
      </div>

      <p className="max-w-2xl text-gray-muted text-sm sm:text-base md:text-lg leading-relaxed mb-8 font-sans px-2">
        Desarrollador Backend enfocado en arquitecturas orientadas a objetos y
        bases de datos relacionales. He implementado logistica de negocio en
        soluciones tales como plataformas de
        <Link
          to="/projects
"
          className="relative inline-block px-1.5 md:px-2 mx-1 text-cyber-orange hover:text-dark-900 transition-colors duration-300 group z-0 whitespace-nowrap"
        >
          <div className="absolute left-0 top-0 h-full w-0 bg-cyber-orange -z-10 transition-all duration-200 ease-in-out group-hover:w-full rotate-1"></div>
          logística de transporte
        </Link>
        y
        <Link
          to="/projects
"
          className="relative inline-block px-1.5 md:px-2 mx-1 text-cyber-orange hover:text-dark-900 transition-colors duration-300 group z-0 whitespace-nowrap"
        >
          <div className="absolute left-0 top-0 h-full w-0 bg-cyber-orange -z-10 transition-all duration-200 ease-in-out group-hover:w-full -rotate-1"></div>
          gestión institucional
        </Link>
        .
      </p>

      <ul className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 w-full max-w-xl">
        <li>
          <PillTag icon={<SiSpringboot />} content={"SpringBoot"}></PillTag>
        </li>
        <li>
          <PillTag icon={<SiReact />} content={"React"}></PillTag>
        </li>
        <li>
          <PillTag icon={<FaDatabase />} content={"MySQL DB"}></PillTag>
        </li>
        <li>
          <PillTag icon={<SiDocker />} content={"Docker"}></PillTag>
        </li>
        <li>
          <PillTag icon={<SiLinux />} content={"Linux"}></PillTag>
        </li>
      </ul>

      <Link
        to="/contact"
        className="px-6 md:px-8 py-2.5 md:py-3 border border-cyber-orange text-cyber-orange font-mono text-xs md:text-sm uppercase tracking-wider hover:bg-cyber-orange hover:text-dark-900 transition-all duration-300 rounded-sm shadow-glow-orange/20 shadow-lg"
      >
        contact_me
      </Link>
    </section>
  );
}

export default Hero;
