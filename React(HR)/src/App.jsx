import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./assets/CSS/style.scss";
// import Home from "./components/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/CSS/style.scss";
// import Shop from "./components/Shop";
// import Product from "./components/Product";
// import Cart from "./components/Cart";
// import CheckOut from "./components/CheckOut";
// import Login from "./back-end/Admin/login";
import Dashboard from "./back-end/Admin/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./back-end/Admin/login";
import LeaseShow from "./back-end/Leaves/Show";
import Create from "./back-end/Employees/Create";
import View from "./back-end/Employees/View";
import Edit from "./back-end/Employees/Edit";
import Salary from "./back-end/Employees/Salary";
import Leaves from "./back-end/Employees/Leaves";
import LeaveDetail from "./back-end/Leaves/Detail";
import Show from "./back-end/Employees/Show";
import CreateSalary from "./back-end/Salary/Create";
import ChangePasswordAdmin from "./back-end/Admin/ChangePasswordAdmin";
import DepartmentShow from "./back-end/Departments/Show";
import DepartmentsCreate from "./back-end/Departments/Create";
import LeaveTypeCreate from "./back-end/Leave-type/Create";
import LeaveTypeShow from "./back-end/Leave-type/Show";
import EmployeeLogin from "./back-end/Em-dashboard/login";
import { AdminRequireAuth, EmployeeRequireAuth} from "./back-end/Admin/AdminRequireAuth";
import EmployeeDashboard from "./back-end/Em-dashboard/Dashboard";
import EmployeeProfile from "./back-end/Em-dashboard/EmployeeProfile";
import LeaveEmployeeShow from "./back-end/Leave-Employee/Leave-employ-show";
import LeaveEmployeeCreate from "./back-end/Leave-Employee/Leave-employ-create";
import SalaryEmployeeShow from "./back-end/Salary-employ/ShowEmploySalary";
import LeavesShowAdmin from "./back-end/Leaves/Show";
import ChangePasswordEmployee from "./back-end/Em-dashboard/ChangePasswordAdmin";
import EditEmployee from "./back-end/Employees/Edit";
import ForgotPassword from "./back-end/Admin/ForgetPassword";
// import Show from "./back-end/Categories/Show";
// import Create from "./back-end/Categories/Create";
// import Edit from "./back-end/Categories/Edit";

// import ShowProduct from "./back-end/Product/Show";
// import CreateProduct from "./back-end/Product/Create";
// import EditProduct from "./back-end/Product/Edit";

// import ShowBrand from "./back-end/Brand/Show";
// import CreateBrand from "./back-end/Brand/Create";
// import EditBrand from "./back-end/Brand/Edit";
// import CustomerRegister from "./back-end/Admin/CustomerRegister";
// // import CustomerDashboard from "./back-end/Admin/CustomerDashboard";
// import OrderSuccess from "./components/OrderSuccess";
// // import Show from "./back-end/Categories/Show";
// // import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  return (
    <>
      <div>
        <ToastContainer />
        <BrowserRouter>
          <Routes>
            {/* <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product" element={<Product />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            {/* <Route path="/check" element={<CheckOut />} /> */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/forgetPassword" element={<ForgotPassword />} />
          <Route path="/employee/login" element={<EmployeeLogin />} />
            {/* <Route path="/register" element={<CustomerRegister />} />  */}

              <Route
              path="/admin/dashboard"
              element={
                <AdminRequireAuth> 
                  <Dashboard />
                 </AdminRequireAuth>
              }
            />
              <Route
              path="/employee/show"
              element={
                <AdminRequireAuth> 
                  <Show />
                </AdminRequireAuth>
              }
            />
              <Route
              path="/employee/create"
              element={
                 <AdminRequireAuth> 
                  <Create />
                </AdminRequireAuth>
              }
            />
              <Route
              path="/employee/edit/:id"
              element={
                 <AdminRequireAuth> 
                  <EditEmployee />
                </AdminRequireAuth>
              }
            />
              <Route
              path="/employee/view/:id"
              element={
                 <AdminRequireAuth> 
                  <View/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/employee/salary/:id"
              element={
                 <AdminRequireAuth> 
                  <Salary/>
                </AdminRequireAuth>
              }
            />
              
              <Route
              path="/edit"
              element={
                 <AdminRequireAuth> 
                  <Edit/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/leaves"
              element={
                 <AdminRequireAuth> 
                  <LeavesShowAdmin/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/admin/leave/view/:id"
              element={
                 <AdminRequireAuth> 
                  <LeaveDetail/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/salary"
              element={
                 <AdminRequireAuth> 
                  <Salary/>
                </AdminRequireAuth>
              }
            />

              <Route
              path="/leaves-type/show"
              element={
                 <AdminRequireAuth> 
                <LeaveTypeShow/>
                </AdminRequireAuth>
              }
              />
              <Route
              path="/leaves-type/create"
              element={
                 <AdminRequireAuth> 
                <LeaveTypeCreate/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/department/show"
              element={
                 <AdminRequireAuth> 
                  <DepartmentShow/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/department/create"
              element={
                 <AdminRequireAuth> 
                  <DepartmentsCreate/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/salary/create"
              element={
                 <AdminRequireAuth> 
                  <CreateSalary/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/salary/show"
              element={
                 <AdminRequireAuth> 
                  <CreateSalary/>
                </AdminRequireAuth>
              }
            />
              <Route
              path="/admin/password"
              element={
                 <AdminRequireAuth> 
                  <ChangePasswordAdmin/>
                </AdminRequireAuth>
              }
            />




            {/* Employee */}
             <Route
               path="/employee/dashboard"
               element={
               <EmployeeRequireAuth> 
                 <EmployeeDashboard />
               </EmployeeRequireAuth>
           }
           /> 
             <Route
               path="/employee/profile"
               element={
               <EmployeeRequireAuth> 
                 <EmployeeProfile />
               </EmployeeRequireAuth>
           }
           /> 
             <Route
              path="/leaves-employ/show"
              element={
                 <EmployeeRequireAuth> 
                  <LeaveEmployeeShow/>
                </EmployeeRequireAuth>
              }
            />
             <Route
              path="/leaves-employ/create"
              element={
                 <EmployeeRequireAuth> 
                  <LeaveEmployeeCreate/>
                </EmployeeRequireAuth>
              }
            />
             <Route
              path="/salary-employ/show"
              element={
                 <EmployeeRequireAuth> 
                  <SalaryEmployeeShow/>
                </EmployeeRequireAuth>
              }
            />
             <Route
              path="/employee/changePassword"
              element={
                 <EmployeeRequireAuth> 
                  <ChangePasswordEmployee/>
                </EmployeeRequireAuth>
              }
            />
              {/*
              <Route
              path="/orderSuccess/:id"
              element={
                <CustomerRequireAuth> 
                  <OrderSuccess />
                </CustomerRequireAuth>
              }
            /> */}
            {/* admin Dashboard */}
            {/* <Route
              path="/admin/dashboard"
              element={
                <AdminRequireAuth>
                  <Dashboard />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/category/show"
              element={
                <AdminRequireAuth>
                  <Show />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/category/create"
              element={
                <AdminRequireAuth>
                  <Create />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/category/edit/:id"
              element={
                <AdminRequireAuth>
                  <Edit />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/product/show"
              element={
                <AdminRequireAuth>
                  <ShowProduct />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/product/create"
              element={
                <AdminRequireAuth>
                  <CreateProduct />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/product/edit/:id"
              element={
                <AdminRequireAuth>
                  <EditProduct />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/brand/show"
              element={
                <AdminRequireAuth>
                  <ShowBrand />
                </AdminRequireAuth>
              }
            />
            <Route
              path="/brand/create"
              element={
                <AdminRequireAuth>
                  <CreateBrand />
                </AdminRequireAuth>
              }
            /> */}
            {/* <Route
              path="/brand/edit/:id"
              element={
                <AdminRequireAuth>
                  <EditBrand />
                </AdminRequireAuth>
              }
            /> */}
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
