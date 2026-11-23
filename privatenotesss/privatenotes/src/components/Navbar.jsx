import { Bell } from "lucide-react";
import SearchBar from "./Searchbar";

function Navbar({ activePage, searchQuery, onSearch }) {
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

        <SearchBar
          searchQuery={searchQuery}
          onSearch={onSearch}
        />

        <Bell size={20} className="text-slate-500" />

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