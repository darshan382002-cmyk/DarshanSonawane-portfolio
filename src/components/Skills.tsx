import { CheckCircle2 } from 'lucide-react';
import { achievements, certifications, languages, skillCategories } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-glow-blue/5 rounded-full blur-[120px]" />
      <div className="section-container relative">
        <div className={`max-w-3xl mb-14 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4"><span className="w-8 h-px bg-accent" /> TOOLKIT</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">The tools behind the work.</h2>
          <p className="mt-4 text-ink-300 text-lg">A practical technical toolkit across analytics, Python, AI/ML foundations, web development, and databases.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {skillCategories.map((category, i) => (
            <div key={category.title} className={`glass-card-hover p-7 group ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`} style={{ animationDelay: `${i * 120}ms` }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-glow-blue/10 border border-accent/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110"><category.icon className="w-6 h-6 text-accent" strokeWidth={1.8} /></div>
                <h3 className="font-display text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">{category.skills.map((skill) => <span key={skill} className="px-3.5 py-2 rounded-lg bg-ink-700/40 border border-white/5 text-sm font-medium text-ink-200 hover:border-accent/30 hover:text-accent hover:bg-accent/5 transition-all duration-300">{skill}</span>)}</div>
            </div>
          ))}
        </div>

        <div className={`mt-12 border-t border-white/5 pt-10 ${inView ? 'animate-fade-in-up animate-delay-500' : 'opacity-0-init'}`}>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-5">Certifications</p>
          <div className="grid sm:grid-cols-2 gap-3">{certifications.map((certification) => <div key={certification} className="flex items-center gap-3 text-sm text-ink-300"><CheckCircle2 className="w-4 h-4 text-accent shrink-0" />{certification}</div>)}</div>
        </div>

        <div className={`mt-10 grid md:grid-cols-[1fr_auto] gap-10 border-t border-white/5 pt-10 ${inView ? 'animate-fade-in-up animate-delay-500' : 'opacity-0-init'}`}>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-5">Achievements</p>
            <div className="space-y-3">{achievements.map((achievement) => <div key={achievement} className="flex items-start gap-3 text-sm text-ink-300"><CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />{achievement}</div>)}</div>
          </div>
          <div className="md:min-w-40">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-5">Languages</p>
            <div className="flex flex-wrap gap-2">{languages.map((language) => <span key={language} className="px-3 py-1.5 rounded-lg bg-ink-700/40 border border-white/5 text-sm text-ink-200">{language}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
