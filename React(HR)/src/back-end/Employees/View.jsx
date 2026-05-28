import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";
import { useEffect, useState } from "react";
import { apiURL, token } from "../context/Http";
import { useParams } from "react-router-dom";

function View() {
  const { id } = useParams();
  const [profileDetails, setProfileDetails] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(apiURL + "employeeAdmin/profile/" + id, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      setProfileDetails(result.data || null);
    };
    fetchData();
  }, [id]);

  // Show loading if data not loaded
  if (!profileDetails) {
    return (
      <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
        <Sidebar />
        <div className="flex-grow-1 d-flex justify-content-center align-items-center">
          <div>Loading employee details...</div>
        </div>
      </div>
    );
  }

  // Map backend keys to display
  const {
    image,
    name,
    employee_id,
    date,
    gender,
    department, // Might be object or string
    marital_status,
  } = profileDetails;

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      {/* Sidebar */}
      <Sidebar />
      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center p-3" style={{ background: "#139991", color: "#fff" }}>
          <span>Welcome, Admin</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        {/* Employee Details */}
        <div className="container py-5">
          <div className="bg-white rounded shadow p-4 mx-auto" style={{ maxWidth: 900 }}>
            <h3 className="fw-bold text-center mb-4">Employee Details</h3>
            <div className="row align-items-center">
              <div className="col-md-5 d-flex justify-content-center mb-4 mb-md-0">
                <div
                  style={{
                    width: 260,
                    height: 260,
                    borderRadius: "50%",
                    border: "2px solid #ccc",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    background: "#fff",
                  }}
                >
                  <img
                    src={image}
                    alt={name}
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
              </div>
              <div className="col-md-7">
                <div className="mb-2">
                  <strong>Name:</strong> <span style={{ background: "#1877f2", color: "#fff", padding: "2px 10px", borderRadius: 4 }}>{name}</span>
                </div>
                <div className="mb-2">
                  <strong>Employee ID:</strong> <span style={{ background: "#1877f2", color: "#fff", padding: "2px 10px", borderRadius: 4 }}>{employee_id}</span>
                </div>
                <div className="mb-2">
                  <strong>Date of Birth:</strong> <span style={{ background: "#1877f2", color: "#fff", padding: "2px 10px", borderRadius: 4 }}>{date}</span>
                </div>
                <div className="mb-2">
                  <strong>Gender:</strong> <span style={{ background: "#1877f2", color: "#fff", padding: "2px 10px", borderRadius: 4 }}>{gender}</span>
                </div>
                <div className="mb-2">
                  <strong>Department:</strong> <span style={{ background: "#1877f2", color: "#fff", padding: "2px 10px", borderRadius: 4 }}>{typeof department === 'object' ? department?.name : department}</span>
                </div>
                <div className="mb-2">
                  <strong>Marital Status:</strong> <span style={{ background: "#1877f2", color: "#fff", padding: "2px 10px", borderRadius: 4 }}>{marital_status}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>  
    </div>
  );
}

export default View;