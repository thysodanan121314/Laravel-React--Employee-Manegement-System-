import { useContext } from "react"
import { AuthContext } from "../context/AdminAuth";
import { Navigate } from "react-router-dom"
import { CustomerAuthContext } from "../context/CustomerAuth";
export const AdminRequireAuth=({children})=>{
   const { user } = useContext(AuthContext);
    if(!user){
        return <Navigate to={`/admin/login`}/>
    }
    return children
}
export const EmployeeRequireAuth=({children})=>{
   const { customer } = useContext(CustomerAuthContext);
    if(!customer){
        return <Navigate to={`/employee/login`}/>
    }
    return children
}