import React, { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const fetchClients = async () => {
    try {
      const res = await API.get("clients/");
      setClients(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch clients");
    }
  };

  useEffect(() => { fetchClients(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete client?")) return;
    try {
      await API.delete(`clients/${id}/`);
      fetchClients();
    } catch (err) { console.error(err); alert("Delete failed"); }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Clients</h2>
        <div>
          <button onClick={()=>navigate("/clients/new")} className="bg-green-600 text-white px-3 py-1 rounded mr-2">Add</button>
        </div>
      </div>

      <div className="bg-white rounded shadow overflow-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Company</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Owner</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map(c => (
              <tr key={c.id} className="border-b">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.company}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.phone}</td>
                <td className="p-3">{c.owner?.username || "-"}</td>
                <td className="p-3 space-x-2">
                  <button onClick={()=>navigate(`/clients/${c.id}`)} className="bg-blue-500 text-white px-2 py-1 rounded">View</button>
                  {(user?.role === "admin" || user?.role === "manager" || c.owner?.id === user?.user_id) && (
                    <>
                      <button onClick={()=>navigate(`/clients/${c.id}/edit`)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                      <button onClick={()=>handleDelete(c.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {clients.length === 0 && (
              <tr><td colSpan="6" className="p-6 text-center text-gray-500">No clients found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}