import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiURL, token, Usertoken } from "../context/Http";
import Sidebar from "../Em-dashboard/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";


const LeaveEmployeeCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [leaveTypes, setLeaveTypes] = useState([]);

useEffect(() => {
  fetch(apiURL + "leave-report/getLeave") // or whatever your endpoint is
    .then(res => res.json())
    .then(data => {
      if (data.status) setLeaveTypes(data.leave_types);
    });
}, []);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);

    // Map leave type to backend expected value if needed
    // If you are using a leave_id, replace this with value accordingly
    const payload = {
      leave_id: data.leave_id , // Default to 1 for demo, replace with selected leave's id in real use
      leave_date: data.fromDate,
      start_work: data.toDate,
    //   leave_type: leaveTypes.find(t => t.value === data.leaveType)?.label || "Casual Leave",
      reason: data.description, // If you want to include reason
      // status: "pending"
      // approved_date: null
    };

    try {
      const res = await fetch(apiURL + "leave-report/store", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${Usertoken()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.status === true) {
        toast.success(result.message || "Leave request submitted!");
        reset();
        navigate("/leaves-employ/show");
      } else {
        toast.error(result.message || "Failed to request leave");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
          <button className="btn btn-dark" onClick={()=>{
            localStorage.removeItem("userInfo");
            navigate("/employee/login");
          }}>Logout</button>
        </div>
        {/* Request for Leave Card */}
        <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: "85vh" }}>
          <form
            className="bg-white rounded shadow p-4"
            style={{ minWidth: 400, maxWidth: 540, width: "100%" }}
            onSubmit={handleSubmit(onSubmit)}
          >
            <h4 className="fw-bold mb-4 text-center">Request for Leave</h4>
            {/* Leave Type */}
            <div className="mb-3">
              <label className="form-label" htmlFor="leaveType">
                Leave Type
              </label>
             <select
  {...register("leave_id", { required: true })}
  className="form-select"
>
  <option value="">Select Leave Type</option>
  {leaveTypes.map(type => (
    <option key={type.id} value={type.id}>
      {type.name}
    </option>
  ))}
</select>
              {errors.leaveType && <div className="text-danger mt-1">Leave type is required.</div>}
            </div>
            {/* Date Range */}
            <div className="row mb-3">
              <div className="col">
                <label className="form-label" htmlFor="fromDate">
                  From Date
                </label>
                <input
                  type="date"
                  className="form-control"
                  id="fromDate"
                  {...register("fromDate", { required: true })}
                />
                {errors.fromDate && <div className="text-danger mt-1">From date is required.</div>}
              </div>
              <div className="col">
                <label className="form-label" htmlFor="toDate">
                  To Date
                </label>
                <input
                  type="date"
                  className="form-control"
                  id="toDate"
                  {...register("toDate", { required: true })}
                />
                {errors.toDate && <div className="text-danger mt-1">To date is required.</div>}
              </div>
            </div>
            {/* Description (optional, can be enabled in backend if needed) */}
            <div className="mb-4">
              <label className="form-label" htmlFor="description">
                Description
              </label>
              <input
                type="text"
                className="form-control"
                id="description"
                placeholder="Reason"
                {...register("description")}
              />
            </div>
            <button
              type="submit"
              className="btn w-100"
              style={{ background: "#20b2aa", color: "#fff", fontWeight: 500 }}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Add Leave"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LeaveEmployeeCreate;