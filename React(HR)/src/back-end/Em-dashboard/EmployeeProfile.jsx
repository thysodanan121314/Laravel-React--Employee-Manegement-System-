import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "./Sidebar";
import { apiURL, Usertoken } from "../context/Http";
import { useEffect, useState } from "react";

const EmployeeProfileDemo = () => {
  const [profileDetails, setProfileDetails] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(apiURL + "employee/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${Usertoken()}`,
        },
      });
      const result = await res.json();
      // result.data is an object not an array
      setProfileDetails(result.data || null);
    };
    fetchData();
  }, []);

  // Default image if there is no image
  const defaultImage =
    "https://img.freepik.com/free-photo/businessman-blackboard_53876-104897.jpg?w=740";

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }} className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        {/* Top bar */}
        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{ background: "#20b2aa", color: "#fff" }}
        >
          <span>Welcome, {profileDetails?.name || "Employee"}</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        {/* Profile Card */}
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "85vh" }}
        >
          <div
            className="bg-white rounded shadow p-4"
            style={{ minWidth: 400, maxWidth: 500 }}
          >
            <h4 className="fw-bold mb-4 text-center">Employee Details</h4>
            {profileDetails ? (
              <div className="row">
                <div className="col-12 d-flex justify-content-center mb-4">
                  <div
                    style={{
                      width: 160,
                      height: 160,
                      borderRadius: "50%",
                      overflow: "hidden",
                      background: "#e9ecef",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={profileDetails.image || defaultImage}
                      alt="Profile"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div style={{ fontSize: "1.1rem" }}>
                    <div className="mb-2">
                      <b>Name:</b> {profileDetails.name}
                    </div>
                    <div className="mb-2">
                      <b>Employee ID:</b> {profileDetails.employee_id}
                    </div>
                    <div className="mb-2">
                      <b>Email:</b> {profileDetails.email}
                    </div>
                    <div className="mb-2">
                      <b>Date of Birth:</b> {profileDetails.date}
                    </div>
                    <div className="mb-2">
                      <b>Gender:</b> {profileDetails.gender}
                    </div>
                    <div className="mb-2">
                      <b>Designation:</b> {profileDetails.designation}
                    </div>
                    <div className="mb-2">
                      <b>Department:</b> {profileDetails.department}
                    </div>
                    <div className="mb-2">
                      <b>Marital Status:</b> {profileDetails.marital_status}
                    </div>
                    <div className="mb-2">
                      <b>Salary:</b> {profileDetails.salary}
                    </div>
                    <div className="mb-2">
                      <b>Role:</b> {profileDetails.role}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-5 text-secondary">Loading...</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfileDemo;