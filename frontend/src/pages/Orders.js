import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Orders = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
        <h2>Please login to view your orders</h2>
        <button 
          onClick={() => navigate('/login')} 
          className="btn btn-primary"
        >
          Login
        </button>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107';
      case 'processing': return '#17a2b8';
      case 'shipped': return '#007bff';
      case 'delivered': return '#28a745';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
        Loading orders...
      </div>
    );
  }

  return (
    <div className="container">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3>No orders found</h3>
          <p>You haven't placed any orders yet.</p>
          <button 
            onClick={() => navigate('/products')} 
            className="btn btn-primary"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div style={{ marginTop: '20px' }}>
          {orders.map(order => (
            <div key={order.id} className="card" style={{ marginBottom: '20px' }}>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3>Order #{order.id}</h3>
                    <p style={{ color: '#666', margin: '5px 0' }}>
                      Placed on: {new Date(order.created_at).toLocaleDateString()}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Items:</strong> {order.items}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Shipping Address:</strong> {order.shipping_address}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Payment Method:</strong> {order.payment_method.replace('_', ' ').toUpperCase()}
                    </p>
                  </div>
                  
                  <div style={{ textAlign: 'right' }}>
                    <div 
                      style={{ 
                        backgroundColor: getStatusColor(order.status),
                        color: 'white',
                        padding: '5px 15px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        marginBottom: '10px',
                        textTransform: 'uppercase'
                      }}
                    >
                      {order.status}
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
                      ${parseFloat(order.total_amount).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;