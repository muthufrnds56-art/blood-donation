import React, { useEffect, useState } from "react";
import api from "../../services/api";

// Lets a hospital user set/update the coordinates used to target nearby donors and
// nearby hospitals. Calls onReady(hospital) once the profile is loaded/updated so
// parent pages can use hospital.latitude/longitude for their own nearby filters.
const HospitalLocationBanner = ({ onReady }) => {
  const [hospital, setHospital] = useState(null);
  const [locating, setLocating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/hospitals/me")
      .then((res) => {
        setHospital(res.data);
        onReady?.(res.data);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasLocation = hospital?.latitude !== undefined && hospital?.latitude !== null
    && hospital?.longitude !== undefined && hospital?.longitude !== null;

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation isn't supported in this browser.");
      return;
    }
    setLocating(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setLocating(false);
        setSaving(true);
        try {
          const { data } = await api.put(`/hospitals/${hospital._id}`, {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
          setHospital(data);
          onReady?.(data);
        } catch {
          setError("Couldn't save your location.");
        } finally {
          setSaving(false);
        }
      },
      () => {
        setLocating(false);
        setError("Couldn't get your location.");
      }
    );
  };

  if (!hospital || hasLocation) return null;

  return (
    <div className="card p-4 mb-6 flex flex-wrap items-center gap-3 bg-amber-tint">
      <p className="text-sm text-ink/80 flex-1 min-w-[220px]">
        Set your hospital's location so requests only notify donors and hospitals near you.
      </p>
      <button
        type="button"
        onClick={useCurrentLocation}
        disabled={locating || saving}
        className="btn-primary text-xs px-4 py-2 whitespace-nowrap"
      >
        {locating ? "Locating..." : saving ? "Saving..." : "Use my current location"}
      </button>
      {error && <span className="text-xs text-crimson w-full">{error}</span>}
    </div>
  );
};

export default HospitalLocationBanner;
