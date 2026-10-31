import { GraduationCap, BriefcaseBusiness } from 'lucide-react';
import { experience } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="section-padding relative">
      <div className="section-container">
        <div className={`max-w-3xl mb-14 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4"><span className="w-8 h-px bg-accent" /> BACKGROUND</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">Experience that keeps moving forward.</h2>
          <p className="mt-4 text-ink-300 text-lg leading-relaxed">A growing path from computer science fundamentals to hands-on analytics, Python development, and AI/ML-oriented work.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-accent via-ink-600 to-transparent" />
          <div className="space-y-7">
            {experience.map((item, i) => (
              <div key={`${item.title}-${item.period}`} className={`relative pl-20 group ${inView ? 'animate-slide-in-right' : 'opacity-0-init'}`} style={{ animationDelay: `${i * 130}ms` }}>
                <div className="absolute left-0 top-1 w-12 h-12 rounded-xl bg-ink-800 border border-ink-600 flex items-center justify-center transition-all duration-500 group-hover:border-accent group-hover:bg-accent/10 group-hover:shadow-lg group-hover:shadow-accent/20">
                  {item.type === 'Education' ? <GraduationCap className="w-5 h-5 text-accent" strokeWidth={1.8} /> : <BriefcaseBusiness className="w-5 h-5 text-accent" strokeWidth={1.8} />}
                </div>
                <div className="glass-card-hover p-6 lg:p-7">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-accent/10 border border-accent/20 text-xs font-medium text-accent">{item.type}</span>
                    <span className="font-mono text-xs text-ink-500">{item.period}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-accent/80 mb-3">{item.organization}</p>
                  <p className="text-ink-300 leading-relaxed text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
