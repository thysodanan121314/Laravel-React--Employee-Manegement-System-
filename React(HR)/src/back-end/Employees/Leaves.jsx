import  { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";

const initialLeaves = [
  {
    sno: 1,
    type: "Sick Leave",
    from: "9/1/2024",
    to: "9/5/2024",
    description: "High fever and flu",
    appliedDate: "9/11/2024",
    status: "Approved",
  },
  {
    sno: 2,
    type: "Casual Leave",
    from: "9/14/2024",
    to: "9/15/2024",
    description: "Casual leave",
    appliedDate: "9/14/2024",
    status: "Approved",
  },
];

const Leaves = () => {
  const [search, setSearch] = useState("");
  const filteredLeaves = initialLeaves.filter((leave) =>
    leave.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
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
        {/* Content */}
        <div className="container py-4">
          <h4 className="fw-bold mb-4 text-center">Manage Leaves</h4>
          <input
            className="form-control mb-3"
            placeholder="Search By Status"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: "250px" }}
          />
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>SNO</th>
                  <th>LEAVE TYPE</th>
                  <th>FROM</th>
                  <th>TO</th>
                  <th>DESCRIPTION</th>
                  <th>APPLIED DATE</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves.map((leave) => (
                  <tr key={leave.sno}>
                    <td>{leave.sno}</td>
                    <td>{leave.type}</td>
                    <td>{leave.from}</td>
                    <td>{leave.to}</td>
                    <td>{leave.description}</td>
                    <td>{leave.appliedDate}</td>
                    <td>{leave.status}</td>
                  </tr>
                ))}
                {filteredLeaves.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-muted">
                      No leaves found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaves;