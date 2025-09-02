import React, { useState } from "react";
import ServiceCard from "./ServiceCard";
import ServiceForm from "./ServiceForm";
import { addIcon, serviceImage } from "../../assets"; // Update your path

export default function ServicesPage() {
  const [services, setServices] = useState([
    {
      id: 1,
      service: "Nail Enhancement",
      serviceFor: "For Men & Women",
      branchNo: "Nail Salon Branch 1",
      branchLocation: "159 Battersea Park Road",
      advancePayment: "20%",
      coverImage: serviceImage,
      servicesDetails: [
        {
          serviceName: "Full-Set",
          description: "Basic Acrylic Nails",
          time: "40 Min",
          serviceCharges: "$35",
          serviceRating: "4.5",
        },
        {
          serviceName: "French Tips",
          description: "Stylish French Nail Art",
          time: "30 Min",
          serviceCharges: "$40",
          serviceRating: "4.7",
        },
      ],
    },
    {
      id: 2,
      service: "Pedicure & Manicure",
      serviceFor: "For Women",
      branchNo: "Nail Salon Branch 2",
      branchLocation: "45 King Street, London",
      advancePayment: "15%",
      coverImage: serviceImage,
      servicesDetails: [
        {
          serviceName: "Spa Pedicure",
          description: "Relaxing foot treatment",
          time: "45 Min",
          serviceCharges: "$50",
          serviceRating: "4.8",
        },
      ],
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const handleSaveService = (savedService) => {
    if (editingService) {
      // Update existing service
      setServices((prev) =>
        prev.map((srv) => (srv.id === savedService.id ? savedService : srv))
      );
    } else {
      // Add new service
      setServices((prev) => [...prev, savedService]);
    }
    setEditingService(null);
    setShowForm(false);
  };

  // 🔥 Main conditional rendering
  if (showForm) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <ServiceForm
          initialData={editingService} // prefill if editing
          onSave={handleSaveService}
          onClose={() => {
            setEditingService(null);
            setShowForm(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="absolute mb-8 top-25 lg:top-4 right-6">
        <button
          onClick={() => {
            setEditingService(null);
            setShowForm(true);
          }}
          className="flex items-center text-xl font-[DM_Sans] gap-2 bg-[#B6163A] text-white px-4 py-2 rounded-lg"
        >
          Add New Service <img src={addIcon} alt="Add" />
        </button>
      </div>

      {/* Loop Through All Main Services */}
      {services.map((mainService, index) => (
        <div key={mainService.id} className="mb-12">
          {/* Heading for Each Main Service */}
          <h2 className="text-[#000000] font-[Poppins] text-2xl font-semibold mb-12">
            {`Services of Branch ${index + 1}: (${
              mainService.branchLocation || "Location is optional"
            })`}
          </h2>

          {/* Service Details Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {mainService.servicesDetails.map((detail, idx) => (
              <ServiceCard
                key={idx}
                serviceDetail={detail}
                service={mainService}
                onEdit={() => {
                  setEditingService(mainService);
                  setShowForm(true);
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
