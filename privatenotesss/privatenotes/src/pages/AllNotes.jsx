import { FileText, Plus } from "lucide-react";
import NoteCard from "../components/NoteCard";

function AllNotes({
  notes,
  searchQuery,
  onNavigate,
  onEdit,
  onToggleFavorite,
  onArchive,
  onDelete,
}) {
  // Show only active notes and apply the search
  const filteredNotes = notes.filter(
    (note) =>
      !note.isArchived &&
      !note.isDeleted &&
      (
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            All Notes
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View and manage all your notes in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("Create Note")}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Note
        </button>
      </div>

      {/* Notes count */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <FileText size={18} />

        <span>
          {filteredNotes.length} {filteredNotes.length === 1 ? "note" : "notes"}
        </span>
      </div>

      {/* Notes grid */}
      {filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.date}
              isFavorite={note.isFavorite}
              isArchived={note.isArchived}
              isDeleted={note.isDeleted}
              onEdit={onEdit}
              onToggleFavorite={onToggleFavorite}
              onArchive={onArchive}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-10">
          <FileText
            size={36}
            className="mx-auto text-slate-400"
          />

          <h3 className="mt-3 font-semibold text-slate-900">
            No notes found
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Try another search or create a new note.
          </p>
        </div>
      )}

    </div>
  );
}

export default AllNotes;