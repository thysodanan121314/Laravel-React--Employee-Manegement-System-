import { Link } from "react-router-dom";

const Sidebar = () => {
 
  return (
    <div style={{ width: "260px", background: "#19202b", color: "#fff" }}>
        <div className="p-4 border-bottom" style={{ background: "#139991" }}>
          <h4 className="mb-0" style={{ fontFamily: "cursive" }}>Employee MS</h4>
        </div>
        <ul className="nav flex-column mt-3">
          <Link to={`/admin/dashboard`} className="nav-item">
            <a className="nav-link active" style={{ color: "#fff", background: "#139991" }}>
              <i className="bi bi-grid-1x2-fill me-2"></i> Dashboard
            </a>
          </Link>
          <Link to={`/employee/profile`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-people-fill me-2"></i> My Profile</a></Link>
          <Link to={`/leaves-employ/show`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-building me-2"></i> Leaves</a></Link>
          <Link to={`/salary-employ/show`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-calendar-check me-2"></i>Salary</a></Link>
          <Link to={`/employee/changePassword`} className="nav-item"><a className="nav-link" style={{ color: "#fff" }}><i className="bi bi-gear me-2"></i> Setting</a></Link>
        </ul>
      </div>
  );
};

export default Sidebar;