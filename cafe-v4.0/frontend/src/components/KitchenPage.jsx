import React, { useEffect, useState } from 'react';
import NavHeader from './NavHeader';
import { getJson } from '../api';

export default function KitchenPage() {
  const [orders, setOrders] = useState([]);

  async function loadKitchenOrders() {
    try {
      const data = await getJson('/api/kitchen/orders');
      setOrders(data);
    } catch (error) {
      console.error('Error loading kitchen orders:', error);
    }
  }

  useEffect(() => {
    loadKitchenOrders();
    const timer = setInterval(loadKitchenOrders, 5000);
    return () => clearInterval(timer);
  }, []);

  async function updateOrder(orderNumber, action) {
    try {
      await getJson(`/api/kitchen/orders/${orderNumber}/${action}`, {
        method: 'POST'
      });
      loadKitchenOrders();
    } catch (error) {
      console.error('Error updating order:', error);
      alert('Failed to update order status');
    }
  }

  function renderOrderCard(order) {
    const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;

    return (
      <div className={`order-card ${order.status}`} key={order.order_number}>
        <div className="order-header">
          <span className="order-number">{order.order_number}</span>
          <span className="order-time">{new Date(order.created_at).toLocaleTimeString()}</span>
        </div>
        <div className="order-customer">👤 {order.customer_name}</div>
        <ul className="order-items">
          {items.map((item, index) => (
            <li key={`${order.order_number}-${index}`}>{item.name} x{item.quantity}</li>
          ))}
        </ul>
        <div className="order-total">Total: €{Number(order.total_price).toFixed(2)}</div>
        <div className="order-actions">
          {order.status === 'ordered' && (
            <button className="action-btn start-btn" onClick={() => updateOrder(order.order_number, 'start')} type="button">
              Start Preparing
            </button>
          )}
          {order.status === 'preparing' && (
            <button className="action-btn ready-btn" onClick={() => updateOrder(order.order_number, 'ready')} type="button">
              Mark Ready
            </button>
          )}
          {order.status === 'ready' && (
            <button className="action-btn serve-btn" onClick={() => updateOrder(order.order_number, 'serve')} type="button">
              Serve Order
            </button>
          )}
        </div>
      </div>
    );
  }

  const ordered = orders.filter((order) => order.status === 'ordered');
  const preparing = orders.filter((order) => order.status === 'preparing');
  const ready = orders.filter((order) => order.status === 'ready');

  return (
    <div className="container">
      <NavHeader title="👨‍🍳 Kitchen Management" subtitle="Cafe Lumiere" />
      <main>
        <div className="kitchen-board">
          <div className="orders-column">
            <h3>📝 New Orders</h3>
            <div className="order-list">
              {ordered.length === 0 && <p className="empty-column">No new orders</p>}
              {ordered.map(renderOrderCard)}
            </div>
          </div>

          <div className="orders-column">
            <h3>👨‍🍳 Preparing</h3>
            <div className="order-list">
              {preparing.length === 0 && <p className="empty-column">Nothing preparing</p>}
              {preparing.map(renderOrderCard)}
            </div>
          </div>

          <div className="orders-column">
            <h3>✅ Ready</h3>
            <div className="order-list">
              {ready.length === 0 && <p className="empty-column">No orders ready</p>}
              {ready.map(renderOrderCard)}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
