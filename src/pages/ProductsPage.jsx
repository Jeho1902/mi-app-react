import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'

export default function ProductsPage() {
  const [form, setForm] = useState({
    code: '',
    name: '',
    price: '',
    iva: '',
    retention: '',
  })
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadProducts = async (query = '') => {
    const url = query
      ? `http://localhost:4000/api/products?q=${encodeURIComponent(query)}`
      : 'http://localhost:4000/api/products'
    const res = await fetch(url)
    const data = await res.json()
    setProducts(data)
  }

  useEffect(() => {
    loadProducts()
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
      ? `http://localhost:4000/api/products/${editingId}`
      : 'http://localhost:4000/api/products'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        price: Number(form.price) || 0,
        iva: Number(form.iva) || 0,
        retention: Number(form.retention) || 0,
      }),
    })

    setForm({
      code: '',
      name: '',
      price: '',
      iva: '',
      retention: '',
    })
    setEditingId(null)
    setLoading(false)
    loadProducts(search)
  }

  const handleEdit = (product) => {
    setEditingId(product.id)
    setForm({
      code: product.code,
      name: product.name,
      price: String(product.price),
      iva: String(product.iva),
      retention: String(product.retention),
    })
  }

  const handleDelete = async (id) => {
    await fetch(`http://localhost:4000/api/products/${id}`, {
      method: 'DELETE',
    })
    loadProducts(search)
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    loadProducts(value)
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-slate-50 mb-1">
          Productos
        </h1>
        <p className="text-sm text-slate-400">
          Define tus productos y parámetros básicos de impuestos.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-[1.5fr,2fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3"
        >
          <h2 className="text-sm font-semibold text-slate-100 mb-2">
            Formulario de producto
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Identificador"
              name="code"
              value={form.code}
              onChange={handleChange}
              placeholder="Código interno"
            />
            <Input
              label="Nombre"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nombre del producto"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Precio"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Ej: 100000"
            />
            <Input
              label="IVA (%)"
              name="iva"
              value={form.iva}
              onChange={handleChange}
              placeholder="19"
            />
            <Input
              label="Retención (%)"
              name="retention"
              value={form.retention}
              onChange={handleChange}
              placeholder="2"
            />
          </div>

          <Button type="submit" full>
            {loading
              ? 'Guardando...'
              : editingId
              ? 'Actualizar producto'
              : 'Guardar producto'}
          </Button>
        </form>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-100">
              Listado de productos
            </h2>
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Buscar por nombre, código..."
              className="text-xs bg-slate-950/80 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="max-h-80 overflow-auto text-xs">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-950/60 text-slate-300">
                  <th className="text-left px-2 py-1">Código</th>
                  <th className="text-left px-2 py-1">Nombre</th>
                  <th className="text-left px-2 py-1">Precio</th>
                  <th className="text-left px-2 py-1">IVA</th>
                  <th className="text-left px-2 py-1">Retención</th>
                  <th className="text-left px-2 py-1">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-slate-800 hover:bg-slate-900/80"
                  >
                    <td className="px-2 py-1">{product.code}</td>
                    <td className="px-2 py-1">{product.name}</td>
                    <td className="px-2 py-1">
                      ${product.price?.toLocaleString?.() || product.price}
                    </td>
                    <td className="px-2 py-1">{product.iva}%</td>
                    <td className="px-2 py-1">{product.retention}%</td>
                    <td className="px-2 py-1 space-x-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-2 py-4 text-center text-slate-500"
                    >
                      Sin productos registrados.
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
