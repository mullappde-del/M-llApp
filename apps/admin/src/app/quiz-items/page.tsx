export default function QuizItemsPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quiz-Bilder</h1>
        <button type="button" className="rounded-lg bg-green-800 px-4 py-2 text-sm text-white">
          + Bild hinzufügen
        </button>
      </div>
      <p className="text-zinc-600">
        Bilder in Supabase Storage hochladen und mit waste_items verknüpfen.
      </p>
    </div>
  );
}
