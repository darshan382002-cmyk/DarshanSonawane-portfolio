import { Code2, BrainCircuit, ArrowRight } from 'lucide-react';
import { services } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Services() {
  const { ref, inView } = useInView();

  return (
    <section id="services" ref={ref} className="section-padding relative">
      <div className="section-container">
        {/* Section header */}
        <div className={`max-w-2xl mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4">
            <span className="w-8 h-px bg-accent" />
            WHAT I OFFER
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            Web-Based Solutions I Can Build For You
          </h2>
          <p className="mt-4 text-ink-300 text-lg">
            Practical, modern web development and smart AI features aligned with my technical skillset.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`glass-card-hover glow-border p-8 lg:p-10 group ${
                inView ? 'animate-fade-in-up' : 'opacity-0-init'
              }`}
              style={{ animationDelay: `${i * 200}ms` }}
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-glow-blue/10 border border-accent/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <service.icon className="w-7 h-7 text-accent" strokeWidth={1.8} />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-ink-300 leading-relaxed mb-6">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1.5 rounded-lg bg-ink-700/50 border border-white/5 text-xs font-medium text-ink-200"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div
          className={`mt-10 glass-card p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6 ${
            inView ? 'animate-fade-in-up animate-delay-500' : 'opacity-0-init'
          }`}
        >
          <div className="flex items-center gap-4">
            <BrainCircuit className="w-8 h-8 text-accent shrink-0" />
            <p className="text-lg text-white font-medium">
              Have a project idea or need a web solution?
            </p>
          </div>
          <a href="#contact" className="btn-primary whitespace-nowrap">
            Let's Discuss
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
