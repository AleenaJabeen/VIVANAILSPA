import React, { useState } from "react";
import { specialistImg1, addIcon, searchIcon, specialistImg2 } from "../assets";
import SpecialistWrapper from "../components/specialists/SpecialistWrapper";
import SpecialistDialogBox from "../components/specialists/SpecialistDialogBox";

function Specialists() {
  const [searchTerm, setSearchTerm] = useState("");
  const [specialists, setSpecialists] = useState([
    {
      id: 1,
      name: "Kathryn Murphy",
      image: specialistImg1,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Kathryn Murphy",
      image: specialistImg2,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 3,
      name: "Kathryn Murphy",
      image: specialistImg2,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 4,
      name: "Kathryn Murphy",
      image: specialistImg2,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 5,
      name: "Kathryn Murphy",
      image: specialistImg2,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 6,
      name: "Kathryn Murphy",
      image: specialistImg1,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 7,
      name: "Kathryn Murphy",
      image: specialistImg1,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 8,
      name: "Kathryn Murphy",
      image: specialistImg1,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
    {
      id: 9,
      name: "Kathryn Murphy",
      image: specialistImg1,
      specialization: "Nail Art",
      age: 23,
      contact: "+994 51 123 4567",
      rating: 4.8,
    },
   
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedSpecialist, setSelectedSpecialist] = useState(null);

  // Filter logic
  const filteredSpecialists = specialists.filter((specialist) =>
    specialist.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add or Edit Save Handler
  const handleSave = (newSpecialist) => {
    if (selectedSpecialist) {
      // Editing existing specialist
      setSpecialists((prev) =>
        prev.map((s) =>
          s.id === selectedSpecialist.id ? { ...s, ...newSpecialist } : s
        )
      );
    } else {
      // Adding new specialist
      setSpecialists((prev) => [
        ...prev,
        { ...newSpecialist, id: prev.length + 1, rating: 0 }, // default rating
      ]);
    }
    setOpenDialog(false);
    setSelectedSpecialist(null);
  };

  return (
    <div className="py-3 px-6">
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-2xl text-[#000000] font-[Poppins] text-nowrap">
          Specialists ({filteredSpecialists.length})
        </h2>
        <div className="flex gap-4 items-center">
          {/* Search Bar */}
          <div className="flex items-center px-2 gap-2 border-b border-[#E7E7E7] py-2">
            <img
              src={searchIcon}
              alt="Search Icon"
              className="p-2 text-[#B5B7C0] font-[Poppins] text-xs font-normal"
            />
            <input
              type="text"
              placeholder="Search by name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="font-[Poppins] focus:outline-none font-normal text-xs text-[#B5B7C0]"
            />
          </div>

          {/* Add New Employee Button */}
          <button
            onClick={() => {
              setSelectedSpecialist(null); // reset for adding
              setOpenDialog(true);
            }}
            className="text-nowrap cursor-pointer flex gap-2 items-center rounded-md text-[#FFFFFF] font-[DM_Sans] text-[21px] font-normal bg-[#B6163A] p-2"
          >
            Add New Employee <img src={addIcon} alt="Add Icon" />
          </button>
        </div>
      </div>

      {/* Specialists Grid */}
      <SpecialistWrapper specialists={filteredSpecialists} />

      {/* Add/Edit Specialist Dialog */}
      {openDialog && (
        <SpecialistDialogBox
          open={openDialog}
          specialist={selectedSpecialist}
          onClose={() => setOpenDialog(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default Specialists;
