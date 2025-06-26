import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts, getProductsByCategory } from '../data/products';
import ItemList from '../components/ItemList';

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = categoryId ? await getProductsByCategory(categoryId) : await getProducts();
      setItems(data);
    };
    fetchData();
  }, [categoryId]);

  return <ItemList items={items} />;
}