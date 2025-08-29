import { useState, useRef, useEffect } from "react";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import customParseFormat from "dayjs/plugin/customParseFormat";
import {showMore,dropdown} from '../../assets'
import { ChevronDown, ChevronUp } from "lucide-react";
import AppointmentCard from "./AppointmentCard";

dayjs.extend(isoWeek);
dayjs.extend(customParseFormat);

export default function WeeklyCalendar({ appointments }) {
  const today = dayjs();
  const [selectedDate, setSelectedDate] = useState(today);
  const [showPicker, setShowPicker] = useState(false);
  const [showAll, setShowAll] = useState(false); // For expanding/collapsing extra appointments

  // Get the week containing the selected date (Mon-Sun)
  const startOfWeek = selectedDate.startOf("week").add(1, "day");
  const weekDates = Array.from({ length: 7 }, (_, i) => startOfWeek.add(i, "day"));

  // Refs for auto-scrolling
  const weekContainerRef = useRef(null);
  const dayRefs = useRef({});

  // Scroll to selected day whenever it changes
  useEffect(() => {
    const node = dayRefs.current[selectedDate.format("YYYY-MM-DD")];
    if (node && weekContainerRef.current) {
      node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
    setShowAll(false); // Reset when selecting a new date
  }, [selectedDate]);

  const handleDatePickerChange = (event) => {
    const newDate = dayjs(event.target.value);
    if (newDate.isValid()) {
      setSelectedDate(newDate);
      setShowPicker(false);
    }
  };

  // Filter appointments by selected date
  const filteredAppointments = appointments.filter((appt) => {
    const apptDate = dayjs(appt.appointmentInfo.Date, "DD.MM.YYYY", true).startOf("day");
    const selDate = selectedDate.startOf("day");
    return apptDate.isValid() && apptDate.isSame(selDate, "day");
  });

  // Decide how many to show initially
  const displayedAppointments = showAll
    ? filteredAppointments
    : filteredAppointments.slice(0, 7);

  return (
    <div className="flex flex-col w-full font-[Inter] relative p-2">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 relative">
        <h2 className="font-[Poppins] text-2xl font-extrabold">
          {selectedDate.isSame(today, "day")
            ? `TODAY, ${selectedDate.format("D MMM YYYY").toUpperCase()}`
            : selectedDate.format("D MMM YYYY").toUpperCase()}
        </h2>
        <button onClick={() => setShowPicker((prev) => !prev)} className="ml-2">
         <img src={dropdown} alt="Dropdown Icon" />
        </button>

        {/* Popover Date Picker */}
        {showPicker && (
          <div className="absolute top-10 left-0 bg-white shadow-md rounded-lg p-2 z-10">
            <input
              type="date"
              value={selectedDate.format("YYYY-MM-DD")}
              onChange={handleDatePickerChange}
              className="border p-1 rounded"
              autoFocus
              onBlur={() => setTimeout(() => setShowPicker(false), 150)}
            />
          </div>
        )}
      </div>

      {/* Scrollable Week */}
      <div
        ref={weekContainerRef}
        className="flex overflow-x-auto space-x-3 w-full max-w-md pb-2 no-scrollbar scrollbar-hide"
      >
        {weekDates.map((date) => {
          const isSelected = date.isSame(selectedDate, "day");
          const isToday = date.isSame(today, "day");
          const isPast = date.isBefore(today, "day") && !isToday;

          return (
        <button
  key={date.format("YYYY-MM-DD")}
  ref={(el) => (dayRefs.current[date.format("YYYY-MM-DD")] = el)}
  onClick={() => setSelectedDate(date)}
  className={`relative flex font-[Montserrat] flex-col items-center justify-center gap-2 
    min-w-[46px] min-h-[73px] py-2 rounded-[9px] transition-colors
    ${
      isSelected
        ? "bg-[#B6163A] text-white border-[#B6163A] font-bold border"
        : isToday
        ? "border-[#B6163A] text-black font-bold border"
        : isPast
        ? "text-[#000000] font-bold"
        : "border border-gray-300 border-opacity-[0.1] text-[#000000]"
    }`}
>
  {/* Gradient border layer only when isPast */}
  {isPast && (
    <span
      className="absolute inset-0 rounded-[9px] p-[1.67px]"
      style={{
        background: "conic-gradient(#B6163A 0 75%, #d1d5db 75% 100%)",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "destination-out",
        maskComposite: "exclude",
      }}
    />
  )}

  {/* Content */}
  <span className="relative z-10 text-[10px] font-bold">
    {date.format("ddd").toUpperCase()}
  </span>
  <span className="relative z-10 text-sm font-bold">
    {date.format("D")}
  </span>
</button>


          );
        })}
      </div>

      {/* Appointment Cards */}
      <div className="mt-4 space-y-3">
        {filteredAppointments.length > 0 ? (
          <>
            {displayedAppointments.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}

            {/* Show More / Show Less */}
            {filteredAppointments.length > 8 && (
              <button
                onClick={() => setShowAll((prev) => !prev)}
                className="flex items-center justify-center w-full py-4 text-[#B6163A] font-bold"
              >
                {showAll ? (
                  <>
                    <div className="flex flex-col ">
                    <img src={showMore} alt="Show More" className="mb-[-5px] rotate-[180deg]" />
                    <img src={showMore} alt="Show More" className="mt-[-5px] rotate-[180deg]" />
                  </div>
                  </>
                ) : (
                  <>
                  <div className="flex flex-col ">
                    <img src={showMore} alt="Show More" className="mb-[-5px]" />
                    <img src={showMore} alt="Show More" className="mt-[-5px]" />
                  </div>
                    
                    
                  </>
                )}
              </button>
            )}
          </>
        ) : (
          <p className="text-center text-gray-500 mt-4">No appointments for this day.</p>
        )}
      </div>
    </div>
  );
}
