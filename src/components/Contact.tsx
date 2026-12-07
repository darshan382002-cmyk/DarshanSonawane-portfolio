import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '@/lib/data';
import { useInView } from '@/hooks/useInView';

type Status = 'idle' | 'success' | 'error';
const FORM_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_FORM_ID';

export default function Contact() {
  const { ref, inView } = useInView();
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState('');

  const copyValue = async (value: string, label: string) => {
    if (!navigator.clipboard) { setCopied(`Copy ${label}: ${value}`); return; }
    await navigator.clipboard.writeText(value);
    setCopied(`${label} copied`);
    window.setTimeout(() => setCopied(''), 1800);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('idle');
    setErrorMessage('');
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    if (!name || !email || !message) { setStatus('error'); setErrorMessage('Please complete your name, email, and message.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('error'); setErrorMessage('Please enter a valid email address.'); return; }
    if (FORM_ENDPOINT.includes('REPLACE_WITH_FORM_ID')) { setStatus('error'); setErrorMessage('The form service is ready for setup. For now, please email Darshan directly using the contact details beside this form.'); return; }
    const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
    if (!response.ok) { setStatus('error'); setErrorMessage('The message could not be sent. Please email Darshan directly.'); return; }
    setStatus('success');
    form.reset();
  };

  return (
    <section id="contact" ref={ref} className="section-padding section-tint relative overflow-hidden">
      <div className="section-container relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="max-w-2xl mb-12"><p className="eyebrow">09 / Contact</p><h2 className="section-title">Let’s work together.</h2><p className="section-copy">I’m open to entry-level Data Analyst and Python Developer opportunities. If my background fits what you’re building, I’d be glad to hear from you.</p></motion.div>
        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-6 max-w-5xl">
          <motion.div initial={{ opacity: 0, x: -18 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-3">
            <div className="surface-card p-5"><div className="flex items-start gap-4"><Mail className="w-5 h-5 text-accent mt-1" /><div className="min-w-0"><p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Email</p><a href={`mailto:${profile.email}`} className="text-ink-100 text-sm break-all hover:text-accent transition-colors">{profile.email}</a><button type="button" onClick={() => copyValue(profile.email, 'Email')} className="copy-button"><Copy className="w-3.5 h-3.5" /> {copied.includes('Email') ? copied : 'Copy email'}</button></div></div></div>
            <div className="surface-card p-5"><div className="flex items-start gap-4"><Phone className="w-5 h-5 text-accent mt-1" /><div><p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Phone</p><a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-ink-100 text-sm hover:text-accent transition-colors">{profile.phone}</a><button type="button" onClick={() => copyValue(profile.phone, 'Phone')} className="copy-button"><Copy className="w-3.5 h-3.5" /> {copied.includes('Phone') ? copied : 'Copy number'}</button></div></div></div>
            <div className="surface-card p-5 flex items-start gap-4"><MapPin className="w-5 h-5 text-accent mt-1" /><div><p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Location</p><p className="text-ink-100 text-sm">{profile.location}</p></div></div>
            <div className="flex items-center gap-3 pt-2"><a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="w-4 h-4" /></a><a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="w-4 h-4" /></a></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 18 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.18 }} className="surface-card p-6 lg:p-8">
            {status === 'success' ? <div className="py-12 text-center"><CheckCircle2 className="w-12 h-12 text-accent mx-auto mb-5" /><h3 className="font-display text-2xl font-semibold text-white mb-2">Message sent.</h3><p className="text-ink-400 mb-6">Thanks for reaching out. Darshan will get back to you soon.</p><button type="button" onClick={() => setStatus('idle')} className="btn-ghost text-sm">Send another message</button></div> : <form onSubmit={handleSubmit} className="space-y-5"><div><h3 className="font-display text-xl font-semibold text-white">Send a message</h3><p className="text-sm text-ink-500 mt-1">Tell me about the opportunity or the kind of work you need help with.</p></div><div className="grid sm:grid-cols-2 gap-4"><label className="field-label">Name<input name="name" type="text" required placeholder="Your name" className="field-input" /></label><label className="field-label">Email<input name="email" type="email" required placeholder="you@example.com" className="field-input" /></label></div><label className="field-label">Message<textarea name="message" required rows={5} placeholder="Tell me about the role, project, or opportunity..." className="field-input resize-none" /></label><input type="hidden" name="_subject" value="New portfolio contact for Darshan Sonawane" />{status === 'error' && <p className="text-sm text-red-400" role="alert">{errorMessage}</p>}<button type="submit" className="btn-primary"><Send className="w-4 h-4" /> Send message</button><p className="text-xs text-ink-600">Formspree setup placeholder: replace the form ID in the contact component before publishing.</p></form>}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
