import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../data/products';
import ItemDetail from '../components/ItemDetail';

export default function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const fetchItem = async () => {
      const data = await getProductById(itemId);
      setItem(data);
    };
    fetchItem();
  }, [itemId]);

  return item ? <ItemDetail item={item} /> : <p>Cargando...</p>;
}