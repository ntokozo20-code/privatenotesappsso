
import {
  FileText,
  Star,
  Archive,
  Plus,
  Clock
} from "lucide-react";

function Dashboard() {
  const stats = [
    {
      title: "Total Notes",
      value: "24",
      icon: FileText,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Favourites",
      value: "8",
      icon: Star,
      color: "bg-amber-100 text-amber-600"
    },
    {
      title: "Archived",
      value: "5",
      icon: Archive,
      color: "bg-purple-100 text-purple-600"
    }
  ];

  const recentNotes = [
    {
      title: "Project Ideas",
      content: "Some ideas for my next software development project...",
      date: "Today",
      category: "Work"
    },
    {
      title: "Shopping List",
      content: "Milk, bread, eggs, chicken and a few other things...",
      date: "Yesterday",
      category: "Personal"
    },
    {
      title: "Learning React",
      content: "Remember to practise components, props and state...",
      date: "2 days ago",
      category: "Study"
    }
  ];

  return (
    <div className="space-y-8">

      {/* Welcome section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Good to see you!
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your notes.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
          <Plus size={18} />
          Create Note
        </button>
      </div>

      {/* Statistics cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </h3>
                </div>

                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent notes section */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Recent Notes
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Quickly access your latest notes.
            </p>
          </div>

          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
            View all
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {recentNotes.map((note) => (
            <div
              key={note.title}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                  {note.category}
                </span>

                <Star
                  size={18}
                  className="cursor-pointer text-slate-400 hover:text-amber-500"
                />
              </div>

              <h4 className="font-semibold text-slate-900">
                {note.title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {note.content}
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
                <Clock size={14} />
                {note.date}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
