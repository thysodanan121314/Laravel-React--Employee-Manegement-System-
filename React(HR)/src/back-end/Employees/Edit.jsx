import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Sidebar from "../Admin/Sidebar";
import { apiURL, token } from "../context/Http";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";

const EditEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [departments, setDepartments] = useState([]);
  const [existingImage, setExistingImage] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
    
  } = useForm();

  useEffect(() => {
    // Fetch departments for select
    fetch(apiURL + "employee", {
      headers: { Authorization: `Bearer ${token()}` },
    })
      .then((res) => res.json())
      .then((result) => {
        setDepartments(result.department || []);
      });

    // Fetch employee data for edit
    fetch(apiURL + `employee/edit/${id}`, {
      headers: { Authorization: `Bearer ${token()}` },
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status && result.data) {
          const emp = result.data;
          setValue("employee_id", emp.employee_id);
          setValue("name", emp.name);
          setValue("email", emp.email);
          setValue("gender", emp.gender);
          setValue("designation", emp.designation);
          setValue("salary", emp.salary);
          setValue("role", emp.role);
          setValue("date", emp.date);
          setValue("marital_status", emp.marital_status);
          setValue("department_id", emp.department_id);
          setExistingImage(emp.image ? emp.image : null);
        } else {
          toast.error("Employee not found");
          navigate("/employee/show");
        }
      });
  }, [id, navigate, setValue]);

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
    formData.append("department", data.department);
    formData.append("department_id", data.department_id);
    // Only append password if it's provided (i.e., not empty)
    if (data.password) {
      formData.append("password", data.password);
    }
    // handle image update
    if (data.image && data.image[0]) {
      formData.append("image", data.image[0]);
    }

    const res = await fetch(apiURL + `employee/update/${id}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token()}`,
      },
      body: formData,
    });

    const result = await res.json();
    if (result.status === true) {
      toast.success(result.message || "Employee updated successfully");
      navigate("/employee/show");
      reset();
    } else {
      toast.error(result.message || "Failed to update employee");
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
            <h4 className="fw-bold mb-4">Edit Employee</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Employee ID</label>
                <input
                  {...register("employee_id", { required: true })}
                  className="form-control"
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
                  {...register("password")}
                  className="form-control"
                  type="password"
                  placeholder="Leave blank to keep existing password"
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
                      {dep.name}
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
                {existingImage &&
                  <div className="mt-2">
                    <img src={existingImage} alt="Employee" style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8 }} />
                  </div>
                }
              </div>
            </div>
            <div className="mt-4">
              <button className="btn btn-primary w-100" type="submit" style={{ background: "#2471e7" }}>
                Update Employee
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditEmployee;