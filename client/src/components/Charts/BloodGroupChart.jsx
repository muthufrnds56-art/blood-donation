import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const BloodGroupChart = ({ data }) => {
  const chartData = (data || []).map((d) => ({ group: d._id, count: d.count }));

  return (
    <div className="card p-5">
      <p className="eyebrow text-crimson mb-4">Donor pool by blood group</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E1D6" />
          <XAxis dataKey="group" stroke="#1C1A17" fontSize={12} />
          <YAxis stroke="#1C1A17" fontSize={12} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: "#fff", border: "1px solid #E7E1D6", borderRadius: 4 }}
          />
          <Bar dataKey="count" fill="#B4172D" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BloodGroupChart;
