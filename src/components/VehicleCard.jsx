import React from "react";

const VehicleCard = ({ vehicle, onBook }) => {
  return (
    <div className="card mb-2">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5>{vehicle.name}</h5>
          <p>Capacity: {vehicle.capacityKg} KG | Tyres: {vehicle.tyres}</p>
          <p>Estimated Ride Duration: {vehicle.estimatedRideDurationHours || "-"} hrs</p>
        </div>
        <button className="btn btn-success" onClick={() => onBook(vehicle._id)}>Book Now</button>
      </div>
    </div>
  );
};

export default VehicleCard;
