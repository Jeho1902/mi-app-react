import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../components/Input.jsx'
import Button from '../components/Button.jsx'

/* eslint-disable react/prop-types */
export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({
    username: '',
    password: '',
    remember: false,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('http://localhost:4000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
          remember: form.remember,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Error al iniciar sesión')
      }

      const userData = await res.json()
      onLogin(userData, form.remember)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Usuario"
        name="username"
        value={form.username}
        onChange={handleChange}
        placeholder="Tu nombre de usuario"
      />

      <Input
        label="Contraseña"
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="••••••••"
      />

      <div className="flex items-center justify-between text-sm">
        <label className="inline-flex items-center gap-2 text-slate-300">
          <input
            type="checkbox"
            name="remember"
            checked={form.remember}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-500 focus:ring-blue-500"
          />
          Recuérdame
        </label>
        <span className="text-slate-500 italic text-xs">
          (solo en este equipo)
        </span>
      </div>

      {error && (
        <p className="text-sm text-red-400 bg-red-950/40 border border-red-900/60 rounded-md px-3 py-2">
          {error}
        </p>
      )}

      <Button type="submit" full>
        {loading ? 'Ingresando...' : 'Iniciar sesión'}
      </Button>

      <p className="mt-4 text-center text-sm text-slate-300">
        ¿No tienes cuenta?{' '}
        <Link
          to="/register"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Regístrate aquí
        </Link>
      </p>
    </form>
  )
}
