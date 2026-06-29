export default function FirebaseErrorPage({ message }) {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-3xl rounded-[2rem] border border-red-200 bg-red-50 p-8 text-center shadow-soft dark:border-red-700/40 dark:bg-red-950/80">
        <h1 className="text-3xl font-semibold text-red-700 dark:text-red-200">Firebase Configuration Error</h1>
        <p className="mt-4 text-sm text-red-600 dark:text-red-300">The app cannot start because Firebase is not configured correctly.</p>
        {message && <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-left text-sm text-red-800 dark:bg-slate-900 dark:text-red-200">{message}</p>}
        <div className="mt-6 text-left text-sm text-red-700 dark:text-red-200">
          <p>1. Create a <code className="rounded bg-white px-1 py-0.5 text-sm text-slate-900 dark:bg-slate-900">.env</code> file in the project root.</p>
          <p>2. Add your Firebase config values using the variable names in <code className="rounded bg-white px-1 py-0.5 text-sm text-slate-900 dark:bg-slate-900">.env.example</code>.</p>
          <p>3. Restart the development server.</p>
        </div>
      </div>
    </section>
  );
}
