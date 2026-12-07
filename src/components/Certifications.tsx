import { Award, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { certifications } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function Certifications() {
  const { ref, inView } = useInView();

  return (
    <section id="certifications" ref={ref} className="section-padding relative">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="max-w-2xl mb-12">
          <p className="eyebrow">06 / Certifications</p>
          <h2 className="section-title">Training that supports the work.</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((certification, index) => (
            <motion.div key={certification} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: index * 0.08 }} className="surface-card p-5 flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0"><Award className="w-5 h-5 text-accent" aria-hidden="true" /></div>
              <div className="min-w-0"><h3 className="font-medium text-white leading-snug">{certification}</h3><a href="#contact" className="inline-flex items-center gap-1.5 text-xs text-accent mt-3 hover:text-accent-light transition-colors">Certificate link placeholder <ExternalLink className="w-3 h-3" /></a></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
