export default function SchoolsPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Schulen &amp; Klassen</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="font-semibold">Grundschule Mitte</h2>
          <p className="text-sm text-zinc-600">Berlin · 2 Klassen</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="font-semibold">+ Schule anlegen</h2>
          <p className="text-sm text-zinc-600">Stadt, PLZ, Admin-E-Mail</p>
        </div>
      </div>
    </div>
  );
}
