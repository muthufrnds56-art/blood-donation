import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiBell, FiUser } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/donor", icon: FiHome },
  { label: "My Profile", to: "/donor/profile", icon: FiUser },
  { label: "Requests near me", to: "/donor/requests", icon: FiDroplet },
  { label: "Notifications", to: "/donor/notifications", icon: FiBell },
];

const DonorNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  const load = () => api.get("/notifications").then((res) => setNotifications(res.data));

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    load();
  };

  return (
    <DashboardLayout title="Donor Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Stay in the loop</p>
      <h1 className="font-display text-3xl font-semibold mb-8">Notifications</h1>

      <div className="flex flex-col gap-3">
        {notifications.length === 0 && <p className="text-ink/50 text-sm">You're all caught up.</p>}
        {notifications.map((n) => (
          <div
            key={n._id}
            className={`card ${n.status === "Unread" ? "card-hover" : ""} p-4 flex items-start justify-between gap-4`}
          >
            <div>
              <p className="text-sm">{n.message}</p>
              <p className="text-xs text-ink/50 mt-1">{new Date(n.date).toLocaleString()}</p>
            </div>
            {n.status === "Unread" && (
              <button onClick={() => markRead(n._id)} className="btn-secondary text-xs px-3 py-1.5 shrink-0">
                Mark read
              </button>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default DonorNotifications;
