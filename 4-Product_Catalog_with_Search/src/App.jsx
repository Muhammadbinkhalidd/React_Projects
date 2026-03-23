import { useState } from 'react';

function App() {
  const products = [
    { id: 1, name: "Gaming Laptop", price: 1200, category: "Electronics" },
    { id: 2, name: "Wireless Mouse", price: 25, category: "Electronics" },
    { id: 3, name: "Coffee Mug", price: 15, category: "Home" },
    { id: 4, name: "Mechanical Keyboard", price: 80, category: "Electronics" },
    { id: 5, name: "Leather Journal", price: 30, category: "Stationery" },
    { id: 6, name: "Water Bottle", price: 20, category: "Home" },
    { id: 7, name: "IPhone", price: 600, category: "Electronics" },
    { id: 8, name: "Casio Watch", price: 80, category: "Watches" },
    { id: 9, name: "Silver Necklace", price: 380, category: "Jewellery" },
    { id: 10, name: "Milk", price: 5, category: "Home" }
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [maxPrice, setMaxPrice] = useState(1200); // Set to 1200 to show most items by default

  const filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price <= maxPrice;
    return matchesName && matchesPrice;
  });

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Product Catalog</h1>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', alignItems: 'center' }}>
        <div>
          <label>Search Name: </label><br/>
          <input
            type="text"
            placeholder="Type a name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px', marginTop: '5px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div>
          <label>Max Price: ${maxPrice}</label><br/>
          <input
            type="range"
            min="0"
            max="1200" 
            step="5"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            style={{ marginTop: '10px', width: '200px' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div 
              key={product.id} 
              style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', background: '#f9f9f9' }}
            >
              <h3 style={{ margin: '0 0 10px 0' }}>{product.name}</h3>
              <p style={{ margin: '5px 0', fontSize: '14px', color: '#666' }}>Category: {product.category}</p>
              <p style={{ fontWeight: 'bold', color: '#2c3e50', fontSize: '18px' }}>${product.price}</p>
            </div>
          ))
        ) : (
          <p style={{ color: 'red', gridColumn: '1 / -1' }}>No products match your search criteria.</p>
        )}
      </div>
    </div>
  );
}

export default App;