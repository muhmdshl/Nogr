import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      fetchProductsByCategory(selectedCategory);
    } else {
      fetchProducts();
    }
  }, [selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/products/categories/all');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProductsByCategory = async (categoryId) => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/products/category/${categoryId}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products by category:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    const result = await addToCart(productId, 1);
    if (result.success) {
      alert('Product added to cart!');
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="container">
      <h1>Products</h1>
      
      {/* Category Filter */}
      <div style={{ margin: '20px 0' }}>
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="form-control"
          style={{ maxWidth: '200px' }}
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          Loading products...
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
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
                <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                  <Link 
                    to={`/products/${product.id}`} 
                    className="btn btn-secondary"
                  >
                    View Details
                  </Link>
                  <button 
                    onClick={() => handleAddToCart(product.id)}
                    className="btn btn-primary"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          No products found.
        </div>
      )}
    </div>
  );
};

export default Products;