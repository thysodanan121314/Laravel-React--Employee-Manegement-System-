import { useState, createContext } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartData, setCartData] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const saveCart = (data) => {
    setCartData(data);
    localStorage.setItem("cart", JSON.stringify(data));
  };

  const addToCart = (product, size = null) => {
    let updatedCart = [...cartData];

    const image_url = product.images && product.images.length > 0
      ? product.images.map(img => img.image)
      : ['/default-image.png'];

    const newItem = {
      id: `${product.id}-${Math.floor(Math.random() * 10000000)}`,
      product_id: product.id,
      size: size,
      title: product.title,
      price: product.price,
      qty: 1,
      image_url: image_url
    };

    const isProductExist = updatedCart.find(
      item => item.product_id === product.id && item.size === size
    );

    if (isProductExist) {
      updatedCart = updatedCart.map(item =>
        item.product_id === product.id && item.size === size
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    } else {
      updatedCart.push(newItem);
    }

    saveCart(updatedCart);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      const updatedCart = cartData.map(item =>
        item.id === id ? { ...item, qty: quantity } : item
      );
      saveCart(updatedCart);
    }
  };

  const removeFromCart = (id) => {
    const updatedCart = cartData.filter(item => item.id !== id);
    saveCart(updatedCart);
  };

  const shipping = () => 0;

  const subTotal = () =>
    cartData.reduce((total, item) => total + item.qty * item.price, 0);

  const grandTotal = () => subTotal() + shipping();

  return (
    <CartContext.Provider
      value={{ cartData, addToCart, updateQuantity, removeFromCart, shipping, subTotal, grandTotal }}
    >
      {children}
    </CartContext.Provider>
  );
};
