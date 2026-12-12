import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sikho Business | Something Good Is Coming Soon',
  description: 'Something good is on its way. Sikho Business is getting ready to share exciting news with you.',
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white flex items-center justify-center px-6">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />

      <div className="relative z-10 max-w-2xl text-center">
        <img src="/logo.jpg" alt="Sikho Business logo" className="mx-auto mb-6 h-24 w-24 rounded-3xl bg-white object-contain p-1 shadow-lg" />

        <p className="mb-6 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-200">
          Sikho Business
        </p>

        <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
          Something <span className="bg-gradient-to-r from-indigo-300 to-emerald-300 bg-clip-text text-transparent">good</span> is
          coming soon
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          We are working on something special for you. Good news is just around the corner, so stay tuned and check back
          very soon.
        </p>

        <div className="mt-10 flex items-center justify-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-300 [animation-delay:-0.3s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-300 [animation-delay:-0.15s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-300" />
        </div>

        <p className="mt-12 text-xs text-slate-500">&copy; {new Date().getFullYear()} Sikho Business. All rights reserved.</p>
      </div>
    </main>
  );
}
