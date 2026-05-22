const CATEGORIES = [
  { slug: 'paper', german: 'Papier / Pappe', color: '#1565C0' },
  { slug: 'packaging', german: 'Gelber Sack', color: '#F9A825' },
  { slug: 'organic', german: 'Bioabfall', color: '#6D4C41' },
  { slug: 'residual', german: 'Restmüll', color: '#424242' },
  { slug: 'glass', german: 'Glascontainer', color: '#2E7D32' },
  { slug: 'battery', german: 'Batterien', color: '#EF6C00' },
  { slug: 'electronics', german: 'Elektroschrott', color: '#9932CC' },
  { slug: 'hazardous', german: 'Sondermüll', color: '#CC0000' },
];

export default function CategoriesPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Abfallkategorien</h1>
      <table className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-white text-left text-sm">
        <thead className="bg-zinc-100">
          <tr>
            <th className="p-3">Slug</th>
            <th className="p-3">Deutsch</th>
            <th className="p-3">Farbe</th>
            <th className="p-3">Aktion</th>
          </tr>
        </thead>
        <tbody>
          {CATEGORIES.map((c) => (
            <tr key={c.slug} className="border-t border-zinc-100">
              <td className="p-3 font-mono">{c.slug}</td>
              <td className="p-3">{c.german}</td>
              <td className="p-3">
                <span className="inline-block h-4 w-4 rounded" style={{ backgroundColor: c.color }} />
              </td>
              <td className="p-3 text-green-700">Bearbeiten</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
