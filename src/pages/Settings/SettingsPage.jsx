import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../../components/common/Button.jsx';
import InputField from '../../components/common/InputField.jsx';

export default function SettingsPage() {
  const { user } = useAuth();
  const [notificationEnabled, setNotificationEnabled] = useState(true);

  return (
    <section className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950 dark:text-white">Settings</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Adjust your CodeChat preferences and account settings.</p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-slate-950 dark:text-white">Email notifications</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Receive messages when you're offline.</p>
            </div>
            <label className="inline-flex items-center gap-3">
              <input type="checkbox" checked={notificationEnabled} onChange={() => setNotificationEnabled((prev) => !prev)} className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary" />
              <span className="text-sm text-slate-700 dark:text-slate-200">Enabled</span>
            </label>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField label="Full Name" value={user?.fullName || ''} onChange={() => {}} disabled />
          <InputField label="Email" value={user?.email || ''} onChange={() => {}} disabled />
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">More settings can be added here for security, notifications, and account preferences.</p>
      </div>
    </section>
  );
}
