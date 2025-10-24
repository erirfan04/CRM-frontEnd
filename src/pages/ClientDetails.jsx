import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import ContactForm from "./ContactForm";
import NoteForm from "./NoteForm";
import { AuthContext } from "../context/AuthContext";

export default function ClientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [client, setClient] = useState(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [editingNote, setEditingNote] = useState(null);

  const fetchClient = async () => {
    try {
      const res = await API.get(`clients/${id}/`);
      setClient(res.data);
    } catch (err) { console.error(err); alert("Failed to fetch client"); }
  };

  useEffect(() => { fetchClient(); }, [id]);

  const handleDeleteContact = async (cid) => {
    if (!confirm("Delete contact?")) return;
    try { await API.delete(`contacts/${cid}/`); fetchClient(); } catch (err) { console.error(err); alert("Failed"); }
  };

  const handleDeleteNote = async (nid) => {
    if (!confirm("Delete note?")) return;
    try { await API.delete(`notes/${nid}/`); fetchClient(); } catch (err) { console.error(err); alert("Failed"); }
  };

  if (!client) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{client.name}</h2>
        <div>
          <button onClick={()=>navigate(`/clients/${id}/edit`)} className="bg-yellow-400 px-3 py-1 rounded">Edit Client</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div><strong>Company:</strong> {client.company}</div>
          <div><strong>Email:</strong> {client.email}</div>
          <div><strong>Phone:</strong> {client.phone}</div>
          <div><strong>Address:</strong> <div className="text-sm text-gray-600">{client.address}</div></div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Contacts</h3>
              <button onClick={()=>{ setEditingContact(null); setShowContactForm(true); }} className="bg-green-600 text-white px-3 py-1 rounded">Add Contact</button>
            </div>
            {showContactForm && <ContactForm clientId={client.id} contact={editingContact} onClose={()=>{ setShowContactForm(false); fetchClient(); }} />}
            <div className="space-y-2">
              {client.contacts?.length ? client.contacts.map(c => (
                <div key={c.id} className="p-2 border rounded flex justify-between items-center">
                  <div>
                    <div className="font-semibold">{c.name}</div>
                    <div className="text-sm text-gray-500">{c.email} | {c.phone}</div>
                  </div>
                  <div className="space-x-2">
                    <button onClick={()=>{ setEditingContact(c); setShowContactForm(true); }} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                    <button onClick={()=>handleDeleteContact(c.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                  </div>
                </div>
              )) : <div className="text-gray-500">No contacts</div>}
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Notes</h3>
              <button onClick={()=>{ setEditingNote(null); setShowNoteForm(true); }} className="bg-green-600 text-white px-3 py-1 rounded">Add Note</button>
            </div>
            {showNoteForm && <NoteForm clientId={client.id} note={editingNote} onClose={()=>{ setShowNoteForm(false); fetchClient(); }} />}
            <div className="space-y-2">
              {client.notes?.length ? client.notes.map(n => (
                <div key={n.id} className="p-2 border rounded">
                  <div className="text-sm text-gray-500">By {n.author?.username || "Unknown"} • {new Date(n.created_at).toLocaleString()}</div>
                  <div className="mt-1">{n.content}</div>
                  <div className="mt-2 space-x-2">
                    <button onClick={()=>{ setEditingNote(n); setShowNoteForm(true); }} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                    <button onClick={()=>handleDeleteNote(n.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                  </div>
                </div>
              )) : <div className="text-gray-500">No notes</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}