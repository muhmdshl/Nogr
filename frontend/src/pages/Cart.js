import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal, 
    clearCart,
    loading 
  } = useCart();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
        <h2>Please login to view your cart</h2>
        <button 
          onClick={() => navigate('/login')} 
          className="btn btn-primary"
        >
          Login
        </button>
      </div>
    );
  }

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = async () => {
    if (!shippingAddress.trim()) {
      alert('Please enter a shipping address');
      return;
    }

    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    try {
      setCheckoutLoading(true);
      const response = await axios.post('/api/orders/create', {
        shipping_address: shippingAddress,
        payment_method: paymentMethod
      });

      alert(`Order created successfully! Order ID: ${response.data.order_id}`);
      clearCart();
      navigate('/orders');
    } catch (error) {
      alert(error.response?.data?.message || 'Checkout failed');
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
        Loading cart...
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3>Your cart is empty</h3>
          <button 
            onClick={() => navigate('/products')} 
            className="btn btn-primary"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
          {/* Cart Items */}
          <div>
            {cartItems.map(item => (
              <div key={item.product_id} className="cart-item">
                <img 
                  src={item.image_url || 'https://via.placeholder.com/80x80'} 
                  alt={item.name}
                  className="cart-item-image"
                />
                
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.name}</h3>
                  <div className="cart-item-price">${item.price}</div>
                  
                  <div className="quantity-controls">
                    <button 
                      onClick={() => handleQuantityChange(item.product_id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span style={{ padding: '0 15px' }}>{item.quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(item.product_id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  
                  <div style={{ fontWeight: 'bold', marginTop: '10px' }}>
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>

                <button 
                  onClick={() => removeFromCart(item.product_id)}
                  className="btn btn-danger"
                  style={{ marginLeft: 'auto' }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary & Checkout */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            
            <div style={{ margin: '20px 0', fontSize: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <hr />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '20px' }}>
                <span>Total:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Shipping Address:</label>
              <textarea 
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="form-control"
                rows="3"
                placeholder="Enter your shipping address"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Payment Method:</label>
              <select 
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="form-control"
              >
                <option value="credit_card">Credit Card</option>
                <option value="debit_card">Debit Card</option>
                <option value="paypal">PayPal</option>
                <option value="cash_on_delivery">Cash on Delivery</option>
              </select>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={checkoutLoading}
              className="btn btn-success"
              style={{ width: '100%', padding: '15px', fontSize: '18px' }}
            >
              {checkoutLoading ? 'Processing...' : 'Checkout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;