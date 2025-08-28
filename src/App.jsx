import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { FleetProvider } from "./context/FleetContext";
import AddVehiclePage from "./pages/AddVehiclePage";
import SearchBookPage from "./pages/SearchBookPage";
import BookingConfirm from "./components/BookingConfirm";

const App = () => {
  return (
    <FleetProvider>
      <Router>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm p-3">
          <div className="container">
            <Link className="navbar-brand fw-bold fs-4" to="/">
              FleetLink
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto align-items-center">
                <li className="nav-item me-2">
                  <Link to="/add-vehicle" className="btn btn-outline-light fw-semibold">
                    Add Vehicle
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/search-book" className="btn btn-light text-primary fw-semibold">
                    Search & Book
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/add-vehicle" element={<AddVehiclePage />} />
          <Route path="/search-book" element={<SearchBookPage />} />
          <Route path="/" element={<BookingConfirm />} />
        </Routes>
      </Router>

      <ToastContainer
       
      />
    </FleetProvider>
  );
};

export default App;
