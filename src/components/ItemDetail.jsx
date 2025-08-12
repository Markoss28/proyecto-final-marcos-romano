import { useState } from 'react';
import { useCart } from '../context/CartContext';
import ItemCount from './ItemCount';
import './ItemDetail.css';

export default function ItemDetail({ item }) {
  const { addItem, isInCart } = useCart();
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  const handleAddToCart = (quantity) => {
    addItem(item, quantity);
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 3000);
  };

  return (
    <div className="item-detail-container">
      <div className="item-detail-image">
        <img src={item.image} alt={item.name} />
      </div>
      
      <div className="item-detail-content">
        <h1 className="item-detail-title">{item.name}</h1>
        <p className="item-detail-description">{item.description}</p>
        
        <div className="item-detail-price">
          <span className="price-large">${item.price.toLocaleString()}</span>
          <span className="stock-info">
            {item.stock > 0 ? `${item.stock} unidades disponibles` : 'Sin stock'}
          </span>
        </div>

        {item.features && (
          <div className="item-features">
            <h3>Características principales:</h3>
            <ul>
              {item.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {showAddedMessage && (
          <div className="added-message">
            ¡Producto agregado al carrito exitosamente!
          </div>
        )}

        {!isInCart(item.id) ? (
          <ItemCount 
            stock={item.stock} 
            onAdd={handleAddToCart}
          />
        ) : (
          <div className="already-in-cart">
            <p>Este producto ya está en tu carrito</p>
            <button 
              className="view-cart-btn"
              onClick={() => window.location.href = '/cart'}
            >
              Ver carrito
            </button>
          </div>
        )}
      </div>
    </div>
  );
}