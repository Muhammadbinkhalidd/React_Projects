import { useState } from 'react';

export default function App() {
  // 1. Initial State (Simulating items already added)
  const [cart, setCart] = useState([
    { id: 1, name: "Wireless Earbuds", price: 50, quantity: 1 },
    { id: 2, name: "Smart Watch", price: 150, quantity: 1 },
  ]);

  // 2. Increase Quantity
  const updateQuantity = (id, amount) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        // Prevent quantity from going below 1
        const newQty = item.quantity + amount;
        return { ...item, quantity: newQty < 1 ? 1 : newQty };
      }
      return item;
    }));
  };

  // 3. Remove Item
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // 4. Calculate Total
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px' }}>
          {cart.map(item => (
            <div key={item.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '10px 0', 
              borderBottom: '1px solid #eee' 
            }}>
              <div>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p style={{ color: '#666' }}>${item.price} each</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                
                <button 
                  onClick={() => removeItem(item.id)} 
                  style={{ marginLeft: '20px', color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <h2 style={{ color: '#2c3e50' }}>Total: ${total.toFixed(2)}</h2>
            <button style={{ 
              padding: '10px 20px', 
              background: '#28a745', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px',
              cursor: 'pointer'
            }}>
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}