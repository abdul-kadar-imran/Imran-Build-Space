import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, Monitor, ExternalLink, Cpu, Globe, Code2 } from 'lucide-react';
import { Project } from '@/data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-workspace-dark/80 backdrop-blur-xl"
        />

        {/* Modal Content */}
        <motion.div
          layoutId={`project-${project.id}`}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl max-h-[85vh] glass-card-light rounded-[2.5rem] overflow-hidden shadow-2xl shadow-accent-blue/20 flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2 rounded-full bg-slate-900/10 hover:bg-slate-900/20 transition-colors text-slate-900"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Side: Visual/Info */}
          <div className="w-full md:w-2/5 p-8 md:p-12 bg-gradient-to-br from-accent-blue/10 to-accent-violet/10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-900/5 shrink-0">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-blue text-white text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6">
                {project.category}
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                {project.name}
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex flex-row md:flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <Cpu className="w-5 h-5 text-accent-blue" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Status</p>
                  <p className="text-sm font-semibold text-slate-900">Production</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <Globe className="w-5 h-5 text-accent-violet" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Access</p>
                  <p className="text-sm font-semibold text-slate-900">Public</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Details */}
          <div className="w-full md:w-3/5 p-8 md:p-12 bg-white/60 flex flex-col overflow-y-auto scrollbar-hide">
            <div className="flex-1">
              <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">
                <Code2 className="w-4 h-4 text-accent-blue" /> Project Overview
              </h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8">
                {project.fullDescription}
              </p>

              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Technologies</h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack.map(tech => (
                  <span key={tech} className="px-3 py-1.5 rounded-lg bg-slate-900/5 border border-slate-900/10 text-xs font-medium text-slate-700">
                    {tech}
                  </span>
                ))}
              </div>

              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Devices</h4>
              <div className="flex gap-4 mb-12">
                {project.deviceSupport.map(device => (
                  <div key={device} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white shadow-sm border border-slate-900/5">
                    {device === 'mobile' ? <Smartphone className="w-4 h-4 text-accent-blue" /> : <Monitor className="w-4 h-4 text-accent-blue" />}
                    <span className="text-xs font-bold text-slate-900 capitalize">{device}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sticky bottom-0 pt-4 bg-gradient-to-t from-white/90 to-transparent">
              <motion.a
                href={project.liveUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-cyan text-white font-bold text-lg shadow-xl shadow-accent-blue/20 flex items-center justify-center gap-2"
              >
                View Live Demo <ExternalLink className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
