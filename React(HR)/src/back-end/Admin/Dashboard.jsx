
// import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Header";
import Sidebar from "./Sidebar";

function Dashboard() {
  return (

    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      {/* Sidebar */}
     <Sidebar/>
      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Header */}
       <Header/>

        {/* Dashboard Content */}
        <div className="p-4">
          <h3 className="mb-4 fw-bold">Dashboard Overview for employee</h3>
          <div className="row mb-4">
            <div className="col-md-4 mb-3">
              <div className="d-flex align-items-center p-3 rounded" style={{ background: "#139991", color: "#fff" }}>
                <i className="bi bi-people-fill fs-2 me-3"></i>
                <div>
                  <div>Total Employees</div>
                  <h5 className="mb-0">4</h5>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="d-flex align-items-center p-3 rounded" style={{ background: "#ffc107", color: "#fff" }}>
                <i className="bi bi-building fs-2 me-3"></i>
                <div>
                  <div>Total Departments</div>
                  <h5 className="mb-0">3</h5>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="d-flex align-items-center p-3 rounded" style={{ background: "#dc3545", color: "#fff" }}>
                <i className="bi bi-cash-stack fs-2 me-3"></i>
                <div>
                  <div>Monthly Pay</div>
                  <h5 className="mb-0">$1900</h5>
                </div>
              </div>
            </div>
          </div>

          <h4 className="fw-bold mb-3">Leave Details</h4>
          <div className="row">
            <div className="col-md-3 mb-3">
              <div className="d-flex align-items-center p-3 rounded" style={{ background: "#139991", color: "#fff" }}>
                <i className="bi bi-file-earmark-text fs-2 me-3"></i>
                <div>
                  <div>Leave Applied</div>
                  <h5 className="mb-0">2</h5>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="d-flex align-items-center p-3 rounded" style={{ background: "#28a745", color: "#fff" }}>
                <i className="bi bi-check-circle fs-2 me-3"></i>
                <div>
                  <div>Leave Approved</div>
                  <h5 className="mb-0">2</h5>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="d-flex align-items-center p-3 rounded" style={{ background: "#ffc107", color: "#fff" }}>
                <i className="bi bi-hourglass-split fs-2 me-3"></i>
                <div>
                  <div>Leave Pending</div>
                  <h5 className="mb-0">1</h5>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="d-flex align-items-center p-3 rounded" style={{ background: "#dc3545", color: "#fff" }}>
                <i className="bi bi-x-circle fs-2 me-3"></i>
                <div>
                  <div>Leave Rejected</div>
                  <h5 className="mb-0">1</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;