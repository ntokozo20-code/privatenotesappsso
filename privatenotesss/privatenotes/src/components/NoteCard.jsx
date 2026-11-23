import { Star, Clock, MoreVertical } from "lucide-react";

function NoteCard({ title, content, category, date, isFavorite }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md">

      {/* Card header */}
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
          {category}
        </span>

        <div className="flex items-center gap-3">
          <Star
            size={18}
            className={
              isFavorite
                ? "fill-amber-400 text-amber-400"
                : "text-slate-400"
            }
          />

          <MoreVertical
            size={18}
            className="cursor-pointer text-slate-400"
          />
        </div>
      </div>

      {/* Note content */}
      <h3 className="text-base font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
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