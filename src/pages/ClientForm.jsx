import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function ClientForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      (async () => {
        try {
          const res = await API.get(`clients/${id}/`);
          setForm({
            name: res.data.name || "",
            company: res.data.company || "",
            email: res.data.email || "",
            phone: res.data.phone || "",
            address: res.data.address || ""
          });
        } catch (err) { console.error(err); alert("Failed to load client"); }
      })();
    }
  }, [id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await API.put(`clients/${id}/`, form);
      else await API.post("clients/", form);
      navigate("/clients");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="p-6">
      <div className="max-w-xl bg-white p-6 rounded shadow">
        <h2 className="text-xl mb-4">{id ? "Edit Client" : "Add Client"}</h2>
        <form onSubmit={submit} className="space-y-3">
          <input name="name" value={form.name} onChange={handleChange} required placeholder="Name" className="w-full border p-2 rounded" />
          <input name="company" value={form.company} onChange={handleChange} placeholder="Company" className="w-full border p-2 rounded" />
          <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" className="w-full border p-2 rounded" />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full border p-2 rounded" />
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Address" className="w-full border p-2 rounded" />
          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Saving..." : "Save"}</button>
            <button type="button" onClick={()=>navigate("/clients")} className="bg-gray-400 px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}