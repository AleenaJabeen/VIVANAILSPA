import React from "react";
import { moreBtn } from "../../assets";

function AppointmentCard({ appointment, onOpen }) {
  return (
    <div
      onClick={() => onOpen(appointment)}
      className={`cursor-pointer p-4 relative shadow-[#B6163A45] shadow-xs w-full rounded-[7px] border-l-[9px] ${
        appointment.status === "Done"
          ? "border-[#B6163A]"
          : appointment.status === "Cancelled"
          ? "border-[#EA0000]"
          : "border-[#B6163A91]"
      }`}
    >
      <div className="flex flex-col">
        <div className="font-Inter">
          <h3 className="font-semibold text-sm text-[#505050] mb-2">
            {appointment.customerInfo.name}
          </h3>
          <h4 className="text-[#404040] text-xs font-normal pb-1">
            {appointment.appointmentInfo.service}
          </h4>
          <p className="text-[10px] text-[#92959E] font-normal mb-2">
            {appointment.appointmentInfo.time}
          </p>
          <p className="text-[10px] text-[#92959E] font-semibold">
            Branch {appointment.appointmentInfo.branchNo}
            <span className="font-normal">
              : {appointment.appointmentInfo.branchLocation}
            </span>
          </p>
        </div>
      </div>
      <div className="absolute top-4 right-2">
        <img src={moreBtn} alt="More Info" />
      </div>
      <div className="absolute bottom-2 right-2 w-[30px] h-[30px] rounded-full">
        <img
          src={appointment.customerInfo.profile}
          alt="Appointment"
          className="w-full h-full rounded-full"
        />
      </div>
    </div>
  );
}

export default AppointmentCard;
