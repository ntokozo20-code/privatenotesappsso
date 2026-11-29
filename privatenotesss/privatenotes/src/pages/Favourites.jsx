import { Star, FileText } from "lucide-react";
import NoteCard from "../components/NoteCard";

function Favorites({
  notes,
  searchQuery,
  onEdit,
  onToggleFavorite,
  onArchive,
  onDelete,
}) {
  const favoriteNotes = notes.filter(
    (note) =>
      note.isFavorite &&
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
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <Star size={22} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Favorites
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your most important notes, all in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Favorites count */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Star size={17} />

        <span>
          {favoriteNotes.length} {favoriteNotes.length === 1 ? "favorite note" : "favorite notes"}
        </span>
      </div>

      {/* Favorite notes */}
      {favoriteNotes.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {favoriteNotes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.date}
              isFavorite={note.isFavorite}
              view="favorites"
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
            No favorite notes yet
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Notes you mark as favorites will appear here.
          </p>
        </div>
      )}

    </div>
  );
}

export default Favorites;