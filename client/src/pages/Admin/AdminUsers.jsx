import React, { useEffect, useState } from "react";
import { FiHome, FiUsers, FiBell, FiFileText, FiHeart, FiTrash2 } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import DataTable from "../../components/Tables/DataTable";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/admin", icon: FiHome },
  { label: "Users", to: "/admin/users", icon: FiUsers },
  { label: "Requests", to: "/admin/requests", icon: FiHeart },
  { label: "Reports", to: "/admin/reports", icon: FiFileText },
  { label: "Notifications", to: "/admin/notifications", icon: FiBell },
];

const roleBadge = {
  donor: "bg-crimson-tint text-crimson",
  hospital: "bg-vital-tint text-vital",
  admin: "bg-amber-tint text-amber",
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const load = () => api.get("/admin/users").then((res) => setUsers(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Remove this user from the network?")) return;
    await api.delete(`/admin/users/${id}`);
    load();
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    {
      key: "role",
      label: "Role",
      render: (row) => (
        <span className={`eyebrow px-2.5 py-1 rounded-full ${roleBadge[row.role]}`}>{row.role}</span>
      ),
    },
    {
      key: "actions",
      label: "",
      render: (row) => (
        <button onClick={() => handleDelete(row._id)} className="text-crimson hover:text-crimson-deep">
          <FiTrash2 size={16} />
        </button>
      ),
    },
  ];

  return (
    <DashboardLayout title="Admin Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Directory</p>
      <h1 className="font-display text-3xl font-semibold mb-8">All users</h1>
      <DataTable columns={columns} rows={users} />
    </DashboardLayout>
  );
};

export default AdminUsers;
