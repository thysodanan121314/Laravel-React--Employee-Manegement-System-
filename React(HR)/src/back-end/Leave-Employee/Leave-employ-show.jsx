import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Em-dashboard/Sidebar";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { apiURL, Usertoken } from "../context/Http";
import { useEffect, useState } from "react";

const STATUS_COLORS = {
  pending: "#f1c40f",
  approved: "#27ae60",
  rejected: "#e74c3c",
};

const LeaveEmployeeShow = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch leaves from backend
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const res = await fetch(apiURL + "leave-report", {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${Usertoken()}`,
        },
      });
      const result = await res.json();
      if (result.status) {
        setLeaves(result.data || []);
      } else {
        setLeaves([]);
        toast.error(result.message || "Failed to fetch leave reports");
      }
    } catch (error) {
      setLeaves([]);
      toast.error("Failed to fetch leave reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
    // eslint-disable-next-line
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }} className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        {/* Top bar */}
        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{ background: "#20b2aa", color: "#fff" }}
        >
          <span>Welcome, asif</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        {/* Manage Leaves Card */}
        <div className="container py-4">
          <div
            className="bg-white rounded shadow p-4"
            style={{ minWidth: 400, maxWidth: 1000, margin: "0 auto" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold m-0">Manage Leaves</h4>
              <Link to={`/leaves-employ/create`} className="btn" style={{ background: "#20b2aa", color: "#fff" }}>Add Leave</Link>
            </div>
            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Search By Status"
                style={{ maxWidth: 250 }}
                disabled
              />
            </div>
            <div className="table-responsive">
              <table className="table table-bordered align-middle">
                <thead style={{ background: "#f1f1f1" }}>
                  <tr>
                    <th>SNO</th>
                    <th>LEAVE TYPE (ID)</th>
                    <th>FROM</th>
                    <th>TO</th>
                    <th>DESCRIPTION</th>
                    <th>APPLIED DATE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="text-center">Loading...</td>
                    </tr>
                  ) : leaves.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center">No leave reports found.</td>
                    </tr>
                  ) : (
                    leaves.map((leave, idx) => (
                      <tr key={leave.id}>
                        <td>{idx + 1}</td>
                        <td>{leave.leave.name}</td>
                        <td>{leave.leave_date}</td>
                        <td>{leave.start_work}</td>
                        <td>{leave.reason}</td>
                        <td>{leave.leave_date}</td>
                        <td style={{ color: STATUS_COLORS[leave.status?.toLowerCase()] || "#000" }}>
                          {leave.status?.charAt(0).toUpperCase() + leave.status?.slice(1)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveEmployeeShow;