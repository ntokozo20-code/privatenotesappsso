import { useState, useEffect } from "react";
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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [previousPage, setPreviousPage] = useState("All Notes");

  const [notes, setNotes] = useState([]);
  const [notesLoading, setNotesLoading] = useState(false);
  const [notesError, setNotesError] = useState("");

  // Fetch notes when a user logs in
  useEffect(() => {
    if (!session) return;

    const fetchNotes = async () => {
      setNotesLoading(true);
      setNotesError("");

      try {
        const response = await fetch(
          "http://localhost:5000/api/notes",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${session.access_token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || data.message || "Failed to fetch notes"
          );
        }

        const formattedNotes = data.notes.map((note) => ({
          id: note.id,
          title: note.title,
          content: note.content,
          category: note.category || "General",
          date: note.created_at
            ? new Date(note.created_at).toLocaleDateString()
            : "Today",
          isFavorite: Boolean(note.is_favorite),
          isArchived: Boolean(note.is_archived),
          isDeleted: Boolean(note.is_deleted),
        }));

        setNotes(formattedNotes);
      } catch (error) {
        setNotesError(error.message);
      } finally {
        setNotesLoading(false);
      }
    };

    fetchNotes();
  }, [session]);

  // Handle successful login
  const handleLogin = (userSession, userData) => {
    setSession(userSession);
    setUser(userData);
    setIsLoggedIn(true);
    setActivePage("Dashboard");
  };

  // Handle logout
  const handleLogout = () => {
    setSession(null);
    setUser(null);
    setNotes([]);
    setIsLoggedIn(false);
    setActivePage("Login");
    setSearchQuery("");
  };

  // Create a new note and save it to Supabase
  const handleCreateNote = async (noteData) => {
    if (!session?.access_token) {
      throw new Error("You must be logged in to create a note.");
    }

    const response = await fetch(
      "http://localhost:5000/api/notes",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          title: noteData.title,
          content: noteData.content,
          category: noteData.category,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || data.message || "Failed to save note."
      );
    }

    if (!data.note) {
      throw new Error("The server did not return the saved note.");
    }

    const newNote = {
      id: data.note.id,
      title: data.note.title,
      content: data.note.content,
      category: data.note.category || "General",
      date: data.note.created_at
        ? new Date(data.note.created_at).toLocaleDateString()
        : "Today",
      isFavorite: Boolean(data.note.is_favorite),
      isArchived: Boolean(data.note.is_archived),
      isDeleted: Boolean(data.note.is_deleted),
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
  const handleUpdateNote = async (updatedNote) => {
    if (!session?.access_token) {
      throw new Error("You must be logged in to update a note.");
    }

    const response = await fetch(
      `http://localhost:5000/api/notes/${encodeURIComponent(updatedNote.id)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          title: updatedNote.title,
          content: updatedNote.content,
          category: updatedNote.category,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || data.message || "Failed to update note."
      );
    }

    if (!data.note) {
      throw new Error("The server did not return the updated note.");
    }

    const savedNote = {
      ...updatedNote,
      title: data.note.title,
      content: data.note.content,
      category: data.note.category || "General",
      date: data.note.created_at
        ? new Date(data.note.created_at).toLocaleDateString()
        : updatedNote.date,
      isFavorite: Boolean(data.note.is_favorite),
      isArchived: Boolean(data.note.is_archived),
      isDeleted: Boolean(data.note.is_deleted),
    };

    setNotes((previousNotes) =>
      previousNotes.map((note) =>
        note.id === savedNote.id ? savedNote : note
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
  const handleToggleFavorite = async (noteId) => {
    try {
      if (!session?.access_token) {
        throw new Error("You must be logged in to update favourites.");
      }

      const note = notes.find((note) => note.id === noteId);

      if (!note) return;

      const response = await fetch(
        `http://localhost:5000/api/notes/${encodeURIComponent(noteId)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            is_favorite: !note.isFavorite,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to update favourite."
        );
      }

      if (!data.note) {
        throw new Error("The server did not return the updated note.");
      }

      setNotes((previousNotes) =>
        previousNotes.map((note) =>
          note.id === noteId
            ? {
                ...note,
                isFavorite: Boolean(data.note.is_favorite),
              }
            : note
        )
      );
    } catch (error) {
      console.error("Favourite error:", error.message);
      alert(error.message);
    }
  };

  // Archive or unarchive a note
  const handleArchiveNote = async (noteId) => {
    try {
      if (!session?.access_token) {
        throw new Error("You must be logged in to archive a note.");
      }

      const note = notes.find((note) => note.id === noteId);

      if (!note) return;

      const response = await fetch(
        `http://localhost:5000/api/notes/${encodeURIComponent(noteId)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            is_archived: !note.isArchived,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to update archive status."
        );
      }

      if (!data.note) {
        throw new Error("The server did not return the updated note.");
      }

      setNotes((previousNotes) =>
        previousNotes.map((note) =>
          note.id === noteId
            ? {
                ...note,
                isArchived: Boolean(data.note.is_archived),
              }
            : note
        )
      );
    } catch (error) {
      console.error("Archive error:", error.message);
      alert(error.message);
    }
  };

  // Move a note to Trash and save the change to Supabase
  const handleDeleteNote = async (noteId) => {
    try {
      if (!session?.access_token) {
        throw new Error("You must be logged in to delete a note.");
      }

      const response = await fetch(
        `http://localhost:5000/api/notes/${encodeURIComponent(noteId)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            is_deleted: true,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to move note to Trash."
        );
      }

      if (!data.note) {
        throw new Error("The server did not return the updated note.");
      }

      setNotes((previousNotes) =>
        previousNotes.map((note) =>
          note.id === noteId
            ? {
                ...note,
                isDeleted: Boolean(data.note.is_deleted),
              }
            : note
        )
      );
    } catch (error) {
      console.error("Delete error:", error.message);
      alert(error.message);
    }
  };

  // Restore a note from Trash and save the change to Supabase
  const handleRestoreNote = async (noteId) => {
    try {
      if (!session?.access_token) {
        throw new Error("You must be logged in to restore a note.");
      }

      const response = await fetch(
        `http://localhost:5000/api/notes/${encodeURIComponent(noteId)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            is_deleted: false,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to restore note."
        );
      }

      if (!data.note) {
        throw new Error("The server did not return the restored note.");
      }

      setNotes((previousNotes) =>
        previousNotes.map((note) =>
          note.id === noteId
            ? {
                ...note,
                isDeleted: Boolean(data.note.is_deleted),
              }
            : note
        )
      );
    } catch (error) {
      console.error("Restore error:", error.message);
      alert(error.message);
    }
  };

  // Permanently delete a note from Supabase
  const handlePermanentDelete = async (noteId) => {
    try {
      if (!session?.access_token) {
        throw new Error("You must be logged in to delete a note.");
      }

      const response = await fetch(
        `http://localhost:5000/api/notes/${encodeURIComponent(noteId)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to permanently delete note."
        );
      }

      // Remove the note from the frontend after Supabase confirms deletion
      setNotes((previousNotes) =>
        previousNotes.filter((note) => note.id !== data.id)
      );
    } catch (error) {
      console.error("Permanent delete error:", error.message);
      alert(error.message);
    }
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
    <div className="flex min-h-screen min-w-0 bg-slate-50">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <Navbar
          activePage={activePage}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {notesLoading ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-sm text-slate-500">
              Loading your notes...
            </p>
          </div>
        ) : notesError ? (
          <div className="m-4 break-words rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600 sm:m-8">
            {notesError}
          </div>
        ) : activePage === "Dashboard" ? (
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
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
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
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
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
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
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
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
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            <Trash
              notes={notes}
              searchQuery={searchQuery}
              onRestore={handleRestoreNote}
              onPermanentDelete={handlePermanentDelete}
            />
          </div>
        ) : activePage === "Settings" ? (
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            <Settings />
          </div>
        ) : activePage === "Create Note" ? (
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            <CreateNote
              onSave={handleCreateNote}
              onCancel={() => setActivePage("Dashboard")}
            />
          </div>
        ) : activePage === "Edit Note" && selectedNote ? (
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            <EditNote
              key={selectedNote.id}
              note={selectedNote}
              onSave={handleUpdateNote}
              onCancel={handleCancelEdit}
            />
          </div>
        ) : (
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              {activePage}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              This page is coming soon.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
