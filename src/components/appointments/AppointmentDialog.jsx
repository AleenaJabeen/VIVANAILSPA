import React from "react";
import { closeBtn, rewardIcon } from "../../assets";

function AppointmentDialog({ open, appointment, onClose }) {
  if (!open) return null;
  return (
    <div className="font-[Inter] fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F70] bg-opacity-80">
      <div className="bg-white max-w-[848px] lg:w-[50vw] md:[75vw] w-[85vw] h-[70vh] rounded-[10px] p-[35px] shadow-xl relative flex flex-col overflow-y-scroll no-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-4 cursor-pointer"
        >
          <img src={closeBtn} alt="Close Dialog" />
        </button>
        <div className="flex flex-col gap-6 mb-6 mt-2">
          <h2 className="font-[Inter] font-semibold text-xl text-[#505050]">
            Appointment Information
          </h2>
          <div className="flex items-center gap-[4rem]">
            <div className="font-[Inter] flex flex-col gap-2">
              <h3 className="flex gap-2 items-center text-[#505050] font-semibold text-base">
                Service:{" "}
                <span className="text-sm font-normal">
                  {appointment?.appointmentInfo.service || "N/A"}
                </span>
              </h3>
              <h3 className=" flex gap-2 items-center text-[#505050] font-semibold text-base">
                Specialist:{" "}
                <span className="text-sm font-normal">
                  {appointment?.appointmentInfo.specialist || "N/A"}
                </span>
              </h3>
              <h3 className="flex gap-2 items-center text-[#505050] font-semibold text-base">
                Date:{" "}
                <span className="text-sm font-normal">
                  {appointment?.appointmentInfo.Date || "N/A"}
                </span>
              </h3>
            </div>
            <div className="font-[Inter] flex flex-col gap-2">
              <h3 className="flex gap-2 items-center text-[#505050] font-semibold text-base">
                Branch:{" "}
                <span className="text-sm font-normal">
                  {appointment?.appointmentInfo.branchNo || "N/A"}{" "}
                  {appointment?.appointmentInfo.branchLocation || "N/A"}
                </span>
              </h3>
              <h3 className="flex gap-2 items-center text-[#505050] font-semibold text-base">
                Time:{" "}
                <span className="text-sm font-normal">
                  {appointment?.appointmentInfo.time || "N/A"}
                </span>
              </h3>
            </div>
          </div>
        </div>

        {/* Vertically Centered Content Box */}
        <div className="flex flex-1 flex-col items-start justify-center gap-6 mt-8">
          <h2 className="text-xl text-left flex font-semibold text-[#505050] mb-8">
            Customer Information
          </h2>
          <div className="flex items-center justify-between gap-6 border-l-[20px] border-[#B6163A] p-4 py-6 rounded-[7px] w-full">
            {/* Left Text Section */}
            <div className="w-[80%] flex flex-col justify-center w-3/4 gap-4 text-sm font-medium text-[#505050]">
              <div className="font-[Inter] flex items-center justify-between">
                <div className="flex flex-col gap-2">
                  <h4 className="text-base font-semibold flex gap-2">
                    {appointment?.customerInfo.name || "N/A"}
                  </h4>
                  <h4 className="text-sm font-semibold flex gap-2">
                    ID:
                    <span className=" font-normal">
                      {appointment?.appointmentInfo.appointmentID || "N/A"}
                    </span>
                  </h4>
                </div>
                <img
                  src={appointment?.customerInfo.profile}
                  alt="Customer Profile"
                  className="w-[64px] h-[60px] rounded-[3px]"
                />
              </div>

              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-2">
                  <h4 className="text-sm font-semibold flex gap-2">
                    Birth Date:
                    <span className=" font-normal">
                      {appointment?.customerInfo.BirthDate || "N/A"}
                    </span>
                  </h4>
                  <h4 className="text-sm font-semibold flex gap-2">
                    Telefon:
                    <span className=" font-normal">
                      {appointment?.customerInfo.Telefon || "N/A"}
                    </span>
                  </h4>
                  <h4 className="text-sm font-semibold flex gap-2">
                    Start Date:
                    <span className=" font-normal">
                      {appointment?.customerInfo.StartDate || "N/A"}
                    </span>
                  </h4>
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-sm font-semibold flex gap-2">
                    Vəsiqə nömrəsi:
                    <span className=" font-normal">
                      {appointment?.customerInfo.VəsiqəNömrəsi || "N/A"}
                    </span>
                  </h4>
                  <h4 className="text-sm font-semibold flex gap-2">
                    FIN:
                    <span className=" font-normal">
                      {appointment?.customerInfo.FIN || "N/A"}
                    </span>
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentDialog;
