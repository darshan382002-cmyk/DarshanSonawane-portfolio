import { ArrowUpRight, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { achievements } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Achievements() {
  const { ref, inView } = useInView();

  return (
    <section id="achievements" ref={ref} className="section-padding relative overflow-hidden">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="max-w-2xl mb-12">
          <p className="eyebrow">07 / Achievements</p>
          <h2 className="section-title">Recognition for curiosity and contribution.</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-4 max-w-5xl">
          {achievements.map((achievement, index) => (
            <motion.div key={achievement} initial={{ opacity: 0, x: -18 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }} className="surface-card p-6 flex gap-4 items-start group">
              <Trophy className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-ink-200 leading-relaxed">{achievement}</p>
              <ArrowUpRight className="w-4 h-4 text-ink-600 ml-auto shrink-0 group-hover:text-accent transition-colors" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
