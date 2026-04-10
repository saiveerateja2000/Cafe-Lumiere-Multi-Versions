import React, { useEffect, useState } from 'react';
import NavHeader from './NavHeader';
import { getJson } from '../api';

export default function DisplayPage() {
  const [orders, setOrders] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  async function loadDisplayOrders() {
    try {
      const data = await getJson('/api/display/orders');
      setOrders(data);
      setErrorMessage('');
    } catch (error) {
      console.error('Error loading display orders:', error);
      setErrorMessage('Connection error: Unable to load orders');
    }
  }

  useEffect(() => {
    loadDisplayOrders();
    const timer = setInterval(loadDisplayOrders, 3000);
    return () => clearInterval(timer);
  }, []);

  const readyOrders = orders.filter((order) => order.status === 'ready');
  const preparingOrders = orders.filter((order) => order.status === 'preparing');

  return (
    <div className="container">
      <NavHeader title="☕ Cafe Lumiere" subtitle="Order Status Board" />
      <main>
        {errorMessage && <div className="error-box">{errorMessage}</div>}
        <div className="display-board">
          <div className="display-section">
            <h3>🔔 Ready for Pickup</h3>
            <div className="display-list">
              {readyOrders.length === 0 && <p className="empty-column">No orders ready</p>}
              {readyOrders.map((order) => (
                <div className="display-card ready-card" key={order.order_number}>
                  <div className="display-order-number">{order.order_number}</div>
                  <div className="display-customer">{order.customer_name}</div>
                  <div className="display-note">✅ Ready!</div>
                </div>
              ))}
            </div>
          </div>

          <div className="display-section">
            <h3>👨‍🍳 Being Prepared</h3>
            <div className="display-list">
              {preparingOrders.length === 0 && <p className="empty-column">No orders being prepared</p>}
              {preparingOrders.map((order) => (
                <div className="display-card preparing-card" key={order.order_number}>
                  <div className="display-order-number">{order.order_number}</div>
                  <div className="display-customer">{order.customer_name}</div>
                  <div className="display-note preparing-text">👨‍🍳 Preparing...</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
