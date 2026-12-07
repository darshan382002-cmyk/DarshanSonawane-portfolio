import { motion } from 'framer-motion';
import { aboutHighlights, profile, quickFacts } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" ref={ref} className="section-padding relative">
      <div className="section-container">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <p className="eyebrow">01 / About</p>
            <h2 className="section-title">A data professional who builds beyond the spreadsheet.</h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.12 }}>
            <p className="text-xl text-ink-200 leading-relaxed max-w-3xl">
              I’m {profile.name}, an MCA candidate with hands-on industry experience in data analytics and Python development. I work with Python, SQL, Power BI, Excel, and Power Query to clean data, explore patterns, and create dashboards that communicate clearly. I also build Python-based web applications that turn useful workflows into accessible tools.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mt-9">
              {aboutHighlights.map((highlight, index) => (
                <motion.div key={highlight.title} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }} className="surface-card p-5">
                  <highlight.icon className="w-5 h-5 text-accent mb-4" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-white mb-2">{highlight.title}</h3>
                  <p className="text-sm text-ink-400 leading-relaxed">{highlight.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="mt-12 surface-card p-6 lg:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="eyebrow mb-2">Quick facts</p>
              <p className="text-ink-400 text-sm">A quick snapshot for a recruiter scanning my profile.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 flex-1 lg:max-w-3xl">
              {quickFacts.map((fact) => <div key={fact.label}><p className="text-xs text-ink-500 uppercase tracking-wider mb-1">{fact.label}</p><p className="text-sm text-ink-100 leading-relaxed">{fact.value}</p></div>)}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
