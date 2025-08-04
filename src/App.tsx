import { useState } from 'react'
import './index.css'

function App() {
  const [modo, setModo] = useState<'mensual' | 'anual'>('mensual')
  const [expanded, setExpanded] = useState<string | null>(null)

  const calcularAhorro = (mensual: number, anual: number) => {
    const mensualTotal = mensual * 12
    const ahorro = mensualTotal - anual
    const porcentaje = Math.round((ahorro / mensualTotal) * 100)
    return porcentaje
  }

  return (
    <div className="relative min-h-screen flex flex-col justify-between px-4 py-8 text-ios-text overflow-hidden">
      {/* ✅ Fondo de video fijo + blur */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0">
        <video
          className="absolute w-full h-full object-cover"
          src="/video.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[8px]" />
      </div>

      {/* ✅ Contenido principal */}
      <main className="flex-grow flex flex-col items-center gap-8">
        <header className="text-center animate-fadeIn flex flex-col items-center gap-2">
          <img
            src="/LogoMR.png"
            alt="Logo MR Group"
            className="w-28 h-auto drop-shadow-lg mb-2"
          />
          <h1 className="text-2xl font-semibold text-ios-text">Planes de Servicio – MR Group</h1>
          <p className="text-ios-text/70 text-sm">Toca un plan para ver todos los detalles</p>

          {/* Switch de modo */}
          <div className="w-full flex flex-col items-center mt-5 gap-2">
            <div className="flex gap-2 bg-white/10 border border-white/20 backdrop-blur-[24px] rounded-full p-1 shadow-glow w-full max-w-[320px]">
              <button
                className={`w-1/2 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${modo === 'mensual' ? 'bg-white text-ios-bg' : 'text-ios-text hover:bg-white/5'}`}
                onClick={() => {
                  setModo('mensual')
                  setExpanded(null)
                }}
              >
                Mensual
              </button>
              <button
                className={`w-1/2 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${modo === 'anual' ? 'bg-white text-ios-bg' : 'text-ios-text hover:bg-white/5'}`}
                onClick={() => {
                  setModo('anual')
                  setExpanded(null)
                }}
              >
                Anual
              </button>
            </div>
            {modo === 'anual' && (
              <div className="mt-3 px-4 py-2 rounded-xl bg-ios-accent/10 border border-ios-accent/30 text-ios-accent font-bold text-lg sm:text-xl animate-fadeIn shadow-glow backdrop-blur">
                🎉 ¡Ahorra hasta un {calcularAhorro(500, 425 * 12)}% pagando anual!
              </div>
            )}
          </div>
        </header>

        {/* Sección de planes */}
        <section className="w-full max-w-3xl mt-8">
          <div className="grid gap-6">
            {modo === 'mensual' ? (
              <>
                <PlanCard
                  id="frontend"
                  title="Plan Frontend"
                  price={150}
                  highlight={false}
                  expanded={expanded === 'frontend'}
                  onClick={() => setExpanded(expanded === 'frontend' ? null : 'frontend')}
                >
                  <PlanFrontendDetails pago="mensual" />
                </PlanCard>
                <PlanCard
                  id="completo"
                  title="Plan Completo"
                  price={500}
                  highlight
                  expanded={expanded === 'completo'}
                  onClick={() => setExpanded(expanded === 'completo' ? null : 'completo')}
                >
                  <PlanCompletoDetails pago="mensual" />
                </PlanCard>
              </>
            ) : (
              <>
                <PlanCard
                  id="frontend-anual"
                  title="Plan Frontend – Anual"
                  price={1530}
                  highlight={false}
                  expanded={expanded === 'frontend-anual'}
                  onClick={() => setExpanded(expanded === 'frontend-anual' ? null : 'frontend-anual')}
                >
                  <PlanFrontendDetails pago="anual" />
                </PlanCard>
                <PlanCard
                  id="completo-anual"
                  title="Plan Completo – Anual"
                  price={5100}
                  highlight
                  expanded={expanded === 'completo-anual'}
                  onClick={() => setExpanded(expanded === 'completo-anual' ? null : 'completo-anual')}
                >
                  <PlanCompletoDetails pago="anual" />
                </PlanCard>
              </>
            )}
          </div>
        </section>
      </main>

      {/* ✅ Footer fijo al final si hay poco contenido */}
      <footer className="text-center text-xs text-ios-text/50 mt-12 pb-6 animate-fadeIn">
        © 2025 <strong className="text-ios-text">GuruVisual LLC</strong> – Todos los derechos reservados.
      </footer>
    </div>
  )
}


type PlanCardProps = {
  id: string
  title: string
  price: number
  highlight?: boolean
  expanded?: boolean
  onClick?: () => void
  children?: React.ReactNode
}

function PlanCard({ title, price, highlight, expanded, onClick, children }: PlanCardProps) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-[1.25rem] shadow-glow border border-white/20 backdrop-blur-[24px] bg-white/10 p-6 transition-all duration-300 hover:scale-[1.01] active:scale-[0.98] animate-fadeIn ${highlight ? 'border-ios-accent scale-[1.02]' : ''} ${expanded ? 'bg-white/20' : ''}`}
    >
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-3xl font-bold text-ios-accent mb-4">
        ${price} <span className="text-base font-medium text-ios-text/60">{title.includes('Anual') ? '/año' : '/mes'}</span>
      </p>
      {expanded && <div className="mt-4 text-sm text-ios-text/90 space-y-3">{children}</div>}
    </div>
  )
}

type PlanDetailsProps = {
  pago: 'mensual' | 'anual'
}

function PlanFrontendDetails({ pago }: PlanDetailsProps) {
  return (
    <>
      <p>
        Una solución moderna, accesible y visualmente atractiva para mostrar tu marca y tus servicios desde cualquier dispositivo móvil.
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>Web institucional sin backend (100% frontend)</li>
        <li>Diseño responsivo con animaciones suaves estilo iOS 26</li>
        <li>Instalación como WebApp tipo aplicación</li>
        <li>Efectos visuales premium (glassmorphism, transiciones, etc.)</li>
        <li>Catálogo de servicios o productos integrado</li>
        <li>Optimizado para carga rápida y experiencia fluida</li>
      </ul>
      <p className="text-ios-text/70 text-xs">
        {pago === 'mensual' ? 'Costo mensual: USD 150' : 'Costo anual: USD 1.530 (equivale a USD 127.50/mes)'}
      </p>
    </>
  )
}

function PlanCompletoDetails({ pago }: PlanDetailsProps) {
  return (
    <>
      <p>
        Una plataforma integral para la gestión de comunidades, edificios, condominios o conjuntos residenciales con todos los módulos necesarios, accesible desde móvil o escritorio.
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>Plataforma PWA completa con backend y base de datos</li>
        <li>Panel de administración para comité o gerencia</li>
        <li>Portal de residentes con login y control</li>
        <li>Módulos de gastos comunes, reportes, reservas, mensajería, notificaciones push</li>
        <li>Gestión de documentos, pagos, historial y soporte legal</li>
        <li>Seguridad avanzada, actualizaciones continuas y mejoras automáticas</li>
      </ul>
      <p className="text-ios-text/70 text-xs">
        {pago === 'mensual'
          ? 'Costo mensual: USD 500'
          : 'Costo anual: USD 5.100 (equivale a USD 425/mes)'}
      </p>
    </>
  )
}

export default App
