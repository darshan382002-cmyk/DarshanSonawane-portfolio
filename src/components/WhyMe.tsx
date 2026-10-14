import { advantages } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function WhyMe() {
  const { ref, inView } = useInView();

  return (
    <section id="about" ref={ref} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />

      <div className="section-container relative">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left column - header */}
          <div className={`lg:col-span-5 lg:sticky lg:top-32 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
            <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4">
              <span className="w-8 h-px bg-accent" />
              WHY WORK WITH ME
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              A partner who treats your project like their own
            </h2>
            <p className="text-ink-300 text-lg leading-relaxed mb-8">
              I bring both engineering rigor and AI expertise to every engagement — so you get
              clean, maintainable code and intelligent features that actually work in production.
            </p>
            <div className="glass-card p-6 flex items-center gap-6">
              <div className="text-center">
                <div className="font-display text-4xl font-bold gradient-text">9.64</div>
                <div className="text-xs text-ink-400 mt-1">CGPA</div>
              </div>
              <div className="w-px h-12 bg-ink-600" />
              <div className="text-center">
                <div className="font-display text-4xl font-bold gradient-text">4+</div>
                <div className="text-xs text-ink-400 mt-1">Projects Built</div>
              </div>
              <div className="w-px h-12 bg-ink-600" />
              <div className="text-center">
                <div className="font-display text-4xl font-bold gradient-text">100%</div>
                <div className="text-xs text-ink-400 mt-1">Code Handover</div>
              </div>
            </div>
          </div>

          {/* Right column - cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {advantages.map((adv, i) => (
              <div
                key={adv.title}
                className={`glass-card-hover p-7 group ${
                  inView ? 'animate-fade-in-up' : 'opacity-0-init'
                }`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-glow-blue/10 border border-accent/20 flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110">
                  <adv.icon className="w-6 h-6 text-accent" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{adv.title}</h3>
                <p className="text-ink-300 text-sm leading-relaxed">{adv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
