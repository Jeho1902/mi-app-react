/* eslint-disable react/prop-types */
export default function HomePage({ user }) {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 md:grid-cols-[2fr,1.2fr]">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <p className="text-xs text-slate-400 mb-2">
            Bienvenido, {user.username}
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-50 mb-3">
            SoftConta Pro: tu software de contabilidad todo en uno
          </h1>
          <p className="text-sm text-slate-300 mb-3">
            SoftConta Pro es una plataforma de contabilidad moderna diseñada para
            pequeñas y medianas empresas que buscan controlar clientes, productos,
            facturación e informes desde un solo lugar.
          </p>
          <p className="text-sm text-slate-300 mb-3">
            Ofrece automatización de cálculos de impuestos, reportes claros y
            exportables, y una interfaz simple pensada para que puedas concentrarte
            en tu negocio y no en el papeleo.
          </p>
          <div className="grid gap-3 md:grid-cols-3 text-xs mt-4">
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <p className="font-semibold text-slate-100 mb-1">
                Beneficios clave
              </p>
              <ul className="space-y-1 text-slate-300">
                <li>• Automatiza cálculos de IVA y retenciones.</li>
                <li>• Centraliza clientes, productos y facturas.</li>
                <li>• Genera reportes listos para exportar.</li>
              </ul>
            </div>
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <p className="font-semibold text-slate-100 mb-1">
                Calidad y soporte
              </p>
              <ul className="space-y-1 text-slate-300">
                <li>• Interfaz limpia y responsiva.</li>
                <li>• Pensado para crecimientos futuros.</li>
                <li>• Actualizaciones continuas del sistema.</li>
              </ul>
            </div>
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <p className="font-semibold text-slate-100 mb-1">
                Precios simulados
              </p>
              <ul className="space-y-1 text-slate-300">
                <li>• Plan Básico: 19 USD/mes.</li>
                <li>• Plan Pro: 39 USD/mes.</li>
                <li>• Plan Empresa: 79 USD/mes.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400 mb-2">Vista general</p>
            <div className="aspect-video rounded-xl bg-gradient-to-br from-blue-600 via-sky-500 to-emerald-500 flex items-center justify-center text-sm font-semibold text-white">
              <img src="https://d1ih8jugeo2m5m.cloudfront.net/2023/11/Programas_Contables.jpg" alt="Imagen simulada de panel contable"></img>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400 mb-2">Comparación simulada</p>
            <ul className="text-xs text-slate-300 space-y-1">
              <li>• Frente a hojas de cálculo: menos errores manuales y más control.</li>
              <li>• Frente a software tradicional: interfaz más simple y web.</li>
              <li>• Integración total entre clientes, productos y facturación.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
