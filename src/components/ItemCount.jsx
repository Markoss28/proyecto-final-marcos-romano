import { useState } from 'react';
import './ItemCount.css';

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);

  const handleIncrement = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const handleDecrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const handleAddToCart = () => {
    onAdd(count);
  };

  return (
    <div className="item-count">
      <div className="quantity-controls">
        <button 
          className="quantity-btn"
          disabled={count <= 1} 
          onClick={handleDecrement}
        >
          -
        </button>
        <span className="quantity-display">{count}</span>
        <button 
          className="quantity-btn"
          disabled={count >= stock} 
          onClick={handleIncrement}
        >
          +
        </button>
      </div>
      
      <button 
        className="add-to-cart-btn"
        onClick={handleAddToCart}
        disabled={stock === 0}
      >
        {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
      </button>
      
      {stock > 0 && (
        <p className="stock-info">
          Stock disponible: {stock} unidades
        </p>
      )}
    </div>
  );
}