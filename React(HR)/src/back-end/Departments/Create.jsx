import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiURL, token } from "../context/Http";
import Sidebar from "../Admin/Sidebar";
import Header from "../Admin/Header";

const DepartmentCreate = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("desc", data.desc || "");

    const res = await fetch(apiURL + "department/store", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token()}`,
      },
      body: formData,
    });

    const result = await res.json();
    if (result.status === true) {
      navigate("/department/show");
      toast.success(result.message);
    } else {
      toast.error(result.message || "Failed to create department");
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      {/* Sidebar */}
      <Sidebar />
      <div className="flex-grow-1">
        {/* Header */}
        <Header />
        {/* Content */}
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "85vh" }}>
          <form
            className="bg-white rounded shadow p-4"
            style={{ width: 370, minWidth: 300 }}
            onSubmit={handleSubmit(onSubmit)}
            encType="multipart/form-data"
          >
            <h4 className="fw-bold text-center mb-4">Add New Department</h4>
            <div className="mb-3">
              <label className="form-label" htmlFor="department_name">Department Name</label>
              <input
                {...register("name", { required: true })}
                className="form-control"
                type="text"
                id="department_name"
                placeholder="Department Name"
              />
              {errors.name && <div className="text-danger mt-1">Department name is required.</div>}
            </div>
            <div className="mb-4">
              <label className="form-label" htmlFor="desc">Description</label>
              <textarea
                {...register("desc")}
                className="form-control"
                id="desc"
                placeholder="Description"
                rows={3}
              />
            </div>
            <button
              type="submit"
              className="btn w-100"
              style={{ background: "#139991", color: "#fff" }}
            >
              Add Department
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DepartmentCreate;