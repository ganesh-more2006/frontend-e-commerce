import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Backend API call (Server chalu rakhna!)
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <header>
        <h1>Ganesh E-Shop</h1>
      </header>
      <main>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          {products.map((product) => (
            <div key={product._id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
              <img src={product.image} alt={product.name} style={{ width: '100%' }} />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <button style={{ background: '#000', color: '#fff', border: 'none', padding: '10px', cursor: 'pointer', width: '100%' }}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
