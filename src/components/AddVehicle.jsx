import React, { useState, useContext, useEffect } from "react";
import { FleetContext } from "../context/FleetContext.jsx";
import { toast } from "react-toastify";

const AddVehicle = () => {
  const { addVehicle, loading, message, clearMessage } = useContext(FleetContext);
  const [formData, setFormData] = useState({ name: "", capacityKg: "", tyres: "" });

  
  useEffect(() => {
    if (message) {
      toast.success(message);
      clearMessage();
    }
  }, [message, clearMessage]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    addVehicle({
      ...formData,
      capacityKg: Number(formData.capacityKg),
      tyres: Number(formData.tyres),
    });
  };

  return (
    <div className="container mt-4">
      <h2>Add Vehicle</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Vehicle Name"
          className="form-control mb-2"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="capacityKg"
          placeholder="Capacity (KG)"
          className="form-control mb-2"
          value={formData.capacityKg}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="tyres"
          placeholder="Tyres"
          className="form-control mb-2"
          value={formData.tyres}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Adding..." : "Add Vehicle"}
        </button>
      </form>
    </div>
  );
};

export default AddVehicle;
