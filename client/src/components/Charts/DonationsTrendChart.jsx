import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const DonationsTrendChart = ({ data }) => {
  const chartData = (data || []).map((d) => ({ month: d._id, donations: d.count }));

  return (
    <div className="card p-5">
      <p className="eyebrow text-vital mb-4">Donations over time</p>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E1D6" />
          <XAxis dataKey="month" stroke="#1C1A17" fontSize={12} />
          <YAxis stroke="#1C1A17" fontSize={12} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: "#fff", border: "1px solid #E7E1D6", borderRadius: 4 }}
          />
          <Line type="monotone" dataKey="donations" stroke="#0E6B5C" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonationsTrendChart;
