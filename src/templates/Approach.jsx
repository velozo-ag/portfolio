import React from "react";
import { FaLightbulb, FaDatabase, FaSlidersH, FaBoxOpen } from "react-icons/fa";

function Approach() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-20 flex flex-col items-center justify-center text-center font-mono select-none border-t border-dark-700">
      <div className="text-xs uppercase tracking-[.3em] text-dark-700 mb-4">
        [ METODOLOGÍA ]
      </div>

      <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tighter text-gray-light mb-4">
        CÓMO RESUELVO
      </h2>

      <p className="max-w-xl text-gray-muted text-sm md:text-base mb-16 font-sans">
        Mi proceso para transformar necesidades de gestión y operaciones
        comerciales en infraestructura de software estable y escalable.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full font-sans">
        <div className="flex flex-col items-center p-6 bg-dark-800 border border-dark-700 rounded-sm hover:border-cyber-orange transition-colors duration-300">
          <div className="text-2xl text-cyber-orange mb-4 bg-dark-900 p-4 rounded-full border border-dark-700">
            <FaLightbulb />
          </div>
          <h3 className="text-lg font-mono font-bold text-gray-light mb-2 uppercase tracking-wide">
            1. Análisis
          </h3>
          <p className="text-sm text-gray-muted leading-relaxed">
            Antes del código, desgloso las reglas del negocio. Entiendo el flujo
            operativo real para identificar los puntos críticos del sistema.
          </p>
        </div>

        <div className="flex flex-col items-center p-6 bg-dark-800 border border-dark-700 rounded-sm hover:border-cyber-orange transition-colors duration-300">
          <div className="text-2xl text-cyber-orange mb-4 bg-dark-900 p-4 rounded-full border border-dark-700">
            <FaDatabase />
          </div>
          <h3 className="text-lg font-mono font-bold text-gray-light mb-2 uppercase tracking-wide">
            2. Modelado
          </h3>
          <p className="text-sm text-gray-muted leading-relaxed">
            Diseño la arquitectura lógica y la estructura de datos relacional.
            Defino cómo interactúan las entidades para garantizar consistencia.
          </p>
        </div>

        <div className="flex flex-col items-center p-6 bg-dark-800 border border-dark-700 rounded-sm hover:border-cyber-orange transition-colors duration-300">
          <div className="text-2xl text-cyber-orange mb-4 bg-dark-900 p-4 rounded-full border border-dark-700">
            <FaSlidersH />
          </div>
          <h3 className="text-lg font-mono font-bold text-gray-light mb-2 uppercase tracking-wide">
            3. Eficiencia
          </h3>
          <p className="text-sm text-gray-muted leading-relaxed">
            Construyo de forma modular, aprovechando herramientas modernas y
            automatizaciones para agilizar la escritura de código limpio y
            reutilizable.
          </p>
        </div>

        <div className="flex flex-col items-center p-6 bg-dark-800 border border-dark-700 rounded-sm hover:border-cyber-orange transition-colors duration-300">
          <div className="text-2xl text-cyber-orange mb-4 bg-dark-900 p-4 rounded-full border border-dark-700">
            <FaBoxOpen />
          </div>
          <h3 className="text-lg font-mono font-bold text-gray-light mb-2 uppercase tracking-wide">
            4. Entorno
          </h3>
          <p className="text-sm text-gray-muted leading-relaxed">
            Aislo y empaqueto las soluciones usando contenedores, garantizando
            que la aplicación se ejecute de manera idéntica en cualquier
            servidor.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Approach;
