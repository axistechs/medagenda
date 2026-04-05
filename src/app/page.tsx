import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-medical-50">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white font-bold text-lg">
              M
            </div>
            <span className="text-xl font-bold text-gray-900">MedAgenda</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">
              Iniciar Sesión
            </Link>
            <Link href="/auth/register" className="rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 transition">
              Comenzar Gratis
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-medical-100 px-4 py-1.5 text-sm font-medium text-medical-700 mb-8">
          <span className="h-2 w-2 rounded-full bg-medical-500 animate-pulse" />
          Nuevo: Recordatorios por WhatsApp
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          Agenda médica
          <span className="block text-primary-600">inteligente y simple</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Optimiza la gestión de citas de tu clínica. Tus pacientes agendan online,
          reciben recordatorios automáticos y tú te enfocas en lo que importa: atender.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href="/auth/register" className="rounded-xl bg-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-600/25 hover:bg-primary-700 transition">
            Comenzar Gratis →
          </Link>
          <Link href="#features" className="rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50 transition">
            Ver Funciones
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-center text-3xl font-bold text-gray-900">Todo lo que tu clínica necesita</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-gray-600">
          Desde el agendamiento hasta el seguimiento, todo en un solo lugar.
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: '📅', title: 'Agendamiento Online', desc: 'Tus pacientes reservan citas 24/7 desde cualquier dispositivo.' },
            { icon: '👨‍⚕️', title: 'Gestión de Doctores', desc: 'Horarios, especialidades y disponibilidad en tiempo real.' },
            { icon: '💬', title: 'Recordatorios Automáticos', desc: 'WhatsApp, email y SMS para reducir inasistencias hasta un 60%.' },
            { icon: '📊', title: 'Dashboard Analítico', desc: 'Métricas de ocupación, ingresos y satisfacción del paciente.' },
            { icon: '🏥', title: 'Multi-Sucursal', desc: 'Gestiona todas tus sedes desde un solo panel centralizado.' },
            { icon: '🔒', title: 'Datos Protegidos', desc: 'Cumplimiento Ley 19.628. Tus datos de salud siempre seguros.' },
          ].map((feature) => (
            <div key={feature.title} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100 hover:shadow-md transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="rounded-3xl bg-primary-600 px-12 py-16 shadow-2xl shadow-primary-600/25">
          <h2 className="text-3xl font-bold text-white">¿Listo para modernizar tu clínica?</h2>
          <p className="mt-4 text-primary-100">Prueba MedAgenda gratis por 14 días. Sin tarjeta de crédito.</p>
          <Link href="/auth/register" className="mt-8 inline-block rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-primary-600 shadow-sm hover:bg-primary-50 transition">
            Crear Cuenta Gratis →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-gray-500">
          © 2026 Axistechs Soluciones Tecnológicas. Todos los derechos reservados.
        </div>
      </footer>
    </main>
  );
}
