// // import Footer from "../../assets/common/Footer";
// // import Sidebar from "../../Component/Sidebar";
// // import Header from "../../assets/common/Header";
// import { Link, useNavigate, useParams } from "react-router-dom";
// // import { apiURL, token } from "../../Component/Http";
// import { useForm } from "react-hook-form";
// import { useEffect, useState } from "react";
// import Header from "../../common/Header";
// import Sidebar from "../Admin/Sidebar";
// import Footer from "../../common/Footer";
// import { apiURL, token } from "../context/Http";
// import { toast } from "react-toastify";

// const Edit = () => {
//  const navigate = useNavigate();
// const params = useParams();
// const [imageURL, setImageURL] = useState(null); // For displaying current image

// const {
//   register,
//   handleSubmit,
//   reset,
//   formState: { errors },
// } = useForm();

// // Fetch project data on load
// useEffect(() => {
//   const fetchData = async () => {
//     const res = await fetch(apiURL + "category/edit/" + params.id, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//         Authorization: `Bearer ${token()}`,
//       },
//     });
//     const result = await res.json();
//     console.log(result);
//     if (result.status === true) {
//       reset({
//         name: result.data.name || "",
       
//         status: String(result.data.status ?? "1"),
//       });
//       setImageURL(result.data.image); // Store image URL
//     }
//   };
//   fetchData();
// }, [params.id, reset]);

// const onSubmit = async (data) => {
//   const formData = new FormData();
//   formData.append("name", data.name);
  
//   formData.append("status", data.status);

//   if (data.image && data.image[0]) {
//     formData.append("image", data.image[0]); // Optional new image upload
//   }

//   const res = await fetch(apiURL + "brand/update/" + params.id, {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${token()}`,
//     },
//     body: formData,
//   });

//   const result = await res.json();
//   if (result.status === true) {
//     // alert("Project updated successfully");
//     toast.success(result.message)
//     navigate("/brand/show");
//   } else {
//     alert("Failed to update project");
//   }
// };
//   return (
//     <div>
//       <Header />
//       <div className="container my-5">
//         <div className="row">
//           <div className="col-md-3">
//             <Sidebar />
//           </div>
//           <div className="col-md-9 dashboard">
//             <div className="container-fluid">
//               <div className="d-flex justify-content-between align-items-center mb-3">
//                 <h4>Edit Brand</h4>
//                 <Link
//                   to="/brand/show"
//                   className="btn btn-primary"
//                   style={{ backgroundColor: "#e91e63", borderColor: "#e91e63" }}
//                 >
//                   Back
//                 </Link>
//               </div>
//               <form
//                 onSubmit={handleSubmit(onSubmit)}
//                 encType="multipart/form-data"
//               >
//                 <div className="mb-3">
//                   <label className="form-label" htmlFor="title">
//                     Name
//                   </label>
//                   <input
//                     {...register("name")}
//                     className="form-control"
//                     type="text"
//                     name="title"
//                     placeholder="Dummy project title"
//                   />
//                 </div>
               
//                 <div className="mb-3">
//                   <label className="form-label" htmlFor="status">
//                     Status
//                   </label>
//                   <select
//                     {...register("status")}
//                     className="form-control"
//                     name="status"
//                     defaultValue="1"
//                   >
//                     <option value="1">Active</option>
//                     <option value="0">Block</option>
//                   </select>
//                 </div>
//                 {imageURL && (
//                   <div className="mb-3">
//                     <label className="form-label">Current Image</label>
//                     <div>
//                       <img
//                         src={imageURL}
//                         alt="Service"
//                         style={{ maxWidth: "200px" }}
//                       />
//                     </div>
//                   </div>
//                 )}
              
                
//                 <button
//                   type="submit"
//                   className="btn"
//                   style={{
//                     backgroundColor: "#e91e63",
//                     color: "#fff",
//                     border: "none",
//                   }}
//                 >
//                   Update
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Edit;



// import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Admin/Sidebar";

const DepartmentsEdit = ( ) => {
  

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Sidebar />
      <div className="flex-grow-1">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center p-3" style={{ background: "#139991", color: "#fff" }}>
          <span>Welcome, Admin</span>
          <button className="btn btn-dark">Logout</button>
        </div>
        {/* Edit Department Card */}
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
          <form
            className="bg-white rounded shadow p-4"
            style={{ width: 370, minWidth: 300 }}
            // onSubmit={}
          >
            <h4 className="fw-bold text-center mb-4">Edit Department</h4>
            <div className="mb-3">
              <label className="form-label">Department Name</label>
              <input
                className="form-control"
                name="name"
                // value={form.name}
                // onChange={handleChange}
                // required
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                // value={form.description}
                // onChange={handleChange}
                // rows={3}
              />
            </div>
            <button
              className="btn w-100"
              style={{ background: "#139991", color: "#fff" }}
              type="submit"
            >
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DepartmentsEdit;