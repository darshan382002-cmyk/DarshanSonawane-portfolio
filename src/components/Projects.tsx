import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="work" ref={ref} className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-glow-blue/5 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="section-container relative">
        {/* Section header */}
        <div className={`max-w-2xl mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4">
            <span className="w-8 h-px bg-accent" />
            SELECTED WORK
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            Engineered with Precision & Intelligence
          </h2>
          <p className="mt-4 text-ink-300 text-lg">
            Practical AI platforms, production RAG systems, LLM fine-tuning, and scalable
            data-driven architectures.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <a
              key={project.title}
              href={project.url}
              target={project.url !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`group relative glass-card-hover overflow-hidden p-8 lg:p-10 ${
                inView ? 'animate-fade-in-up' : 'opacity-0-init'
              }`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              {/* Gradient accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

              <div className="relative z-10">
                {/* Top row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl border border-white/10 bg-ink-700/50 flex items-center justify-center transition-all duration-500 group-hover:border-accent/30 group-hover:bg-accent/10">
                    <span className="font-display font-bold text-lg text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-ink-400 group-hover:text-accent group-hover:rotate-45 transition-all duration-300" />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl font-bold text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-accent font-medium mb-4">{project.subtitle}</p>

                {/* Description */}
                <p className="text-ink-300 leading-relaxed mb-6">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-ink-700/40 border border-white/5 text-xs font-medium text-ink-300 group-hover:border-accent/20 group-hover:text-ink-200 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                {project.url !== '#' && (
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Project
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
