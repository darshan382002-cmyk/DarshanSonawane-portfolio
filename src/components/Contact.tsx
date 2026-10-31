import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, MapPin, Clock } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useInView } from '@/hooks/useInView';

type Status = 'idle' | 'loading' | 'success' | 'error';

const projectTypes = ['Data Analytics', 'Python Development', 'AI / Machine Learning', 'Web Development', 'Other'];

export default function Contact() {
  const { ref, inView } = useInView();
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    const project_type = formData.get('project_type') as string;

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const { error } = await supabase.from('contact_messages').insert({
      name,
      email,
      message,
      project_type,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong sending your message. Please try again.');
      return;
    }

    setStatus('success');
    e.currentTarget.reset();
  };

  return (
    <section id="contact" ref={ref} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="section-container relative">
        {/* Section header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 ${inView ? 'animate-fade-in-up' : 'opacity-0-init'}`}>
          <div className="inline-flex items-center gap-2 text-sm text-accent font-medium mb-4">
            <span className="w-8 h-px bg-accent" />
            GET IN TOUCH
            <span className="w-8 h-px bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            Let's turn your idea into something useful
          </h2>
          <p className="mt-4 text-ink-300 text-lg">
            Have a dataset, application idea, dashboard need, or role in mind? Send a note and let’s start a focused conversation.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Left column - info */}
          <div className={`lg:col-span-2 space-y-4 ${inView ? 'animate-fade-in-up animate-delay-200' : 'opacity-0-init'}`}>
            <div className="glass-card p-6 flex items-start gap-4 group hover:border-accent/30 transition-colors duration-300">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Email</h3>
                <a
                  href="mailto:darshan382002@gmail.com"
                  className="text-ink-300 text-sm hover:text-accent transition-colors duration-300"
                >
                  darshan382002@gmail.com
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4 group hover:border-accent/30 transition-colors duration-300">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Location</h3>
                <p className="text-ink-300 text-sm">Parola, India — Working Remotely Worldwide</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4 group hover:border-accent/30 transition-colors duration-300">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Response Time</h3>
                <p className="text-ink-300 text-sm">Typically within 1 business day</p>
              </div>
            </div>
          </div>

          {/* Right column - form */}
          <div className={`lg:col-span-3 ${inView ? 'animate-fade-in-up animate-delay-300' : 'opacity-0-init'}`}>
            <div className="glass-card p-8 lg:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 animate-fade-in">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-ink-300 mb-6 max-w-sm">
                    Thank you for reaching out. I'll get back to you within 1 business day with ideas,
                    architecture suggestions, and estimated timelines.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-ghost"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white mb-1">
                      Start a Project / Send a Note
                    </h3>
                    <p className="text-ink-400 text-sm">
                      Tell me about your project or role. I'll respond within 1 business day.
                    </p>
                  </div>

                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm text-ink-200 font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      disabled={status === 'loading'}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-ink-900/60 border border-white/5 text-white placeholder:text-ink-500 text-sm
                        focus:outline-none focus:border-accent/40 focus:bg-ink-900 transition-all duration-300
                        disabled:opacity-50"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm text-ink-200 font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      disabled={status === 'loading'}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-ink-900/60 border border-white/5 text-white placeholder:text-ink-500 text-sm
                        focus:outline-none focus:border-accent/40 focus:bg-ink-900 transition-all duration-300
                        disabled:opacity-50"
                    />
                  </div>

                  {/* Project type */}
                  <div>
                    <label htmlFor="project_type" className="block text-sm text-ink-200 font-medium mb-2">
                      Project Type
                    </label>
                    <select
                      id="project_type"
                      name="project_type"
                      disabled={status === 'loading'}
                      defaultValue=""
                      className="w-full px-4 py-3 rounded-xl bg-ink-900/60 border border-white/5 text-white text-sm
                        focus:outline-none focus:border-accent/40 focus:bg-ink-900 transition-all duration-300
                        disabled:opacity-50"
                    >
                      <option value="" disabled>Select a type...</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm text-ink-200 font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      disabled={status === 'loading'}
                      placeholder="Tell me about your project, goals, and timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-ink-900/60 border border-white/5 text-white placeholder:text-ink-500 text-sm resize-none
                        focus:outline-none focus:border-accent/40 focus:bg-ink-900 transition-all duration-300
                        disabled:opacity-50"
                    />
                  </div>

                  {/* Error message */}
                  {status === 'error' && (
                    <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
