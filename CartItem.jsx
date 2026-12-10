import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const totalCost = items.reduce((sum, item) => sum + item.cost * item.quantity, 0);

  const handleIncrement = item => dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  const handleDecrement = item => dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
  const handleRemove = item => dispatch(removeItem(item.name));

  return (
    <main style={{ padding: '24px', maxWidth: '960px', margin: 'auto' }}>
      <h1>Shopping Cart</h1>
      <h2>Total Cart Amount: ${totalCost.toFixed(2)}</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}
      {items.map(item => (
        <article key={item.name} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px', background: 'white', border: '1px solid #ddd', borderRadius: '10px', marginBottom: '16px', padding: '16px' }}>
          <img src={item.image} alt={item.name} style={{ width: '120px', height: '100px', objectFit: 'cover' }} />
          <div style={{ flex: '1 1 180px' }}>
            <h3>{item.name}</h3>
            <p>Unit price: ${item.cost.toFixed(2)}</p>
            <p>Quantity: {item.quantity}</p>
            <button aria-label={`Decrease ${item.name} quantity`} onClick={() => handleDecrement(item)}>-</button>
            <span style={{ padding: '0 12px' }}>{item.quantity}</span>
            <button aria-label={`Increase ${item.name} quantity`} onClick={() => handleIncrement(item)}>+</button>
            <p>Item Total: ${(item.cost * item.quantity).toFixed(2)}</p>
            <button onClick={() => handleRemove(item)} style={{ background: '#a83232', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px' }}>Delete</button>
          </div>
        </article>
      ))}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button className="get-started-button" onClick={onContinueShopping}>Continue Shopping</button>
        <button className="get-started-button" onClick={() => window.alert('Coming Soon!')}>Checkout</button>
      </div>
    </main>
  );
}

export default CartItem;
