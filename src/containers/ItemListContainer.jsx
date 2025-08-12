import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts, getProductsByCategory } from '../data/products';
import ItemList from '../components/ItemList';
import './ItemListContainer.css';
import {getItems} from '../firebase/bd'

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = categoryId ? await getProductsByCategory(categoryId) : await getProducts();
        setItems(data);
      } catch (err) {
        setError('Error al cargar los productos');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    
  }, [categoryId]);
  
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="item-list-container">
      {categoryId && (
        <div className="category-header">
          <h1>Categoría: {categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}</h1>
        </div>
      )}
      <ItemList items={items} />
    </div>
  );

 
}

  getItems().then(res => console.log(res))
