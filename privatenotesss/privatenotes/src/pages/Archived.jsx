import { Archive, FileText } from "lucide-react";
import NoteCard from "../components/NoteCard";

function Archived({
  notes,
  searchQuery,
  onEdit,
  onToggleFavorite,
  onArchive,
  onDelete,
}) {
  const archivedNotes = notes.filter(
    (note) =>
      note.isArchived &&
      !note.isDeleted &&
      (
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page heading */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
          <Archive size={22} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Archived
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Notes you've archived are kept here.
          </p>
        </div>
      </div>

      {/* Number of archived notes */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Archive size={17} />
        <span>
          {archivedNotes.length}{" "}
          {archivedNotes.length === 1 ? "archived note" : "archived notes"}
        </span>
      </div>

      {/* Archived notes */}
      {archivedNotes.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {archivedNotes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.date}
              isFavorite={note.isFavorite}
              isArchived={note.isArchived}
              view="archived"
              onEdit={onEdit}
              onToggleFavorite={onToggleFavorite}
              onArchive={onArchive}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-10">
          <FileText size={36} className="mx-auto text-slate-400" />

          <h3 className="mt-3 font-semibold text-slate-900">
            No archived notes
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Notes you archive will appear here.
          </p>
        </div>
      )}
    </div>
  );
}

export default Archived;