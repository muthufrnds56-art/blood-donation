import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiHeart, FiUsers, FiClipboard } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import RequestCard from "../../components/Cards/RequestCard";
import FormField from "../../components/Forms/FormField";
import HospitalLocationBanner from "../../components/Location/HospitalLocationBanner";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/hospital", icon: FiHome },
  { label: "Blood requests", to: "/hospital/blood-requests", icon: FiDroplet },
  { label: "Organ requests", to: "/hospital/organ-requests", icon: FiHeart },
  { label: "Donation history", to: "/hospital/history", icon: FiClipboard },
  { label: "Find donors", to: "/hospital/donors", icon: FiUsers },
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const urgencies = ["Normal", "Urgent", "Critical"];
const radiusOptions = [10, 25, 50, 100];

const HospitalBloodRequests = () => {
  const [requests, setRequests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ patientName: "", bloodGroup: "", unitsRequired: 1, urgency: "Normal", radiusKm: 25 });
  const [hospital, setHospital] = useState(null);
  const [nearbyOnly, setNearbyOnly] = useState(false);
  const [hospitalRadius, setHospitalRadius] = useState(50);

  const hasLocation = hospital?.latitude !== undefined && hospital?.latitude !== null
    && hospital?.longitude !== undefined && hospital?.longitude !== null;

  const load = () => {
    const useGeo = nearbyOnly && hasLocation;
    const params = useGeo ? { lat: hospital.latitude, lng: hospital.longitude, radius: hospitalRadius } : {};
    const query = new URLSearchParams(params).toString();
    api.get(`/requests/blood${query ? `?${query}` : ""}`).then((res) => setRequests(res.data));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hospital, nearbyOnly, hospitalRadius]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post("/requests/blood", form);
    setForm({ patientName: "", bloodGroup: "", unitsRequired: 1, urgency: "Normal", radiusKm: 25 });
    setShowForm(false);
    load();
  };

  const handleStatusUpdate = async (id, status) => {
    await api.put(`/requests/blood/${id}`, { status });
    load();
  };

  return (
    <DashboardLayout title="Hospital Panel" sidebarItems={sidebarItems}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="eyebrow text-crimson mb-2">Blood requests</p>
          <h1 className="font-display text-3xl font-semibold">Manage requests</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary px-5 py-2.5">
          {showForm ? "Cancel" : "New request"}
        </button>
      </div>

      <HospitalLocationBanner onReady={setHospital} />

      {showForm && (
        <form onSubmit={handleCreate} className="card p-6 mb-8 grid sm:grid-cols-2 gap-5 max-w-2xl">
          <FormField label="Patient name" required value={form.patientName} onChange={update("patientName")} />
          <FormField label="Blood group" type="select" required options={bloodGroups} value={form.bloodGroup} onChange={update("bloodGroup")} />
          <FormField label="Units required" type="number" min={1} required value={form.unitsRequired} onChange={update("unitsRequired")} />
          <FormField label="Urgency" type="select" options={urgencies} value={form.urgency} onChange={update("urgency")} />
          <FormField
            label="Notify donors within (km)"
            type="number"
            min={1}
            value={form.radiusKm}
            onChange={update("radiusKm")}
          />
          <button type="submit" className="btn-primary py-3 sm:col-span-2">
            Submit request
          </button>
        </form>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <label className="flex items-center gap-1.5 text-xs text-ink/70">
          <input type="checkbox" checked={nearbyOnly} onChange={(e) => setNearbyOnly(e.target.checked)} disabled={!hasLocation} />
          Nearby hospitals only
        </label>
        <select
          value={hospitalRadius}
          onChange={(e) => setHospitalRadius(Number(e.target.value))}
          disabled={!nearbyOnly || !hasLocation}
          className="border border-line rounded-sm px-2 py-1.5 text-xs bg-paper"
        >
          {radiusOptions.map((r) => (
            <option key={r} value={r}>
              within {r} km
            </option>
          ))}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {requests.map((r) => (
          <RequestCard key={r._id} request={r} type="blood" onUpdateStatus={handleStatusUpdate} />
        ))}
        {requests.length === 0 && <p className="text-ink/50 text-sm">No blood requests yet.</p>}
      </div>
    </DashboardLayout>
  );
};

export default HospitalBloodRequests;
