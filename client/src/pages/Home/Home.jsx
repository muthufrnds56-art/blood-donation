import React from "react";
import { Link } from "react-router-dom";
import { FiDroplet, FiHeart, FiActivity, FiUsers } from "react-icons/fi";
import MainLayout from "../../layouts/MainLayout";

const stats = [
  { label: "Lives touched every unit", value: "3", icon: FiHeart },
  { label: "Blood types tracked", value: "8", icon: FiDroplet },
  { label: "Avg. match time", value: "< 2 hrs", icon: FiActivity },
];

const Home = () => {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow text-crimson mb-4">Blood &amp; Organ Donation Network</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold leading-[1.05] text-ink">
            Every donor is a
            <span className="text-crimson"> pulse</span> away from saving a life.
          </h1>
          <p className="mt-6 text-ink/70 text-lg max-w-md">
            LifeLink connects registered donors with hospitals in real time — matching
            blood group, organ type, and location the moment a request is raised.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/register" className="btn-primary px-6 py-3">
              Become a donor
            </Link>
            <Link to="/register" className="btn-secondary px-6 py-3">
              Register a hospital
            </Link>
          </div>
        </div>

        {/* Signature element: pulse / heartbeat line, on a raised 3D panel */}
        <svg viewBox="0 0 480 200" className="w-full h-auto pulse-panel" role="img" aria-label="Heartbeat pulse illustration">
          <defs>
            <linearGradient id="pulseBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBEAEA" />
              <stop offset="100%" stopColor="#F3D6D6" />
            </linearGradient>
            <linearGradient id="pulseLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#98122A" />
              <stop offset="100%" stopColor="#D3223C" />
            </linearGradient>
          </defs>
          <rect width="480" height="200" fill="url(#pulseBg)" rx="16" />
          <polyline
            points="0,100 90,100 115,40 140,160 165,20 190,180 215,100 480,100"
            fill="none"
            stroke="url(#pulseLine)"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 6px 10px rgba(152,18,42,0.35))" }}
          />
          <circle cx="165" cy="20" r="6" fill="#B4172D" style={{ filter: "drop-shadow(0 3px 6px rgba(152,18,42,0.5))" }} />
        </svg>
      </section>

      {/* Stats strip */}
      <section className="border-y border-line bg-vital-tint/40">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-4">
              <span className="w-11 h-11 badge-3d bg-paper border border-line flex items-center justify-center text-vital">
                <s.icon size={20} />
              </span>
              <div>
                <p className="font-display text-2xl font-semibold">{s.value}</p>
                <p className="text-sm text-ink/60">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="eyebrow text-crimson mb-3">How it works</p>
        <h2 className="font-display text-3xl font-semibold mb-12">Three roles, one network</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: FiUsers,
              title: "Donors",
              text: "Register your blood group and organ availability. Get notified the instant a nearby hospital needs a match.",
            },
            {
              icon: FiActivity,
              title: "Hospitals",
              text: "Raise blood or organ requests, track fulfillment status, and log completed donations in one dashboard.",
            },
            {
              icon: FiDroplet,
              title: "Admins",
              text: "Oversee the whole network — verify hospitals, monitor requests, and generate donation reports.",
            },
          ].map((f) => (
            <div key={f.title} className="card card-hover p-6">
              <span className="w-11 h-11 badge-3d bg-crimson-tint text-crimson flex items-center justify-center mb-4">
                <f.icon size={18} />
              </span>
              <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-ink/70">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
