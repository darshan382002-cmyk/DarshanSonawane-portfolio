import { Award, BriefcaseBusiness } from 'lucide-react';
import { motion } from 'framer-motion';
import { experience } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" ref={ref} className="section-padding relative">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="max-w-2xl mb-14">
          <p className="eyebrow">03 / Experience</p>
          <h2 className="section-title">Hands-on work with real data.</h2>
          <p className="section-copy">Industry experience across analytics, reporting, Python, SQL, and data preparation.</p>
        </motion.div>
        <div className="relative max-w-5xl">
          <div className="timeline-line" aria-hidden="true" />
          <div className="space-y-8">
            {experience.map((item, index) => <motion.article key={item.organization} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55, delay: index * 0.14 }} className="relative pl-12 sm:pl-20"><div className="timeline-dot"><BriefcaseBusiness className="w-5 h-5 text-accent" aria-hidden="true" /></div><div className="surface-card p-6 lg:p-8"><div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5"><div><p className="font-mono text-xs text-accent mb-2">{item.period}</p><h3 className="font-display text-2xl font-semibold text-white">{item.title}</h3><p className="text-ink-300 mt-1">{item.organization} <span className="text-ink-600">·</span> {item.location}</p></div>{item.award && <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/10 border border-accent/20 text-xs text-accent-light max-w-xs"><Award className="w-4 h-4 shrink-0" />{item.award}</span>}</div><ul className="space-y-3 text-ink-300 leading-relaxed">{item.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="text-accent mt-2">•</span><span>{bullet}</span></li>)}</ul><div className="flex flex-wrap gap-2 mt-6">{item.tools.map((tool) => <span key={tool} className="chip">{tool}</span>)}</div></div></motion.article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
