export default function DashboardPage() {
  const stats = [
    { label: 'Aktive Nutzer', value: '—' },
    { label: 'Quiz heute', value: '—' },
    { label: 'KI-Scans heute', value: '—' },
    { label: 'Markierte Fehler', value: '—' },
  ];

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-zinc-900">Dashboard</h1>
      <p className="mb-8 text-zinc-600">MVP Admin — Supabase verbinden für Live-Daten.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">{s.label}</p>
            <p className="mt-1 text-3xl font-semibold text-green-800">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
