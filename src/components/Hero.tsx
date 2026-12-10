import { ArrowDown, Download, Github, GripVertical, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion, Reorder } from 'framer-motion';
import { kpiCards, profile, socialLinks } from '@/lib/data';
import { useState } from 'react';

const socialIcons = { LinkedIn: Linkedin, GitHub: Github, Email: Mail };

const openToWorkLine = `${profile.openRoles.slice(0, -1).join(' / ')} and ${profile.openRoles[profile.openRoles.length - 1]}`;

export default function Hero() {
  const [items, setItems] = useState(kpiCards);
  const [disabled, setDisabled] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setDisabled((current) => ({ ...current, [id]: !current[id] }));

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 bg-radial-glow" aria-hidden="true" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[140px]" aria-hidden="true" />

      <div className="section-container relative z-10 w-full">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="mb-10 flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-center">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            <span className="text-sm text-accent-light font-medium">Open to work: {openToWorkLine}</span>
          </div>
        </motion.div>
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 }} className="font-mono text-sm text-accent mb-5">DARSHAN SONAWANE</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }} className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.02] tracking-tight max-w-4xl">
              I turn raw data into <span className="gradient-text">clear business insights.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }} className="mt-7 text-lg md:text-xl text-ink-300 leading-relaxed max-w-2xl">
              Data Analyst &amp; Python Developer <span className="text-ink-600">|</span> MCA Candidate <span className="text-ink-600">|</span> Power BI <span className="text-ink-600">•</span> SQL <span className="text-ink-600">•</span> Python
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.36 }} className="mt-9 flex flex-wrap gap-3">
              <a href={profile.resume} download className="btn-primary"><Download className="w-4 h-4" /> Download Resume</a>
              <a href="#projects" className="btn-ghost"><ArrowDown className="w-4 h-4" /> View Projects</a>
              <a href="#contact" className="btn-ghost">Contact Me</a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-400">
              <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-accent" /> {profile.location}</span>
              <span className="hidden sm:inline text-ink-600">/</span>
              <a href={`mailto:${profile.email}`} className="hover:text-accent transition-colors">{profile.email}</a>
            </motion.div>
            <div className="mt-10 flex items-center gap-3">
              {socialLinks.map((social) => { const Icon = socialIcons[social.label as keyof typeof socialIcons]; return <a key={social.label} href={social.href} aria-label={social.label} target={social.label === 'Email' ? undefined : '_blank'} rel={social.label === 'Email' ? undefined : 'noreferrer'} className="icon-button"><Icon className="w-4 h-4" /></a>; })}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative max-w-md lg:ml-auto w-full">
            <div className="absolute -inset-3 border border-accent/20 rounded-[2rem] rotate-3" aria-hidden="true" />
            <div className="relative surface-card p-3 sm:p-4">
              <div className="hero-photo-frame rounded-xl overflow-hidden border border-white/10">
                <img src="/assets/images/Darshansonawane_image.jpeg" alt="Official portrait of Darshan Sonawane" className="hero-photo" />
                <div className="hero-photo-shade" aria-hidden="true" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-ink-950/60 px-3 py-2 text-[11px] font-mono uppercase tracking-wider text-white backdrop-blur-sm"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Official profile</div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4"><div><p className="font-display text-xl font-semibold text-white">Darshan Sonawane</p><p className="text-sm text-white/75 mt-1">Data Analyst · Python Developer</p></div><span className="font-mono text-xs text-accent-light">/ 01</span></div>
              </div>
              <div className="flex items-center justify-between gap-4 px-1 pt-4"><p className="text-sm text-ink-400">Based in {profile.location.split(',')[0]}</p><span className="text-xs font-mono text-accent">AVAILABLE</span></div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 lg:mt-20">
          <div className="mb-3 flex items-center justify-between gap-4"><p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">Recruiter snapshot</p><p className="inline-flex items-center gap-1.5 text-[11px] text-ink-500"><GripVertical className="w-3.5 h-3.5 text-accent" /> Drag to reorder · Click to activate / deactivate</p></div>
          <Reorder.Group axis="x" values={items} onReorder={setItems} aria-label="Recruiter KPI snapshot" className="flex flex-wrap border-y border-white/10 divide-x divide-y divide-white/10 lg:flex-nowrap lg:divide-y-0">
            {items.map((item) => {
              const isOff = disabled[item.id] === true;
              return (
                <Reorder.Item
                  key={item.id}
                  value={item}
                  dragListener
                  whileDrag={{ scale: 1.03, zIndex: 10 }}
                  aria-roledescription="draggable KPI card"
                  onClick={() => toggle(item.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={!isOff}
                  onKeyDown={(event: React.KeyboardEvent) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(item.id); } }}
                  title="Drag to reorder · Click to activate or deactivate"
                  className={`group relative w-1/2 cursor-grab touch-none select-none py-5 px-4 transition-opacity active:cursor-grabbing lg:w-auto lg:flex-1 lg:px-6 ${isOff ? 'opacity-35 saturate-0' : 'opacity-100'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {item.kind === 'stat' ? (
                        <p className="font-display text-3xl font-semibold text-white">{item.value}</p>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-light">{item.value}</span>
                      )}
                      <p className="text-xs sm:text-sm text-ink-500 mt-1">{item.label}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${isOff ? 'bg-ink-600' : 'bg-accent'}`} aria-hidden="true">
                        <span className={`h-3 w-3 rounded-full bg-white transition-transform ${isOff ? 'translate-x-0.5' : 'translate-x-3.5'}`} />
                      </span>
                      <GripVertical className="h-4 w-4 text-ink-600 opacity-70 transition-opacity group-hover:text-accent" aria-hidden="true" />
                    </div>
                  </div>
                </Reorder.Item>
              );
            })}
          </Reorder.Group>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">Open roles</p>
            {profile.openRoles.map((role) => { const off = disabled[`role-${role}`] === true; return <span key={role} className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs ${off ? 'text-ink-600 line-through' : 'text-ink-300'}`}>{role}</span>; })}
          </div>
        </div>
      </div>
    </section>
  );
}
