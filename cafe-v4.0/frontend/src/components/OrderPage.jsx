import React, { useEffect, useMemo, useState } from 'react';
import NavHeader from './NavHeader';
import { CATEGORIES, MENU } from '../menu';
import { getJson } from '../api';

const ORDER_STATUSES = ['ordered', 'preparing', 'ready', 'served'];

function statusId(status) {
  return `status${status.charAt(0).toUpperCase()}${status.slice(1)}`;
}

export default function OrderPage() {
  const [activeCategory, setActiveCategory] = useState('coffee');
  const [customerName, setCustomerName] = useState('');
  const [cart, setCart] = useState([]);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  useEffect(() => {
    if (!confirmedOrder?.order_number) {
      return undefined;
    }

    const timer = setInterval(async () => {
      try {
        const order = await getJson(`/api/orders/${confirmedOrder.order_number}`);
        setConfirmedOrder((prev) => ({ ...prev, status: order.status }));
        if (order.status === 'served') {
          clearInterval(timer);
        }
      } catch (error) {
        console.error('Error checking order status:', error);
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [confirmedOrder?.order_number]);

  function addItem(menuItem) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.id === menuItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: menuItem.id, name: menuItem.name, price: menuItem.price, quantity: 1 }];
    });
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  async function placeOrder() {
    const normalizedName = customerName.trim();

    if (!normalizedName) {
      alert('Please enter your name');
      return;
    }

    if (cart.length === 0) {
      alert('Please add items to your cart');
      return;
    }

    try {
      const order = await getJson('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: normalizedName,
          items: cart,
          total_price: totalPrice
        })
      });
      setConfirmedOrder(order);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  }

  function newOrder() {
    setConfirmedOrder(null);
    setCart([]);
    setCustomerName('');
  }

  const visibleMenu = MENU.filter((item) => item.category === activeCategory);

  return (
    <div className="container">
      <NavHeader title="☕ Cafe Lumiere" subtitle="Bienvenue • Welcome" />
      <main>
        {!confirmedOrder && (
          <div className="order-section">
            <div className="menu-side">
              <h2>Our Menu</h2>
              <div className="customer-info">
                <input
                  id="customerName"
                  placeholder="✍️ Your Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div className="category-tabs">
                {CATEGORIES.map((category) => (
                  <button
                    className={`tab-btn ${activeCategory === category.key ? 'active' : ''}`}
                    key={category.key}
                    onClick={() => setActiveCategory(category.key)}
                    type="button"
                  >
                    {category.icon} {category.label}
                  </button>
                ))}
              </div>

              <div className="category-grid active">
                {visibleMenu.map((item) => {
                  const inCart = cart.find((cartItem) => cartItem.id === item.id);
                  return (
                    <div className="menu-card" key={item.id} onClick={() => addItem(item)}>
                      <div className="card-icon">{item.icon}</div>
                      <div className="card-name">{item.name}</div>
                      <div className="card-price">€{item.price.toFixed(2)}</div>
                      <div className={`card-badge ${inCart ? 'show' : ''}`}>{inCart?.quantity ?? 0}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="cart-side">
              <h2>Your Order</h2>
              <div className="cart-content">
                <div className="cart-items-list">
                  {cart.length === 0 && <div className="empty-state">Your cart is empty</div>}
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <span className="cart-item-name">{item.name}</span>
                      <span className="cart-item-quantity">x{item.quantity}</span>
                      <span className="cart-item-price">€{(item.price * item.quantity).toFixed(2)}</span>
                      <button className="remove-btn" onClick={() => removeItem(item.id)} type="button">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total</span>
                    <strong>€{totalPrice.toFixed(2)}</strong>
                  </div>
                  <button className="place-order-btn" onClick={placeOrder} type="button">
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {confirmedOrder && (
          <div className="order-confirmation">
            <h2>✓ Order Placed!</h2>
            <p>
              Order Number: <strong>{confirmedOrder.order_number}</strong>
            </p>
            <p>
              Customer: <strong>{confirmedOrder.customer_name}</strong>
            </p>
            <div className="order-status">
              {ORDER_STATUSES.map((status) => (
                <div
                  className={`status-step ${
                    ORDER_STATUSES.indexOf(status) <= ORDER_STATUSES.indexOf(confirmedOrder.status)
                      ? 'active'
                      : ''
                  }`}
                  id={statusId(status)}
                  key={status}
                >
                  <div className="status-icon">
                    {status === 'ordered' && '📝'}
                    {status === 'preparing' && '👨‍🍳'}
                    {status === 'ready' && '✅'}
                    {status === 'served' && '🎉'}
                  </div>
                  <div className="status-label">{status.charAt(0).toUpperCase() + status.slice(1)}</div>
                </div>
              ))}
            </div>
            <button className="new-order-btn" onClick={newOrder} type="button">
              New Order
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
