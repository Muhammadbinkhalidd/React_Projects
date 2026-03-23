import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// --- 1. Home Page Component ---
const Home = () => (
  <div style={{ padding: '20px' }}>
    <h1>Welcome to our Mini-Store</h1>
    <p>Browse our catalog and add items to your cart!</p>
    <Link to="/products" style={{ color: 'blue', fontWeight: 'bold' }}>Go to Products →</Link>
  </div>
);

// --- 2. Products Page Component ---
const Products = ({ addToCart }) => {
  const inventory = [
    { id: 1, name: "Laptop", price: 999 },
    { id: 2, name: "Smartphone", price: 599 },
    { id: 3, name: "Headphones", price: 199 },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Available Products</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        {inventory.map(item => (
          <div key={item.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 3. Cart Page Component ---
const Cart = ({ cartItems }) => {
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>{item.name} - ${item.price}</li>
            ))}
          </ul>
          <h3>Total: ${total}</h3>
          <Link to="/checkout"><button>Proceed to Checkout</button></Link>
        </>
      )}
    </div>
  );
};

// --- 4. Checkout Page Component ---
const Checkout = () => {
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    alert("Thank you! Your order has been placed.");
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Checkout Form</h2>
      <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
        <input type="text" placeholder="Full Name" required />
        <input type="text" placeholder="Shipping Address" required />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

// --- 5. Main App Component (The Container) ---
export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <Router>
      {/* Navigation Bar - Always Visible */}
      <nav style={{ padding: '15px', backgroundColor: '#333', color: 'white' }}>
        <Link to="/" style={{ color: 'white', marginRight: '20px' }}>Home</Link>
        <Link to="/products" style={{ color: 'white', marginRight: '20px' }}>Products</Link>
        <Link to="/cart" style={{ color: 'white' }}>Cart ({cart.length})</Link>
      </nav>

      {/* Page Routing Logic */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cartItems={cart} />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </Router>
  );
}