// ResetPassword.jsx
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { apiURL } from "../context/Http";
import { Button } from "react-bootstrap";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ResetPassword = () => {
  const query = useQuery();
  const token = query.get("token");
  const email = query.get("email");

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email }
  });

  const onSubmit = async (data) => {
    data.token = token;
    const res = await fetch(apiURL + "reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (result.status) {
      toast.success("Password reset successful! You can now log in.");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input type="hidden" {...register("email")} />
      <div className="mb-3">
        <label>New Password</label>
        <input
          type="password"
          {...register("password", { required: "Password is required", minLength: 8 })}
          className={`form-control ${errors.password ? "is-invalid" : ""}`}
        />
        {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
      </div>
      <div className="mb-3">
        <label>Confirm Password</label>
        <input
          type="password"
          {...register("password_confirmation", { required: "Please confirm your password" })}
          className={`form-control ${errors.password_confirmation ? "is-invalid" : ""}`}
        />
        {errors.password_confirmation && <div className="invalid-feedback">{errors.password_confirmation.message}</div>}
      </div>
      <Button type="submit" className="btn btn-primary">Reset Password</Button>
    </form>
  );
};

export default ResetPassword;