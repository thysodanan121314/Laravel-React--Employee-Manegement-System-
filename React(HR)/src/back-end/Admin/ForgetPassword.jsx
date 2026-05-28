// ForgotPassword.jsx
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiURL } from "../context/Http";
import { Button } from "react-bootstrap";

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const res = await fetch(apiURL + "forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (result.status) {
      toast.success("Reset link sent! Please check your email.");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-3">
        <label>Email</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          className={`form-control ${errors.email ? "is-invalid" : ""}`}
        />
        {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
      </div>
      <Button type="submit" className="btn btn-primary">Send Reset Link</Button>
    </form>
  );
};

export default ForgotPassword;