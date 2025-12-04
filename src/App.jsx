import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import HomePage from './pages/HomePage.jsx'
import AuthLayout from './components/AuthLayout.jsx'
import ClientsPage from './pages/ClientsPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import InvoicesPage from './pages/InvoicesPage.jsx'
import ReportsPage from './pages/ReportsPage.jsx'
import { useEffect, useState } from 'react'

function AppShell({ user, onLogout, children }) {
  const location = useLocation()

  if (!user) return children

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/clients', label: 'Clientes' },
    { to: '/products', label: 'Productos' },
    { to: '/invoices', label: 'Facturación' },
    { to: '/reports', label: 'Reportes' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-xs font-bold">
              SC
            </div>
            <div>
              <p className="text-sm font-semibold">SoftConta Pro</p>
              <p className="text-[11px] text-slate-400">
                Suite de contabilidad inteligente
              </p>
            </div>
          </div>

          <nav className="flex-1 flex justify-center gap-4 text-sm">
            {links.map((link) => {
              const active = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-300">
              {user.username}
            </span>
            <button
              onClick={onLogout}
              className="px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:text-red-300 hover:border-red-500 transition"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('auth_user')
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  const handleLogin = (userData, remember) => {
    setUser(userData)
    if (remember) {
      localStorage.setItem('auth_user', JSON.stringify(userData))
    } else {
      localStorage.removeItem('auth_user')
    }
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
      <Routes>
        <Route
          path="/login"
          element={
            <AuthLayout title="Bienvenido de nuevo">
              <LoginPage onLogin={handleLogin} />
            </AuthLayout>
          }
        />
        <Route
          path="/register"
          element={
            <AuthLayout title="Crea tu cuenta">
              <RegisterPage />
            </AuthLayout>
          }
        />

        <Route
          path="/"
          element={
            user ? (
              <AppShell user={user} onLogout={handleLogout}>
                <HomePage user={user} />
              </AppShell>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/clients"
          element={
            user ? (
              <AppShell user={user} onLogout={handleLogout}>
                <ClientsPage />
              </AppShell>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/products"
          element={
            user ? (
              <AppShell user={user} onLogout={handleLogout}>
                <ProductsPage />
              </AppShell>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/invoices"
          element={
            user ? (
              <AppShell user={user} onLogout={handleLogout}>
                <InvoicesPage />
              </AppShell>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/reports"
          element={
            user ? (
              <AppShell user={user} onLogout={handleLogout}>
                <ReportsPage />
              </AppShell>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
