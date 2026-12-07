import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-5">
        <div><p className="font-display font-semibold text-white">Darshan Sonawane<span className="text-accent">.</span></p><p className="text-xs text-ink-500 mt-1">© {new Date().getFullYear()} · Data Analyst &amp; Python Developer</p></div>
        <div className="flex items-center gap-3"><a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-button" aria-label="LinkedIn"><Linkedin className="w-4 h-4" /></a><a href={profile.github} target="_blank" rel="noreferrer" className="icon-button" aria-label="GitHub"><Github className="w-4 h-4" /></a><a href={`mailto:${profile.email}`} className="icon-button" aria-label="Email"><Mail className="w-4 h-4" /></a><a href="#home" className="icon-button" aria-label="Back to top"><ArrowUp className="w-4 h-4" /></a></div>
      </div>
    </footer>
  );
}
