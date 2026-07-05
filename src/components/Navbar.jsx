import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const linkStyle = ({ isActive }) => ({
    color: "white",
    textDecoration: "none",
    padding: "12px 18px",
    borderRadius: "6px",
    fontWeight: "bold",
    backgroundColor: isActive ? "#1d2733" : "transparent",
  });

  return (
    <div className="navbar">
      <div className="nav-links">

        <NavLink to="/index" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          🏠 Home
        </NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          📊 Dashboard
        </NavLink>
        <div className="dropdown">
          <NavLink
            to="/owners/OwnersList"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
          👤 Owners
          </NavLink>

          <div className="dropdown-content">
            <NavLink to="/owners/AddOwner">Add Owner</NavLink>
            <NavLink to="/owners/ModifyOwner">Modify Owner</NavLink>
            <NavLink to="/owners/DeleteOwner">Delete Owner</NavLink>
            <NavLink to="/owners/OwnersList">Owner List</NavLink>
          </div>
        </div>

        <div className="dropdown">
          <NavLink
            to="/property/ListProperty"
            className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
            }
            >
            🏢 Properties
          </NavLink>

          <div className="dropdown-content">
            <NavLink to="/property/AddProperty">Add Property</NavLink>
            <NavLink to="/property/ModifyProperty">Modify Property</NavLink>
            <NavLink to="/property/DeleteProperty">Delete Property</NavLink>
            <NavLink to="/property/ListProperty">Property List</NavLink>
          </div>
        </div>

        <div className="dropdown">
          <NavLink
            to="/Tenants/ListTenant"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
          👥 Tenants
          </NavLink>

          <div className="dropdown-content">
            <NavLink to="/Tenants/AddTenant">Add Tenant</NavLink>
            <NavLink to="/Tenants/ModifyTenant">Modify Tenant</NavLink>
            <NavLink to="/Tenants/DeleteTenant">Delete Tenant</NavLink>
            <NavLink to="/Tenants/ListTenant">Tenant List</NavLink>
          </div>
        </div>

        <div className="dropdown">
          <NavLink
            to="/contractmaster/ListContract"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
          📄 Contracts
          </NavLink>

          <div className="dropdown-content">
            <NavLink to="/contractmaster/AddContract">Add Contract</NavLink>
            <NavLink to="/contractmaster/ModifyContract">Modify Contract</NavLink>
            <NavLink to="/contractmaster/DeleteContract">Delete Contract</NavLink>
            <NavLink to="/contractmaster/ListContract">Contract List</NavLink>
          </div>
        </div>

        <div className="dropdown">
          <NavLink
            to="/FinTrans/ListFinTrans"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
          💰 FinTrans
          </NavLink>

          <div className="dropdown-content">
            <NavLink to="/FinTrans/AddFinTrans">Add Transaction</NavLink>
            <NavLink to="/FinTrans/EditFinTrans">Edit Transaction</NavLink>
            <NavLink to="/FinTrans/ListFinTrans">Transaction List</NavLink>
          </div>
        </div>

        <div className="dropdown">
          <NavLink
            to="/ServiceTrans/ListServTrans"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
          🛠 Services
          </NavLink>

          <div className="dropdown-content">
            <NavLink to="/ServiceTrans/AddServTrans">Add Service</NavLink>
            <NavLink to="/ServiceTrans/EditServTrans">Edit Service</NavLink>
            <NavLink to="/ServiceTrans/ListServTrans">Service List</NavLink>
          </div>
        </div>

      </div>

      <button
        className="logout-btn" onClick={logout}>Logout
      </button>
    </div>
  );
};

export default Navbar;