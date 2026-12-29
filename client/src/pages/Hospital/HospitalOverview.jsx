import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiHeart, FiUsers, FiClipboard } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/Cards/StatCard";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const sidebarItems = [
  { label: "Overview", to: "/hospital", icon: FiHome },
  { label: "Blood requests", to: "/hospital/blood-requests", icon: FiDroplet },
  { label: "Organ requests", to: "/hospital/organ-requests", icon: FiHeart },
  { label: "Donation history", to: "/hospital/history", icon: FiClipboard },
  { label: "Find donors", to: "/hospital/donors", icon: FiUsers },
];

const HospitalOverview = () => {
  const { user } = useAuth();
  const [blood, setBlood] = useState([]);
  const [organ, setOrgan] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get("/requests/blood").then((res) => setBlood(res.data));
    api.get("/requests/organ").then((res) => setOrgan(res.data));
    api.get("/donations").then((res) => setHistory(res.data));
  }, []);

  return (
    <DashboardLayout title="Hospital Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Welcome back</p>
      <h1 className="font-display text-3xl font-semibold mb-8">{user?.name}</h1>

      <div className="grid sm:grid-cols-3 gap-5 mb-10">
        <StatCard
          label="Pending blood requests"
          value={blood.filter((r) => r.status === "Pending").length}
          icon={FiDroplet}
          accent="crimson"
        />
        <StatCard
          label="Pending organ requests"
          value={organ.filter((r) => r.status === "Pending").length}
          icon={FiHeart}
          accent="amber"
        />
        <StatCard label="Donations logged" value={history.length} icon={FiClipboard} accent="vital" />
      </div>

      <div className="card p-6 pulse-panel">
        <p className="eyebrow text-crimson mb-2">Quick tip</p>
        <p className="text-ink/70 text-sm">
          Raise a blood or organ request and LifeLink automatically notifies every available, matching donor in
          the network — no manual outreach needed.
        </p>
      </div>
    </DashboardLayout>
  );
};

export default HospitalOverview;
export { sidebarItems as hospitalSidebarItems };
