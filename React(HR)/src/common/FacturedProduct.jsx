import { useEffect, useState } from "react";
import { apiURL } from "../back-end/context/Http";
import { Link } from "react-router-dom";

const FacturedProduct = () => {
 const [products, setServices] = useState([]);
 
   const fetchLatestServices = async () => {
     const res = await fetch(apiURL + "showProductLimit?limit=4", {
       method: "GET",
     });
     const result = await res.json();
     console.log(result);
     setServices(result.data);
   };
 
   useEffect(() => {
     fetchLatestServices();
   }, []);
 
   return (
     <section className="py-5 bg-gray-50">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         {/* Section Header */}
         <div className="mb-12">
           <div className="inline-block px-6 py-2 rounded-md text-lg font-semibold mb-4">
             New Arrivals
           </div>
         </div>
 
         {/* Products Grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
           {products.map((product) => (
             <Link to={`/product/${product.id}`}
               key={product.id}
               className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
             >
               {/* Product Image */}
               <div className="relative overflow-hidden">
                 <img
                   src={
                     product.images && product.images.length > 0
                       ? product.images[0].image
                       : "/default-image.png"
                   }
                   className="w-full h-84 object-cover group-hover:scale-105 transition-transform duration-300"
                   alt={product.title}
                 />
                 {product.discount && (
                   <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
                     SALE
                   </div>
                 )}
                 {/* Hover Overlay */}
               </div>
 
               {/* Product Info */}
               <div className="p-4">
                 <h3 className="text-gray-800 font-medium text-sm mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                   {product.title}
                 </h3>
                 <div className="flex items-center space-x-2">
                   <span className="text-lg font-bold text-gray-900">
                     ${product.price}
                   </span>
                   {product.compare_price && (
                     <span className="text-sm text-gray-500 line-through">
                       ${product.compare_price}
                     </span>
                   )}
                 </div>
               </div>
             </Link>
           ))}
         </div>
 
         {/* View All Button */}
         <div className="text-center">
           <button className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg">
             View All Products
             <svg
               className="ml-2 w-4 h-4"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24"
             >
               <path
                 strokeLinecap="round"
                 strokeLinejoin="round"
                 strokeWidth={2}
                 d="M9 5l7 7-7 7"
               />
             </svg>
           </button>
         </div>
       </div>
     </section>
   );
}

export default FacturedProduct
