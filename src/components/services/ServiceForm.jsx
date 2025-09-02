import React, { useState } from "react";
import { addIcon, editIcon,serviceImage } from "../../assets";

export default function ServiceForm({ onSave, onClose }) {
  const [formData, setFormData] = useState({
    service: "Nail Enhancement",
    serviceFor: "For Men and Women",
    branchNo: "Nail Salon Branch 1",
    branchLocation: "",
    advancePayment: "20%",
    coverImage: serviceImage,
    servicesDetails: [
      {
        serviceName: "",
        description: "",
        time: "40 Min",
        serviceCharges: "$35",
      },
    ],
  });

  // Top-level changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle service details
  const handleDetailChange = (index, e) => {
    const { name, value } = e.target;
    const updatedDetails = [...formData.servicesDetails];
    updatedDetails[index][name] = value;
    setFormData((prev) => ({ ...prev, servicesDetails: updatedDetails }));
  };

  // Add new service detail row
  const addServiceDetail = () => {
    setFormData((prev) => ({
      ...prev,
      servicesDetails: [
        ...prev.servicesDetails,
        {
          serviceName: "",
          description: "",
          time: "40 Min",
          serviceCharges: "$35",
        },
      ],
    }));
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const newService = { ...formData, id: Date.now() };
    onSave(newService);
  };

  return (
    <div className="w-full px-2">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold font-[Poppins] text-[#000000]">
            Add New Service
          </h2>
          <button
            type="submit"
            className="bg-[#B6163A] text-2xl font-[DM_Sans] text-[#FFFFFF] px-8 py-2 rounded-lg"
          >
            Save
          </button>
        </div>

        {/* Service Info + Image Upload */}
        <div className="flex grid grid-cols-1 xl:grid-cols-2  items-center gap-12">
          <div className=" space-y-4 font-[Poppins]">
            <div>
              <label className="block text-xl font-medium text-[#000000B2] mb-2">
                Service Name :
              </label>
              <div className="border p-2 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                <input
                  type="text"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="px-3 text-xl focus:outline-none text-[#000000] font-normal"
                  placeholder="Nail Enhancement"
                />
              </div>
            </div>

            <div>
              <label className="block text-xl font-medium text-[#000000B2] mb-2">
                Service is for :
              </label>
              <div className="border p-2 pe-4 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                <select
                  name="serviceFor"
                  value={formData.serviceFor}
                  onChange={handleChange}
                  className="px-3 text-xl focus:outline-none text-[#000000] font-normal w-full"
                >
                  <option>For Men and Women</option>
                  <option>For Women</option>
                  <option>For Men</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xl font-medium text-[#000000B2] mb-2">
                Branch No :
              </label>
              <div className="border p-2 pe-4 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                <select
                  name="branchNo"
                  value={formData.branchNo}
                  onChange={handleChange}
                  className="px-3 text-xl focus:outline-none text-[#000000] font-normal w-full"
                >
                  <option>Nail Salon Branch 1</option>
                  <option>Nail Salon Branch 2</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xl font-medium text-[#000000B2] mb-2 ">
                Advance Payment :
              </label>
              <div className="border p-2 pe-4 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                <select
                  name="advancePayment"
                  value={formData.advancePayment}
                  onChange={handleChange}
                  c
                  className="px-3 text-xl focus:outline-none text-[#000000] font-normal w-full "
                >
                  <option>10%</option>
                  <option>15%</option>
                  <option>20%</option>
                  <option>25%</option>
                </select>
              </div>
            </div>
          </div>

          {/* Cover Image */}
     <div className=" relative flex flex-col h-[269px] items-center border-[#A8A8A899] border rounded-[33px] p-4">
  {formData.coverImage ? (
    <img
      src={formData.coverImage}
      alt="cover"
      className="w-full h-full object-cover rounded-lg"
    />
  ) : (
    <div className="w-full flex items-center justify-center rounded-lg">
      <span className="text-[#000000B2] py-6 cursor-pointer"  onClick={() => document.getElementById("coverImageInput").click()}>Upload an image
        <input
    id="coverImageInput"
    type="file"
    accept="image/*"
    onChange={(e) =>
      setFormData((prev) => ({
        ...prev,
        coverImage: URL.createObjectURL(e.target.files[0]),
      }))
    }
    className="hidden"
  />
      </span>
    </div>
  )}

  {/* Always keep the file input hidden */}
  <input
    id="coverImageInput"
    type="file"
    accept="image/*"
    onChange={(e) =>
      setFormData((prev) => ({
        ...prev,
        coverImage: URL.createObjectURL(e.target.files[0]),
      }))
    }
    className="hidden"
  />

  {/* Edit Icon (always visible) */}
  <img
    src={editIcon}
    className="absolute right-6 bottom-6 z-50 cursor-pointer"
    alt="Upload"
    onClick={() => document.getElementById("coverImageInput").click()}
  />
</div>

        </div>

        {/* Service Details Section */}
        <div className="mt-12">
          <div className="flex justify-between items-center flex-wrap mb-8 font-[Poppins]">
            <div>
              <h3 className="font-semibold text-2xl text-[#000000]">Add Service Details</h3>
              <p className="text-xl text-[#000000B2] font-medium">
                What’s included in this service
              </p>
            </div>
            <button
              type="button"
              onClick={addServiceDetail}
              className="bg-[#B6163A] font-[DM_sans] text-xl flex items-center gap-2 text-white px-4 py-2 rounded-lg"
            >
              Add New Service <img src={addIcon} alt="Add Icon" />
            </button>
          </div>

          {formData.servicesDetails.map((detail, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"
            >
              <div>
                <label className="block text-xl font-medium text-[#000000B2] mb-2">
                  Service Name:
                </label>
                <div className="border p-2 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                  <input
                    type="text"
                    name="serviceName"
                    value={detail.serviceName}
                    onChange={(e) => handleDetailChange(index, e)}
                    className="px-3 text-xl focus:outline-none text-[#000000] font-normal w-full "
                  />
                </div>
              </div>

              <div>
                <label className="block text-[18px] font-medium text-[#000000B2] mb-2">
                  How much time this service will take approx:
                </label>
                <div className="border p-2 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                  <select
                    name="time"
                    value={detail.time}
                    onChange={(e) => handleDetailChange(index, e)}
                    className="px-3 text-xl focus:outline-none text-[#000000] font-normal w-full "
                  >
                    <option>30 Min</option>
                    <option>40 Min</option>
                    <option>45 Min</option>
                    <option>60 Min</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xl font-medium text-[#000000B2] mb-2">
                  Description:
                </label>
                <div className="border p-2 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                  <input
                    type="text"
                    name="description"
                    value={detail.description}
                    onChange={(e) => handleDetailChange(index, e)}
                    className="px-3 text-xl focus:outline-none text-[#000000] font-normal w-full "
                    placeholder="If any"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xl font-medium text-[#000000B2] mb-2">
                  Charges of this service:
                </label>
                <div className="border p-2 text-xl focus:outline-none text-[#000000] font-normal rounded-full border-[#A8A8A899] w-full">
                  <select
                    name="serviceCharges"
                    value={detail.serviceCharges}
                    onChange={(e) => handleDetailChange(index, e)}
                    className="px-3 text-xl focus:outline-none text-[#000000] font-normal w-full "
                  >
                    <option>$25</option>
                    <option>$30</option>
                    <option>$35</option>
                    <option>$40</option>
                    <option>$50</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
}
