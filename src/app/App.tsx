import { useState } from 'react';
import { Scene3D } from './components/Scene3D';
import { PortfolioUI } from './components/PortfolioUI';

interface ProjectExhibit {
  id: string;
  title: string;
  description: string;
  tags: string[];
  position: [number, number, number];
  color: string;
}

export default function App() {
  const [hoveredProject, setHoveredProject] = useState<ProjectExhibit | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectExhibit | null>(null);

  return (
    <div className="size-full bg-[#0a0e27] overflow-hidden">
      <Scene3D
        onProjectHover={setHoveredProject}
        onProjectClick={setSelectedProject}
      />
      <PortfolioUI
        hoveredProject={hoveredProject}
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
      />
    </div>
  );
}
