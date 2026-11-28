import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import NoteCard from "./components/NoteCard";
import Dashboard from "./pages/Dashboard";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  const notes = [
    {
      id: 1,
      title: "Learning React",
      content: "Practise components, props and state.",
      category: "Study",
      date: "Today",
      isFavorite: false,
      isArchived: false,
    },
    {
      id: 2,
      title: "Shopping List",
      content: "Milk, bread, eggs and chicken.",
      category: "Personal",
      date: "Yesterday",
      isFavorite: true,
      isArchived: false,
    },
    {
      id: 3,
      title: "Project Ideas",
      content: "Ideas for my next software development project.",
      category: "Work",
      date: "2 days ago",
      isFavorite: true,
      isArchived: true,
    },
  ];

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="flex flex-1 flex-col">
        <Navbar
          activePage={activePage}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />

        {activePage === "Dashboard" ? (
          <div className="flex-1 p-8">
            <Dashboard
              notes={notes}
              onNavigate={setActivePage}
            />
          </div>
        ) : (
          <div className="flex-1 p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                My Notes
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Keep all your thoughts organised in one place.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  title={note.title}
                  content={note.content}
                  category={note.category}
                  date={note.date}
                  isFavorite={note.isFavorite}
                />
              ))}
            </div>

            {filteredNotes.length === 0 && (
              <p className="mt-8 text-center text-sm text-slate-500">
                No notes found.
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

