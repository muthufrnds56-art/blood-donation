import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const MainLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-paper text-ink">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

export default MainLayout;
