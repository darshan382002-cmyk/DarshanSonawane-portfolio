import { motion } from 'framer-motion';
import { services } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Services() {
  const { ref, inView } = useInView();

  return (
    <section id="domains" ref={ref} className="section-padding section-tint relative">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="max-w-2xl mb-12">
          <p className="eyebrow">02 / Core strengths</p>
          <h2 className="section-title">Where I can contribute from day one.</h2>
          <p className="section-copy">A practical mix of analytics, programming, AI/ML foundations, and web application development.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => <motion.article key={service.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }} className="surface-card p-6 group"><div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/20 group-hover:-translate-y-1 transition-all"><service.icon className="w-5 h-5 text-accent" aria-hidden="true" /></div><h3 className="font-display text-xl font-semibold text-white mb-3">{service.title}</h3><p className="text-sm text-ink-400 leading-relaxed mb-5">{service.description}</p><div className="flex flex-wrap gap-2">{service.features.map((feature) => <span key={feature} className="chip">{feature}</span>)}</div></motion.article>)}
        </div>
      </div>
    </section>
  );
}
