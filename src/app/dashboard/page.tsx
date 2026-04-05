export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-bold text-sm">M</div>
            <span className="font-bold text-gray-900">MedAgenda</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="font-medium text-primary-600">Dashboard</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Citas</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Doctores</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Pacientes</a>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Bienvenido a MedAgenda. Aquí verás el resumen de tu clínica.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Citas Hoy', value: '12', color: 'primary' },
            { label: 'Pacientes', value: '248', color: 'medical' },
            { label: 'Doctores', value: '8', color: 'primary' },
            { label: 'Inasistencias', value: '3%', color: 'medical' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
