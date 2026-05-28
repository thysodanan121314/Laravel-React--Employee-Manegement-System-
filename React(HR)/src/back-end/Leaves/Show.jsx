import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";
import { toast } from "react-toastify";
import { apiURL, token } from "../context/Http";
import { Link } from "react-router-dom";

const LeavesShowAdmin = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch leaves from backend, filter by status and/or search
  const fetchLeaves = async (status = "", search = "") => {
    try {
      setLoading(true);
      let url = apiURL + "admin/leave";
      let params = [];
      if (status) params.push(`status=${encodeURIComponent(status)}`);
      if (search) params.push(`search=${encodeURIComponent(search)}`);
      if (params.length) url += "?" + params.join("&");
      // ប្រសិនបើមានអ្វីមួយក្នុង params វានឹងបន្ថែម ? និងភ្ជាប់អ្វីៗក្នុង params ដោយប្រើ & ទៅចុងក្រោយនៃ URL។
//       ឧទាហរណ៍: ប្រសិនបើមានទាំង status និង search
// URL: apiURL + "admin/leave?status=pending&search=John"
      const res = await fetch(url, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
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

  // Fetch all leaves on first load
  useEffect(() => {
    fetchLeaves();
  }, []);

  // Fetch when search changes
  // useEffect នេះមានន័យថា៖ រាល់ពេលដែលតម្លៃ search ផ្លាស់ប្តូរ វានឹងហៅមុខងារ fetchLeaves ដោយផ្ញើតម្លៃ search ទៅ។
  useEffect(() => {
    fetchLeaves("", search);
  }, [search]);

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Sidebar />
      <div className="flex-grow-1">
        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{ background: "#139991", color: "#fff" }}
        >
          <span>Welcome, Admin</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        <div className="container py-4">
          <h4 className="fw-bold mb-4 text-center">Manage Leaves</h4>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <input
              className="form-control"
              placeholder="Search By Emp ID"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ maxWidth: "250px" }}
            />
            <div>
              <button
                className="btn btn-outline-warning me-2"
                onClick={() => fetchLeaves("pending", search)}
              >
                Pending
              </button>
              <button
                className="btn btn-outline-success me-2"
                onClick={() => fetchLeaves("approved", search)}
              >
                Approved
              </button>
              <button
                className="btn btn-outline-danger me-2"
                onClick={() => fetchLeaves("rejected", search)}
              >
                Rejected
              </button>
              <button
                className="btn btn-secondary ms-2"
                onClick={() => { setSearch(""); fetchLeaves(); }}
              >
                Reset
              </button>
            </div>
          </div>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>S No</th>
                  <th>Emp ID</th>
                  <th>Name</th>
                  <th>Leave Type</th>
                  <th>Department</th>
                  <th>Days</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} className="text-center text-muted">Loading...</td>
                  </tr>
                ) : leaves.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center text-muted">
                      No leaves found.
                    </td>
                  </tr>
                ) : (
                  leaves.map((leave, idx) => (
                    <tr key={leave.id}>
                      <td>{idx + 1}</td>
                      <td>{leave.employee?.employee_id || leave.employee_id}</td>
                      <td>{leave.employee?.name || leave.name}</td>
                      <td>{leave.leave?.name || leave.leaveType}</td>
                      <td>{leave.employee?.department || leave.department}</td>
                      <td>{leave.leave_date}</td>
                      <td>
                        <span
                          style={{
                            background:
                              leave.status === "Pending"
                                ? "#ffe082"
                                : leave.status === "Approved"
                                ? "#b9f6ca"
                                : leave.status === "Rejected"
                                ? "#ff8a80"
                                : "#e0e0e0",
                            borderRadius: 5,
                            color:
                              leave.status === "Pending"
                                ? "red"
                                : leave.status === "Approved"
                                ? "#00695c"
                                : leave.status === "Rejected"
                                ? "#b71c1c"
                                : "#616161",
                            padding: "2px 16px",
                            fontWeight: 500,
                            fontSize: 13,
                            textTransform: "lowercase",
                            display: "inline-block"
                          }}
                        >
                          {leave.status}
                        </span>
                      </td>
                      <td>
                        <Link to={`/admin/leave/view/${leave.id}`} className="btn btn-info btn-sm text-white">View</Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <div>
                Rows per page:{" "}
                <select
                  defaultValue={10}
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: 4,
                    padding: "2px 5px"
                  }}
                  disabled
                >
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>
              </div>
              <div>
                <button className="btn btn-link btn-sm ms-2" disabled>
                  {"<"}
                </button>
                <button className="btn btn-link btn-sm" disabled>
                  {">"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeavesShowAdmin;