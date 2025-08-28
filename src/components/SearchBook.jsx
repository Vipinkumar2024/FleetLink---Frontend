import React, { useState, useContext, useEffect } from "react";
import { FleetContext } from "../context/FleetContext.jsx";
import VehicleCard from "./VehicleCard";
import { toast } from "react-toastify";

const SearchBook = () => {
  const { searchVehicles, bookVehicle, message, clearMessage } = useContext(FleetContext);

  const [formData, setFormData] = useState({
    capacityRequired: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
  });
  const [results, setResults] = useState([]);

  // Hardcoded customer ID
  const customerId = "64ff1234567890abcdef1234";

  // Show toast once for search/book messages
  useEffect(() => {
    if (message) {
      toast.success(message);
      clearMessage();
    }
  }, [message, clearMessage]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!formData.startTime) return toast.error("Select start time");

    const data = await searchVehicles({
      ...formData,
      capacityRequired: Number(formData.capacityRequired),
      startTime: new Date(formData.startTime).toISOString(),
    });

    setResults(data || []);
  };

  const handleBook = async (vehicleId) => {
    if (!formData.startTime) return toast.error("Select start time");

    const start = new Date(formData.startTime);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000); // 4 hours default

    const booking = await bookVehicle({
      vehicleId,
      fromPincode: formData.fromPincode,
      toPincode: formData.toPincode,
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      customerId,
    });

    if (booking) {
      setResults(results.filter((v) => v._id !== vehicleId));
      toast.success("Booking successful!");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Search & Book Vehicles</h2>
      <form onSubmit={handleSearch}>
        <input
          type="number"
          name="capacityRequired"
          placeholder="Capacity Required (Kg)"
          className="form-control mb-2"
          value={formData.capacityRequired}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="fromPincode"
          placeholder="From Pincode"
          className="form-control mb-2"
          value={formData.fromPincode}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="toPincode"
          placeholder="To Pincode"
          className="form-control mb-2"
          value={formData.toPincode}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="startTime"
          className="form-control mb-2"
          value={formData.startTime}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary" type="submit">
          Search Availability
        </button>
      </form>

      <div className="mt-3">
        {results.length > 0 ? (
          results.map((v) => (
            <VehicleCard key={v._id} vehicle={v} onBook={handleBook} />
          ))
        ) : (
          <p>No vehicles available.</p>
        )}
      </div>
    </div>
  );
};

export default SearchBook;
