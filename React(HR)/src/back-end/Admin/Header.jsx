import { useContext } from "react";
import { AuthContext } from "../context/AdminAuth";
import { useNavigate } from "react-router-dom";

const Header = () => {
   const { logout } = useContext(AuthContext);
   const navigate = useNavigate();

const handleLogout = () => {
    logout();
    navigate('/admin/login'); // Change to your login route if different
  };

  return (
   <div className="d-flex justify-content-between align-items-center p-3" style={{ background: "#139991", color: "#fff" }}>
          <span>Welcome, Admin</span>
          <button onClick={handleLogout} className="btn btn-dark">Logout</button>
        </div>
  )
}

export default Header
