import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
  { category: 'Air Purifying Plants', plants: [ ['Snake Plant',15], ['Spider Plant',12], ['Peace Lily',18], ['Boston Fern',20], ['Rubber Plant',22], ['Areca Palm',25] ] },
  { category: 'Aromatic Plants', plants: [ ['Lavender',20], ['Jasmine',18], ['Rosemary',14], ['Mint',10], ['Basil',12], ['Lemon Balm',15] ] },
  { category: 'Medicinal Plants', plants: [ ['Aloe Vera',15], ['Chamomile',16], ['Echinacea',20], ['Calendula',18], ['Sage',14], ['Thyme',12] ] }
].map(group => ({...group, plants: group.plants.map(([name,cost]) => ({name,cost}))}));

function plantImage(name) {
  const hue = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 60 + 80;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180" viewBox="0 0 240 180"><rect width="240" height="180" fill="#edf5e9"/><path d="M120 130 Q95 60 120 20" stroke="#397548" stroke-width="5" fill="none"/><ellipse cx="93" cy="70" rx="18" ry="40" transform="rotate(-40 93 70)" fill="hsl(${hue},45%,40%)"/><ellipse cx="147" cy="63" rx="18" ry="40" transform="rotate(40 147 63)" fill="hsl(${hue},50%,50%)"/><ellipse cx="120" cy="43" rx="15" ry="29" fill="hsl(${hue},50%,35%)"/><path d="M85 120 H155 L145 170 H95 Z" fill="#bc8057"/></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

function ProductList({ onHome }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  const handleAddToCart = plant => dispatch(addItem({...plant, image: plantImage(plant.name)}));

  return (
    <div style={{backgroundColor:'#f5f8f2',minHeight:'100vh'}}>
      <nav style={{backgroundColor:'#347a39',color:'white',padding:'20px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap'}}>
        <h2>Paradise Nursery</h2>
        <button onClick={() => onHome ? onHome() : window.location.reload()}>Home</button>
        <button onClick={() => setShowCart(false)}>Plants</button>
        <button onClick={() => setShowCart(true)}>Shopping Cart ({totalQuantity})</button>
      </nav>
      {showCart ? <CartItem onContinueShopping={() => setShowCart(false)} /> : (
        <div style={{padding:'20px'}}>
          <h1 style={{textAlign:'center'}}>Our Plants</h1>
          {plantsArray.map(group => (
            <section key={group.category}>
              <h2 style={{textAlign:'center'}}>{group.category}</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',gap:'20px'}}>
                {group.plants.map(plant => {
                  const isAdded = cartItems.some(item => item.name === plant.name);
                  return (
                    <div key={plant.name} style={{backgroundColor:'white',border:'1px solid #ddd',borderRadius:'10px',padding:'15px',textAlign:'center'}}>
                      <img src={plantImage(plant.name)} alt={plant.name} style={{width:'100%',height:'180px',objectFit:'cover'}} />
                      <h3>{plant.name}</h3>
                      <p>A beautiful plant for your home.</p>
                      <p>${plant.cost.toFixed(2)}</p>
                      <button disabled={isAdded} onClick={() => handleAddToCart(plant)} style={{backgroundColor:isAdded?'#999':'#4CAF50',color:'white',border:'none',borderRadius:'5px',padding:'10px 20px',cursor:isAdded?'default':'pointer'}}>{isAdded?'Added to Cart':'Add to Cart'}</button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
