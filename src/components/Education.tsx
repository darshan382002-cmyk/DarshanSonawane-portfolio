import { motion } from 'framer-motion';
import { education } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" ref={ref} className="section-padding relative">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="max-w-2xl mb-12">
          <p className="eyebrow">08 / Education</p>
          <h2 className="section-title">Building the foundation.</h2>
        </motion.div>
        <div className="max-w-4xl space-y-4">
          {education.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.12 }} className="surface-card p-6 lg:p-7 flex flex-col sm:flex-row gap-5 sm:items-start">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0"><item.icon className="w-6 h-6 text-accent" aria-hidden="true" /></div>
              <div className="flex-1"><p className="font-mono text-xs text-accent mb-2">{item.period}</p><h3 className="font-display text-xl font-semibold text-white">{item.title}</h3><p className="text-ink-200 mt-2">{item.organization}</p><p className="text-sm text-ink-500 mt-1">{item.location}</p></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
