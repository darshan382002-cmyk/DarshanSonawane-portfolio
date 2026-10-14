import { Code2, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { navLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-glow-blue flex items-center justify-center">
                <Code2 className="w-5 h-5 text-ink-950" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                Darshan<span className="text-accent">.</span>
              </span>
            </a>
            <p className="text-ink-400 text-sm leading-relaxed max-w-xs">
              Software/AI Engineer & Data Analytics building high-performance web applications,
              intelligent AI tools, and data-driven dashboards.
            </p>
          </div>

          {/* Nav links */}
          <div className="md:text-center">
            <h4 className="text-white font-semibold text-sm mb-4">Navigation</h4>
            <div className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-ink-400 hover:text-accent text-sm transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="md:text-right">
            <h4 className="text-white font-semibold text-sm mb-4">Connect</h4>
            <div className="flex gap-3 md:justify-end">
              {[
                { icon: Github, href: 'https://github.com/darshan382002-cmyk', label: 'GitHub', external: true },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/darshan-sonawane-2000ab355', label: 'LinkedIn', external: true },
                { icon: Mail, href: '#contact', label: 'Email', external: false },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-ink-300 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-300"
                >
                  <social.icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ink-500 text-xs">
            © {new Date().getFullYear()} Darshan. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-ink-400 hover:text-accent text-xs font-medium transition-colors duration-300 group"
          >
            Back to top
            <span className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center group-hover:border-accent/30 group-hover:bg-accent/5 transition-all duration-300">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
