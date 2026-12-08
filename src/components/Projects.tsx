import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, ExternalLink, ImageOff, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, type Project, type ProjectCategory } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

type ProjectFilter = 'All' | ProjectCategory;
const filters: ProjectFilter[] = ['All', 'Power BI', 'Python', 'Web'];

function ProjectVisual({ project, modal = false }: { project: Project; modal?: boolean }) {
  const hasScreenshot = project.screenshot.startsWith('/');
  return (
    <div className={`${modal ? 'project-modal-visual' : 'project-visual'} bg-gradient-to-br ${project.accent}`}>
      {hasScreenshot ? <img src={project.screenshot} alt={project.screenshotAlt} loading={modal ? 'eager' : 'lazy'} className="project-screenshot" /> : <div className="project-placeholder"><ImageOff className="w-5 h-5" aria-hidden="true" /><span>{project.screenshot}</span></div>}
      {!modal && <span className="absolute top-4 left-4 font-mono text-xs text-white/70">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>}
    </div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView();
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedProject(null); };
    if (selectedProject) { document.body.classList.add('modal-open'); window.addEventListener('keydown', closeOnEscape); }
    return () => { document.body.classList.remove('modal-open'); window.removeEventListener('keydown', closeOnEscape); };
  }, [selectedProject]);

  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.categories.includes(filter));
  const handlePlaceholderLink = (event: MouseEvent<HTMLAnchorElement>) => { if (event.currentTarget.getAttribute('href') === '#') event.preventDefault(); };

  return (
    <section id="projects" ref={ref} className="section-padding section-tint relative overflow-hidden">
      <div className="section-container relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl"><p className="eyebrow">04 / Featured projects</p><h2 className="section-title">Work that shows how I think.</h2><p className="section-copy">Open a case study to see the problem, approach, tools, and the exact places where project evidence still needs to be added.</p></div>
          <span className="font-mono text-xs text-ink-500 tracking-[0.16em] uppercase">Case studies / 04</span>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter projects by category">
          {filters.map((item) => <button key={item} type="button" role="tab" aria-selected={filter === item} onClick={() => setFilter(item)} className={`filter-tab ${filter === item ? 'filter-tab-active' : ''}`}>{item}</button>)}
        </div>

        <div className="grid md:grid-cols-2 gap-5" aria-live="polite">
          {visibleProjects.map((project, index) => <motion.article layout key={project.title} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: index * 0.08 }} className="surface-card-hover overflow-hidden group">
            <button type="button" onClick={() => setSelectedProject(project)} className="w-full text-left">
              <div className="relative"><ProjectVisual project={project} /><ArrowUpRight className="absolute top-4 right-4 w-5 h-5 text-white/70 group-hover:text-white group-hover:rotate-45 transition-all" aria-hidden="true" /></div>
              <div className="p-6 lg:p-7"><div className="flex flex-wrap gap-2 mb-4">{project.categories.map((category) => <span key={category} className="eyebrow-chip">{category}</span>)}</div><h3 className="font-display text-2xl font-semibold text-white mb-3">{project.title}</h3><p className="text-ink-400 leading-relaxed mb-5">{project.description}</p><div className="flex flex-wrap gap-2">{project.tools.map((tool) => <span key={tool} className="chip">{tool}</span>)}</div><span className="inline-flex items-center gap-2 text-sm text-accent mt-6">View case study <ArrowUpRight className="w-4 h-4" /></span></div>
            </button>
          </motion.article>)}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}><motion.div role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="project-modal" initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} onClick={(event) => event.stopPropagation()}><div className="relative"><ProjectVisual project={selectedProject} modal /><button type="button" onClick={() => setSelectedProject(null)} className="modal-close" aria-label="Close project details"><X className="w-5 h-5" /></button></div><div className="p-6 lg:p-8"><div className="flex flex-wrap gap-2 mb-4">{selectedProject.categories.map((category) => <span key={category} className="eyebrow-chip">{category}</span>)}</div><h2 id="project-dialog-title" className="font-display text-3xl font-semibold text-white mb-3">{selectedProject.title}</h2><p className="text-ink-300 leading-relaxed mb-7">{selectedProject.description}</p><div className="grid sm:grid-cols-2 gap-5 mb-7"><div><h3 className="modal-label">Problem</h3><p className="modal-copy">{selectedProject.problem}</p></div><div><h3 className="modal-label">Approach</h3><p className="modal-copy">{selectedProject.approach}</p></div><div><h3 className="modal-label">Key insight</h3><p className="modal-copy">{selectedProject.keyInsights}</p></div><div><h3 className="modal-label">Outcome</h3><p className="modal-copy">{selectedProject.outcome}</p></div></div><div className="flex flex-wrap gap-2 mb-7">{selectedProject.tools.map((tool) => <span key={tool} className="chip">{tool}</span>)}</div><div className="flex flex-wrap gap-3"><a href={selectedProject.liveDemo} onClick={handlePlaceholderLink} className="btn-primary text-sm">Live Demo <ExternalLink className="w-4 h-4" /></a><a href={selectedProject.github} onClick={handlePlaceholderLink} className="btn-ghost text-sm">GitHub <ExternalLink className="w-4 h-4" /></a></div></div></motion.div></motion.div>}
      </AnimatePresence>
    </section>
  );
}
