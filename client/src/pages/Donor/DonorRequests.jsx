import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiBell, FiUser } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import RequestCard from "../../components/Cards/RequestCard";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/donor", icon: FiHome },
  { label: "My Profile", to: "/donor/profile", icon: FiUser },
  { label: "Requests near me", to: "/donor/requests", icon: FiDroplet },
  { label: "Notifications", to: "/donor/notifications", icon: FiBell },
];

const radiusOptions = [10, 25, 50, 100];

const DonorRequests = () => {
  const [blood, setBlood] = useState([]);
  const [organ, setOrgan] = useState([]);
  const [tab, setTab] = useState("blood");
  const [donor, setDonor] = useState(null);
  const [radius, setRadius] = useState(25);
  const [nearOnly, setNearOnly] = useState(true);

  useEffect(() => {
    api.get("/donors/me").then((res) => setDonor(res.data)).catch(() => setDonor(null));
  }, []);

  const hasLocation = donor?.latitude !== undefined && donor?.latitude !== null
    && donor?.longitude !== undefined && donor?.longitude !== null;

  useEffect(() => {
    const useGeo = nearOnly && hasLocation;
    const params = useGeo ? { status: "Pending", lat: donor.latitude, lng: donor.longitude, radius } : { status: "Pending" };
    const query = new URLSearchParams(params).toString();
    api.get(`/requests/blood?${query}`).then((res) => setBlood(res.data));
    api.get(`/requests/organ?${query}`).then((res) => setOrgan(res.data));
  }, [donor, radius, nearOnly, hasLocation]);

  const list = tab === "blood" ? blood : organ;

  return (
    <DashboardLayout title="Donor Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Live requests</p>
      <h1 className="font-display text-3xl font-semibold mb-8">Open requests from hospitals</h1>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        {[
          { key: "blood", label: "Blood" },
          { key: "organ", label: "Organ" },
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

        <div className="flex items-center gap-2 ml-auto">
          <label className="flex items-center gap-1.5 text-xs text-ink/70">
            <input type="checkbox" checked={nearOnly} onChange={(e) => setNearOnly(e.target.checked)} disabled={!hasLocation} />
            Near me only
          </label>
          <select
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            disabled={!nearOnly || !hasLocation}
            className="border border-line rounded-sm px-2 py-1.5 text-xs bg-paper"
          >
            {radiusOptions.map((r) => (
              <option key={r} value={r}>
                within {r} km
              </option>
            ))}
          </select>
        </div>
      </div>

      {!hasLocation && (
        <p className="text-xs text-amber mb-4">
          Add your coordinates on your profile to see requests filtered by distance.
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        {list.length === 0 && <p className="text-ink/50 text-sm">No open {tab} requests right now.</p>}
        {list.map((r) => (
          <RequestCard key={r._id} request={r} type={tab} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default DonorRequests;
