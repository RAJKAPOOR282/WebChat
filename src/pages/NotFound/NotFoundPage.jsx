import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-10 sm:px-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-950">
        <h1 className="text-5xl font-semibold text-slate-950 dark:text-white">404</h1>
        <p className="mt-4 text-xl text-slate-700 dark:text-slate-300">Page not found</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">The content you are looking for may have moved or no longer exists.</p>
        <Link to="/dashboard" className="mt-8 inline-flex rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">Go back to dashboard</Link>
      </div>
    </section>
  );
}
