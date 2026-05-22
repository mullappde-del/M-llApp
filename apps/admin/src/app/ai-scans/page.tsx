export default function AiScansPage() {
  const rows = [
    { item: 'pizza box', bin: 'paper', confidence: '72%', flagged: false },
    { item: 'yogurt cup', bin: 'packaging', confidence: '91%', flagged: false },
    { item: 'battery', bin: 'battery', confidence: '88%', flagged: true },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">KI-Scan Ergebnisse</h1>
      <table className="w-full rounded-xl border border-zinc-200 bg-white text-left text-sm">
        <thead className="bg-zinc-100">
          <tr>
            <th className="p-3">Objekt</th>
            <th className="p-3">Kategorie</th>
            <th className="p-3">Sicherheit</th>
            <th className="p-3">Fehler markiert</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} className="border-t border-zinc-100">
              <td className="p-3">{r.item}</td>
              <td className="p-3">{r.bin}</td>
              <td className="p-3">{r.confidence}</td>
              <td className="p-3">{r.flagged ? 'Ja' : 'Nein'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
