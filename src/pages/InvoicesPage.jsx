import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'

export default function InvoicesPage() {
  const [form, setForm] = useState({
    number: '',
    date: '',
    emitter: '',
    client: '',
    product: '',
    tax: '',
    value: '',
    total: '',
  })
  const [invoices, setInvoices] = useState([])
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadInvoices = async (query = '') => {
    const url = query
      ? `http://localhost:4000/api/invoices?q=${encodeURIComponent(query)}`
      : 'http://localhost:4000/api/invoices'
    const res = await fetch(url)
    const data = await res.json()
    setInvoices(data)
  }

  useEffect(() => {
    loadInvoices()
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
      ? `http://localhost:4000/api/invoices/${editingId}`
      : 'http://localhost:4000/api/invoices'

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    setForm({
      number: '',
      date: '',
      emitter: '',
      client: '',
      product: '',
      tax: '',
      value: '',
      total: '',
    })
    setEditingId(null)
    setLoading(false)
    loadInvoices(search)
  }

  const handleEdit = (invoice) => {
    setEditingId(invoice.id)
    setForm({
      number: invoice.number,
      date: invoice.date,
      emitter: invoice.emitter,
      client: invoice.client,
      product: invoice.product,
      tax: invoice.tax,
      value: invoice.value,
      total: invoice.total,
    })
  }

  const handleDelete = async (id) => {
    await fetch(`http://localhost:4000/api/invoices/${id}`, {
      method: 'DELETE',
    })
    loadInvoices(search)
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    loadInvoices(value)
  }

  const handleDownloadPdf = (invoice) => {
    const content = `
Factura No. ${invoice.number}
Fecha: ${invoice.date}

Emisor: ${invoice.emitter}
Cliente: ${invoice.client}

Producto/Servicio: ${invoice.product}
Impuesto: ${invoice.tax}
Valor: ${invoice.value}
Total: ${invoice.total}
    `

    const blob = new Blob([content], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `Factura_${invoice.number}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-slate-50 mb-1">
          Facturación
        </h1>
        <p className="text-sm text-slate-400">
          Registra facturas y descarga un PDF básico de cada una.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-[1.5fr,2fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3"
        >
          <h2 className="text-sm font-semibold text-slate-100 mb-2">
            Formulario de factura
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Número de factura"
              name="number"
              value={form.number}
              onChange={handleChange}
              placeholder="F-0001"
            />
            <Input
              label="Fecha"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
          </div>

          <Input
            label="Datos del emisor"
            name="emitter"
            value={form.emitter}
            onChange={handleChange}
            placeholder="Nombre o razón social del emisor"
          />
          <Input
            label="Datos del cliente"
            name="client"
            value={form.client}
            onChange={handleChange}
            placeholder="Nombre o razón social del cliente"
          />
          <Input
            label="Producto / servicio"
            name="product"
            value={form.product}
            onChange={handleChange}
            placeholder="Descripción del producto o servicio"
          />

          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Impuesto"
              name="tax"
              value={form.tax}
              onChange={handleChange}
              placeholder="IVA 19%..."
            />
            <Input
              label="Valor"
              name="value"
              value={form.value}
              onChange={handleChange}
              placeholder="100000"
            />
            <Input
              label="Total"
              name="total"
              value={form.total}
              onChange={handleChange}
              placeholder="119000"
            />
          </div>

          <Button type="submit" full>
            {loading
              ? 'Guardando...'
              : editingId
              ? 'Actualizar factura'
              : 'Guardar factura'}
          </Button>
        </form>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-100">
              Listado de facturas
            </h2>
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Buscar por número, cliente..."
              className="text-xs bg-slate-950/80 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="max-h-80 overflow-auto text-xs">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-950/60 text-slate-300">
                  <th className="text-left px-2 py-1">Número</th>
                  <th className="text-left px-2 py-1">Fecha</th>
                  <th className="text-left px-2 py-1">Cliente</th>
                  <th className="text-left px-2 py-1">Total</th>
                  <th className="text-left px-2 py-1">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="border-t border-slate-800 hover:bg-slate-900/80"
                  >
                    <td className="px-2 py-1">{invoice.number}</td>
                    <td className="px-2 py-1">{invoice.date}</td>
                    <td className="px-2 py-1">{invoice.client}</td>
                    <td className="px-2 py-1">{invoice.total}</td>
                    <td className="px-2 py-1 space-x-2">
                      <button
                        onClick={() => handleEdit(invoice)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(invoice.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Eliminar
                      </button>
                      <button
                        onClick={() => handleDownloadPdf(invoice)}
                        className="text-emerald-400 hover:text-emerald-300"
                      >
                        PDF
                      </button>
                    </td>
                  </tr>
                ))}
                {invoices.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-2 py-4 text-center text-slate-500"
                    >
                      Sin facturas registradas.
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
