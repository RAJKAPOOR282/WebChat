import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../../components/common/Button.jsx';
import InputField from '../../components/common/InputField.jsx';

export default function ProfilePage() {
  const { user, updateProfileData } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [username, setUsername] = useState(user?.username || '');
  const [photoFile, setPhotoFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!fullName || !username) return;
    setLoading(true);
    try {
      await updateProfileData({ fullName, username, photoFile });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
      <h1 className="text-2xl font-semibold text-slate-950 dark:text-white">Your profile</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Update your display name, username, or profile picture anytime.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl bg-slate-50 p-6 text-center dark:bg-slate-900">
            <img src={user?.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'CodeChat')}&background=2563EB&color=fff`} alt="Profile" className="mx-auto h-28 w-28 rounded-full object-cover" />
            <p className="mt-4 font-semibold text-slate-900 dark:text-white">{user?.fullName}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
          <div className="space-y-5">
            <InputField label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            <InputField label="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              Profile image
              <input type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} className="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Update Profile'}</Button>
          </div>
        </div>
      </form>
    </section>
  );
}
