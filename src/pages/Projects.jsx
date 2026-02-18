import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Folder, Shield, Code2, Star } from 'lucide-react';
import projectsData from '../data/projects';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'dev', label: 'Development' },
  { id: 'security', label: 'Security' },
];

const CATEGORY_CONFIG = {
  dev: {
    label: 'Dev',
    icon: Code2,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/30',
    topBorder: 'border-t-violet-500/60',
    hoverBorder: 'hover:border-violet-500/50',
  },
  security: {
    label: 'Security',
    icon: Shield,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    topBorder: 'border-t-cyan-500/60',
    hoverBorder: 'hover:border-cyan-500/50',
  },
};

function ProjectCard({ project, index }) {
  const config = CATEGORY_CONFIG[project.category];
  const CategoryIcon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={`glass-card p-6 rounded-xl relative group flex flex-col h-full border border-gray-800 border-t-2 ${config.topBorder} ${config.hoverBorder} transition-all`}
    >
      {/* Top row: folder icon + links */}
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2 rounded-lg ${config.bg}`}>
          <Folder size={28} className={config.color} strokeWidth={1.5} />
        </div>
        <div className="flex items-center gap-3">
          {project.featured && (
            <span className="flex items-center gap-1 text-xs font-semibold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
              <Star size={10} fill="currentColor" /> Featured
            </span>
          )}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
              <Github size={18} />
            </a>
          ) : (
            <span className="text-xs text-gray-600 italic">Private</span>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-cyan-400 transition-colors">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Category badge */}
      <div className="mb-3">
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${config.bg} ${config.color} border ${config.border}`}>
          <CategoryIcon size={10} />
          {config.label}
        </span>
      </div>

      {/* Title & date */}
      <h3 className={`text-lg font-bold mb-1 group-hover:${config.color} transition-colors leading-snug`}>
        {project.title}
      </h3>
      <p className="text-xs text-gray-500 font-mono mb-3">{project.date}</p>

      {/* Description */}
      <p className="text-sm text-gray-400 mb-4 leading-relaxed flex-grow">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="pt-4 mt-auto border-t border-gray-800">
        <p className="text-xs font-mono text-gray-500 leading-relaxed">{project.tech}</p>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of work spanning both worlds — production SaaS backends and hands-on security engineering.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex justify-center gap-3 mb-12"
        >
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
                activeFilter === f.id
                  ? 'bg-cyan-500 text-white border-cyan-500 shadow-lg shadow-cyan-500/20'
                  : 'bg-transparent text-gray-400 border-gray-700 hover:border-gray-500 hover:text-white'
              }`}
            >
              {f.label}
              <span className="ml-2 text-xs opacity-70">
                ({f.id === 'all' ? projectsData.length : projectsData.filter(p => p.category === f.id).length})
              </span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
