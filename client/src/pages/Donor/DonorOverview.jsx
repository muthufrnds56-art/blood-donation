import React, { useEffect, useState } from "react";
import { FiHome, FiDroplet, FiClock, FiBell, FiUser } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/Cards/StatCard";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const sidebarItems = [
  { label: "Overview", to: "/donor", icon: FiHome },
  { label: "My Profile", to: "/donor/profile", icon: FiUser },
  { label: "Requests near me", to: "/donor/requests", icon: FiDroplet },
  { label: "Notifications", to: "/donor/notifications", icon: FiBell },
];

const DonorOverview = () => {
  const { user } = useAuth();
  const [donor, setDonor] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [donorRes, notifRes] = await Promise.all([
          api.get("/donors/me"),
          api.get("/notifications"),
        ]);
        setDonor(donorRes.data);
        setNotifications(notifRes.data);
      } catch (err) {
        // profile may not exist yet
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <DashboardLayout title="Donor Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Welcome back</p>
      <h1 className="font-display text-3xl font-semibold mb-8">{user?.name}</h1>

      {loading ? (
        <p className="text-ink/50 text-sm">Loading your profile...</p>
      ) : donor ? (
        <>
          <div className="grid sm:grid-cols-3 gap-5 mb-10">
            <StatCard label="Blood group" value={donor.bloodGroup} icon={FiDroplet} accent="crimson" />
            <StatCard
              label="Availability"
              value={donor.availability ? "Available" : "Resting"}
              icon={FiClock}
              accent="vital"
            />
            <StatCard label="Unread alerts" value={notifications.filter((n) => n.status === "Unread").length} icon={FiBell} accent="amber" />
          </div>

          <div className="card p-6 pulse-panel">
            <p className="eyebrow text-crimson mb-2">Last donation</p>
            <p className="font-display text-2xl font-semibold">
              {donor.lastDonationDate ? new Date(donor.lastDonationDate).toLocaleDateString() : "No record yet"}
            </p>
            <p className="text-sm text-ink/60 mt-2">
              Thank you for being part of the network — every donation you make is logged here automatically by the hospital.
            </p>
          </div>
        </>
      ) : (
        <div className="card p-6">
          <p className="text-ink/70">
            We couldn't find a donor profile linked to your account. If you registered as a donor, try refreshing —
            otherwise contact an administrator.
          </p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default DonorOverview;
export { sidebarItems as donorSidebarItems };
