import { Link } from 'react-router-dom';

export default function Item({ item }) {
  return (
    <div className="item">
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </div>
  );
}