import React, { useEffect, useState } from "react";
import { FiHome, FiUsers, FiBell, FiFileText, FiHeart } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import RequestCard from "../../components/Cards/RequestCard";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/admin", icon: FiHome },
  { label: "Users", to: "/admin/users", icon: FiUsers },
  { label: "Requests", to: "/admin/requests", icon: FiHeart },
  { label: "Reports", to: "/admin/reports", icon: FiFileText },
  { label: "Notifications", to: "/admin/notifications", icon: FiBell },
];

const AdminRequests = () => {
  const [blood, setBlood] = useState([]);
  const [organ, setOrgan] = useState([]);
  const [tab, setTab] = useState("blood");

  useEffect(() => {
    api.get("/requests/blood").then((res) => setBlood(res.data));
    api.get("/requests/organ").then((res) => setOrgan(res.data));
  }, []);

  const list = tab === "blood" ? blood : organ;

  return (
    <DashboardLayout title="Admin Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Network activity</p>
      <h1 className="font-display text-3xl font-semibold mb-8">All requests</h1>

      <div className="flex gap-2 mb-6">
        {[
          { key: "blood", label: `Blood (${blood.length})` },
          { key: "organ", label: `Organ (${organ.length})` },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
              tab === t.key ? "btn-primary" : "btn-secondary"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {list.map((r) => (
          <RequestCard key={r._id} request={r} type={tab} />
        ))}
        {list.length === 0 && <p className="text-ink/50 text-sm">No {tab} requests recorded.</p>}
      </div>
    </DashboardLayout>
  );
};

export default AdminRequests;
