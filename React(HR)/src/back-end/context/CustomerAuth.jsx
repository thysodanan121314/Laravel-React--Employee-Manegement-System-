import { createContext, useState } from "react";
export const CustomerAuthContext = createContext(null);

const CustomerAuth = ({ children }) => {
    const userInfo = localStorage.getItem("userInfo");
    const [customer, setUser] = useState(userInfo ? JSON.parse(userInfo) : null);

    const loginCustomer = (user) => {
        localStorage.setItem("userInfo", JSON.stringify(user));
        setUser(user);
    };

    const logout = () => {
        localStorage.removeItem("userInfo");
        setUser(null);
    };

    return (
        <CustomerAuthContext.Provider value={{ customer, loginCustomer, logout }}>
            {children}
        </CustomerAuthContext.Provider>
    );
};

export default CustomerAuth;