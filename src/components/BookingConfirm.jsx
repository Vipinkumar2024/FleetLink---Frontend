import React, { useEffect, useState, useContext } from "react";
import { FleetContext } from "../context/FleetContext.jsx";
import { toast } from "react-toastify";

const BookingConfirm = () => {
  const { getAllBookings, deleteBooking } = useContext(FleetContext);
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const data = await getAllBookings();
    setBookings(data || []);
  };

  useEffect(() => {
    fetchBookings();
    
  }, []);

  const handleDelete = async (id) => {

  const success = await deleteBooking(id);
  console.log(success);

  if (success) {
    setBookings((prev) => prev.filter((b) => b._id !== id));
    toast.success("Booking deleted successfully!");
  } else {
    toast.error("Failed to delete booking.");
  }
};



  if (bookings.length === 0)
    return <p className="text-center mt-5">No bookings found.</p>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">All Bookings</h2>
      <div className="table-responsive">
        <table className="table table-striped table-hover table-bordered align-middle">
          <thead className="table-dark text-center">
            <tr>
              <th>Id</th>
              <th>Vehicle</th>
              <th>Capacity (KG)</th>
              <th>From</th>
              <th>To</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={booking._id} className="text-center">
                <td>{index + 1}</td>
                <td>{booking.vehicleId?.name || "N/A"}</td>
                <td>{booking.vehicleId?.capacityKg || "-"}</td>
                <td>{booking.fromPincode}</td>
                <td>{booking.toPincode}</td>
                <td>{new Date(booking.startTime).toLocaleString()}</td>
                <td>
                  {booking.endTime
                    ? new Date(booking.endTime).toLocaleString()
                    : "-"}
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(booking._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingConfirm;
