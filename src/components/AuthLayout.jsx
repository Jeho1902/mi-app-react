/* eslint-disable react/prop-types */
export default function AuthLayout({ title, children }) {
  return (
    <div className="w-full max-w-md bg-slate-900/60 border border-slate-800 rounded-2xl shadow-2xl shadow-slate-900/70 backdrop-blur-xl p-8">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          {title}
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Sistema de autenticación con React + Vite
        </p>
      </div>
      {children}
    </div>
  )
}
