import { Link } from 'react-router-dom';
import './Item.css';

export default function Item({ item }) {
  return (
    <div className="item-card">
      <div className="item-image">
        <img src={item.image} alt={item.name} />
        {item.stock === 0 && (
          <div className="out-of-stock">
            <span>Sin stock</span>
          </div>
        )}
      </div>
      
      <div className="item-content">
        <h3 className="item-title">{item.name}</h3>
        <p className="item-description">{item.description}</p>
        
        <div className="item-price">
          <span className="price">${item.price.toLocaleString()}</span>
          {item.stock > 0 && (
            <span className="stock">Stock: {item.stock}</span>
          )}
        </div>
        
        <Link to={`/item/${item.id}`} className="view-detail-btn">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}