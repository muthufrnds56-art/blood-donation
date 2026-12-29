import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";

const DashboardLayout = ({ title, sidebarItems, children }) => (
  <div className="min-h-screen flex flex-col bg-paper text-ink">
    <Navbar />
    <div className="flex flex-col md:flex-row flex-1">
      <Sidebar title={title} items={sidebarItems} />
      <div className="flex-1 px-6 py-8 max-w-6xl w-full mx-auto">{children}</div>
    </div>
  </div>
);

export default DashboardLayout;
