import { ArrowDown, ArrowUpRight, BarChart3, BrainCircuit, Code2, Mail, Sparkles } from 'lucide-react';

const domainCards = [
  { label: 'Data Analytics', icon: BarChart3 },
  { label: 'Python Development', icon: Code2 },
  { label: 'AI / ML', icon: BrainCircuit },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-0 right-0 w-[32rem] h-[32rem] bg-glow-blue/10 rounded-full blur-[140px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 mb-8 animate-fade-in-down">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-ink-200 font-medium">Data, code, and intelligent products</span>
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            </div>

            <p className="font-mono text-sm text-accent mb-5 animate-fade-in-up">DARSHAN SONAWANE / PORTFOLIO</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.04] tracking-tight text-balance animate-fade-in-up animate-delay-100">
              Building clarity from
              <span className="gradient-text block">data and ideas.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg md:text-xl text-ink-300 leading-relaxed animate-fade-in-up animate-delay-300">
              Data Analyst, Python Developer, AI/ML enthusiast, and web developer creating useful dashboards, practical applications, and insight-driven digital experiences.
            </p>

            <div className="mt-9 flex flex-wrap gap-4 animate-fade-in-up animate-delay-500">
              <a href="#work" className="btn-primary">
                Explore my work
                <ArrowDown className="w-4 h-4" />
              </a>
              <a href="#contact" className="btn-ghost">
                <Mail className="w-4 h-4" />
                Let's connect
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-400 animate-fade-in animate-delay-700">
              <span><strong className="text-white">MCA</strong> in progress</span>
              <span className="hidden sm:inline text-ink-600">/</span>
              <span><strong className="text-white">B.Sc.</strong> Computer Science</span>
              <span className="hidden sm:inline text-ink-600">/</span>
              <span><strong className="text-accent">Parola, India</strong></span>
            </div>
          </div>

          <div className="relative lg:pl-8 animate-fade-in animate-delay-300">
            <div className="absolute -inset-4 rounded-[2rem] border border-accent/10 rotate-3" />
            <div className="relative glass-card p-5 sm:p-7 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
              <div className="relative flex items-center justify-between mb-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Focus areas</p>
                  <h2 className="font-display text-2xl font-bold text-white mt-2">Four ways I build value</h2>
                </div>
                <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 text-accent" />
                </div>
              </div>
              <div className="space-y-3">
                {domainCards.map((domain, index) => (
                  <div key={domain.label} className="flex items-center gap-4 p-4 rounded-xl bg-ink-900/70 border border-white/5 hover:border-accent/30 hover:bg-ink-900 transition-all duration-300 group">
                    <div className="w-10 h-10 rounded-lg bg-ink-700/70 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                      <domain.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-ink-500 font-mono mb-1">0{index + 1}</p>
                      <p className="text-white font-semibold">{domain.label}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-600 group-hover:text-accent transition-colors" />
                  </div>
                ))}
                <div className="p-4 rounded-xl border border-dashed border-ink-600 text-sm text-ink-400">
                  <span className="text-accent">+</span> Web-based experiences that bring it all together
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-soft">
        <div className="w-6 h-10 rounded-full border-2 border-ink-500 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-accent" />
        </div>
      </div>
    </section>
  );
}
