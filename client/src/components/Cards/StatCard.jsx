import React from "react";

/**
 * A compact metric card used across dashboards.
 */
const StatCard = ({ label, value, accent = "crimson", icon: Icon }) => {
  const accentMap = {
    crimson: "text-crimson bg-crimson-tint",
    vital: "text-vital bg-vital-tint",
    amber: "text-amber bg-amber-tint",
  };

  return (
    <div className="card card-hover p-5 flex items-center gap-4">
      {Icon && (
        <span className={`w-11 h-11 badge-3d flex items-center justify-center ${accentMap[accent]}`}>
          <Icon size={18} />
        </span>
      )}
      <div>
        <p className="text-2xl font-display font-semibold leading-none">{value}</p>
        <p className="text-xs text-ink/60 mt-1">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;
