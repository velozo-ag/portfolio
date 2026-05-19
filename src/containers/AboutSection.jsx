import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import { FaServer, FaMicrochip, FaWindowRestore } from "react-icons/fa6";

function AboutSection() {
  return (
    <section className="w-full h-full overflow-y-auto animate-slide-in-right select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col justify-center min-h-full">
        <div className="mb-6 md:mb-8 font-mono flex-shrink-0 mt-2 md:mt-0">
          <h2 className="text-2xl md:text-3xl font-sans font-bold text-gray-light">
            ACERCA_DE_MI
          </h2>
          <div className="w-12 md:w-16 h-1 bg-cyber-orange mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div className="md:col-span-8 border border-dark-700 bg-dark-900 p-5 md:p-6 flex flex-col justify-center shadow-lg hover:border-dark-600 transition-colors">
            <h3 className="text-lg md:text-xl font-mono font-bold text-gray-light mb-4 flex items-center gap-2">
              <span className="text-cyber-orange">&gt;</span> Perfil Operativo
            </h3>
            <div className="space-y-4 text-gray-muted text-xs sm:text-sm md:text-base leading-relaxed font-sans">
              <p>
                Soy Agustín Velozo, Desarrollador de Software radicado en
                Corrientes, Argentina. Mi enfoque técnico se centra en el diseño
                de arquitectura de software y manejo de bases de datos con
                enfoque en el desarrollo Backend.
              </p>
              <p>
                Cuento con experiencia desde el desarrollo web clásico con
                frameworks como CodeIgniter, hasta la construcción de Micro-SaaS
                escalables utilizando Spring Boot y React.
              </p>
              <p>
                Actualmente me encuentro trabajando en mi Proyecto Final de
                Carrera (PFC) de Licenciatura en Sistemas de Información,
                investigando y construyendo una{" "}
                <span className="text-cyber-orange italic">
                  Estación de Desarrollo y Control IoT
                </span>{" "}
                basada en ESP32.{" "}
                <span className="text-dark-600">(Proximamente)</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-4 border border-dark-700 bg-dark-900 p-5 md:p-6 shadow-lg flex flex-col h-full hover:border-dark-600 transition-colors">
            <h3 className="text-xs md:text-sm font-mono font-bold text-gray-light mb-6 uppercase tracking-wider flex items-center gap-2">
              <FaGraduationCap className="text-cyber-purple text-base md:text-lg" />{" "}
              Formación
            </h3>

            <div className="flex-1 space-y-6 relative before:absolute before:inset-y-0 before:left-[2px] before:w-px before:bg-dark-700 ml-1">
              <div className="relative pl-5">
                <div className="absolute left-[-1px] top-1.5 w-2 h-2 rounded-full bg-cyber-orange shadow-glow-orange/50 shadow-sm"></div>
                <h4 className="text-xs md:text-sm font-bold text-gray-light font-sans">
                  Licenciatura en Sistemas de Información
                </h4>
                <p className="text-[10px] md:text-xs text-gray-muted font-mono mt-1">
                  UNNE | En curso (PFC)
                </p>
              </div>

              <div className="relative pl-5">
                <div className="absolute left-[-2px] top-1.5 w-2 h-2 rounded-full bg-dark-600"></div>
                <h4 className="text-xs md:text-sm font-bold text-gray-light font-sans">
                  Analista Programador Universitario
                </h4>
                <p className="text-[10px] md:text-xs text-gray-muted font-mono mt-1">
                  UNNE
                </p>
              </div>

              <div className="relative pl-5">
                <div className="absolute left-[-2px] top-1.5 w-2 h-2 rounded-full bg-dark-600"></div>
                <h4 className="text-xs md:text-sm font-bold text-gray-light font-sans">
                  FullStack Web Developer
                </h4>
                <p className="text-[10px] md:text-xs text-gray-muted font-mono mt-1">
                  Egg Education
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-0 md:mt-2">
            <div className="border border-dark-700 bg-dark-800/50 p-4 md:p-5 hover:border-cyber-orange/50 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <FaServer className="text-cyber-orange" />
                <h4 className="font-mono text-[10px] md:text-xs font-bold text-gray-light uppercase">
                  Backend
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {["Java", "SpringBoot", "C", "MySQL", "Docker", "Linux"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-dark-900 border border-dark-700 text-[10px] md:text-xs text-gray-muted font-mono rounded-xs"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="border border-dark-700 bg-dark-800/50 p-4 md:p-5 hover:border-cyber-orange/50 transition-colors sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <FaWindowRestore className="text-cyber-purple" />
                <h4 className="font-mono text-[10px] md:text-xs font-bold text-gray-light uppercase">
                  Frontend
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {["React / ViteJs", "JavaScript", "Tailwind"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-dark-900 border border-dark-700 text-[10px] md:text-xs text-gray-muted font-mono rounded-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-dark-700 bg-dark-800/50 p-4 md:p-5 hover:border-cyber-orange/50 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <FaMicrochip className="text-cyber-green" />
                <h4 className="font-mono text-[10px] md:text-xs font-bold text-gray-light uppercase">
                  Hardware
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {["C / C++", "ESP-IDF", "FreeRTOS", "Bash"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-dark-900 border border-dark-700 text-[10px] md:text-xs text-gray-muted font-mono rounded-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
