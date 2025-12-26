import { useEffect, useState } from "react";
import API from "../api";

export default function Notes({ logout, dark, setDark }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editNote, setEditNote] = useState(null);
  const [search, setSearch] = useState("");


  const fetchNotes = async () => {
    const res = await API.get("/notes");
    setNotes(res.data);
  };

  useEffect(() => { fetchNotes(); }, []);

  const addNote = async () => {
    if (!title || !content) return alert("Please fill both fields!");
    await API.post("/notes", { title, content });
    setTitle(""); setContent("");
    fetchNotes();
  };

  const updateNote = async () => {
    await API.put(`/notes/${editNote._id}`, {
      title: editNote.title,
      content: editNote.content
    });
    setEditNote(null);
    fetchNotes();
  };

  const deleteNote = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    await API.delete(`/notes/${id}`);
    fetchNotes();
  };

  const archiveNote = async (id) => {
    await API.patch(`/notes/${id}/archive`);
    fetchNotes();
  };


  const filteredNotes = notes.filter(note =>
  note.title.toLowerCase().includes(search.toLowerCase())
);



  return (
    <div className={`min-h-screen transition-all ${dark ? "bg-slate-900" : "bg-gray-100"} p-4 sm:p-6`}>
      
      {/* Header */}
<div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 mt-[100px]">

        <h1 className={`text-3xl sm:text-4xl font-bold ${dark ? "text-white" : "text-gray-800"}`}>
          My Notes 📝
        </h1>
        {/* <div className="flex gap-2">
          <button
            className="px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 hover:scale-105 transition"
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀️" : "🌙"}
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            onClick={logout}
          >
            Logout
          </button>
        </div> */}
      </div>


      {/* Search Notes */}
<div className="mb-6">
  <input
    type="text"
    placeholder="Search notes by title..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full sm:w-96 px-4 py-3 rounded-xl
      border border-gray-300 dark:border-gray-600
      bg-white dark:bg-slate-800 dark:text-white
      focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
</div>


      {/* Add Note */}
      <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 mb-6`}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 h-28 resize-none"
        />
        <button
          onClick={addNote}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Add Note
        </button>
      </div>

      {/* Notes Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
       {filteredNotes.map(note => (

          <div
            key={note._id}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-5 hover:scale-[1.03] transition transform"
          >
            <h3 className="font-semibold text-lg mb-2 dark:text-white">{note.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{note.content}</p>
            <div className="flex justify-between text-sm">
              <button onClick={() => setEditNote(note)} className="text-blue-500 hover:underline">Edit</button>
              <button onClick={() => archiveNote(note._id)} className="text-orange-500 hover:underline">Archive</button>
              <button onClick={() => deleteNote(note._id)} className="text-red-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editNote && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl w-[90%] max-w-md animate-fadeIn">
            <h2 className="text-xl font-bold mb-4 dark:text-white">Edit Note</h2>
            <input
              type="text"
              value={editNote.title}
              onChange={e => setEditNote({ ...editNote, title: e.target.value })}
              className="w-full mb-4 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              value={editNote.content}
              onChange={e => setEditNote({ ...editNote, content: e.target.value })}
              className="w-full mb-4 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 h-28 resize-none"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditNote(null)}
                className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={updateNote}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
