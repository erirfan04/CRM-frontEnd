import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function ContactForm({ clientId, contact = null, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (contact) setForm({ name: contact.name || "", email: contact.email || "", phone: contact.phone || "" });
  }, [contact]);

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      if (contact) {
        await API.put(`contacts/${contact.id}/`, form);
      } else {
        await API.post("contacts/", { ...form, client: clientId });
      }
      onClose();
    } catch (err) {
      console.error(err);
      alert("Save failed");
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3 p-3 border rounded">
      <input name="name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" className="w-full border p-2 mb-2 rounded" required />
      <input name="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="w-full border p-2 mb-2 rounded" />
      <input name="phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} placeholder="Phone" className="w-full border p-2 mb-2 rounded" />
      <div className="flex gap-2">
        <button className="bg-blue-600 text-white px-3 py-1 rounded" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        <button type="button" onClick={onClose} className="bg-gray-400 px-3 py-1 rounded">Cancel</button>
      </div>
    </form>
  );
}