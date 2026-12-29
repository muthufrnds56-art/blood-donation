import React from "react";

const statusColor = {
  Pending: "bg-amber-tint text-amber",
  Fulfilled: "bg-vital-tint text-vital",
  Cancelled: "bg-ink/10 text-ink/50",
};

const RequestCard = ({ request, type = "blood", onUpdateStatus }) => {
  return (
    <div className="card card-hover p-5 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{request.patientName}</p>
          <p className="text-xs text-ink/60 mt-1">
            {request.hospital?.hospitalName || "Hospital"} &middot; {new Date(request.requestDate || request.createdAt).toLocaleDateString()}
            {typeof request.distanceKm === "number" && (
              <span className="text-crimson font-medium"> &middot; {request.distanceKm} km away</span>
            )}
          </p>
        </div>
        <span className={`eyebrow px-2 py-1 rounded-full ${statusColor[request.status] || ""}`}>
          {request.status}
        </span>
      </div>
      <p className="text-sm text-ink/80">
        {type === "blood"
          ? `${request.unitsRequired} unit(s) of ${request.bloodGroup} blood`
          : `${request.organType} needed`}
        {request.urgency && request.urgency !== "Normal" && (
          <span className="ml-2 text-crimson font-semibold">{request.urgency}</span>
        )}
      </p>
      {onUpdateStatus && request.status === "Pending" && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => onUpdateStatus(request._id, "Fulfilled")}
            className="btn-primary text-xs px-3 py-1.5"
          >
            Mark fulfilled
          </button>
          <button
            onClick={() => onUpdateStatus(request._id, "Cancelled")}
            className="btn-secondary text-xs px-3 py-1.5"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default RequestCard;
