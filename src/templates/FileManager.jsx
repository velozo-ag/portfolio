import React, { useState } from "react";
import {
  FaFolder,
  FaFileCode,
  FaExpandAlt,
  FaCompressAlt,
  FaArrowLeft,
  FaTerminal,
} from "react-icons/fa";

const projectsData = {
  snaitur: {
    name: "snaitur_manager.jar",
    title: "Snaitur Manager",
    type: "Logística & Transporte",
    status: "ACTIVO",
    brief:
      "Plataforma de gestión logística empresarial para agencias de turismo. Administra viajes, pasajes, control de asientos y finanzas centralizadas.",
    desc: "Plataforma de gestión logística orientada a agencias de turismo y transporte privado en colectivos. Centraliza la administración completa de viajes de larga distancia, controla y vende pasajes, asigna asientos y habitaciones a tus pasajeros, registra finanzas del viaje. Automatiza la generación del Manifiesto de Pasajeros CNRT, optimizando los tiempos administrativos.",
    stack: ["React", "Spring Boot", "MySQL", "Tailwind CSS"],
    images: [
      "/assets/snaitur-1.png",
      "/assets/snaitur-2.png",
      "/assets/snaitur-3.png",
    ],
  },
  // copa: {
  //   name: "copa_leche.jar",
  //   title: "Copa de Leche",
  //   type: "Gestión Institucional",
  //   status: "ACTIVO",
  //   brief:
  //     "Control y administración de recursos alimentarios escolares. Automatiza el stock de cocina, asistencia diaria a comedores y planillas mensuales.",
  //   desc: "Aplicación web desarrollada para el control preciso y la administración de recursos alimentarios en instituciones educativas. Proporciona módulos rigurosos para la gestión de inventario en cocina, trazabilidad de ingresos, registros diarios de asistencia a breakfasts y meriendas, y la emisión automatizada de planillas operativas de consumo mensual.",
  //   stack: ["React", "Spring Boot", "MySQL", "Tailwind CSS"],
  //   images: ["/assets/copa-1.png", "/assets/copa-2.png", "/assets/copa-3.png"],
  // },
};

function FileManager() {
  const [currentFolder, setCurrentFolder] = useState("roosty");
  const [activeProject, setActiveProject] = useState("snaitur");
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [fadeKey, setFadeKey] = useState(0);

  const handleProjectSwitch = (key) => {
    if (activeProject === key) return;
    setActiveProject(key);
    setActiveImageIndex(0);
    setFadeKey((prev) => prev + 1);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? projectsData[activeProject].images.length - 1 : prev - 1,
    );
  };

  const handleNextImage = () => {
    setActiveImageIndex(
      (prev) => (prev + 1) % projectsData[activeProject].images.length,
    );
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-2 md:p-6 overflow-hidden">
      <div className="w-full max-w-5xl h-full max-h-[750px] border border-dark-700 bg-dark-900 font-mono text-sm select-none flex flex-col overflow-hidden shadow-2xl relative rounded-sm">
        {/* --- HEADER DE LA TERMINAL --- */}
        <div className="w-full bg-dark-800 border-b border-dark-700 h-10 md:h-12 px-3 md:px-4 flex items-center justify-between flex-shrink-0 text-xs">
          <div className="flex items-center space-x-2 min-w-0">
            <div className="flex space-x-1.5 mr-2 md:mr-4 flex-shrink-0">
              <div
                className="w-3 h-3 rounded-full bg-dark-700 transition-colors hover:bg-red-500/50 cursor-pointer"
                onClick={() => setIsExpanded(false)}
              ></div>
              <div className="w-3 h-3 rounded-full bg-dark-700 transition-colors hover:bg-yellow-500/50 cursor-pointer"></div>
              <div
                className="w-3 h-3 rounded-full bg-dark-700 transition-colors hover:bg-green-500/50 cursor-pointer"
                onClick={() => setIsExpanded(true)}
              ></div>
            </div>
            <div className="flex items-center space-x-1 text-gray-muted truncate min-w-0">
              <span
                onClick={() => {
                  setCurrentFolder("root");
                  setIsExpanded(false);
                }}
                className="cursor-pointer hover:text-cyber-orange transition-colors"
              >
                projects
              </span>
              <span>/</span>
              {currentFolder !== "root" && (
                <>
                  <span
                    onClick={() => {
                      setCurrentFolder("roosty");
                      setIsExpanded(false);
                    }}
                    className="cursor-pointer hover:text-cyber-orange transition-colors font-bold text-gray-light"
                  >
                    roosty_saas
                  </span>
                  <span>/</span>
                </>
              )}
              <span className="text-gray-muted truncate">
                {projectsData[activeProject].name}
              </span>
            </div>
          </div>
          <div className="text-dark-700 font-bold hidden sm:block flex-shrink-0">
            PROJECTS_TERMINAL
          </div>
        </div>

        {/* --- CONTENIDO PRINCIPAL --- */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0 bg-dark-900">
          {/* --- PANEL IZQUIERDO BARRA LATERAL (Directorios + Archivos) --- */}
          <div
            className={`flex flex-row overflow-hidden flex-shrink-0 transition-all duration-500 ease-in-out border-b md:border-b-0 md:border-r border-dark-700
              ${
                isExpanded
                  ? "h-0 md:h-full md:w-0 opacity-0 border-none"
                  : "h-[25%] md:h-full md:w-[40%] lg:w-[35%] opacity-100"
              }
            `}
          >
            {/* COLUMNA 1: Directorios (Visible en PC, oculta en móviles para optimizar espacio) */}
            <div className="hidden md:flex flex-col w-[45%] border-r border-dark-700 p-2 overflow-y-auto bg-dark-900/40 flex-shrink-0">
              <div className="text-[10px] text-dark-700 px-2 py-1 uppercase tracking-wider font-bold">
                Directorios
              </div>
              <div
                onClick={() => setCurrentFolder("root")}
                className={`flex items-center gap-2 px-2 py-1.5 cursor-pointer mt-1 transition-colors text-xs truncate ${
                  currentFolder === "root"
                    ? "bg-dark-800 text-cyber-orange font-bold"
                    : "text-gray-muted hover:text-gray-light"
                }`}
              >
                <FaFolder className="flex-shrink-0" /> .. (raiz)
              </div>
              <div
                onClick={() => setCurrentFolder("roosty")}
                className={`flex items-center gap-2 px-2 py-1.5 cursor-pointer transition-colors text-xs truncate ${
                  currentFolder === "roosty"
                    ? "bg-dark-800 text-cyber-orange font-bold"
                    : "text-gray-muted hover:text-gray-light"
                }`}
              >
                <FaFolder className="flex-shrink-0" /> roosty_saas/
              </div>
            </div>

            {/* COLUMNA 2: Contenido / Pestañas de Archivos */}
            <div className="flex-1 p-2 overflow-y-auto flex-shrink-0">
              <div className="text-[9px] md:text-[10px] text-dark-700 px-1 md:px-2 py-1 uppercase tracking-wider font-bold">
                Contenido
              </div>
              {currentFolder === "root" ? (
                <div
                  onClick={() => setCurrentFolder("roosty")}
                  className="flex items-center gap-2 px-2 md:px-3 py-2 cursor-pointer text-cyber-orange hover:bg-dark-800 mt-1 transition-colors text-[10px] md:text-xs truncate"
                >
                  <FaFolder className="flex-shrink-0" /> roosty_saas/
                </div>
              ) : (
                <div className="flex flex-col space-y-0.5 mt-1">
                  {Object.keys(projectsData).map((key) => (
                    <div
                      key={key}
                      onClick={() => handleProjectSwitch(key)}
                      className={`flex items-center gap-2 px-2 py-2 cursor-pointer transition-all duration-200 text-[10px] md:text-xs rounded-xs ${
                        activeProject === key
                          ? "bg-cyber-orange text-dark-900 font-bold"
                          : "text-gray-light hover:bg-dark-800"
                      }`}
                    >
                      <FaFileCode className="flex-shrink-0" />
                      <span className="truncate">{projectsData[key].name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* --- PANEL DERECHO (Vista Previa) --- */}
          <div className="flex-1 flex flex-col p-3 md:p-4 min-w-0 min-h-0 bg-dark-950 font-sans overflow-hidden">
            {/* Header de la vista previa */}
            <div className="flex flex-col space-y-2 border-b border-dark-700 pb-2 md:pb-3 flex-shrink-0">
              <div className="flex items-center justify-between">
                {isExpanded ? (
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="flex items-center gap-2 text-cyber-orange hover:text-gray-light hover:-translate-x-1 transition-all duration-300 text-[10px] md:text-xs font-mono font-bold"
                  >
                    <FaArrowLeft /> [ EXIT ]
                  </button>
                ) : (
                  <div className="text-[9px] md:text-[10px] text-cyber-orange uppercase tracking-widest font-bold font-mono flex items-center gap-2 truncate">
                    <FaTerminal className="flex-shrink-0" />{" "}
                    <span className="truncate">
                      {projectsData[activeProject].type}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-1.5 md:p-2 border border-dark-700 hover:border-cyber-orange text-gray-muted hover:text-cyber-orange transition-colors flex items-center justify-center bg-dark-900 flex-shrink-0 ml-2"
                >
                  {isExpanded ? (
                    <FaCompressAlt size={10} className="md:w-3 md:h-3" />
                  ) : (
                    <FaExpandAlt size={10} className="md:w-3 md:h-3" />
                  )}
                </button>
              </div>

              {isExpanded && (
                <div className="flex gap-2 font-mono mt-1 animate-fade-in overflow-x-auto pb-1 scrollbar-hide">
                  {Object.keys(projectsData).map((key) => (
                    <button
                      key={key}
                      onClick={() => handleProjectSwitch(key)}
                      className={`px-3 md:px-4 py-1 text-[10px] md:text-xs cursor-pointer border-t-2 transition-all duration-300 flex-shrink-0 ${
                        activeProject === key
                          ? "border-cyber-orange text-cyber-orange bg-cyber-orange/10 font-bold"
                          : "border-transparent text-gray-muted hover:text-gray-light hover:bg-dark-800"
                      }`}
                    >
                      {projectsData[key].title}
                    </button>
                  ))}
                </div>
              )}

              {!isExpanded && (
                <div className="flex items-end justify-between animate-fade-in">
                  <h3
                    key={`title-${fadeKey}`}
                    className="text-base md:text-lg font-bold text-gray-light font-mono truncate mr-2"
                  >
                    {projectsData[activeProject].title}
                  </h3>
                  <span className="text-[8px] md:text-[9px] font-mono text-cyber-green flex items-center gap-1 flex-shrink-0">
                    <span className="w-1 h-1 md:w-1.5 md:h-1.5 bg-cyber-green rounded-full animate-ping"></span>
                    {projectsData[activeProject].status}
                  </span>
                </div>
              )}
            </div>

            {/* Cuerpo de la vista previa */}
            <div
              key={`content-${fadeKey}`}
              className="flex-1 min-h-0 overflow-hidden flex flex-col animate-fade-in mt-2 md:mt-3"
            >
              {!isExpanded ? (
                // --- VISTA MINIMIZADA ---
                <div className="w-full h-full flex flex-col space-y-2 md:space-y-3 font-mono overflow-y-auto pr-1 pb-2">
                  <div className="w-full h-24 md:h-32 border border-dark-700 rounded-xs flex flex-col items-center justify-center relative overflow-hidden flex-shrink-0 bg-dark-900 group aspect-[16/10] md:aspect-auto">
                    <img
                      src={projectsData[activeProject].images[0]}
                      alt={projectsData[activeProject].title}
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-opacity duration-300 z-0"
                    />
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(transparent,transparent_2px,rgba(0,0,0,0.1)_3px)] pointer-events-none z-10"></div>
                  </div>

                  <div className="flex-shrink-0">
                    <div className="text-[8px] md:text-[9px] text-dark-700 uppercase font-bold mb-1">
                      Tecnologías
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {projectsData[activeProject].stack.map((tech, i) => (
                        <span
                          key={i}
                          className="text-[8px] md:text-[9px] bg-dark-800 text-gray-light border border-dark-700 px-1.5 py-0.5 rounded-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col min-h-0 overflow-y-auto">
                    <div className="text-[8px] md:text-[9px] text-dark-700 uppercase font-bold mb-1 flex-shrink-0">
                      Resumen Exec
                    </div>
                    <p className="text-[10px] md:text-xs text-gray-muted leading-normal font-sans pr-1">
                      {projectsData[activeProject].brief}
                    </p>
                  </div>

                  <button
                    onClick={() => setIsExpanded(true)}
                    className="w-full py-1.5 border border-dashed border-cyber-orange text-cyber-orange text-[10px] md:text-xs font-bold hover:bg-cyber-orange hover:text-dark-900 transition-all duration-200 mt-auto flex-shrink-0"
                  >
                    &gt; expandir_proyecto
                  </button>
                </div>
              ) : (
                // --- VISTA EXPANDIDA ---
                <div className="flex flex-col lg:flex-row gap-3 md:gap-4 h-full min-h-0 overflow-hidden pb-1">
                  {/* Columna Izquierda (Imagen) */}
                  <div className="w-full lg:w-[55%] flex flex-col flex-shrink-0 lg:flex-shrink min-h-[160px] lg:min-h-0 lg:h-full">
                    <div className="w-full aspect-[16/10] lg:aspect-auto lg:flex-1 border border-dark-700 rounded-xs flex items-center justify-center relative overflow-hidden bg-dark-950 flex-shrink-0">
                      <img
                        key={activeImageIndex}
                        src={
                          projectsData[activeProject].images[activeImageIndex]
                        }
                        alt={`Screenshot ${activeImageIndex + 1}`}
                        className="max-w-full max-h-full object-contain p-1 md:p-2 opacity-90 animate-crt-switch"
                      />
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(transparent,transparent_2px,rgba(0,0,0,0.1)_3px)] pointer-events-none z-10"></div>
                    </div>

                    <div className="flex justify-between items-center text-[9px] md:text-[10px] font-mono text-gray-muted border border-dark-700 bg-dark-900/50 p-1 flex-shrink-0 mt-2">
                      <button
                        onClick={handlePrevImage}
                        className="hover:text-cyber-orange px-2 py-1"
                      >
                        &lt; PREV
                      </button>
                      <span>
                        0{activeImageIndex + 1} / 0
                        {projectsData[activeProject].images.length}
                      </span>
                      <button
                        onClick={handleNextImage}
                        className="hover:text-cyber-orange px-2 py-1"
                      >
                        NEXT &gt;
                      </button>
                    </div>
                  </div>

                  {/* Columna Derecha (Info + Botones) */}
                  <div className="flex-1 flex flex-col min-h-0 overflow-hidden mt-1 lg:mt-0">
                    <div className="space-y-1.5 md:space-y-2 font-mono border-b border-dark-700 pb-2 flex-shrink-0">
                      <h5 className="text-[8px] md:text-[10px] text-dark-600 uppercase font-bold">
                        Stack Tecnológico
                      </h5>
                      <div className="flex flex-wrap gap-1">
                        {projectsData[activeProject].stack.map((tech, i) => (
                          <span
                            key={i}
                            className="text-[8px] md:text-[9px] bg-dark-800 text-gray-light border border-dark-700 px-1.5 py-0.5 rounded-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-1 mt-2 min-h-0">
                      <h4 className="font-mono text-[12px] md:text-xs text-dark-600 uppercase font-bold tracking-wider flex-shrink-0">
                        Descripción del Sistema
                      </h4>
                      <p className="text-[12px] md:text-xs text-gray-muted leading-relaxed font-sans mt-1">
                        {projectsData[activeProject].desc}
                      </p>
                    </div>

                    <div className="pt-2 md:pt-3 border-t border-dark-700 flex gap-2 flex-shrink-0 font-mono mt-2">
                      <button
                        disabled
                        className="flex-1 py-1.5 bg-dark-800/50 border border-dark-700 text-gray-muted text-[9px] md:text-[10px] font-bold cursor-not-allowed flex items-center justify-center gap-1"
                      >
                        <span className="text-red-500/80">[WIP]</span> demo
                      </button>
                      <button
                        disabled
                        className="flex-1 py-1.5 bg-dark-800/50 border border-dark-700 text-gray-muted text-[9px] md:text-[10px] font-bold cursor-not-allowed flex items-center justify-center gap-1"
                      >
                        <span className="text-red-500/80">[WIP]</span> clone
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FileManager;
