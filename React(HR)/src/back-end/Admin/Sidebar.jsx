import { Link } from "react-router-dom";

const Sidebar = () => {
 
  return (
    <div style={{ width: "260px", background: "#19202b", color: "#fff" }}>
        <div className="p-4 border-bottom" style={{ background: "#139991" }}>
          <h4 className="mb-0" style={{ fontFamily: "cursive" }}>Employee MS</h4>
        </div>
        <ul className="nav flex-column mt-3">
          <Link to={`/admin/dashboard`} className="nav-item">
            <a className="nav-link">
              <i className="bi bi-grid-1x2-fill me-2"></i> Dashboard
            </a>
          </Link>
          <Link to={`/employee/show`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-people-fill me-2"></i> Employees</a></Link>
          <Link to={`/department/show`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-building me-2"></i> Departments</a></Link>
          <Link to={`/leaves`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-calendar-check me-2"></i> Leaves</a></Link>
          <Link to={`/leaves-type/show`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-calendar-check me-2"></i> Leaves-type</a></Link>
          <Link to={`/salary/show`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-currency-dollar me-2"></i> Salary</a></Link>
          <Link to={`/admin/password`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-gear me-2"></i> Setting</a></Link>
        </ul>
      </div>
  );
};

export default Sidebar;