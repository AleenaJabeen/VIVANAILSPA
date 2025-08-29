import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Jan", new: 0, old: 0 },
  { name: "Feb", new: 14, old: 6 },
  { name: "Mar", new: 20, old: 18 },
  { name: "Apr", new: 13, old: 8 },
  { name: "May", new: 28, old: 15 },
  { name: "Jun", new: 29, old: 36 },
];

const tabs = ["Daily", "Weekly", "Monthly", "Yearly"];

const AppointmentsChart = () => {
  const [activeTab, setActiveTab] = useState("Weekly");

  return (
    <div className="bg-white px-6 py-6 rounded-[14px] shadow-md">
            <h2 className="font-semibold font-[Poppins] text-2xl text-[#000000] py-6">Overall Appointments</h2>

      {/* Tabs */}
      <div className="flex gap-6 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm font-medium ${
              activeTab === tab
                ? "text-[#2699FB] border-b-2 border-[#2699FB]"
                : "text-gray-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 14, fill: "#B5B7C0" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 14, fill: "#B5B7C0" }}
              axisLine={false}
              tickLine={false}
              domain={[0, 40]}
              ticks={[0, 5, 10, 15, 20, 25, 30, 35]}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
              }}
              formatter={(value) => `${value}`}
            />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{
                fontSize: "14px",
                fontFamily: "Poppins",
                color: "#999",
              }}
            />
            <Line
              type="monotone"
              dataKey="new"
              stroke="#F59E0B"
              strokeWidth={3}
              dot={false}
              name="New"
            />
            <Line
              type="monotone"
              dataKey="old"
              stroke="#B91C1C"
              strokeWidth={3}
              dot={false}
              name="Old"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AppointmentsChart;
