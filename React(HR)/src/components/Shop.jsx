import { useEffect, useState } from "react";
import Layout from "../common/Layout";
import { apiURL } from "../back-end/context/Http";
import { Link } from "react-router-dom";

const Shop = () => {
  const [products, setProduct] = useState([]);
  const [brands, setBrand] = useState([]);
  const [categories, setCategory] = useState([]);
  const [catChecked, setCatChecked] = useState([]);
  const [brandChecked, setBrandChecked] = useState([]);

  const fetchLatestProduct = async () => {
    let search = [];
    let params = "";
    if (catChecked.length > 0) {
      search.push(['category', catChecked.join(",")]);
    }
    if (brandChecked.length > 0) {
      search.push(['brand', brandChecked.join(",")]);
    }
    if (search.length > 0) {
      params = new URLSearchParams(search).toString();
    }
    console.log(params);
    const res = await fetch(`${apiURL}getProduct?${params}`, {
      method: "GET",
    });
    const result = await res.json();
    setProduct(result.data);
  };

  const fetchLatestCategory = async () => {
    const res = await fetch(apiURL + "getCategory", {
      method: "GET",
    });
    const result = await res.json();
    setCategory(result.data);
  };

  const fetchLatestBrand = async () => {
    const res = await fetch(apiURL + "getBrand", {
      method: "GET",
    });
    const result = await res.json();
    setBrand(result.data);
  };

  const handleCategory = (e) => {
    const { checked, value } = e.target;
    if (checked) {
      setCatChecked((prev) => [...prev, value]);
    } else {
      setCatChecked((prev) => prev.filter((id) => id !== value));
    }
  };

  const handleBrand = (e) => {
    const { checked, value } = e.target;
    if (checked) {
      setBrandChecked((prev) => [...prev, value]);
    } else {
      setBrandChecked((prev) => prev.filter((id) => id !== value));
    }
  };

  useEffect(() => {
    fetchLatestCategory();
    fetchLatestBrand();
  }, []);

  useEffect(() => {
    fetchLatestProduct();
    // eslint-disable-next-line
  }, [catChecked, brandChecked]);

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center space-x-2 text-sm text-gray-600">
              <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
              <span>/</span>
              <span className="text-gray-900 font-medium">Shop</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="space-y-6">
                {/* Categories Filter */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                  <div className="space-y-3 flex-col">
                    {categories.map((category) => (
                      <div key={category.id} className="flex">
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            value={category.id}
                            onChange={handleCategory}
                            checked={catChecked.includes(String(category.id))}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="ml-3 text-gray-700">{category.name}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Brands Filter */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Brands</h3>
                  <div className="space-y-3 flex-col">
                    {brands.map((brand) => (
                      <div key={brand.id}>
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            value={brand.id}
                            onChange={handleBrand}
                            checked={brandChecked.includes(String(brand.id))}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="ml-3 text-gray-700">{brand.name}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Men is Collection</h2>
                <div className="flex items-center space-x-4">
                  <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Sort by: Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest First</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Link to={`/product/${product.id}`}
                    key={product.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
                  >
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
                    </div>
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

              <div className="text-center mt-12">
                <button className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg">
                  Load More Products
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Shop;