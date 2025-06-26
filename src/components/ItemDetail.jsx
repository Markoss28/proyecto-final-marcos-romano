import ItemCount from './ItemCount';

export default function ItemDetail({ item }) {
  return (
    <div className="item-detail">
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <ItemCount stock={10} />
    </div>
  );
}