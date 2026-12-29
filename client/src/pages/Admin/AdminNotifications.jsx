import React, { useEffect, useState } from "react";
import { FiHome, FiUsers, FiBell, FiFileText, FiHeart } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import FormField from "../../components/Forms/FormField";
import DataTable from "../../components/Tables/DataTable";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/admin", icon: FiHome },
  { label: "Users", to: "/admin/users", icon: FiUsers },
  { label: "Requests", to: "/admin/requests", icon: FiHeart },
  { label: "Reports", to: "/admin/reports", icon: FiFileText },
  { label: "Notifications", to: "/admin/notifications", icon: FiBell },
];

const AdminNotifications = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ userId: "", message: "", type: "System" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    api.get("/admin/users").then((res) => setUsers(res.data));
  }, []);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSend = async (e) => {
    e.preventDefault();
    await api.post("/notifications", form);
    setSent(true);
    setForm({ userId: "", message: "", type: "System" });
    setTimeout(() => setSent(false), 3000);
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role" },
  ];

  return (
    <DashboardLayout title="Admin Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Broadcast</p>
      <h1 className="font-display text-3xl font-semibold mb-8">Send a notification</h1>

      {sent && (
        <p className="mb-4 text-sm bg-vital-tint text-vital px-4 py-3 rounded-xl shadow-[0_2px_8px_-2px_rgba(14,107,92,0.25)] max-w-lg">
          Notification sent.
        </p>
      )}

      <form onSubmit={handleSend} className="card p-6 mb-10 grid sm:grid-cols-2 gap-5 max-w-2xl">
        <FormField
          label="Recipient"
          type="select"
          required
          options={users.map((u) => `${u.name} (${u.role})`)}
          value={form._label || ""}
          onChange={(e) => {
            const match = users.find((u) => `${u.name} (${u.role})` === e.target.value);
            setForm({ ...form, userId: match?._id || "", _label: e.target.value });
          }}
        />
        <FormField label="Type" type="select" options={["Info", "Alert", "System"]} value={form.type} onChange={update("type")} />
        <div className="sm:col-span-2">
          <FormField label="Message" type="textarea" required value={form.message} onChange={update("message")} />
        </div>
        <button type="submit" className="btn-primary py-3 sm:col-span-2">
          Send notification
        </button>
      </form>

      <p className="eyebrow text-crimson mb-3">Recipients</p>
      <DataTable columns={columns} rows={users} />
    </DashboardLayout>
  );
};

export default AdminNotifications;
