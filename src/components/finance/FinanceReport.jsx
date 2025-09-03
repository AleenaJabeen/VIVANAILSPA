import React, { useState } from "react";
import { searchBtn } from "../../assets";

const financeReports = [
  {
    id: 1,
    name: "John",
    service: "Nail Paint Set",
    branch: "Canada",
    appointment: "Canada",
    totalPayment: 40,
    advancePayment: 20,
    date: "12/02/25",
  },
  {
    id: 2,
    name: "Selena",
    service: "Natural Nail",
    branch: "Australia",
    appointment: "Australia",
    totalPayment: 40,
    advancePayment: 20,
    date: "12/02/25",
  },
];

export default function FinanceReport() {
  const [search, setSearch] = useState("");

  const filteredReports = financeReports.filter(
    (report) =>
      report.name.toLowerCase().includes(search.toLowerCase()) ||
      report.service.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="font-[Poppins] p-6">
      <h1 className="text-2xl text-[#000000] font-semibold mb-6">Finance</h1>
      <div className="border border-[#B6163A] rounded-[10px]">
        <div className="flex justify-between items-center mb-4 p-4 md:px-6 px-4">
          <h2 className="text-lg font-medium text-[#000000] text-nowrap">Finance Report</h2>
          <div className="flex items-center bg-[#B6163A] py-1 rounded-[5px] px-3">
            <img src={searchBtn} alt="Saerch Icon" />
          <input
            type="text"
            placeholder="Ex : type by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 text-[#FFFFFF] text-base py-2 lg:w-64 w-48 focus:outline-none"
          />
          </div>
        </div>
<div className="overflow-x-scroll no-scrollbar">
        <table className="w-full text-nowrap border-collapse text-left mb-12 overflow-x-scroll no-scrollbar">
          <thead className="xl:px-4 px-2">
            <tr className="bg-[#B6163A26] px-4 text-sm text-semibold text-[#000000] overflow-x-scroll no-scrollbar">
              <th className="lg:px-8 py-4 px-2">SL</th>
              <th className="xl:p-4  py-4 px-2">NAME</th>
              <th className="xl:px-3 px-2 py-4">SERVICE</th>
              <th className="xl:p-4 py-4 px-2">BRANCH NO.</th>
              <th className="xl:p-4 px-2 py-4">APPOINTMENT</th>
              <th className="xl:p-4 px-2 py-4">TOTAL PAYMENT</th>
              <th className="xl:p-4 px-2 py-4 ">ADVANCE PAYMENT</th>
              <th className="xl:p-4 px-2 py-4 ">DATE</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map((report, index) => (
              <tr key={report.id} className="text-sm">
                <td className="px-8 py-4 font-sembold">{index + 1}</td>
                <td className="p-4 font-normal">{report.name}</td>
                <td className="p-3 py-4 font-normal">{report.service}</td>
                <td className="p-4 font-normal">{report.branch}</td>
                <td className="p-4 font-normal">{report.appointment}</td>
                <td className="p-4">
                  <span className="bg-[#B6163A26] text-[#B6163A]  px-12 py-2 rounded-[100px]  font-medium">
                    ${report.totalPayment}
                  </span>
                </td>
                <td className="p-4">
                  <span className="bg-[#B6163A26] text-[#B6163A]  px-12 py-2 rounded-[100px]  font-medium">
                    ${report.advancePayment}
                  </span>
                </td>
                <td className="p-2">{report.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
