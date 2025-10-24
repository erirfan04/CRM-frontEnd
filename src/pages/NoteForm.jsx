import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function NoteForm({ clientId, note = null, onClose }) {
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (note) setContent(note.content || ""); }, [note]);

  const submit = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      if (note) {
        await API.put(`notes/${note.id}/`, { content, client: clientId });
      } else {
        await API.post("notes/", { content, client: clientId });
      }
      onClose();
    } catch (err) {
      console.error(err);
      alert("Save failed");
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={submit} className="mb-3 p-3 border rounded">
      <textarea value={content} onChange={e=>setContent(e.target.value)} rows="4" className="w-full border p-2 mb-2 rounded" placeholder="Add note..." required />
      <div className="flex gap-2">
        <button className="bg-blue-600 text-white px-3 py-1 rounded" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        <button type="button" onClick={onClose} className="bg-gray-400 px-3 py-1 rounded">Cancel</button>
      </div>
    </form>
  );
}