import React, { useState, useEffect } from "react";
import { closeBtn, imageUpload } from "../../assets";

function SpecialistDialogBox({ open, specialist, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    age: "",
    contact: "",
    image: "",
    rating: 4.8,
  });

  const [errors, setErrors] = useState({});

  // If editing, pre-fill with existing data
  useEffect(() => {
    if (specialist) {
      setFormData({
        name: specialist.name || "",
        specialization: specialist.specialization || "",
        age: specialist.age || "",
        contact: specialist.contact || "",
        image: specialist.image || "",
        rating: specialist.rating || 4.8,
      });
    }
  }, [specialist]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // clear error while typing
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
        setErrors((prev) => ({ ...prev, image: "" }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.specialization.trim())
      newErrors.specialization = "Specialization is required";
    if (!formData.age) newErrors.age = "Age is required";
    if (!formData.contact.trim()) newErrors.contact = "Contact is required";
    if (!formData.image) newErrors.image = "Please upload an image";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSave(formData);
    }
  };

  return (
    <div className="font-[Inter] fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F70] bg-opacity-80">
      <div className="bg-white max-w-[848px] xl:w-[60vw] md:w-[75vw] w-[85vw] h-[70vh] rounded-[10px] p-[35px] shadow-xl relative flex flex-col overflow-y-scroll no-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-4 cursor-pointer"
        >
          <img src={closeBtn} alt="Close Dialog" />
        </button>

        {/* Content */}
        <div className="flex flex-col items-start justify-center px-4 gap-6 mt-8">
          <h2 className="text-xl font-[Inter] text-left flex font-semibold text-[#505050] mb-8">
            {specialist ? "Edit Specialist" : "Add New Specialist"}
          </h2>

          <div className="w-full flex items-center justify-between gap-6 border-l-[20px] border-[#B6163A] p-4 py-6 rounded-[7px] w-full">
            {/* Left Form Section */}
            <div className="flex flex-col justify-center w-3/4 text-sm font-medium text-[#505050] gap-2">
              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-[30%]">Name:</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="p-2 text-sm flex-1 focus:outline-none"
                  />
                </div>
                {errors.name && (
                  <span className="text-red-500 text-xs ml-[30%]">{errors.name}</span>
                )}
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-[30%]">Specialization:</span>
                  <input
                    type="text"
                    placeholder="Specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className="p-2 text-sm flex-1 focus:outline-none"
                  />
                </div>
                {errors.specialization && (
                  <span className="text-red-500 text-xs ml-[30%]">
                    {errors.specialization}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-[30%]">Age:</span>
                  <input
                    type="number"
                    placeholder="Age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="p-2 text-sm flex-1 focus:outline-none"
                  />
                </div>
                {errors.age && (
                  <span className="text-red-500 text-xs ml-[30%]">{errors.age}</span>
                )}
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-[30%]">Contact:</span>
                  <input
                    type="text"
                    name="contact"
                    placeholder="Contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className="p-2 text-sm flex-1 focus:outline-none"
                  />
                </div>
                {errors.contact && (
                  <span className="text-red-500 text-xs ml-[30%]">{errors.contact}</span>
                )}
              </label>
            </div>

            {/* Right Image Upload + Preview */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative w-[186px] h-[175px] rounded-[3px] bg-[#E8E8E8] flex justify-center items-center overflow-hidden">
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt="Specialist Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <label className="p-2 cursor-pointer flex flex-col items-center justify-center">
                    <img src={imageUpload} alt="Upload" className="w-8 h-8 opacity-70" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
              {errors.image && (
                <span className="text-red-500 text-xs">{errors.image}</span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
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

export default SpecialistDialogBox;
