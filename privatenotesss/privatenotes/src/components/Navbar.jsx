import { Bell, Menu } from "lucide-react";
import SearchBar from "./Searchbar";

function Navbar({ activePage, searchQuery, onSearch, onMenuClick }) {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="shrink-0 rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-slate-900 sm:text-xl">
            {activePage}
          </h1>

          <p className="mt-1 hidden text-sm text-slate-500 sm:block">
            Manage your thoughts and notes.
          </p>
        </div>
      </div>

      <div className="flex w-full min-w-0 items-center gap-3 sm:gap-5 lg:w-auto">
        <div className="min-w-0 flex-1 lg:flex-none">
          <SearchBar
            searchQuery={searchQuery}
            onSearch={onSearch}
          />
        </div>

        <Bell size={20} className="shrink-0 text-slate-500" />

        <div className="hidden items-center gap-3 border-l border-slate-200 pl-5 md:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            N
          </div>

          <div>
            <p className="text-sm font-medium text-slate-900">Ntokozo</p>
            <p className="text-xs text-slate-500">Personal account</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;