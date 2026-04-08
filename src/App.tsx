/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Terminal,
  Rocket,
  Layers,
  Zap,
  Cpu,
  ChevronRight
} from 'lucide-react';
import Navbar from './components/Navbar';
import Section from './components/Section';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import { projects, Project } from './data/projects';
import { cn } from './lib/utils';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleWhatsAppRedirect = (e: FormEvent) => {
    e.preventDefault();
    // Replace with your actual WhatsApp number (including country code, e.g., "1234567890")
    const phoneNumber = "919363001680";
    const text = `*New Inquiry from Imran Build Space*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  const featuredProjects = projects.filter(p => p.category === 'Featured');
  const appProjects = projects.filter(p => p.category === 'Application');
  const gameProjects = projects.filter(p => p.category === 'Game');
  const researchProjects = projects.filter(p => p.category === 'Research');

  return (
    <div className="min-h-screen bg-workspace-dark text-slate-200 overflow-x-hidden">
      {/* Background Mesh */}
      <div className="fixed inset-0 bg-mesh opacity-40 pointer-events-none z-0" />

      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10" />

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-violet/10 rounded-full blur-[150px]"
        />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-blue">Available for new builds</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white mb-6"
          >
            Imran <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet">Build</span> Space
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Building responsive web applications, interactive games, and research-driven digital experiences with a futuristic edge.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.a
              href="#builds"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 210, 255, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-2xl bg-accent-blue text-white font-bold text-lg flex items-center gap-2 shadow-xl shadow-accent-blue/20"
            >
              Explore Builds <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#apps"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-white font-bold text-lg flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              View Live Projects <ExternalLink className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-accent-blue to-transparent" />
        </motion.div>
      </section>

      {/* Featured Builds */}
      <Section id="builds" title="Featured Builds" subtitle="Premium Selections">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </Section>

      {/* Applications */}
      <Section id="apps" title="Applications" subtitle="Functional Tools" className="bg-workspace-navy/30">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </Section>

      {/* Games & Creative */}
      <Section id="games" title="Creative Interaction" subtitle="Games & Play">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gameProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </Section>

      {/* Research Lab */}
      <Section id="research" title="Research Lab" subtitle="Experimental" className="bg-workspace-navy/30">
        <div className="flex flex-col gap-16">
          <div className="glass-card rounded-[2.5rem] p-8 md:p-16 flex flex-col lg:flex-row items-start gap-16">
            <div className="flex-1 w-full">
              <h3 className="text-4xl font-bold text-white mb-8 flex items-center gap-4">
                <Terminal className="text-accent-blue w-10 h-10" /> The Lab Environment
              </h3>
              <p className="text-slate-400 text-xl leading-relaxed mb-12 max-w-2xl">
                Where ideas turn into prototypes. My research lab is dedicated to exploring the boundaries of web technology, from WebAssembly performance to decentralized data structures.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { label: 'Experiments', value: '12+', icon: Rocket },
                  { label: 'Prototypes', value: '8', icon: Layers },
                  { label: 'Whitepapers', value: '3', icon: Code2 },
                  { label: 'Open Source', value: '5', icon: Github },
                ].map((stat) => (
                  <div key={stat.label} className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-accent-blue/30 transition-colors group/stat">
                    <stat.icon className="w-6 h-6 text-accent-blue mb-4 group-hover/stat:scale-110 transition-transform" />
                    <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-2/5 aspect-square rounded-[3rem] bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 flex items-center justify-center relative overflow-hidden group shadow-2xl shadow-accent-blue/10">
              <div className="absolute inset-0 grid-pattern opacity-30" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="w-64 h-64 border-2 border-dashed border-accent-blue/30 rounded-full flex items-center justify-center"
              >
                <div className="w-48 h-48 border-2 border-dashed border-accent-violet/30 rounded-full" />
              </motion.div>
              <Cpu className="w-24 h-24 text-white absolute z-10 group-hover:scale-110 transition-transform duration-500" />

              {/* Decorative Orbs */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-accent-blue/20 blur-2xl rounded-full" />
              <div className="absolute bottom-10 left-10 w-20 h-20 bg-accent-violet/20 blur-2xl rounded-full" />
            </div>
          </div>

          {researchProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {researchProjects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* Build Journey */}
      <Section id="journey" title="Build Journey" subtitle="Timeline">
        <div className="space-y-12">
          {[
            { year: '2025', title: 'The Scale Era', desc: 'Focusing on enterprise-grade systems and high-performance applications.' },
            { year: '2024', title: 'Interactive Boom', desc: 'Deep dive into Three.js, WebGL, and complex game mechanics in the browser.' },
            { year: '2023', title: 'Frontend Mastery', desc: 'Building robust backends and mastering the modern web ecosystem.' },
          ].map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex gap-8 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue font-bold group-hover:bg-accent-blue group-hover:text-white transition-all">
                  {item.year.slice(2)}
                </div>
                <div className="flex-1 w-px bg-white/10 my-4" />
              </div>
              <div className="pb-12">
                <h4 className="text-2xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-slate-400 max-w-xl">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Core Stack */}
      <Section id="stack" title="Core Stack" subtitle="Technologies" className="bg-workspace-navy/30">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {[
            'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Next.js',
            'Three.js', 'Motion UI', 'PostgreSQL', 'Firebase', 'WebAssembly',
            'D3.js', 'Responsive UI', 'JavaScript'
          ].map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="px-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-slate-300 font-semibold hover:border-accent-blue/50 hover:text-accent-blue transition-all cursor-default shadow-lg hover:shadow-accent-blue/10 flex items-center justify-center text-center text-sm md:text-base"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" title="Get In Touch" subtitle="Contact">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white">Let's build something futuristic together.</h3>
            <p className="text-slate-400 text-lg">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <div className="space-y-4">
              <motion.a
                href="mailto:abdulkadarimran@gmail.com"
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 text-slate-300 bg-white/5 border border-white/10 rounded-2xl p-2 hover:border-accent-blue/50 transition-colors group w-full"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-accent-blue/10 transition-colors">
                  <Mail className="w-6 h-6 text-accent-blue" />
                </div>
                <span className="font-medium px-2 group-hover:text-accent-blue transition-colors truncate">abdulkadarimran@gmail.com</span>
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/abdulkadarimran/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 text-slate-300 bg-white/5 border border-white/10 rounded-2xl p-2 hover:border-accent-blue/50 transition-colors group w-full"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-accent-blue/10 transition-colors">
                  <Linkedin className="w-6 h-6 text-accent-blue" />
                </div>
                <span className="font-medium px-2 group-hover:text-accent-blue transition-colors truncate">linkedin.com/in/abdulkadarimran</span>
              </motion.a>
            </div>
          </div>

          <form onSubmit={handleWhatsAppRedirect} className="space-y-6 glass-card p-8 rounded-[2rem]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors text-white"
                  placeholder="name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors text-white"
                  placeholder="email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-blue transition-colors text-white"
                placeholder="Tell me about your project..."
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl bg-accent-blue text-white font-bold shadow-lg shadow-accent-blue/20 flex items-center justify-center gap-2"
            >
              Send via WhatsApp <ChevronRight className="w-5 h-5" />
            </motion.button>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center">
        <p className="text-slate-500 text-sm">
          © 2026 Imran Build Space. Built with <span className="text-accent-blue">React</span> & <span className="text-accent-violet">Motion</span>.
        </p>
      </footer>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
