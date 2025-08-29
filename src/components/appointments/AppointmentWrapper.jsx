import React, { useState, useEffect } from "react";
import AppointmentCard from "../dashboard/AppointmentCard";
import { rightArrow, searchIcon } from "../../assets";
import AppointmentDialog from "./AppointmentDialog";

export default function AppointmentWrapper({ appointments }) {
  const [statusFilter, setStatusFilter] = useState("Done");
  const [currentDate, setCurrentDate] = useState("27.08.2025");
  const [search, setSearch] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [filteredAppointments, setFilteredAppointments] = useState([]);

  useEffect(() => {
    // Filter appointments whenever any filter changes
    const filtered = appointments.filter((a) => {
      const matchesStatus = statusFilter
        ? a.status.trim().toLowerCase() === statusFilter.toLowerCase()
        : true;

      const matchesDate = a.appointmentInfo.Date === currentDate;

      const matchesSearch = a.customerInfo.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesStatus && matchesDate && matchesSearch;
    });
    
    setFilteredAppointments(filtered);
  }, [appointments, statusFilter, currentDate, search]);

  const handleOpenDialog = (appointment) => {
    setSelectedAppointment(appointment);
    setOpenDialog(true);
  };

  // Convert DD.MM.YYYY → Date object
  const parseDate = (dateStr) => {
    const [day, month, year] = dateStr.split(".");
    return new Date(`${year}-${month}-${day}`);
  };

  // Format Date object → DD.MM.YYYY
  const formatDate = (date) =>
    `${String(date.getDate()).padStart(2, "0")}.${String(
      date.getMonth() + 1
    ).padStart(2, "0")}.${date.getFullYear()}`;

  const nextDate = () => {
    const date = parseDate(currentDate);
    date.setDate(date.getDate() + 1);
    setCurrentDate(formatDate(date));
  };

  const prevDate = () => {
    const date = parseDate(currentDate);
    date.setDate(date.getDate() - 1);
    setCurrentDate(formatDate(date));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold font-[Poppins] text-[#000000] mb-4">
        Appointments
      </h1>

      {/* Top controls */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        {/* Date Navigation + Status Filter */}
        <div className="flex items-center gap-6">
          {/* Date Navigation */}
          <div className="flex items-center gap-2">
            <button type="button" onClick={prevDate} className="px-3 py-2">
              <img src={rightArrow} alt="Previous" className="rotate-[180deg]" />
            </button>
            <span className="font-semibold font-[Inter] text-[#92959E] text-lg">
              {currentDate}
            </span>
            <button type="button" onClick={nextDate} className="px-3 py-2">
              <img src={rightArrow} alt="Next" />
            </button>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-6 font-[Inter] font-semibold text-sm text-[#505050]">
            <div
              onClick={() => setStatusFilter("Done")}
              className={`flex items-center gap-4 cursor-pointer ${
                statusFilter === "Done" ? "opacity-100" : "opacity-50"
              }`}
            >
              <div className="bg-[#B6163A] w-[10px] h-[10px] rounded-full"></div>
              Done
            </div>
            <div
              onClick={() => setStatusFilter("Cancelled")}
              className={`flex items-center gap-4 cursor-pointer ${
                statusFilter === "Cancelled" ? "opacity-100" : "opacity-50"
              }`}
            >
              <div className="bg-[#EA0000] w-[10px] h-[10px] rounded-full"></div>
              Cancelled
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 border-b border-[#E7E7E7] px-2">
          <img src={searchIcon} alt="Search" />
          <input
            type="text"
            placeholder="Axtar"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 text-[#B5B7C0] text-xs font-normal py-2 w-56 focus:outline-none"
          />
        </div>
      </div>

      {/* Appointment Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onOpen={handleOpenDialog}
            />
          ))
        ) : (
          <p className="text-gray-500">No appointments found</p>
        )}
      </div>

      {/* Appointment Dialog */}
      {openDialog && (
        <AppointmentDialog
          open={openDialog}
          appointment={selectedAppointment}
          onClose={() => setOpenDialog(false)}
        />
      )}
    </div>
  );
}