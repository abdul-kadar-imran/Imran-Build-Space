import { motion } from 'motion/react';
import { Smartphone, Monitor, ExternalLink, ChevronRight } from 'lucide-react';
import { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  index: number;
  featured?: boolean;
  key?: string | number;
}

export default function ProjectCard({ project, onClick, index, featured }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      onClick={onClick}
      className={cn(
        'group relative cursor-pointer overflow-hidden rounded-3xl transition-all duration-500',
        'glass-card h-[320px]',
        'hover:border-accent-blue/50 hover:shadow-2xl hover:shadow-accent-blue/20'
      )}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 via-transparent to-accent-violet/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative h-full p-8 flex flex-col justify-between z-10">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className={cn(
              "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
              "bg-white/10 text-accent-blue border border-accent-blue/20"
            )}>
              {project.category}
            </span>
            <div className="flex gap-2">
              {project.deviceSupport.includes('mobile') && <Smartphone className="w-4 h-4 text-slate-400" />}
              {project.deviceSupport.includes('laptop') && <Monitor className="w-4 h-4 text-slate-400" />}
            </div>
          </div>
          
          <h3 className={cn(
            "font-bold tracking-tight mb-2 group-hover:text-accent-blue transition-colors",
            "text-xl text-white"
          )}>
            {project.name}
          </h3>
          
          <p className={cn(
            "text-sm line-clamp-2",
            "text-slate-400"
          )}>
            {project.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.techStack.slice(0, 3).map(tech => (
            <span key={tech} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-400">
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-400">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/5">
          <div className="flex items-center gap-1.5 text-accent-blue font-bold text-xs uppercase tracking-wider">
            Details <ChevronRight className="w-3.5 h-3.5" />
          </div>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent-blue/10 border border-accent-blue/20 text-accent-blue hover:bg-accent-blue hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest"
            >
              Website <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent-blue/10 rounded-full blur-3xl group-hover:bg-accent-blue/20 transition-colors" />
    </motion.div>
  );
}
