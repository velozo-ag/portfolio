import React from "react";
import FileManager from "../templates/FileManager";

function ProjectsSection() {
  return (
    <section className="w-full h-full max-w-6xl mx-auto px-6 py-4 flex flex-col overflow-hidden animate-window-open origin-bottom">
      <div className="w-full flex-1 min-h-0 overflow-hidden">
        <FileManager />
      </div>
    </section>
  );
}

export default ProjectsSection;
