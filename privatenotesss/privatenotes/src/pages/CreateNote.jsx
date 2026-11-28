import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";

function CreateNote({ onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      title,
      content,
      category,
    });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">

      {/* Page heading */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Create a Note
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Capture your thoughts and keep everything organised.
          </p>
        </div>
      </div>

      {/* Note form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6"
      >

        {/* Title */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Note Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Give your note a title..."
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Category */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Category
          </label>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Ideas">Ideas</option>
          </select>
        </div>

        {/* Content */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Note Content
          </label>

          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Start writing your note..."
            required
            rows={10}
            className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Form buttons */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Save size={18} />
            Save Note
          </button>
        </div>

      </form>
    </div>
  );
}

export default CreateNote;