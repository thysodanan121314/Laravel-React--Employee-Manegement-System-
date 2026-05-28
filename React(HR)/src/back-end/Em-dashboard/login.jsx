import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
// Update this with your actual backend API URL
import { apiURL } from "../context/Http";
import { CustomerAuthContext } from "../context/CustomerAuth";

function EmployeeLogin() {
  const navigate = useNavigate();
  const { loginCustomer } = useContext(CustomerAuthContext); // Assuming you have an AuthContext for employee login
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);

  const signin = async (data) => {
    setLoading(true);
    try {
      let result = await fetch(apiURL + "employee/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      result = await result.json();
      if (result.status === true) {
        const adminInfo = {
          token: result.token,
          id: result.id,
          name: result.name,
        };
        localStorage.setItem("userInfo", JSON.stringify(adminInfo));
        loginCustomer(adminInfo);
        navigate("/employee/dashboard");
        toast.success(result.message);
      } else {
        toast.error(result.message || "Login failed");
      }
    } catch (error) {
      toast.error("An error occurred during login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#139991" }}>
      <div className="container d-flex flex-column justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <h2 style={{ fontFamily: "cursive", color: "#fff" }}>Employee Management System (Employee Login)</h2>
        <div className="card mt-3 shadow" style={{ minWidth: 350, maxWidth: 370 }}>
          <div className="card-body">
            <h4 className="mb-4 fw-bold">Login</h4>
            <form onSubmit={handleSubmit(signin)}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  {...register("email", {
                    required: "The email field is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  placeholder="Admin@gmail.com"
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email.message}</div>
                )}
              </div>
              <div className="mb-2">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  {...register("password", { required: "The password field is required" })}
                  className={`form-control ${errors.password ? "is-invalid" : ""}`}
                  placeholder="Enter Password"
                />
                {errors.password && (
                  <div className="invalid-feedback">{errors.password.message}</div>
                )}
              </div>
              <div className="mb-3 d-flex justify-content-between align-items-center">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="rememberMe"
                    // optional: handle remember me state
                  />
                  <label className="form-check-label" htmlFor="rememberMe">
                    Remember me
                  </label>
                </div>
                <a href="#" style={{ color: "#139991", fontSize: "0.98em" }}>
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                className="btn w-100"
                style={{ background: "#139991", color: "#fff" }}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeLogin;