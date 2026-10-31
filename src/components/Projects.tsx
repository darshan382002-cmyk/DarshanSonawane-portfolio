import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="work" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-glow-blue/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="section-container relative">
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4"><span className="w-8 h-px bg-accent" /> SELECTED WORK</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">Projects with a point of view.</h2>
            <p className="mt-4 text-ink-300 text-lg">A selection of dashboards, Python applications, web projects, and analytical experiences from my portfolio.</p>
          </div>
          <span className="font-mono text-xs text-ink-500 tracking-[0.18em] uppercase">2025 — 2026</span>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <a key={project.title} href={project.url} className={`group relative glass-card-hover overflow-hidden p-7 lg:p-8 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`} style={{ animationDelay: `${i * 100}ms` }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-7">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <ArrowUpRight className="w-5 h-5 text-ink-400 group-hover:text-accent group-hover:rotate-45 transition-all duration-300" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-accent font-medium mb-4">{project.subtitle}</p>
                <p className="text-ink-300 leading-relaxed mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="px-3 py-1.5 rounded-lg bg-ink-700/40 border border-white/5 text-xs font-medium text-ink-300 group-hover:border-accent/20 transition-colors">{tag}</span>)}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
