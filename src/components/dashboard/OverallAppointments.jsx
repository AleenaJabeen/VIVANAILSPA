import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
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

const OverallAppointments = () => {
  const [activeTab, setActiveTab] = useState("Weekly");

  return (
    <div className="py-4">
            <h2 className="font-semibold font-[Poppins] text-2xl text-[#000000] py-6">Overall Appointments</h2>

      {/* Tabs */}
      <div className="rounded-xl  border border-[#00000026] py-4">
      <div className="px-16 flex gap-6 ">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm font-normal text-[#000000] font-[Poppins] `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
  stroke="#E5E7EB" // light gray
  strokeDasharray="0" // makes lines solid
  vertical={true} // show vertical lines
  horizontal={true} // show horizontal lines
/>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 14, fill: "#000000",fontWeight:"400",fontFamily:"Poppins" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 14, fill: "#000000",fontFamily:"Poppins" }}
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
              stroke="#F99A43"
              strokeWidth={3}
              dot={false}
              name="New"
            />
            <Line
              type="monotone"
              dataKey="old"
              stroke="#B6163A"
              strokeWidth={3}
              dot={false}
              name="Old"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      </div>
    </div>
  );
};

export default OverallAppointments;