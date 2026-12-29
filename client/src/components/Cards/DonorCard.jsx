import React from "react";
import { FiMapPin, FiDroplet } from "react-icons/fi";

const DonorCard = ({ donor }) => {
  return (
    <div className="card card-hover p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{donor.user?.name || "Anonymous Donor"}</p>
          <p className="text-xs text-ink/60 flex items-center gap-1 mt-1">
            <FiMapPin size={12} /> {donor.location}
            {typeof donor.distanceKm === "number" && (
              <span className="text-crimson font-medium">&middot; {donor.distanceKm} km away</span>
            )}
          </p>
        </div>
        <span className="eyebrow bg-crimson text-paper px-3 py-1.5 rounded-full shadow-[0_4px_10px_-2px_rgba(180,23,45,0.5)] flex items-center gap-1">
          <FiDroplet size={12} /> {donor.bloodGroup}
        </span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-ink/70">Organ: {donor.organType || "None"}</span>
        <span className={donor.availability ? "text-vital font-medium" : "text-ink/40"}>
          {donor.availability ? "Available" : "Unavailable"}
        </span>
      </div>
    </div>
  );
};

export default DonorCard;
