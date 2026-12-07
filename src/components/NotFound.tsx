import { ArrowLeft, FileQuestion } from 'lucide-react';
import { profile } from '@/lib/data';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ink-950 text-ink-200 flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <FileQuestion className="w-12 h-12 text-accent mx-auto mb-6" aria-hidden="true" />
        <p className="eyebrow justify-center">404 / Page not found</p>
        <h1 className="font-display text-4xl font-bold text-white mb-4">This page doesn’t exist.</h1>
        <p className="text-ink-400 leading-relaxed mb-8">Return to {profile.name}’s portfolio to explore the work, skills, and experience.</p>
        <a href="/" className="btn-primary"><ArrowLeft className="w-4 h-4" /> Back to portfolio</a>
      </div>
    </main>
  );
}
