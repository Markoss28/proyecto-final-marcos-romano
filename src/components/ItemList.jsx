import Item from './Item';
import './ItemList.css';

export default function ItemList({ items }) {
  if (items.length === 0) {
    return (
      <div className="no-products">
        <h2>No se encontraron productos</h2>
        <p>Intenta con otra categoría o vuelve más tarde</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {items.map(item => (
        <Item key={item.id} item={item} />
      ))}
    </div>
  );
}