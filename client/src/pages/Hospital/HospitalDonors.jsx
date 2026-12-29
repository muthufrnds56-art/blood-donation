import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiHeart, FiUsers, FiClipboard } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import DonorCard from "../../components/Cards/DonorCard";
import DonorMap from "../../components/Maps/DonorMap";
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
const radiusOptions = [10, 25, 50, 100];

const HospitalDonors = () => {
  const [donors, setDonors] = useState([]);
  const [filter, setFilter] = useState({ bloodGroup: "", availability: "true" });
  const [hospital, setHospital] = useState(null);
  const [nearbyOnly, setNearbyOnly] = useState(true);
  const [radius, setRadius] = useState(25);

  const hasLocation = hospital?.latitude !== undefined && hospital?.latitude !== null
    && hospital?.longitude !== undefined && hospital?.longitude !== null;

  const load = () => {
    const params = {};
    if (filter.bloodGroup) params.bloodGroup = filter.bloodGroup;
    if (filter.availability) params.availability = filter.availability;
    if (nearbyOnly && hasLocation) {
      params.lat = hospital.latitude;
      params.lng = hospital.longitude;
      params.radius = radius;
    }
    api.get("/donors", { params }).then((res) => setDonors(res.data));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, hospital, nearbyOnly, radius]);

  return (
    <DashboardLayout title="Hospital Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Donor network</p>
      <h1 className="font-display text-3xl font-semibold mb-6">Find donors</h1>

      <HospitalLocationBanner onReady={setHospital} />

      <div className="flex flex-wrap items-end gap-4 mb-8 max-w-2xl">
        <div className="flex-1 min-w-[160px]">
          <FormField
            label="Blood group"
            type="select"
            options={bloodGroups}
            value={filter.bloodGroup}
            onChange={(e) => setFilter({ ...filter, bloodGroup: e.target.value })}
          />
        </div>
        <label className="flex items-center gap-1.5 text-xs text-ink/70 pb-2.5">
          <input type="checkbox" checked={nearbyOnly} onChange={(e) => setNearbyOnly(e.target.checked)} disabled={!hasLocation} />
          Near my hospital only
        </label>
        <select
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          disabled={!nearbyOnly || !hasLocation}
          className="border border-line rounded-sm px-2 py-2 text-xs bg-paper"
        >
          {radiusOptions.map((r) => (
            <option key={r} value={r}>
              within {r} km
            </option>
          ))}
        </select>
      </div>

      <div className="mb-8">
        <DonorMap donors={donors} center={hasLocation ? [hospital.latitude, hospital.longitude] : undefined} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {donors.map((d) => (
          <DonorCard key={d._id} donor={d} />
        ))}
        {donors.length === 0 && <p className="text-ink/50 text-sm">No matching donors found.</p>}
      </div>
    </DashboardLayout>
  );
};

export default HospitalDonors;
