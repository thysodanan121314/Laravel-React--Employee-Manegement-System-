import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";
import { apiURL, token } from "../context/Http";
import { useParams } from "react-router-dom";

const Salary = () => {
  const { id } = useParams();
  const [salaryDetails, setSalaryDetails] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(apiURL + "employeeAdmin/salary/" + id, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      setSalaryDetails(result.data || []);
    };
    fetchData();
  }, [id]);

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
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>SNO</th>
                  <th>EMP ID</th>
                  <th>NAME</th>
                  <th>SALARY</th>
                  <th>ALLOWANCE</th>
                  <th>DEDUCTION</th>
                  <th>TOTAL</th>
                  <th>PAY DATE</th>
                </tr>
              </thead>
              <tbody>
                {salaryDetails.length > 0 ? (
                  salaryDetails.map((row, idx) => (
                    <tr key={row.id}>
                      <td>{idx + 1}</td>
                      <td>{row.employee?.employee_id}</td>
                      <td>{row.employee?.name}</td>
                      <td>{row.employee?.salary}</td>
                      <td>{row.bonus}</td>
                      <td>{row.deduction}</td>
                      <td>{row.total_salary}</td>
                      <td>{row.salary_date}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="text-center text-muted">
                      No salary records found.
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

export default Salary;