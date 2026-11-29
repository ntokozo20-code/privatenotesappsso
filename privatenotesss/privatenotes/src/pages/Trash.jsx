import { Trash2, FileText } from "lucide-react";
import NoteCard from "../components/NoteCard";

function Trash({
  notes,
  searchQuery,
  onRestore,
  onPermanentDelete,
}) {
  const trashedNotes = notes.filter(
    (note) =>
      note.isDeleted &&
      (
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page heading */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-600">
          <Trash2 size={22} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Trash
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Deleted notes are kept here.
          </p>
        </div>
      </div>

      {/* Number of deleted notes */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Trash2 size={17} />
        <span>
          {trashedNotes.length}{" "}
          {trashedNotes.length === 1 ? "deleted note" : "deleted notes"}
        </span>
      </div>

      {/* Deleted notes */}
      {trashedNotes.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {trashedNotes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.date}
              isFavorite={note.isFavorite}
              isDeleted={note.isDeleted}
              view="trash"
              onRestore={onRestore}
              onPermanentDelete={onPermanentDelete}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-10">
          <FileText size={36} className="mx-auto text-slate-400" />

          <h3 className="mt-3 font-semibold text-slate-900">
            Trash is empty
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Notes you delete will appear here.
          </p>
        </div>
      )}
    </div>
  );
}

export default Trash;