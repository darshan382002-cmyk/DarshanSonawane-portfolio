import { processSteps } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Process() {
  const { ref, inView } = useInView();

  return (
    <section id="process" ref={ref} className="section-padding relative">
      <div className="section-container">
        {/* Section header */}
        <div className={`max-w-2xl mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4">
            <span className="w-8 h-px bg-accent" />
            HOW I WORK
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            How I Work On Your Project
          </h2>
          <p className="mt-4 text-ink-300 text-lg">
            A straightforward, step-by-step process so you always know what's happening with your project.
          </p>
        </div>

        {/* Process steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink-600 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div
                key={step.number}
                className={`relative glass-card-hover p-8 group ${
                  inView ? 'animate-fade-in-up' : 'opacity-0-init'
                }`}
                style={{ animationDelay: `${i * 200}ms` }}
              >
                {/* Number circle */}
                <div className="relative w-14 h-14 rounded-full bg-ink-950 border-2 border-ink-600 flex items-center justify-center mb-6 transition-all duration-500 group-hover:border-accent group-hover:shadow-lg group-hover:shadow-accent/20">
                  <span className="font-display font-bold text-xl text-accent">{step.number}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-ink-300 leading-relaxed text-sm">{step.description}</p>

                {/* Arrow connector for desktop */}
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-20 text-ink-600 text-2xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
