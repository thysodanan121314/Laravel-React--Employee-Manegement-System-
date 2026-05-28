import { apiURL, token } from "../context/Http";
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";
import { Link } from "react-router-dom";

function Show() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const fetchServices = async () => {
    const res = await fetch(apiURL + "employee", {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token()}`,
      },
    });
    const result = await res.json();
    setEmployees(result.data || []);
  };

  const deleteService = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      const res = await fetch(apiURL + "employee/delete/" + id, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      if (result.status === true) {
        fetchServices();
      } else {
        alert("Failed to delete employee");
      }
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Filter employees by employee_id or name (case-insensitive)
  // filter បុគ្គលិកតាមលេខសម្គាល់ ឬឈ្មោះ ដោយមិនប្រកាន់អក្សរធំតូច។
  const filteredEmployees = employees.filter((emp) => {
    const empId = emp.employee_id?.toString().toLowerCase() || "";
    const name = emp.name?.toLowerCase() || "";
    // តម្លៃស្វែងរក (search) ដែលអ្នកវាយ បំបាត់ដំណក់ទទេ និងបម្លែងជាអក្សរតូច។
    const q = search.trim().toLowerCase();
    // បើ employee_id ឬ name មានពាក្យស្វែងរកនោះ (contains), បង្ហាញបុគ្គលិកនោះក្នុងលទ្ធផល។
    return empId.includes(q) || name.includes(q);
  });

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Sidebar />
      <div className="flex-grow-1">
        <div className="d-flex justify-content-between align-items-center p-3" style={{ background: "#139991", color: "#fff" }}>
          <span>Welcome, Admin</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        <div className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="fw-bold mb-0">Manage Employees</h3>
            <Link to={`/employee/create`} className="btn" style={{ background: "#139991", color: "#fff" }}>
              Add New Employee
            </Link>
          </div>
          <input
            className="form-control mb-3"
            placeholder="Search By Employee ID or Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ maxWidth: "350px" }}
          />
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>S No</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>DOB</th>
                  <th>Department</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted">No employees found.</td>
                  </tr>
                ) : (
                  filteredEmployees.map((emp, idx) => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>
                        <img
                          src={emp.image}
                          alt={emp.name}
                          style={{ width: 40, height: 40, borderRadius: "50%" }}
                        />
                      </td>
                      <td>{emp.name}</td>
                      <td>{emp.date}</td>
                      <td>{emp.department?.name}</td>
                      <td>
                        <Link to={`/employee/view/${emp.id}`} className="btn btn-primary btn-sm me-1">View</Link>
                        <Link to={`/employee/edit/${emp.id}`} className="btn btn-success btn-sm me-1">Edit</Link>
                        <Link to={`/employee/salary/${emp.id}`} className="btn btn-warning btn-sm me-1" style={{ color: "#fff" }}>
                          Salary
                        </Link>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteService(emp.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <div>
                Rows per page: <select defaultValue={10} style={{ border: "1px solid #ccc", borderRadius: 4, padding: "2px 5px" }}>
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>
              </div>
              <div>
                <button className="btn btn-link btn-sm ms-2" disabled>{"<"}</button>
                <button className="btn btn-link btn-sm" disabled>{">"}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Show;