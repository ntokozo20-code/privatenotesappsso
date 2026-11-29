import { FileText, Star, Archive } from "lucide-react";
import NoteCard from "../components/NoteCard";

function Dashboard({
  notes,
  searchQuery,
  onNavigate,
  onEdit,
  onToggleFavorite,
  onArchive,
  onDelete,
}) {
  const activeNotes = notes.filter(
    (note) => !note.isDeleted
  );

  const totalNotes = activeNotes.length;

  const favoriteNotes = activeNotes.filter(
    (note) => note.isFavorite
  ).length;

  const archivedNotes = activeNotes.filter(
    (note) => note.isArchived
  ).length;

  const recentNotes = activeNotes
    .filter(
      (note) =>
        !note.isArchived &&
        (
          note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.content.toLowerCase().includes(searchQuery.toLowerCase())
        )
    )
    .slice(0, 3);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your notes.
          </p>
        </div>

        <button
          onClick={() => onNavigate("Create Note")}
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Create a note
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total notes */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Total Notes
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {totalNotes}
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileText size={22} />
            </div>
          </div>
        </div>

        {/* Favorites */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Favorites
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {favoriteNotes}
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
              <Star size={22} />
            </div>
          </div>
        </div>

        {/* Archived */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Archived
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {archivedNotes}
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Archive size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Notes */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Recent Notes
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Your latest thoughts and ideas.
            </p>
          </div>

          <button
            onClick={() => onNavigate("All Notes")}
            className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {recentNotes.map((note) => (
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

        {recentNotes.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-10">
            <FileText
              size={32}
              className="mx-auto text-slate-400"
            />

            <h4 className="mt-3 font-medium text-slate-900">
              No matching notes
            </h4>

            <p className="mt-1 text-sm text-slate-500">
              Try another search or create a new note.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;