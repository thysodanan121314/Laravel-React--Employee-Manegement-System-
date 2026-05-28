import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import "./index.css";
import AuthProvider from './back-end/context/AdminAuth.jsx';
// import AuthProvider from './back-end/context/AdminAuth.jsx';
// import { CartProvider } from './back-end/context/Cart.jsx';
import CustomerAuth from './back-end/context/CustomerAuth.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
     <CustomerAuth> 
    {/* <CartProvider> */}
    <App />
    {/* </CartProvider> */}
     </CustomerAuth>
     </AuthProvider>
  </StrictMode>,
)
