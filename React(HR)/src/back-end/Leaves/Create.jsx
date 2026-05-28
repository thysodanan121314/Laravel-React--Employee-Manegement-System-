
import { Link, useNavigate } from "react-router-dom";
// import { apiURL, token } from "../../Component/Http";
import { useForm } from "react-hook-form";
import {toast} from "react-toastify"
import Header from "../../common/Header";
import Sidebar from "../Admin/Sidebar";
import Footer from "../../common/Footer";
import { apiURL, token } from "../context/Http";
const Create = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
   
const formData = new FormData();
      formData.append('name', data.name);
      formData.append('status', data.status);
    const res = await fetch(apiURL + "category/store", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token()}`,
      },
       body: formData,
    });

    const result = await res.json();
    console.log(result);
    if (result.status === true) {
      navigate("/category/show");
      toast.success(result.message)
    } else {
      toast.error(result.message)
      // alert("Failed to create member");
    }
  };

  return (
    <div>
      <Header />
      <div className="container my-5">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9 dashboard">
            <div className="container-fluid">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4>Create Member</h4>
                <Link
                  to="/member/show"
                  className="btn btn-primary"
                  style={{
                    backgroundColor: "#e91e63",
                    borderColor: "#e91e63",
                  }}
                >
                  Back
                </Link>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
               
                <div className="mb-3">
                  <label className="form-label" htmlFor="job_title">Category name</label>
                  <input
                    {...register("name")}
                    className="form-control"
                    type="text"
                    id="job_title"
                    placeholder="Category name"
                  />
                </div>
               
                <div className="mb-3">
                  <label className="form-label" htmlFor="status">Status</label>
                  <select
                    {...register("status")}
                    className="form-control"
                    id="status"
                    defaultValue="1"
                  >
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                  </select>
                </div>
               
                <button
                  type="submit"
                  className="btn"
                  style={{
                    backgroundColor: "#e91e63",
                    color: "#fff",
                    border: "none",
                  }}
                >
                  SUBMIT
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Create;