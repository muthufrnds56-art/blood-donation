import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import FormField from "../../components/Forms/FormField";
import { useAuth } from "../../context/AuthContext";

const roleHome = { donor: "/donor", hospital: "/hospital", admin: "/admin" };
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const organTypes = ["None", "Kidney", "Liver", "Cornea", "Heart", "Bone Marrow", "Pancreas", "Lungs"];

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("donor");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    bloodGroup: "",
    organType: "None",
    location: "",
    hospitalName: "",
    licenseNo: "",
    latitude: "",
    longitude: "",
  });
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState("");

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocateError("Geolocation isn't supported in this browser.");
      return;
    }
    setLocating(true);
    setLocateError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((f) => ({
          ...f,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        }));
        setLocating(false);
      },
      () => {
        setLocateError("Couldn't get your location. You can still register without it.");
        setLocating(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        address: form.address,
        role,
        profile:
          role === "donor"
            ? {
                bloodGroup: form.bloodGroup,
                organType: form.organType,
                location: form.location || form.address,
                latitude: form.latitude === "" ? undefined : Number(form.latitude),
                longitude: form.longitude === "" ? undefined : Number(form.longitude),
              }
            : role === "hospital"
            ? {
                hospitalName: form.hospitalName,
                address: form.address,
                contact: form.phone,
                licenseNo: form.licenseNo,
                latitude: form.latitude === "" ? undefined : Number(form.latitude),
                longitude: form.longitude === "" ? undefined : Number(form.longitude),
              }
            : undefined,
      };
      const data = await register(payload);
      navigate(roleHome[data.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-lg mx-auto px-6 py-16">
        <p className="eyebrow text-crimson mb-3">Join the network</p>
        <h1 className="font-display text-3xl font-semibold mb-8">Create your account</h1>

        <div className="flex gap-2 mb-8">
          {["donor", "hospital", "admin"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium capitalize border transition-all ${
                role === r ? "bg-crimson text-paper border-crimson nav-pill-active" : "border-line text-ink/70 bg-paper"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {error && (
          <p className="mb-4 text-sm bg-crimson-tint text-crimson-deep px-4 py-3 rounded-xl shadow-[0_2px_8px_-2px_rgba(180,23,45,0.25)]">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <FormField label="Full name" required value={form.name} onChange={update("name")} placeholder="Jane Doe" />
          <FormField label="Email" type="email" required value={form.email} onChange={update("email")} placeholder="you@example.com" />
          <FormField label="Password" type="password" required value={form.password} onChange={update("password")} placeholder="********" />
          <FormField label="Phone" required value={form.phone} onChange={update("phone")} placeholder="+91 98765 43210" />
          <FormField label="Address" required value={form.address} onChange={update("address")} placeholder="City, State" />

          {role === "donor" && (
            <>
              <FormField label="Blood group" type="select" required options={bloodGroups} value={form.bloodGroup} onChange={update("bloodGroup")} />
              <FormField label="Organ (optional)" type="select" options={organTypes} value={form.organType} onChange={update("organType")} />
              <FormField label="Location" value={form.location} onChange={update("location")} placeholder="Neighbourhood / city" />
              <LocationCapture
                latitude={form.latitude}
                longitude={form.longitude}
                locating={locating}
                error={locateError}
                onUseCurrentLocation={useCurrentLocation}
                helpText="Lets nearby hospitals find and notify you for requests near you."
              />
            </>
          )}

          {role === "hospital" && (
            <>
              <FormField label="Hospital name" required value={form.hospitalName} onChange={update("hospitalName")} placeholder="City General Hospital" />
              <FormField label="License number" required value={form.licenseNo} onChange={update("licenseNo")} placeholder="LIC-000123" />
              <LocationCapture
                latitude={form.latitude}
                longitude={form.longitude}
                locating={locating}
                error={locateError}
                onUseCurrentLocation={useCurrentLocation}
                helpText="Used to notify nearby donors and nearby hospitals about your requests."
              />
            </>
          )}

          <button type="submit" disabled={loading} className="btn-primary py-3 mt-2">
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="text-sm text-ink/60 mt-6">
          Already registered?{" "}
          <Link to="/login" className="text-crimson font-medium">
            Log in
          </Link>
        </p>
      </div>
    </MainLayout>
  );
};

const LocationCapture = ({ latitude, longitude, locating, error, onUseCurrentLocation, helpText }) => (
  <div className="flex flex-col gap-1.5 text-sm">
    <span className="font-medium text-ink/80">Coordinates (optional)</span>
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onUseCurrentLocation}
        disabled={locating}
        className="btn-secondary text-xs px-3 py-2 whitespace-nowrap"
      >
        {locating ? "Locating..." : "Use my current location"}
      </button>
      {latitude !== "" && longitude !== "" && (
        <span className="text-xs text-ink/60">
          {Number(latitude).toFixed(4)}, {Number(longitude).toFixed(4)}
        </span>
      )}
    </div>
    {error && <span className="text-xs text-crimson">{error}</span>}
    <span className="text-xs text-ink/50">{helpText}</span>
  </div>
);

export default Register;
