import React from "react";

function FeatureCard({ feature }) {
  return (
    <div className="flex gap-4 p-4 min-w-[280px] items-center rounded-xl  border border-[#00000026]">
      <div className="flex justify-center items-center bg-[#B6163A] rounded-lg px-6 h-[78px]">
        <img src={feature.icon} alt={feature.name} />
      </div>
      <div className="flex flex-col">
        <div className="flex gap-4 items-center font-[Lato]">
          <h3 className=" font-bold text-3xl text-[#1E1B39]">{`${
            feature.name.includes("Appointments") ||
            feature.name.includes("Engagement")
              ? feature.number + "%"
              : feature.number
          }`}</h3>
          <h4
            className={`${
              feature.percentage > 0 ? "text-[#6E39CB]" : "text-[#F93131]"
            } text-sm font-normal`}
          >
            {`${
              feature.percentage > 0
                ? "+" + feature.percentage
                : feature.percentage
            }`}
            %
          </h4>
        </div>
        <p className="text-[#89868D] text-sm font-normal font-[Lato]">
          {feature.name.toUpperCase()}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard;
