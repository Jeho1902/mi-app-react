import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../components/Input.jsx'
import Button from '../components/Button.jsx'

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.username || !form.password) {
      setError('Todos los campos son obligatorios')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('http://localhost:4000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Error al registrar usuario')
      }

      setSuccess('Usuario creado correctamente. Ahora puedes iniciar sesión.')
      setTimeout(() => {
        navigate('/login')
      }, 1200)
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
        placeholder="Elige un usuario"
      />

      <Input
        label="Contraseña"
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="••••••••"
      />

      <Input
        label="Confirmar contraseña"
        type="password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        placeholder="Repite la contraseña"
      />

      {error && (
        <p className="text-sm text-red-400 bg-red-950/40 border border-red-900/60 rounded-md px-3 py-2">
          {error}
        </p>
      )}

      {success && (
        <p className="text-sm text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 rounded-md px-3 py-2">
          {success}
        </p>
      )}

      <Button type="submit" full>
        {loading ? 'Creando cuenta...' : 'Crear cuenta'}
      </Button>

      <p className="mt-4 text-center text-sm text-slate-300">
        ¿Ya tienes cuenta?{' '}
        <Link
          to="/login"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Inicia sesión
        </Link>
      </p>
    </form>
  )
}
