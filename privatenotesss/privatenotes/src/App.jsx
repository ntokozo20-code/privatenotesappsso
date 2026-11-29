import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AllNotes from "./pages/AllNotes";
import Favorites from "./pages/Favourites";
import Archived from "./pages/Archived";
import Trash from "./pages/Trash";
import Settings from "./pages/Settings";
import CreateNote from "./pages/CreateNote";
import EditNote from "./pages/EditNote";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [activePage, setActivePage] = useState("Login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [previousPage, setPreviousPage] = useState("All Notes");

  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Learning React",
      content: "Practise components, props and state.",
      category: "Study",
      date: "Today",
      isFavorite: false,
      isArchived: false,
      isDeleted: false,
    },
    {
      id: 2,
      title: "Shopping List",
      content: "Milk, bread, eggs and chicken.",
      category: "Personal",
      date: "Yesterday",
      isFavorite: true,
      isArchived: false,
      isDeleted: false,
    },
    {
      id: 3,
      title: "Project Ideas",
      content: "Ideas for my next software development project.",
      category: "Work",
      date: "2 days ago",
      isFavorite: true,
      isArchived: true,
      isDeleted: false,
    },
  ]);

  // Temporary login handler
  const handleLogin = () => {
    setIsLoggedIn(true);
    setActivePage("Dashboard");
  };

  // Temporary logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage("Login");
    setSearchQuery("");
  };

  // Create a new note
  const handleCreateNote = (noteData) => {
    const newNote = {
      id: Date.now(),
      title: noteData.title,
      content: noteData.content,
      category: noteData.category,
      date: "Today",
      isFavorite: false,
      isArchived: false,
      isDeleted: false,
    };

    setNotes((previousNotes) => [newNote, ...previousNotes]);
    setSearchQuery("");
    setActivePage("All Notes");
  };

  // Find the note we want to edit
  const handleEditNote = (noteId) => {
    const noteToEdit = notes.find((note) => note.id === noteId);

    if (noteToEdit) {
      setSelectedNote(noteToEdit);
      setPreviousPage(activePage);
      setActivePage("Edit Note");
    }
  };

  // Save changes to an existing note
  const handleUpdateNote = (updatedNote) => {
    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === updatedNote.id ? updatedNote : note
      )
    );

    setSelectedNote(null);
    setActivePage(previousPage);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setSelectedNote(null);
    setActivePage(previousPage);
  };

  // Add or remove a note from Favorites
  const handleToggleFavorite = (noteId) => {
    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === noteId
          ? { ...note, isFavorite: !note.isFavorite }
          : note
      )
    );
  };

  // Archive or unarchive a note
  const handleArchiveNote = (noteId) => {
    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === noteId
          ? { ...note, isArchived: !note.isArchived }
          : note
      )
    );
  };

  // Move a note to Trash
  const handleDeleteNote = (noteId) => {
    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === noteId
          ? { ...note, isDeleted: true }
          : note
      )
    );
  };

  // Restore a note from Trash
  const handleRestoreNote = (noteId) => {
    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === noteId
          ? { ...note, isDeleted: false }
          : note
      )
    );
  };

  // Permanently delete a note
  const handlePermanentDelete = (noteId) => {
    setNotes((previousNotes) =>
      previousNotes.filter((note) => note.id !== noteId)
    );
  };

  // Show Login and Register without the dashboard layout
  if (!isLoggedIn) {
    return activePage === "Register" ? (
      <Register onNavigate={setActivePage} />
    ) : (
      <Login onNavigate={setActivePage} onLogin={handleLogin} />
    );
  }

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
              searchQuery={searchQuery}
              onNavigate={setActivePage}
              onEdit={handleEditNote}
              onToggleFavorite={handleToggleFavorite}
              onArchive={handleArchiveNote}
              onDelete={handleDeleteNote}
            />
          </div>
        ) : activePage === "All Notes" ? (
          <div className="flex-1 p-8">
            <AllNotes
              notes={notes}
              searchQuery={searchQuery}
              onNavigate={setActivePage}
              onEdit={handleEditNote}
              onToggleFavorite={handleToggleFavorite}
              onArchive={handleArchiveNote}
              onDelete={handleDeleteNote}
            />
          </div>
        ) : activePage === "Favorites" ? (
          <div className="flex-1 p-8">
            <Favorites
              notes={notes}
              searchQuery={searchQuery}
              onEdit={handleEditNote}
              onToggleFavorite={handleToggleFavorite}
              onArchive={handleArchiveNote}
              onDelete={handleDeleteNote}
            />
          </div>
        ) : activePage === "Archived" ? (
          <div className="flex-1 p-8">
            <Archived
              notes={notes}
              searchQuery={searchQuery}
              onEdit={handleEditNote}
              onToggleFavorite={handleToggleFavorite}
              onArchive={handleArchiveNote}
              onDelete={handleDeleteNote}
            />
          </div>
        ) : activePage === "Trash" ? (
          <div className="flex-1 p-8">
            <Trash
              notes={notes}
              searchQuery={searchQuery}
              onRestore={handleRestoreNote}
              onPermanentDelete={handlePermanentDelete}
            />
          </div>
        ) : activePage === "Settings" ? (
          <div className="flex-1 p-8">
            <Settings />
          </div>
        ) : activePage === "Create Note" ? (
          <div className="flex-1 p-8">
            <CreateNote
              onSave={handleCreateNote}
              onCancel={() => setActivePage("Dashboard")}
            />
          </div>
        ) : activePage === "Edit Note" && selectedNote ? (
          <div className="flex-1 p-8">
            <EditNote
              key={selectedNote.id}
              note={selectedNote}
              onSave={handleUpdateNote}
              onCancel={handleCancelEdit}
            />
          </div>
        ) : (
          <div className="flex-1 p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              {activePage}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              This page is coming soon.
            </p>

            {activePage === "Settings" && (
              <button
                onClick={handleLogout}
                className="mt-6 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Log out
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;