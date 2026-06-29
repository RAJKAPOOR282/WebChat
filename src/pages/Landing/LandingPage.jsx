import { Link } from 'react-router-dom';
import { FiMessageSquare, FiLock, FiSmartphone } from 'react-icons/fi';

export default function LandingPage() {
  return (
    <section className="grid min-h-[calc(100vh-72px)] place-items-center px-4 py-10 sm:px-6">
      <div className="mx-auto w-full max-w-6xl rounded-[2rem] border border-slate-200/80 bg-white/90 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950/90">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">Private room chat for teams and friends</span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Chat in secure private rooms with real-time messages.</h1>
            <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300">Create private rooms, share unique room codes, manage participants, and stay connected with instant chat updates using Firebase.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">Get Started</Link>
              <Link to="/login" className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">Login</Link>
            </div>
          </div>
          <div className="space-y-5 rounded-[2rem] bg-slate-100 p-8 dark:bg-slate-900">
            <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-950">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Why CodeChat?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Ideal for private room chats, team sessions, and fast messaging without needing a custom backend.</p>
            </div>
            <div className="grid gap-4">
              <Feature icon={<FiLock />} title="Private rooms">Room codes, owner controls, and secure participation.</Feature>
              <Feature icon={<FiMessageSquare />} title="Real-time chat">Live Firestore updates, typing indicators, and search.</Feature>
              <Feature icon={<FiSmartphone />} title="Responsive UI">Modern mobile-friendly experience with dark mode.</Feature>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ icon, title }) {
  return (
    <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-4 text-slate-800 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">{icon}</span>
      <p className="font-medium">{title}</p>
    </div>
  );
}
