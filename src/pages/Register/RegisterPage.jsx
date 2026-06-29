import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../../components/common/Button.jsx';
import InputField from '../../components/common/InputField.jsx';

export default function RegisterPage() {
  const { register } = useAuth();
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) return;
    setLoading(true);
    try {
      await register({ fullName, username, email, password });
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-72px)] max-w-4xl items-center px-4 py-10 sm:px-6">
      <div className="w-full rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Create your account</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Register to create private chat rooms and join friends with a unique room code.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Jane Doe" required />
            <InputField label="Username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="janedoe" required />
          </div>
          <InputField label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" required />
            <InputField label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm your password" required />
          </div>
          <Button type="submit" disabled={loading || password !== confirmPassword}>{loading ? 'Creating account...' : 'Register'}</Button>
          <p className="text-sm text-slate-600 dark:text-slate-300">Already have an account? <Link to="/login" className="text-primary hover:text-blue-600">Login</Link></p>
        </form>
      </div>
    </section>
  );
}
