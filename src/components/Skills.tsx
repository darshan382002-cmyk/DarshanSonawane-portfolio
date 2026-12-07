import { motion } from 'framer-motion';
import { skillCategories } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" ref={ref} className="section-padding relative">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="max-w-2xl mb-12">
          <p className="eyebrow">05 / Skills</p>
          <h2 className="section-title">A toolkit built for analysis and action.</h2>
          <p className="section-copy">Grouped by how I use each skill in practical projects and day-to-day work.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category, index) => <motion.article key={category.title} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: index * 0.07 }} className="surface-card p-6"><div className="flex items-center gap-3 mb-5"><div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center"><category.icon className="w-5 h-5 text-accent" aria-hidden="true" /></div><h3 className="font-display text-lg font-semibold text-white">{category.title}</h3></div><div className="flex flex-wrap gap-2">{category.skills.map((skill) => <span key={skill} className="chip">{skill}</span>)}</div></motion.article>)}
        </div>
      </div>
    </section>
  );
}
