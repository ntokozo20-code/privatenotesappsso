import { Search, Bell } from "lucide-react";

function Navbar({ activePage, onSearch }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
      {/* Page title */}
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          {activePage}
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your thoughts and notes.
        </p>
      </div>

      {/* Search and user actions */}
      <div className="flex items-center gap-5">
        {/* Search bar */}
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search your notes..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-52 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Notifications icon */}
        <div className="relative cursor-pointer">
          <Bell size={20} className="text-slate-500" />

          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-blue-600"></span>
        </div>

        {/* User profile */}
        <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            N
          </div>

          <div>
            <p className="text-sm font-medium text-slate-900">
              Ntokozo
            </p>

            <p className="text-xs text-slate-500">
              Personal account
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;