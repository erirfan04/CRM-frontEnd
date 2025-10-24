import React, { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({ totalClients: 0 });
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get("clients/");
        console.log("Data for user:", res.data);
        setStats({ totalClients: res.data.length });
      } catch (err) { console.error(err); }
    };
    fetch();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-3">Welcome {user?.username}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Total Clients</div>
          <div className="text-2xl">{stats.totalClients}</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Your Role</div>
          <div className="text-lg">{user?.role}</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Quick Actions</div>
          <div className="mt-2">
            <button onClick={()=>navigate("/clients/new")} className="bg-blue-600 text-white px-3 py-1 rounded">Add Client</button>
          </div>
        </div>
      </div>
    </div>
  );
}