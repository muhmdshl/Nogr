import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      if (error.response?.status === 404) {
        navigate('/products');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const result = await addToCart(product.id, quantity);
    if (result.success) {
      alert('Product added to cart!');
    } else {
      alert(result.message);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
        Product not found.
      </div>
    );
  }

  return (
    <div className="container">
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-secondary"
        style={{ marginBottom: '20px' }}
      >
        ← Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
        <div>
          <img 
            src={product.image_url || 'https://via.placeholder.com/500x400'} 
            alt={product.name}
            style={{ width: '100%', borderRadius: '8px' }}
          />
        </div>

        <div>
          <h1>{product.name}</h1>
          <p style={{ color: '#666', fontSize: '18px', margin: '20px 0' }}>
            {product.description}
          </p>
          
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff', margin: '20px 0' }}>
            ${product.price}
          </div>

          {product.category_name && (
            <p style={{ margin: '10px 0' }}>
              <strong>Category:</strong> {product.category_name}
            </p>
          )}

          <p style={{ margin: '10px 0' }}>
            <strong>Stock:</strong> {product.stock_quantity} available
          </p>

          {product.stock_quantity > 0 ? (
            <div style={{ margin: '30px 0' }}>
              <div className="form-group">
                <label className="form-label">Quantity:</label>
                <select 
                  value={quantity} 
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="form-control"
                  style={{ maxWidth: '100px' }}
                >
                  {[...Array(Math.min(10, product.stock_quantity))].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
              </div>

              <button 
                onClick={handleAddToCart}
                className="btn btn-primary"
                style={{ padding: '15px 30px', fontSize: '18px' }}
              >
                Add to Cart
              </button>
            </div>
          ) : (
            <div style={{ margin: '30px 0' }}>
              <button 
                disabled
                className="btn btn-secondary"
                style={{ padding: '15px 30px', fontSize: '18px' }}
              >
                Out of Stock
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;