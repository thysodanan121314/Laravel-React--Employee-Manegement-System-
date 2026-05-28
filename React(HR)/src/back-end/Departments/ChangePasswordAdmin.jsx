import React, { useState } from "react";
// import Sidebar from "./Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Em-dashboard/Sidebar";

const ChangePasswordAdmin = () => {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.oldPassword || !form.newPassword || !form.confirmPassword) {
      setError("All fields are required.");
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }
    // Add password update logic here
    setSuccess("Password changed successfully!");
    setForm({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div
      className="d-flex"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}
    >
      <Sidebar />
      <div className="flex-grow-1">
        {/* Header */}
        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{ background: "#139991", color: "#fff" }}
        >
          <span>Welcome, Admin</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        {/* Change Password Card */}
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "80vh" }}
        >
          <form
            className="bg-white rounded shadow p-4"
            style={{ width: 370, minWidth: 300 }}
            onSubmit={handleSubmit}
          >
            <h4 className="fw-bold text-center mb-4">Change Password</h4>
            <div className="mb-3">
              <label className="form-label">Old Password</label>
              <input
                type="password"
                className="form-control"
                name="oldPassword"
                placeholder="Change Password"
                value={form.oldPassword}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                name="newPassword"
                placeholder="New Password"
                value={form.newPassword}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            {error && (
              <div className="alert alert-danger py-2 mb-3">{error}</div>
            )}
            {success && (
              <div className="alert alert-success py-2 mb-3">{success}</div>
            )}
            <button
              className="btn w-100"
              style={{ background: "#139991", color: "#fff" }}
              type="submit"
            >
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordAdmin;
