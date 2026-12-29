import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiClock, FiBell, FiUser } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import FormField from "../../components/Forms/FormField";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/donor", icon: FiHome },
  { label: "My Profile", to: "/donor/profile", icon: FiUser },
  { label: "Requests near me", to: "/donor/requests", icon: FiDroplet },
  { label: "Notifications", to: "/donor/notifications", icon: FiBell },
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const organTypes = ["None", "Kidney", "Liver", "Cornea", "Heart", "Bone Marrow", "Pancreas", "Lungs"];

const DonorProfile = () => {
  const [donor, setDonor] = useState(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/donors/me")
      .then((res) => setDonor(res.data))
      .finally(() => setLoading(false));
  }, []);

  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState("");

  const update = (field) => (e) =>
    setDonor({ ...donor, [field]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocateError("Geolocation isn't supported in this browser.");
      return;
    }
    setLocating(true);
    setLocateError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setDonor((d) => ({ ...d, latitude: pos.coords.latitude, longitude: pos.coords.longitude }));
        setLocating(false);
      },
      () => {
        setLocateError("Couldn't get your location.");
        setLocating(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaved(false);
    const { data } = await api.put(`/donors/${donor._id}`, {
      bloodGroup: donor.bloodGroup,
      organType: donor.organType,
      availability: donor.availability,
      location: donor.location,
      latitude: donor.latitude,
      longitude: donor.longitude,
    });
    setDonor(data);
    setSaved(true);
  };

  return (
    <DashboardLayout title="Donor Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Settings</p>
      <h1 className="font-display text-3xl font-semibold mb-8">My donor profile</h1>

      {loading ? (
        <p className="text-ink/50 text-sm">Loading...</p>
      ) : !donor ? (
        <p className="text-ink/60">No donor profile found for your account.</p>
      ) : (
        <form onSubmit={handleSubmit} className="card p-6 max-w-lg flex flex-col gap-5">
          {saved && (
            <p className="text-sm bg-vital-tint text-vital px-4 py-3 rounded-xl shadow-[0_2px_8px_-2px_rgba(14,107,92,0.25)]">
              Profile updated.
            </p>
          )}
          <FormField label="Blood group" type="select" options={bloodGroups} value={donor.bloodGroup} onChange={update("bloodGroup")} />
          <FormField label="Organ" type="select" options={organTypes} value={donor.organType} onChange={update("organType")} />
          <FormField label="Location" value={donor.location} onChange={update("location")} />

          <div className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink/80">Coordinates</span>
            <div className="flex items-center gap-3">
              <button type="button" onClick={useCurrentLocation} disabled={locating} className="btn-secondary text-xs px-3 py-2 whitespace-nowrap">
                {locating ? "Locating..." : "Use my current location"}
              </button>
              {donor.latitude !== undefined && donor.latitude !== null && (
                <span className="text-xs text-ink/60">
                  {Number(donor.latitude).toFixed(4)}, {Number(donor.longitude).toFixed(4)}
                </span>
              )}
            </div>
            {locateError && <span className="text-xs text-crimson">{locateError}</span>}
            <span className="text-xs text-ink/50">Nearby hospitals will only notify you for requests within your radius.</span>
          </div>

          <label className="flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" checked={donor.availability} onChange={update("availability")} className="w-4 h-4" />
            Currently available to donate
          </label>

          <button type="submit" className="btn-primary py-3 mt-2">
            Save changes
          </button>
        </form>
      )}
    </DashboardLayout>
  );
};

export default DonorProfile;
