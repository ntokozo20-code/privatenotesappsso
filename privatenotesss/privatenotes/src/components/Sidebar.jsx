
import {
  LayoutDashboard,
  FileText,
  Star,
  Archive,
  Trash2,
  Settings,
  NotebookPen,
  Plus,
  ChevronDown,
} from "lucide-react";

function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  const navigationItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "All Notes",
      icon: FileText,
    },
    {
      name: "Favorites",
      icon: Star,
    },
    {
      name: "Archived",
      icon: Archive,
    },
    {
      name: "Trash",
      icon: Trash2,
    },
  ];

  return (
    <>
      {isOpen && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 max-w-[85vw] shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-white px-4 py-5 transition-transform duration-200 lg:static lg:visible lg:z-auto lg:h-screen lg:w-64 lg:max-w-none lg:translate-x-0 ${
          isOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >

      {/* Logo */}
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <NotebookPen size={22} />
        </div>

        <div>
          <h1 className="text-lg font-bold text-slate-900">
            Jotted
          </h1>

          <p className="text-xs text-slate-500">
            Private workspace
          </p>
        </div>
      </div>

      {/* Create note button */}
      <div className="mb-6">
        <button
          onClick={() => {
            onNavigate("Create Note");
            onClose?.();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Create new note
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              onClick={() => {
                onNavigate(item.name);
                onClose?.();
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon size={18} />

              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="mb-4 border-t border-slate-200 pt-4">
        <button
          onClick={() => {
            onNavigate("Settings");
            onClose?.();
          }}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
            activePage === "Settings"
              ? "bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <Settings size={18} />
          Settings
        </button>
      </div>

      {/* User profile */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
        <div className="flex items-center gap-3">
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

        <ChevronDown size={16} className="text-slate-400" />
      </div>

      </aside>
    </>
  );
}

export default Sidebar;
