import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";
import { useNavigate, useParams } from "react-router-dom";
import { apiURL, token } from "../context/Http";

const LeaveDetail = () => {
  const [leaveDetails, setLeaveDetails] = useState([]);
  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(apiURL + "admin/leave/view/" + params.id, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      // If result.data is an object, convert it to an array:
      if (Array.isArray(result.data)) {
        setLeaveDetails(result.data);
      } else if (result.data) {
        setLeaveDetails([result.data]);
      } else {
        setLeaveDetails([]);
      }
    };
    fetchData();
    // eslint-disable-next-line
  }, [params.id]);

  const handleAccept = (id) => {
    alert(`Leave with ID ${id} Accepted`);
  };

  const handleReject = (id) => {
    alert(`Leave with ID ${id} Rejected`);
  };
  const handleUpdateStatus = async (id, newStatus) => {
  try {
    const res = await fetch(apiURL + `admin/leave/update-status/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token()}`,
      },
      body: JSON.stringify({ status: newStatus }),
    });
    const result = await res.json();
    if (result.status) {
      // Update the status in the UI
      setLeaveDetails((prev) =>
        prev.map((leave) =>
          leave.id === id ? { ...leave, status: newStatus } : leave
        )
      );
    } else {
      alert(result.message || "Failed to update status");
    }
  } catch (e) {
    alert("Error updating status");
  }
};

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Sidebar />
      <div className="flex-grow-1">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center p-3" style={{ background: "#139991", color: "#fff" }}>
          <span>Welcome, Admin</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        {/* Leave Details Card */}
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
          <div className="bg-white rounded shadow p-4" style={{ width: 500, minWidth: 320 }}>
            <h4 className="fw-bold text-center mb-4">Leave Details</h4>
            {leaveDetails.length === 0 ? (
              <div>No leave details found.</div>
            ) : (
              leaveDetails.map((leaveDetail, idx) => (
                <div key={leaveDetail.id || idx}>
                  <div className="d-flex flex-column align-items-center mb-4">
                    <div style={{
                      width: 220,
                      height: 170,
                      borderRadius: "50%",
                      overflow: "hidden",
                      background: "#eee",
                      marginBottom: 24,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <img
                        src={leaveDetail.image}
                        alt="employee"
                        style={{ width: "100%", height: "auto" }}
                      />
                    </div>
                  </div>
                  <div style={{ fontSize: 17 }}>
                    <div className="mb-2"><strong>Name       :</strong>{leaveDetail.employee?.name}</div>
                    <div className="mb-2"><strong>Employee ID:</strong> {leaveDetail.employee.id}</div>
                    <div className="mb-2"><strong>Leave Type:</strong> {leaveDetail.leave.name}</div>
                    <div className="mb-2"><strong>Reason:</strong> {leaveDetail.reason}</div>
                    <div className="mb-2"><strong>Department:</strong> {leaveDetail.employee.department}</div>
                    <div className="mb-2"><strong>Start Date:</strong> {leaveDetail.startDate}</div>
                    <div className="mb-3"><strong>End Date:</strong> {leaveDetail.endDate}</div>
                    <div className="d-flex align-items-center mb-4">
                      {/* <strong className="me-2">Action:</strong> */}
                      {(leaveDetail.status !== "approved" && leaveDetail.status !== "rejected") && (
  <div className="d-flex align-items-center mb-4">
    <strong className="me-2">Action:</strong>
    <button
      className="btn btn-success btn-sm me-2"
      onClick={() => handleUpdateStatus(leaveDetail.id, "approved")}
    >
      Accept
    </button>
    <button
      className="btn btn-danger btn-sm"
      onClick={() => handleUpdateStatus(leaveDetail.id, "rejected")}
    >
      Reject
    </button>
  </div>
)}
{leaveDetail.status === "approved" && (
  <div className="mb-4 text-success fw-bold">Status: Approved</div>
)}
{leaveDetail.status === "rejected" && (
  <div className="mb-4 text-danger fw-bold">Status: Rejected</div>
)}
                    </div>
                  </div>
                  {idx < leaveDetails.length - 1 && <hr />}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveDetail;