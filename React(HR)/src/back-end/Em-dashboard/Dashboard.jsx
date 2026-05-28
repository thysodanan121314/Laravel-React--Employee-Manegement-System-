// import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Header";
import Sidebar from "./Sidebar";

function EmployeeDashboard() {
  return (
    <div
      className="d-flex"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}
    >
      {/* Sidebar */}
      <Sidebar />
      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Header */}
        <Header />

        {/* Dashboard Content */}
        <div className="p-4">
          <h2 className="mb-4">Employee Dashboard</h2>
          <p>Welcome to the Employee Management System Dashboard.</p>
          <p>Here you can manage employees, departments, leaves, and more.</p>
          {/* Add more dashboard content here */}
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
