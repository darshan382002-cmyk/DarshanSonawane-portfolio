import { skillCategories } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-glow-blue/5 rounded-full blur-[120px]" />

      <div className="section-container relative">
        {/* Section header */}
        <div className={`max-w-2xl mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4">
            <span className="w-8 h-px bg-accent" />
            TECHNICAL EXPERTISE
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            Skills & Verified Certifications
          </h2>
          <p className="mt-4 text-ink-300 text-lg">
            Technologies and frameworks mastered to build high-performance software and AI products.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, i) => (
            <div
              key={category.title}
              className={`glass-card-hover p-8 group ${
                inView ? 'animate-fade-in-up' : 'opacity-0-init'
              }`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-glow-blue/10 border border-accent/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                  <category.icon className="w-6 h-6 text-accent" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-ink-700/40 border border-white/5 text-sm font-medium text-ink-200 hover:border-accent/30 hover:text-accent hover:bg-accent/5 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
