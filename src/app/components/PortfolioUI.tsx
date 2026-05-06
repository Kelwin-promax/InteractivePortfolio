import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface ProjectExhibit {
  id: string;
  title: string;
  description: string;
  tags: string[];
  color: string;
}

interface PortfolioUIProps {
  hoveredProject: ProjectExhibit | null;
  selectedProject: ProjectExhibit | null;
  onCloseProject: () => void;
}

export function PortfolioUI({ hoveredProject, selectedProject, onCloseProject }: PortfolioUIProps) {
  return (
    <>
      {/* Top HUD */}
      <div className="fixed top-0 left-0 right-0 p-6 pointer-events-none z-10">
        <div className="flex items-start justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="font-['Orbitron'] text-4xl font-black text-white mb-1 tracking-wider"
                style={{ textShadow: '0 0 20px rgba(0, 245, 255, 0.8)' }}>
              PORTFOLIO.EXE
            </h1>
            <p className="font-['Share_Tech_Mono'] text-[#00f5ff] text-sm">
              VIRTUAL EXHIBITION SPACE v2.4.8
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-right"
          >
            <div className="font-['Share_Tech_Mono'] text-xs text-[#00f5ff] space-y-1">
              <div>STATUS: <span className="text-[#00ff00]">ONLINE</span></div>
              <div>EXHIBITS: <span className="text-white">05</span></div>
              <div>PING: <span className="text-[#ffbe0b]">12ms</span></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hover tooltip */}
      <AnimatePresence>
        {hoveredProject && !selectedProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
          >
            <div
              className="bg-black/80 backdrop-blur-md px-6 py-4 rounded-lg border-2"
              style={{ borderColor: hoveredProject.color }}
            >
              <h3
                className="font-['Orbitron'] text-2xl font-bold mb-2"
                style={{ color: hoveredProject.color }}
              >
                {hoveredProject.title}
              </h3>
              <p className="font-['Share_Tech_Mono'] text-white text-sm">
                Click to view details
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project detail modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-lg z-30 flex items-center justify-center p-8 pointer-events-auto"
            onClick={onCloseProject}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, type: 'spring' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-gradient-to-br from-[#0a0e27] to-[#1a1f3a] rounded-2xl border-2 p-8"
              style={{ borderColor: selectedProject.color }}
            >
              <button
                onClick={onCloseProject}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              <div className="mb-6">
                <div
                  className="inline-block px-4 py-1 rounded-full text-xs font-['Share_Tech_Mono'] mb-4"
                  style={{
                    backgroundColor: `${selectedProject.color}20`,
                    color: selectedProject.color,
                    border: `1px solid ${selectedProject.color}`
                  }}
                >
                  PROJECT FILE
                </div>

                <h2
                  className="font-['Orbitron'] text-4xl font-black mb-3"
                  style={{
                    color: selectedProject.color,
                    textShadow: `0 0 30px ${selectedProject.color}80`
                  }}
                >
                  {selectedProject.title}
                </h2>

                <p className="font-['Share_Tech_Mono'] text-white/80 text-lg leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-['Orbitron'] text-sm text-[#00f5ff] mb-2">TECH_STACK:</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, index) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="px-3 py-1 bg-white/5 border border-white/20 rounded text-white font-['Share_Tech_Mono'] text-sm"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="grid grid-cols-3 gap-4 font-['Share_Tech_Mono'] text-xs">
                    <div>
                      <div className="text-[#00f5ff] mb-1">STATUS</div>
                      <div className="text-white">Completed</div>
                    </div>
                    <div>
                      <div className="text-[#00f5ff] mb-1">YEAR</div>
                      <div className="text-white">2024-2026</div>
                    </div>
                    <div>
                      <div className="text-[#00f5ff] mb-1">ROLE</div>
                      <div className="text-white">Lead Developer</div>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    className="w-full py-3 rounded-lg font-['Orbitron'] font-bold text-black transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: selectedProject.color,
                      boxShadow: `0 0 20px ${selectedProject.color}60`
                    }}
                  >
                    VIEW FULL PROJECT
                  </button>
                </div>
              </div>

              {/* Scanline effect */}
              <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden">
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px)'
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom HUD */}
      <div className="fixed bottom-0 left-0 right-0 p-6 pointer-events-none z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-between"
        >
          <div className="flex gap-4 font-['Share_Tech_Mono'] text-xs">
            <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded border border-[#00f5ff]/30 text-[#00f5ff]">
              W A S D - MOVE
            </div>
            <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded border border-[#ff006e]/30 text-[#ff006e]">
              MOUSE - LOOK
            </div>
            <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded border border-[#8338ec]/30 text-[#8338ec]">
              CLICK - INTERACT
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded border border-white/30">
            <div className="font-['Share_Tech_Mono'] text-xs text-white">
              <span className="text-[#00f5ff]">DEV:</span> Your Name |
              <span className="text-[#ff006e]"> ROLE:</span> Full Stack Engineer
            </div>
          </div>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="fixed top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-[#00f5ff] pointer-events-none" />
      <div className="fixed top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-[#ff006e] pointer-events-none" />
      <div className="fixed bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-[#8338ec] pointer-events-none" />
      <div className="fixed bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-[#ffbe0b] pointer-events-none" />
    </>
  );
}
