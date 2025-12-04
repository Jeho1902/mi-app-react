import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'

export default function ReportsPage() {
  const [clients, setClients] = useState([])
  const [products, setProducts] = useState([])

  const loadData = async () => {
    const [clientsRes, productsRes] = await Promise.all([
      fetch('http://localhost:4000/api/clients'),
      fetch('http://localhost:4000/api/products'),
    ])

    const clientsData = await clientsRes.json()
    const productsData = await productsRes.json()

    setClients(clientsData)
    setProducts(productsData)
  }

  useEffect(() => {
    loadData()
  }, [])

  const downloadCsv = (rows, filename) => {
    if (!rows.length) return

    const headers = Object.keys(rows[0])
    const csvContent = [
      headers.join(','),
      ...rows.map((row) =>
        headers
          .map((field) =>
            String(row[field] ?? '').replace(/"/g, '""')
          )
          .map((val) => `"${val}"`)
          .join(',')
      ),
    ].join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleExportClients = () => {
    downloadCsv(clients, 'clientes.csv')
  }

  const handleExportProducts = () => {
    downloadCsv(products, 'productos.csv')
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-slate-50 mb-1">
          Reportes
        </h1>
        <p className="text-sm text-slate-400">
          Exporta listados de clientes y productos a CSV para usarlos en Excel.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-slate-100">
            Reporte de clientes
          </h2>
          <p className="text-xs text-slate-400">
            Exporta todos los clientes registrados a un archivo CSV compatible
            con Excel o Google Sheets.
          </p>
          <Button onClick={handleExportClients}>
            Descargar clientes (CSV)
          </Button>
          <p className="text-[11px] text-slate-500">
            Registros actuales: {clients.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-slate-100">
            Reporte de productos
          </h2>
          <p className="text-xs text-slate-400">
            Exporta todos los productos con sus precios e impuestos simulados.
          </p>
          <Button onClick={handleExportProducts}>
            Descargar productos (CSV)
          </Button>
          <p className="text-[11px] text-slate-500">
            Registros actuales: {products.length}
          </p>
        </div>
      </section>
    </div>
  )
}
