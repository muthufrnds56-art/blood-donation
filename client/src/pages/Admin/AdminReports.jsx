import React, { useEffect, useState } from "react";
import { FiHome, FiUsers, FiBell, FiFileText, FiHeart } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import DataTable from "../../components/Tables/DataTable";
import FormField from "../../components/Forms/FormField";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/admin", icon: FiHome },
  { label: "Users", to: "/admin/users", icon: FiUsers },
  { label: "Requests", to: "/admin/requests", icon: FiHeart },
  { label: "Reports", to: "/admin/reports", icon: FiFileText },
  { label: "Notifications", to: "/admin/notifications", icon: FiBell },
];

const AdminReports = () => {
  const [reports, setReports] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ bloodReport: "", organReport: "" });

  const load = () => api.get("/admin/reports").then((res) => setReports(res.data));

  useEffect(() => {
    load();
  }, []);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleGenerate = async (e) => {
    e.preventDefault();
    await api.post("/admin/reports", form);
    setForm({ bloodReport: "", organReport: "" });
    setShowForm(false);
    load();
  };

  const columns = [
    { key: "generatedDate", label: "Date", render: (row) => new Date(row.generatedDate).toLocaleDateString() },
    { key: "hospital", label: "Hospital", render: (row) => row.hospital?.hospitalName || "Network-wide" },
    { key: "totalDonations", label: "Total donations" },
    { key: "bloodReport", label: "Blood notes" },
    { key: "organReport", label: "Organ notes" },
  ];

  return (
    <DashboardLayout title="Admin Panel" sidebarItems={sidebarItems}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="eyebrow text-crimson mb-2">Insights</p>
          <h1 className="font-display text-3xl font-semibold">Reports</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary px-5 py-2.5">
          {showForm ? "Cancel" : "Generate report"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleGenerate} className="card p-6 mb-8 grid sm:grid-cols-2 gap-5 max-w-2xl">
          <FormField label="Blood report notes" type="textarea" value={form.bloodReport} onChange={update("bloodReport")} />
          <FormField label="Organ report notes" type="textarea" value={form.organReport} onChange={update("organReport")} />
          <button type="submit" className="btn-primary py-3 sm:col-span-2">
            Generate
          </button>
        </form>
      )}

      <DataTable columns={columns} rows={reports} emptyText="No reports generated yet." />
    </DashboardLayout>
  );
};

export default AdminReports;
