import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    getTotalPrice, 
    clearCart 
  } = useCart();

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleCheckout = () => {
    alert('¡Gracias por tu compra! Total: $' + getTotalPrice().toLocaleString());
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-content">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
            <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <h2>Tu carrito está vacío</h2>
          <p>Agrega algunos productos para comenzar a comprar</p>
          <a href="/" className="continue-shopping-btn">
            Continuar comprando
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Carrito de Compras</h1>
        <button onClick={clearCart} className="clear-cart-btn">
          Vaciar carrito
        </button>
      </div>

      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img src={item.image} alt={item.name} />
            </div>
            
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p className="cart-item-price">${item.price.toLocaleString()}</p>
            </div>
            
            <div className="cart-item-quantity">
              <button 
                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                className="quantity-btn"
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button 
                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>
            
            <div className="cart-item-total">
              <span>${(item.price * item.quantity).toLocaleString()}</span>
            </div>
            
            <button 
              onClick={() => removeItem(item.id)}
              className="remove-item-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <h3>Total: ${getTotalPrice().toLocaleString()}</h3>
          <p>{items.length} producto{items.length !== 1 ? 's' : ''}</p>
        </div>
        
        <button onClick={handleCheckout} className="checkout-btn">
          Finalizar compra
        </button>
      </div>
    </div>
  );
};

export default Cart;

