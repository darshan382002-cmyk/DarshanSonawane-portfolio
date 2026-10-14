import { ArrowDown, Sparkles, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glow-blue/10 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="section-container relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 mb-8 animate-fade-in-down">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm text-ink-200 font-medium">Available for new projects</span>
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        </div>

        {/* Heading */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight text-balance animate-fade-in-up animate-delay-100">
          Hi, I'm Darshan.
          <br />
          <span className="gradient-text">Building Web-Based</span>
          <br />
          Solutions & Intelligent AI
        </h1>

        {/* Subtitle */}
        <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-ink-300 leading-relaxed animate-fade-in-up animate-delay-300">
          <span className="text-white font-semibold">Software/AI Engineer & Data Analytics</span> with an
          MCA in Data Science (<span className="text-accent font-semibold">9.64 CGPA</span>). I partner with
          founders, businesses, and teams to build high-performance web applications, intelligent AI
          tools, automated dashboards, and production RAG architectures.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up animate-delay-500">
          <a href="#work" className="btn-primary">
            View My Work
            <ArrowDown className="w-4 h-4" />
          </a>
          <a href="#contact" className="btn-ghost">
            <Mail className="w-4 h-4" />
            Start a Project
          </a>
        </div>

        {/* Social links */}
        <div className="mt-12 flex items-center justify-center gap-4 animate-fade-in animate-delay-700">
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
              className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-ink-300 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 hover:-translate-y-1"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-soft">
        <div className="w-6 h-10 rounded-full border-2 border-ink-500 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-accent" />
        </div>
      </div>
    </section>
  );
}
