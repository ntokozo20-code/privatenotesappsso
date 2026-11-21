import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('private-notes')
    return savedNotes ? JSON.parse(savedNotes) : []
  })
  const [selectedId, setSelectedId] = useState(notes[0]?.id ?? null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('private-notes', JSON.stringify(notes))
  }, [notes])

  const selectedNote = notes.find((note) => note.id === selectedId)
  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase()),
  )

  function createNote() {
    const note = {
      id: crypto.randomUUID(),
      title: 'Untitled note',
      content: '',
      updatedAt: Date.now(),
    }
    setNotes((current) => [note, ...current])
    setSelectedId(note.id)
  }

  function updateNote(field, value) {
    setNotes((current) =>
      current.map((note) =>
        note.id === selectedId
          ? { ...note, [field]: value, updatedAt: Date.now() }
          : note,
      ),
    )
  }

  function deleteNote() {
    setNotes((current) => {
      const remaining = current.filter((note) => note.id !== selectedId)
      setSelectedId(remaining[0]?.id ?? null)
      return remaining
    })
  }

  function formatDate(timestamp) {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(timestamp)
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-row">
          <div className="brand-mark">P</div>
          <span>Private Notes</span>
        </div>

        <button className="new-note" type="button" onClick={createNote}>
          <span aria-hidden="true">+</span> New note
        </button>

        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search notes"
          />
        </label>

        <div className="notes-list">
          {filteredNotes.map((note) => (
            <button
              className={`note-card ${note.id === selectedId ? 'active' : ''}`}
              type="button"
              key={note.id}
              onClick={() => setSelectedId(note.id)}
            >
              <strong>{note.title || 'Untitled note'}</strong>
              <span>{note.content || 'No additional text'}</span>
              <small>{formatDate(note.updatedAt)}</small>
            </button>
          ))}
          {filteredNotes.length === 0 && (
            <p className="empty-list">No notes found</p>
          )}
        </div>
      </aside>

      <section className="editor">
        {selectedNote ? (
          <>
            <header className="editor-header">
              <span>Saved locally</span>
              <button type="button" onClick={deleteNote}>Delete</button>
            </header>
            <input
              className="title-input"
              value={selectedNote.title}
              onChange={(event) => updateNote('title', event.target.value)}
              placeholder="Note title"
              aria-label="Note title"
            />
            <textarea
              className="content-input"
              value={selectedNote.content}
              onChange={(event) => updateNote('content', event.target.value)}
              placeholder="Write something..."
              aria-label="Note content"
            />
          </>
        ) : (
          <div className="empty-editor">
            <div className="brand-mark">P</div>
            <h1>Your notes</h1>
            <p>Create a note to start writing.</p>
            <button type="button" onClick={createNote}>Create note</button>
          </div>
        )}
      </section>
    </main>
  )
}

export default App
