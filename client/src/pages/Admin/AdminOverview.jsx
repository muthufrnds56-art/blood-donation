import React, { useEffect, useState } from "react";
import { FiHome, FiUsers, FiActivity, FiBell, FiFileText, FiHeart } from "react-icons/fi";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/Cards/StatCard";
import BloodGroupChart from "../../components/Charts/BloodGroupChart";
import DonationsTrendChart from "../../components/Charts/DonationsTrendChart";
import api from "../../services/api";

const sidebarItems = [
  { label: "Overview", to: "/admin", icon: FiHome },
  { label: "Users", to: "/admin/users", icon: FiUsers },
  { label: "Requests", to: "/admin/requests", icon: FiHeart },
  { label: "Reports", to: "/admin/reports", icon: FiFileText },
  { label: "Notifications", to: "/admin/notifications", icon: FiBell },
];

const AdminOverview = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data));
  }, []);

  return (
    <DashboardLayout title="Admin Panel" sidebarItems={sidebarItems}>
      <p className="eyebrow text-crimson mb-2">Network overview</p>
      <h1 className="font-display text-3xl font-semibold mb-8">Dashboard</h1>

      {!stats ? (
        <p className="text-ink/50 text-sm">Loading stats...</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            <StatCard label="Total users" value={stats.totalUsers} icon={FiUsers} accent="crimson" />
            <StatCard label="Registered donors" value={stats.totalDonors} icon={FiActivity} accent="vital" />
            <StatCard label="Hospitals" value={stats.totalHospitals} icon={FiHeart} accent="amber" />
            <StatCard label="Total donations" value={stats.totalDonations} icon={FiFileText} accent="crimson" />
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            <StatCard label="Pending blood requests" value={stats.pendingBlood} icon={FiHeart} accent="crimson" />
            <StatCard label="Pending organ requests" value={stats.pendingOrgan} icon={FiHeart} accent="amber" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <BloodGroupChart data={stats.bloodGroupBreakdown} />
            <DonationsTrendChart data={stats.donationsByMonth} />
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default AdminOverview;
export { sidebarItems as adminSidebarItems };
