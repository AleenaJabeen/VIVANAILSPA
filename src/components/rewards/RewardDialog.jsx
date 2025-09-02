import React, { useState, useEffect } from "react";
import { closeBtn, rewardIcon } from "../../assets";

function RewardDialog({ open, reward, onClose, onSave }) {
  const [formData, setFormData] = useState({ rewardName: "", rewardPoints: 0 });

  // Sync with selected reward when dialog opens
  useEffect(() => {
    if (reward) {
      setFormData({
        rewardName: reward.rewardName,
        rewardPoints: reward.rewardPoints,
      });
    }
  }, [reward]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "rewardPoints" ? Number(value) : value,
    });
  };

  const handleSubmit = () => {
    onSave({ ...reward, ...formData });
  };

  return (
    <div className="font-[Inter] fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F70] bg-opacity-80">
      <div className="bg-white max-w-[848px] lg:w-[50vw] md:[70vw] h-[60vh] rounded-[10px] p-[35px] shadow-xl relative flex flex-col overflow-y-scroll no-scrollbar">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-4 cursor-pointer"
        >
          <img src={closeBtn} alt="Close Dialog" />
        </button>

        {/* Title */}
        <div className="flex flex-1 flex-col items-start justify-center gap-6">
          <h2 className="text-xl text-left flex font-semibold text-[#505050] mb-8">
            Edit Reward
          </h2>

          {/* Content Box */}
          <div className="flex items-center justify-between gap-6 border-l-[20px] border-[#B6163A] p-4 py-6 rounded-[7px] w-full">
            
            {/* Left Text Section (Editable) */}
            <div className="flex flex-col justify-center w-3/4 gap-4 text-sm font-medium text-[#505050]">
              <div className="flex items-center justify-center flex-wrap">
                <label className="w-full">
                  Reward Name:
                  <input
                    type="text"
                    name="rewardName"
                    value={formData.rewardName}
                    onChange={handleChange}
                    className="lg:p-1 p-0 focus:outline-none"
                  />
                </label>
              </div>
              <div className="flex items-center justify-between flex-wrap">
                <label className="w-full">
                  Points Need:
                  <input
                    type="number"
                    name="rewardPoints"
                    value={formData.rewardPoints}
                    onChange={handleChange}
                    className="lg:ml-2 ml-0 lg:p-1 p-0 w-1/4 focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="w-[30%] flex justify-center items-center">
              <div className="w-full bg-[#B6163A] lg:h-[100px] md:h-[55px] h-[45px] p-2 relative rounded-sm flex justify-center items-center">
                <img
                  src={rewardIcon}
                  alt="Reward"
                  className="w-full absolute bottom-[-6px] h-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6 my-2">
          <button
            onClick={handleSubmit}
            className="bg-[#B6163A] text-white px-4 py-2 rounded-md"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default RewardDialog;
