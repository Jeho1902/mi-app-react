import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'

export default function ClientsPage() {
  const [form, setForm] = useState({
    name: '',
    documentType: '',
    documentNumber: '',
    country: '',
    city: '',
    phone: '',
    address: '',
    email: '',
  })
  const [clients, setClients] = useState([])
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadClients = async (query = '') => {
    const url = query
      ? `http://localhost:4000/api/clients?q=${encodeURIComponent(query)}`
      : 'http://localhost:4000/api/clients'
    const res = await fetch(url)
    const data = await res.json()
    setClients(data)
  }

  useEffect(() => {
    loadClients()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const method = editingId ? 'PUT' : 'POST'
    const url = editingId
      ? `http://localhost:4000/api/clients/${editingId}`
      : 'http://localhost:4000/api/clients'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    setForm({
      name: '',
      documentType: '',
      documentNumber: '',
      country: '',
      city: '',
      phone: '',
      address: '',
      email: '',
    })
    setEditingId(null)
    setLoading(false)
    loadClients(search)
  }

  const handleEdit = (client) => {
    setEditingId(client.id)
    setForm({
      name: client.name,
      documentType: client.documentType,
      documentNumber: client.documentNumber,
      country: client.country,
      city: client.city,
      phone: client.phone,
      address: client.address,
      email: client.email,
    })
  }

  const handleDelete = async (id) => {
    await fetch(`http://localhost:4000/api/clients/${id}`, {
      method: 'DELETE',
    })
    loadClients(search)
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    loadClients(value)
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-slate-50 mb-1">
          Clientes
        </h1>
        <p className="text-sm text-slate-400">
          Registra y administra los datos básicos de tus clientes.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-[1.5fr,2fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3"
        >
          <h2 className="text-sm font-semibold text-slate-100 mb-2">
            Formulario de cliente
          </h2>

          <Input
            label="Nombre"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nombre completo"
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Tipo de documento"
              name="documentType"
              value={form.documentType}
              onChange={handleChange}
              placeholder="CC, NIT, Pasaporte..."
            />
            <Input
              label="Número"
              name="documentNumber"
              value={form.documentNumber}
              onChange={handleChange}
              placeholder="Número de documento"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="País"
              name="country"
              value={form.country}
              onChange={handleChange}
              placeholder="Colombia"
            />
            <Input
              label="Ciudad"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Medellín"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Teléfono"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+57..."
            />
            <Input
              label="Dirección"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Calle 123 #45-67"
            />
          </div>

          <Input
            label="Correo"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
          />

          <Button type="submit" full>
            {loading
              ? 'Guardando...'
              : editingId
              ? 'Actualizar cliente'
              : 'Guardar cliente'}
          </Button>
        </form>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-100">
              Listado y búsqueda rápida
            </h2>
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Buscar por nombre, correo..."
              className="text-xs bg-slate-950/80 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="max-h-80 overflow-auto text-xs">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-950/60 text-slate-300">
                  <th className="text-left px-2 py-1">Nombre</th>
                  <th className="text-left px-2 py-1">Documento</th>
                  <th className="text-left px-2 py-1">Ciudad</th>
                  <th className="text-left px-2 py-1">Correo</th>
                  <th className="text-left px-2 py-1">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr
                    key={client.id}
                    className="border-t border-slate-800 hover:bg-slate-900/80"
                  >
                    <td className="px-2 py-1">{client.name}</td>
                    <td className="px-2 py-1">
                      {client.documentType} {client.documentNumber}
                    </td>
                    <td className="px-2 py-1">
                      {client.city}, {client.country}
                    </td>
                    <td className="px-2 py-1">{client.email}</td>
                    <td className="px-2 py-1 space-x-2">
                      <button
                        onClick={() => handleEdit(client)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(client.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
                {clients.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-2 py-4 text-center text-slate-500"
                    >
                      Sin clientes registrados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
