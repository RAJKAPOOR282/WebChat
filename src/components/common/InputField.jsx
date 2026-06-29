export default function InputField({ label, type = 'text', value, onChange, placeholder, required = false, ...props }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        {...props}
      />
    </label>
  );
}
