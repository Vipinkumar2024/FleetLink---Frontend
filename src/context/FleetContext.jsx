import React, { createContext, useState } from "react";
import axios from "axios";

export const FleetContext = createContext();

export const FleetProvider = ({ children }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const API_BASE = "https://fleetlink-logistics-vehicle-booking-aq0q.onrender.com/api";

  const clearMessage = () => setMessage("");

  // Fetch available vehicles
  const searchVehicles = async (query) => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/vehicles/available`, { params: query });
      return res.data; // array of available vehicles
    } catch (err) {
      setMessage(err.response?.data?.message || "Error fetching vehicles");
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Add vehicle
  const addVehicle = async (vehicleData) => {
    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE}/vehicles`, vehicleData);
      setVehicles([...vehicles, res.data.vehicle]);
      setMessage(res.data.message || "Vehicle added successfully");
      return res.data.vehicle;
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding vehicle");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Book vehicle
  const bookVehicle = async (bookingData) => {
    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE}/bookings`, bookingData);
      return res.data.booking; // returns booking object
    } catch (err) {
      setMessage(err.response?.data?.message || "Error booking vehicle");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Get all bookings
  const getAllBookings = async () => {
    try {
      const res = await axios.get(`${API_BASE}/bookings`);
      return res.data;
    } catch (err) {
      setMessage(err.response?.data?.message || "Error fetching bookings");
      return [];
    }
  };

  // Delete booking
  const deleteBooking = async (id) => {
    try {
      const res = await axios.delete(`${API_BASE}/bookings/${id}`);
      return res.data.success || false;
    } catch (err) {
      console.error("Delete booking error:", err.response?.data?.message);
      return false;
    }
  };

  return (
    <FleetContext.Provider
      value={{
        vehicles,
        addVehicle,
        searchVehicles,
        bookVehicle,
        loading,
        message,
        setMessage,
        clearMessage,
        getAllBookings,
        deleteBooking,
      }}
    >
      {children}
    </FleetContext.Provider>
  );
};
