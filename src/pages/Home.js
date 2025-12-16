import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      // Get first 6 products as featured
      setFeaturedProducts(response.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Welcome to Our Store</h1>
          <p>Discover amazing products at great prices</p>
          <Link to="/products" className="btn btn-primary">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container">
        <h2 style={{ textAlign: 'center', margin: '40px 0 20px' }}>
          Featured Products
        </h2>
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            Loading products...
          </div>
        ) : (
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="card">
                <img 
                  src={product.image_url || 'https://via.placeholder.com/300x200'} 
                  alt={product.name}
                  className="card-img"
                />
                <div className="card-body">
                  <h3 className="card-title">{product.name}</h3>
                  <p className="card-text">
                    {product.description?.substring(0, 100)}...
                  </p>
                  <div className="card-price">${product.price}</div>
                  <Link 
                    to={`/products/${product.id}`} 
                    className="btn btn-primary"
                    style={{ marginTop: '10px' }}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;