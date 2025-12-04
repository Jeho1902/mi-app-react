/* eslint-disable react/prop-types */
export default function Input({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
}) {
  return (
    <label className="block text-sm mb-4">
      <span className="text-slate-200 mb-1 block">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
    </label>
  )
}
