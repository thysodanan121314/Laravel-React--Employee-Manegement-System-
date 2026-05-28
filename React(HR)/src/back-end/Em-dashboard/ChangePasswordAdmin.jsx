import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "./Sidebar";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiURL, token, Usertoken } from "../context/Http";
import { useNavigate } from "react-router-dom";

const ChangePasswordEmployee = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await fetch(apiURL + "employee/change-password", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${Usertoken()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          old_password: data.oldPassword,
          new_password: data.newPassword,
          new_password_confirmation: data.confirmPassword,
        }),
      });
      const result = await res.json();
      if (result.status === true) {
        toast.success(result.message || "Password changed successfully");
        reset();
        navigate("/employee/dashboard");
      } else {
        toast.error(result.message || "Failed to change password");
      }
    } catch {
      toast.error("An error occurred");
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Sidebar />
      <div className="flex-grow-1">
        <div className="d-flex justify-content-between align-items-center p-3" style={{ background: "#139991", color: "#fff" }}>
          <span>Welcome, Employee</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
          <form
            className="bg-white rounded shadow p-4"
            style={{ width: 370, minWidth: 300 }}
            onSubmit={handleSubmit(onSubmit)}
          >
            <h4 className="fw-bold text-center mb-4">Change Password</h4>
            <div className="mb-3">
              <label className="form-label">Old Password</label>
              <input
                type="password"
                className="form-control"
                {...register("oldPassword", { required: "Old password is required" })}
                placeholder="Old Password"
              />
              {errors.oldPassword && <div className="text-danger mt-1">{errors.oldPassword.message}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                {...register("newPassword", { required: "New password is required" })}
                placeholder="New Password"
              />
              {errors.newPassword && <div className="text-danger mt-1">{errors.newPassword.message}</div>}
            </div>
            <div className="mb-4">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                {...register("confirmPassword", {
                  required: "Please confirm new password",
                  validate: value => value === watch("newPassword") || "Passwords do not match"
                })}
                placeholder="Confirm Password"
              />
              {errors.confirmPassword && <div className="text-danger mt-1">{errors.confirmPassword.message}</div>}
            </div>
            <button
              className="btn w-100"
              style={{ background: "#139991", color: "#fff" }}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Changing..." : "Change Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordEmployee;