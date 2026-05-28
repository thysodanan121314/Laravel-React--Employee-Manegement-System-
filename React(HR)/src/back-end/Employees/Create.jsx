import { useNavigate } from "react-router-dom";
import { set, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Sidebar from "../Admin/Sidebar";
import { apiURL, token } from "../context/Http";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";

const CreateEmployee = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);

  // Fetch departments from backend (for department select)
  useEffect(() => {
    fetch(apiURL + "employee", {
      headers: { Authorization: `Bearer ${token()}` },
    })
      .then((res) => res.json())
      .then((result) => {
        setDepartments(result.department || []);
      });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("employee_id", data.employee_id);
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("gender", data.gender);
    formData.append("designation", data.designation);
    formData.append("salary", data.salary);
    formData.append("role", data.role);
    formData.append("date", data.date);
    formData.append("marital_status", data.marital_status);
    formData.append("password", data.password);
    formData.append("department_id", data.department_id);
   if (data.image && data.image[0]) {
  formData.append("image", data.image[0]);
}
    const res = await fetch(apiURL + "employee/store", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token()}`,
      },
      body: formData,
    });

    const result = await res.json();
    if (result.status === true) {
      // setDepartments(result.department || []);
      toast.success(result.message || "Employee created successfully");
      navigate("/employee/show");
      reset();
    } else {
      toast.error(result.message || "Failed to create employee");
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
        {/* Form */}
        <div className="container py-4">
          <form
            className="bg-white rounded shadow p-4"
            onSubmit={handleSubmit(onSubmit)}
            style={{ maxWidth: 950, margin: "0 auto" }}
            encType="multipart/form-data"
          >
            <h4 className="fw-bold mb-4">Add New Employee</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Employee ID</label>
                <input
                  {...register("employee_id", { required: true })}
                  className="form-control"
                  required
                />
                {errors.employee_id && <div className="text-danger mt-1">Employee ID is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Name</label>
                <input
                  {...register("name", { required: true })}
                  className="form-control"
                  required
                />
                {errors.name && <div className="text-danger mt-1">Name is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  {...register("email", { required: true })}
                  className="form-control"
                  type="email"
                  required
                />
                {errors.email && <div className="text-danger mt-1">Email is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Gender</label>
                <select
                  {...register("gender", { required: true })}
                  className="form-select"
                  required
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                {errors.gender && <div className="text-danger mt-1">Gender is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Designation</label>
                <input
                  {...register("designation", { required: true })}
                  className="form-control"
                  required
                />
                {errors.designation && <div className="text-danger mt-1">Designation is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Salary</label>
                <input
                  {...register("salary", { required: true })}
                  className="form-control"
                  type="number"
                  required
                />
                {errors.salary && <div className="text-danger mt-1">Salary is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Role</label>
                <select
                  {...register("role", { required: true })}
                  className="form-select"
                  required
                >
                  <option value="">Select Role</option>
                  <option>Employee</option>
                  <option>Admin</option>
                  <option>Manager</option>
                </select>
                {errors.role && <div className="text-danger mt-1">Role is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Date of Birth</label>
                <input
                  {...register("date", { required: true })}
                  className="form-control"
                  type="date"
                  required
                />
                {errors.date && <div className="text-danger mt-1">Date of Birth is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Marital Status</label>
                <select
                  {...register("marital_status", { required: true })}
                  className="form-select"
                  required
                >
                  <option value="">Select Status</option>
                  <option>Single</option>
                  <option>Married</option>
                </select>
                {errors.marital_status && <div className="text-danger mt-1">Marital Status is required.</div>}
              </div>
              
              <div className="col-md-6">
                <label className="form-label">Password</label>
                <input
                  {...register("password", { required: true })}
                  className="form-control"
                  type="password"
                  required
                />
                {errors.password && <div className="text-danger mt-1">Password is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Department ID</label>
                <select
                  {...register("department_id", { required: true })}
                  className="form-select"
                  required
                >
                  <option value="">Select Department ID</option>
                  {departments.map(dep => (
                    <option key={dep.id} value={dep.id}>
                      {dep.name} ({dep.id})
                    </option>
                  ))}
                </select>
                {errors.department_id && <div className="text-danger mt-1">Department ID is required.</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Upload Image</label>
                <input
                  {...register("image")}
                  className="form-control"
                  type="file"
                  accept="image/*"
                />
              </div>
            </div>
            <div className="mt-4">
              <button className="btn btn-primary w-100" type="submit" style={{ background: "#2471e7" }}>
                Add Employee
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEmployee;