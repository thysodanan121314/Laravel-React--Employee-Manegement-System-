import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiURL, token } from "../context/Http";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";
import Header from "../Admin/Header";

const DepartmentShow = () => {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch departments from backend
  const fetchDepartments = async () => {
    try {
      const res = await fetch(apiURL + "department", {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      setDepartments(result.data || []);
    } catch (error) {
      toast.error("Failed to fetch departments");
    }
  };

  // Delete department
  const deleteDepartment = async (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      try {
        const res = await fetch(apiURL + "department/delete/" + id, {
          method: "POST",
          headers: {
            "Content-type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
        });
        const result = await res.json();
        if (result.status === true) {
          toast.success(result.message);
          fetchDepartments();
        } else {
          toast.error(result.message || "Failed to delete department");
        }
      } catch (error) {
        toast.error("Error deleting department");
      }
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const filteredDepartments = departments.filter(dep =>
    dep.name && dep.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      {/* Sidebar */}
      <Sidebar />
      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Header */}
        <Header />
        {/* Content */}
        <div className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold mb-0">Department List</h4>
            <Link
              to="/department/create"
              className="btn"
              style={{
                backgroundColor: "#139991",
                color: "#fff",
                border: "none"
              }}
            >
              Add New Department
            </Link>
          </div>
          <input
            className="form-control mb-3"
            placeholder="Search By Department"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: "350px" }}
          />
          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead>
                <tr>
                  <th>S No</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDepartments.length > 0 ? (
                  filteredDepartments.map((dep, idx) => (
                    <tr key={dep.id || idx}>
                      <td>{idx + 1}</td>
                      <td>{dep.name}</td>
                      <td>{dep.status === 1 || dep.status === "1" ? "Active" : "Inactive"}</td>
                      <td>
                        <Link
                          to={`/department/edit/${dep.id}`}
                          className="btn btn-success btn-sm me-2"
                        >
                          Edit
                        </Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteDepartment(dep.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center text-muted">
                      No departments found.
                    </td>
                  </tr>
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
                1-{filteredDepartments.length} of {departments.length}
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

export default DepartmentShow;