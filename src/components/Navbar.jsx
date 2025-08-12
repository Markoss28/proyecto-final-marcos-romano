import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getCategories } from '../data/products';
import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <h1>TechStore</h1>
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Inicio
          </Link>
          <Link to="/products" className="nav-link">
            Productos
          </Link>
          
          <div className="dropdown">
            <button className="dropdown-toggle">
              Categorías
            </button>
            <div className="dropdown-menu">
              {categories.map(category => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="dropdown-item"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="navbar-cart">
          <Link to="/cart" className="cart-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
              <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {getTotalItems() > 0 && (
              <span className="cart-badge">{getTotalItems()}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
