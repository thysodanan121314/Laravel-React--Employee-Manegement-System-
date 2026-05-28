// import Sidebar from "../../Component/Sidebar";
// import Header from "../../assets/common/Header";
// import Footer from "../../assets/common/Footer";
import { useEffect, useState } from "react";
// import { apiURL, token } from "../../Component/Http";
import { Link } from "react-router-dom";
import Footer from "../../common/Footer";
import Header from "../../common/Header";
import Sidebar from "../Admin/Sidebar";
import { apiURL, token } from "../context/Http";

const Show = () => {
  const [services, setServices] = useState([]);
  const fetchServices = async () => {
    const res = await fetch(apiURL + "category", {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token()}`,
      },
    });
    const result = await res.json();
    setServices(result.data);
    console.log(result);
  };
  const deleteService = async (id) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const res = await fetch(apiURL + "project/delete/" + id, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      if (result.status === true) {
        alert("Project deleted successfully");
        fetchServices(); // Refresh the list after deletion
      } else {
        alert("Failed to delete project");
      }
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);
  return (
    <>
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
                  <h4>Category List</h4>
                  <Link
                    to="/category/create"
                    className="btn btn-primary"
                    style={{
                      backgroundColor: "#e91e63",
                      borderColor: "#e91e63",
                    }}
                  >
                    Create
                  </Link>
                </div>

                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services &&
                      services.map((service, index) => (
                        <tr key={index}>
                          <td>{service.id}</td>
                          <td>{service.name}</td>
                          <td>{service.status == 1 ? "Active" : "Block"}</td>
                          <td>
                            <Link
                              to={`/category/edit/${service.id}`}
                              className="btn btn-primary me-2"
                            >
                              Edit
                            </Link>
                            <Link
                              onClick={() => deleteService(service.id)}
                              className="btn btn-danger"
                            >
                              Delete
                            </Link>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Show;
