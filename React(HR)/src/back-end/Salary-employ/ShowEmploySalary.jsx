import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Em-dashboard/Sidebar";
import { toast } from "react-toastify";
import { apiURL, Usertoken } from "../context/Http";
import { useEffect, useState } from "react";

const SalaryEmployeeShow = () => {
  const [salary, setSalary] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch salaries from backend
  const fetchSalary = async () => {
    try {
      setLoading(true);
      const res = await fetch(apiURL + "employee/salary", {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${Usertoken()}`,
        },
      });
      const result = await res.json();
      if (result.status) {
        setSalary(result.data || []);
      } else {
        toast.error(result.message || "Failed to fetch salary reports");
      }
    } catch (error) {
      toast.error("Failed to fetch salary reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalary();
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
        {/* Salary History Card */}
        <div className="container py-4">
          <div
            className="bg-white rounded shadow p-4"
            style={{ minWidth: 400, maxWidth: 1000, margin: "0 auto" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold m-0">Salary History</h4>
              <input
                className="form-control"
                placeholder="Search By Emp ID"
                style={{ maxWidth: 250 }}
              />
            </div>
            <div className="table-responsive">
              <table className="table table-bordered align-middle">
                <thead style={{ background: "#f1f1f1" }}>
                  <tr>
                    <th>SNO</th>
                    <th>EMP ID</th>
                    <th>SALARY</th>
                    <th>ALLOWANCE</th>
                    <th>DEDUCTION</th>
                    <th>TOTAL</th>
                    <th>PAY DATE</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="text-center">
                        Loading...
                      </td>
                    </tr>
                  ) : salary.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center">
                        No salary records found.
                      </td>
                    </tr>
                  ) : (
                    salary.map((row, idx) => (
                      <tr key={row.id}>
                        <td>{idx + 1}</td>
                        <td>{row.employee?.employee_id || ""}</td>
                        <td>{row.salary}</td>
                        <td>{row.bonus}</td>
                        <td>{row.deduction}</td>
                        <td>{row.total_salary}</td>
                        <td>{row.salary_date}</td>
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

export default SalaryEmployeeShow;