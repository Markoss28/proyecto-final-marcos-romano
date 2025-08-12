import { Link } from 'react-router-dom';
import { getCategories } from '../data/products';
import { useState, useEffect } from 'react';
import './Home.css';

const Home = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Bienvenido a TechStore</h1>
          <p>Descubre la mejor tecnología al mejor precio</p>
          <Link to="/products" className="cta-button">
            Ver productos
          </Link>
        </div>
      </div>

      <div className="categories-section">
        <h2>Explora nuestras categorías</h2>
        <div className="categories-grid">
          {categories.map(category => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="category-card"
            >
              <div className="category-icon">
                {getCategoryIcon(category.id)}
              </div>
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>

      <div className="features-section">
        <h2>¿Por qué elegir TechStore?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Envío rápido</h3>
            <p>Recibe tus productos en 24-48 horas</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Garantía</h3>
            <p>Todos nuestros productos tienen garantía</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Mejores precios</h3>
            <p>Ofrecemos los mejores precios del mercado</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Calidad premium</h3>
            <p>Productos de las mejores marcas</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const getCategoryIcon = (categoryId) => {
  const icons = {
    smartphones: '📱',
    laptops: '💻',
    tablets: '📱',
    audio: '🎧',
    smartwatches: '⌚'
  };
  return icons[categoryId] || '📦';
};

export default Home;
