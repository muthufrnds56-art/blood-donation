import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icons under bundlers like Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const DonorMap = ({ donors = [], center = [12.9716, 77.5946], zoom = 11 }) => {
  const pinned = donors.filter((d) => d.latitude && d.longitude);

  return (
    <div className="card overflow-hidden" style={{ height: 420 }}>
      <MapContainer center={center} zoom={zoom} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {pinned.map((d) => (
          <Marker key={d._id} position={[d.latitude, d.longitude]}>
            <Popup>
              <strong>{d.user?.name || "Donor"}</strong>
              <br />
              {d.bloodGroup} &middot; {d.location}
              <br />
              {d.availability ? "Available" : "Unavailable"}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default DonorMap;
