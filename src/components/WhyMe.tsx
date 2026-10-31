import { Award, MapPin, Target } from 'lucide-react';
import { advantages } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function WhyMe() {
  const { ref, inView } = useInView();

  return (
    <section id="about" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />
      <div className="section-container relative">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className={`lg:col-span-5 lg:sticky lg:top-32 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
            <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4"><span className="w-8 h-px bg-accent" /> ABOUT DARSHAN</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">A thoughtful builder behind the numbers.</h2>
            <p className="text-ink-300 text-lg leading-relaxed mb-8">I am an MCA candidate and computer science graduate who enjoys turning messy questions into structured analysis, useful software, and clear visual stories.</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="glass-card p-4"><Award className="w-5 h-5 text-accent mb-3" /><div className="font-display text-2xl font-bold text-white">MCA</div><div className="text-xs text-ink-500 mt-1">In progress</div></div>
              <div className="glass-card p-4"><Target className="w-5 h-5 text-accent mb-3" /><div className="font-display text-2xl font-bold text-white">4</div><div className="text-xs text-ink-500 mt-1">Focus areas</div></div>
              <div className="glass-card p-4"><MapPin className="w-5 h-5 text-accent mb-3" /><div className="font-display text-2xl font-bold text-white">IN</div><div className="text-xs text-ink-500 mt-1">Based in India</div></div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {advantages.map((advantage, i) => <div key={advantage.title} className={`glass-card-hover p-7 group ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`} style={{ animationDelay: `${i * 120}ms` }}><div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-glow-blue/10 border border-accent/20 flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110"><advantage.icon className="w-6 h-6 text-accent" strokeWidth={1.8} /></div><h3 className="font-display text-lg font-bold text-white mb-2">{advantage.title}</h3><p className="text-ink-300 text-sm leading-relaxed">{advantage.description}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
