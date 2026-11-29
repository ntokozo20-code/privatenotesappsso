import { Search, X } from "lucide-react";

function SearchBar({ searchQuery, onSearch }) {
  return (
    <div className="flex w-full min-w-0 max-w-none items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 sm:px-4 lg:max-w-md">

      <Search size={18} className="shrink-0 text-slate-400" />

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search your notes..."
        className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
      />

      {searchQuery && (
        <button
          type="button"
          onClick={() => onSearch("")}
          className="text-slate-400 transition hover:text-slate-700"
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}

    </div>
  );
}

export default SearchBar;