import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";
import { apiURL, token } from "../context/Http";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

const CreateSalary = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset
  } = useForm();

  // Watch for department change
  const department_id = watch("department_id");

  // Fetch departments
  useEffect(() => {
    fetch(apiURL + "salary", {
      headers: { Authorization: `Bearer ${token()}` },
    })
      .then((res) => res.json())
      .then((result) => {
        setDepartments(result.department || []);
      });
  }, []);

  // Fetch employees when department changes
  useEffect(() => {
    if (department_id) {
      fetch(apiURL + `department/${department_id}/employees`, {
        headers: { Authorization: `Bearer ${token()}` },
      })
        .then((res) => res.json())
        .then((result) => {
          setEmployees(result.data || []);
        });
      setValue("employee_id", "");
      setValue("salary", "");
    } else {
      setEmployees([]);
      setValue("employee_id", "");
      setValue("salary", "");
    }
  }, [department_id, setValue]);

  // When employee changes, reset salary
  const employee_id = watch("employee_id");
  useEffect(() => {
    setValue("salary", "");
  }, [employee_id, setValue]);

  // Form submit handler
  const onSubmit = async (data) => {
    const payload = {
      department_id: data.department_id,
      employee_id: data.employee_id,
      bonus: data.bonus || 0,
      deduction: data.deduction || 0,
      salary_date: data.salary_date,
    };

    const res = await fetch(apiURL + "admin/updateSalary/store", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token()}`,
      },
      body: JSON.stringify(payload),
    });

    const result = await res.json();
    if (result.status === true) {
      toast.success(result.message || "Salary added successfully");
      navigate("/salary/show");
      reset();
    } else {
      toast.error(result.message || "Failed to add salary");
    }
  };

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
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
          <form
            className="bg-white rounded shadow p-4"
            style={{ width: 550, minWidth: 320 }}
            onSubmit={handleSubmit(onSubmit)}
          >
            <h4 className="fw-bold text-center mb-4">Add New Salary</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Department <span className="text-danger">*</span></label>
                <select
                  className="form-control"
                  {...register("department_id", { required: true })}
                >
                  <option value="">Select Department</option>
                  {departments.map((dep) => (
                    <option key={dep.id} value={dep.id}>{dep.name}</option>
                  ))}
                </select>
                {errors.department_id && <div className="text-danger mt-1">Department is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Employee <span className="text-danger">*</span></label>
                <select
                  className="form-control"
                  {...register("employee_id", { required: true })}
                  disabled={!department_id}
                >
                  <option value="">Select Employee</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name}
                    </option>
                  ))}
                </select>
                {errors.employee_id && <div className="text-danger mt-1">Employee is required.</div>}
              </div>
             
              <div className="col-md-6">
                <label className="form-label">Bonus (Allowance)</label>
                <input
                  className="form-control"
                  type="number"
                  placeholder="Insert Bonus"
                  {...register("bonus")}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Deduction</label>
                <input
                  className="form-control"
                  type="number"
                  placeholder="Insert Deduction"
                  {...register("deduction")}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Pay Date <span className="text-danger">*</span></label>
                <input
                  className="form-control"
                  type="date"
                  {...register("salary_date", { required: true })}
                />
                {errors.salary_date && <div className="text-danger mt-1">Pay date is required.</div>}
              </div>
            </div>
            <div className="mt-4">
              <button className="btn w-100" style={{ background: "#2471e7", color: "#fff" }} type="submit">
                Add Salary
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateSalary;