import { useState } from "react";
import {
  Star,
  Clock,
  MoreVertical,
  Pencil,
  Archive,
  ArchiveRestore,
  Trash2,
  RotateCcw,
  X,
} from "lucide-react";

function NoteCard({
  id,
  title,
  content,
  category,
  date,
  isFavorite,
  isArchived,
  isDeleted,
  view = "all",
  onEdit,
  onToggleFavorite,
  onArchive,
  onDelete,
  onRestore,
  onPermanentDelete,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const isInTrash = view === "trash" || isDeleted;

  const handleAction = (action) => {
    if (action) {
      action(id);
    }

    setShowMenu(false);
  };

  return (
    <div className="relative min-w-0 rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-md sm:p-5">

      {/* Card header */}
      <div className="mb-4 flex min-w-0 items-center justify-between gap-2">
        <span className="max-w-[45%] truncate rounded-md bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
          {category}
        </span>

        <div className="flex shrink-0 items-center gap-2">

          {/* Favorite button */}
          {!isInTrash && (
            <button
              type="button"
              onClick={() => handleAction(onToggleFavorite)}
              title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              className="rounded-md p-1 transition hover:bg-amber-50"
            >
              <Star
                size={19}
                className={
                  isFavorite
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-400 hover:text-amber-400"
                }
              />
            </button>
          )}

          {/* Edit button */}
          {!isInTrash && (
            <button
              type="button"
              onClick={() => handleAction(onEdit)}
              title="Edit note"
              aria-label="Edit note"
              className="rounded-md p-1 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
            >
              <Pencil size={17} />
            </button>
          )}

          {/* Three-dot menu */}
          <button
            type="button"
            onClick={() => setShowMenu(!showMenu)}
            title="More options"
            aria-label="More note actions"
            aria-expanded={showMenu}
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <MoreVertical size={19} />
          </button>
        </div>
      </div>

      {/* Dropdown menu */}
      {showMenu && (
        <div className="absolute right-4 top-14 z-20 w-52 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">

          {isInTrash ? (
            <>
              <button
                type="button"
                onClick={() => handleAction(onRestore)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Restore
              </button>

              <button
                type="button"
                onClick={() => handleAction(onPermanentDelete)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <X size={16} />
                Permanently Delete
              </button>
            </>
          ) : view === "archived" ? (
            <>
              <button
                type="button"
                onClick={() => handleAction(onArchive)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                <ArchiveRestore size={16} />
                Unarchive
              </button>

              <button
                type="button"
                onClick={() => handleAction(onDelete)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Move to Trash
              </button>
            </>
          ) : view === "favorites" ? (
            <>
              <button
                type="button"
                onClick={() => handleAction(onToggleFavorite)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                <Star size={16} />
                Remove from Favorites
              </button>

              <button
                type="button"
                onClick={() => handleAction(onArchive)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                <Archive size={16} />
                Archive
              </button>

              <button
                type="button"
                onClick={() => handleAction(onDelete)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Move to Trash
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleAction(onEdit)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                <Pencil size={16} />
                Edit note
              </button>

              <button
                type="button"
                onClick={() => handleAction(onArchive)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                {isArchived ? (
                  <ArchiveRestore size={16} />
                ) : (
                  <Archive size={16} />
                )}

                {isArchived ? "Unarchive note" : "Archive note"}
              </button>

              <button
                type="button"
                onClick={() => handleAction(onDelete)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Move to Trash
              </button>
            </>
          )}
        </div>
      )}

      {/* Note content */}
      <h3 className="break-words text-base font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 line-clamp-2 break-words text-sm leading-6 text-slate-500">
        {content}
      </p>

      {/* Card footer */}
      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
        <Clock size={14} />
        <span>{date}</span>
      </div>

    </div>
  );
}

export default NoteCard;