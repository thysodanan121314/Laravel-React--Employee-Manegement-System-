import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // If using React Router
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Layout from '../common/Layout';
import { apiURL } from '../back-end/context/Http';
import { CartContext } from '../back-end/context/Cart';

const Product = () => {
  const { id } = useParams(); // expects route like /product/:id
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const {addToCart} = useContext(CartContext); // Assuming CartContext is defined and provides addToCart function
  const handleAddtoCart = () => {
  if (selectedSize.length > 0) {
    if (size == null) {
      alert("Please select a size");
    } else {
      addToCart(product, size);
      alert("Product added to cart successfully");
    }
  } else {
    addToCart(product, null);
    alert("Product added to cart successfully");
  }
};
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${apiURL}getProducts/${id}`);
        const result = await res.json();
        setProduct(result.data);
      } catch (err) {
        setProduct(null);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-lg text-gray-600">Loading Product...</div>
        </div>
      </Layout>
    );
  }

  const images = product.images && product.images.length > 0
    ? product.images.map(img => img.image)
    : ['/default-image.png'];

// Use full size objects
const sizes = product.sizes && product.sizes.length > 0
  ? product.sizes
  : [];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const selectImage = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white px-4 py-3">
          <div className="max-w-7xl mx-auto">
            <nav className="text-sm text-gray-500">
              <span className="hover:text-gray-700 cursor-pointer">Home</span>
              <span className="mx-2">/</span>
              <span className="hover:text-gray-700 cursor-pointer">Shop</span>
              <span className="mx-2">/</span>
              <span className="text-gray-400">{product.title}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side - Images */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Thumbnails */}
              <div className="flex lg:flex-col gap-2 order-2 lg:order-1">
                {images.map((thumb, index) => (
                  <button
                    key={index}
                    onClick={() => selectImage(index)}
                    className={`w-20 h-24 rounded-lg overflow-hidden border-2 transition-colors ${
                      currentImageIndex === index 
                        ? 'border-blue-500' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={`Product view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main image */}
              <div className="relative flex-1 order-1 lg:order-2">
                <div className="relative aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={images[currentImageIndex]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Navigation arrows */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center shadow-md transition-all"
                      >
                        <ChevronLeft className="w-5 h-5 text-gray-600" />
                      </button>
                      
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center shadow-md transition-all"
                      >
                        <ChevronRight className="w-5 h-5 text-gray-600" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right side - Product details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {product.title}
                </h1>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[1, 2, 3].map((star) => (
                      <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                    {[4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 text-gray-300" />
                    ))}
                  </div>
                  <span className="text-gray-600">10 Reviews</span>
                </div>
                {/* Price */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                  {product.compare_price && (
                    <span className="text-xl text-gray-500 line-through">${product.compare_price}</span>
                  )}
                </div>

                {/* Product features */}
                <div className="space-y-2 text-gray-700 mb-6">
                  <p>100% Original Products</p>
                  <p>Pay on delivery might be available</p>
                  <p>Easy 15 days returns and exchanges</p>
                  {product.description && <p>{product.description}</p>}
                </div>

                {/* Size selection */}
               {sizes.map((sizeObj) => (
  <button
    key={sizeObj.id}
    onClick={() => {
      setSelectedSize(sizeObj.name);
      setSize(sizeObj.name);
    }}
    className={`w-12 h-12 border-2 rounded-lg font-medium transition-colors ${
      selectedSize === sizeObj.name
        ? 'border-blue-500 bg-blue-50 text-blue-600'
        : 'border-gray-300 hover:border-gray-400'
    }`}
  >
    {sizeObj.name}
  </button>
))}

                {/* Add to cart button */}
                <button onClick={handleAddtoCart} className="w-full bg-cyan-400 hover:bg-cyan-500 text-white font-medium py-3 px-6 rounded-lg transition-colors mb-4">
                  ADD TO CART
                </button>

                {/* SKU */}
                <div className="text-gray-600">
                  <span className="font-medium">SKU:</span> {product.sku}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Product;