import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiHeart, FiUsers, FiClipboard } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import DataTable from "../../components/Tables/DataTable";
import FormField from "../../components/Forms/FormField";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/hospital", icon: FiHome },
  { label: "Blood requests", to: "/hospital/blood-requests", icon: FiDroplet },
  { label: "Organ requests", to: "/hospital/organ-requests", icon: FiHeart },
  { label: "Donation history", to: "/hospital/history", icon: FiClipboard },
  { label: "Find donors", to: "/hospital/donors", icon: FiUsers },
];

const HospitalHistory = () => {
  const [history, setHistory] = useState([]);
  const [donors, setDonors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ donorId: "", type: "Blood", quantity: "1 unit" });

  const load = () => api.get("/donations").then((res) => setHistory(res.data));

  useEffect(() => {
    load();
    api.get("/donors").then((res) => setDonors(res.data));
  }, []);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleLog = async (e) => {
    e.preventDefault();
    await api.post("/donations", form);
    setForm({ donorId: "", type: "Blood", quantity: "1 unit" });
    setShowForm(false);
    load();
  };

  const columns = [
    { key: "donor", label: "Donor", render: (row) => row.donor?.user?.name || "—" },
    { key: "type", label: "Type" },
    { key: "quantity", label: "Quantity" },
    { key: "donationDate", label: "Date", render: (row) => new Date(row.donationDate).toLocaleDateString() },
  ];

  return (
    <DashboardLayout title="Hospital Panel" sidebarItems={sidebarItems}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="eyebrow text-crimson mb-2">Records</p>
          <h1 className="font-display text-3xl font-semibold">Donation history</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary px-5 py-2.5">
          {showForm ? "Cancel" : "Log a donation"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleLog} className="card p-6 mb-8 grid sm:grid-cols-2 gap-5 max-w-2xl">
          <FormField
            label="Donor"
            type="select"
            required
            options={donors.map((d) => d.user?.name || d._id)}
            value={donors.find((d) => d._id === form.donorId)?.user?.name || ""}
            onChange={(e) => {
              const match = donors.find((d) => d.user?.name === e.target.value);
              setForm({ ...form, donorId: match?._id || "" });
            }}
          />
          <FormField label="Type" type="select" options={["Blood", "Organ"]} value={form.type} onChange={update("type")} />
          <FormField label="Quantity" required value={form.quantity} onChange={update("quantity")} placeholder="e.g. 1 unit / Kidney" />
          <button type="submit" className="btn-primary py-3 sm:col-span-2">
            Save record
          </button>
        </form>
      )}

      <DataTable columns={columns} rows={history} emptyText="No donations logged yet." />
    </DashboardLayout>
  );
};

export default HospitalHistory;
