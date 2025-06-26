import { useState } from 'react';

export default function ItemCount({ stock }) {
  const [count, setCount] = useState(1);

  return (
    <div>
      <button disabled={count <= 1} onClick={() => setCount(count - 1)}>-</button>
      <span>{count}</span>
      <button disabled={count >= stock} onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => alert(`Agregado ${count} al carrito`)}>Agregar</button>
    </div>
  );
}