const products = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    category: 'smartphones',
    price: 999,
    stock: 15,
    description: 'El iPhone más avanzado con chip A17 Pro, cámara de 48MP y diseño en titanio.',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
    features: ['Chip A17 Pro', 'Cámara 48MP', 'Titanio', 'USB-C']
  },
  {
    id: '2',
    name: 'MacBook Air M2',
    category: 'laptops',
    price: 1199,
    stock: 8,
    description: 'Laptop ultraligera con chip M2, hasta 18 horas de batería y pantalla Liquid Retina.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    features: ['Chip M2', '18h batería', '13.6" Liquid Retina', 'Ultraligera']
  },
  {
    id: '3',
    name: 'iPad Pro 12.9"',
    category: 'tablets',
    price: 1099,
    stock: 12,
    description: 'Tablet profesional con chip M2, pantalla Liquid Retina XDR y compatibilidad con Apple Pencil.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop',
    features: ['Chip M2', '12.9" Liquid Retina XDR', 'Apple Pencil', 'ProMotion']
  },
  {
    id: '4',
    name: 'AirPods Pro',
    category: 'audio',
    price: 249,
    stock: 25,
    description: 'Auriculares inalámbricos con cancelación activa de ruido y audio espacial.',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop',
    features: ['Cancelación de ruido', 'Audio espacial', 'Resistente al agua', 'Carga inalámbrica']
  },
  {
    id: '5',
    name: 'Apple Watch Series 9',
    category: 'smartwatches',
    price: 399,
    stock: 18,
    description: 'Reloj inteligente con chip S9, pantalla Always-On y monitoreo avanzado de salud.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    features: ['Chip S9', 'Always-On', 'Monitoreo ECG', 'GPS']
  },
  {
    id: '6',
    name: 'Samsung Galaxy S24',
    category: 'smartphones',
    price: 799,
    stock: 20,
    description: 'Smartphone Android con IA integrada, cámara de 200MP y pantalla Dynamic AMOLED.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
    features: ['IA integrada', 'Cámara 200MP', 'Dynamic AMOLED', 'S Pen']
  },
  {
    id: '7',
    name: 'Dell XPS 13',
    category: 'laptops',
    price: 999,
    stock: 10,
    description: 'Laptop premium con procesador Intel Core i7, pantalla InfinityEdge y diseño minimalista.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    features: ['Intel Core i7', 'Pantalla InfinityEdge', 'Diseño minimalista', 'Windows 11']
  },
  {
    id: '8',
    name: 'Sony WH-1000XM5',
    category: 'audio',
    price: 349,
    stock: 14,
    description: 'Auriculares over-ear con la mejor cancelación de ruido del mercado y 30h de batería.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    features: ['Mejor cancelación de ruido', '30h batería', 'Audio Hi-Res', 'Touch controls']
  }
];

export const getProducts = () =>
  new Promise(resolve => setTimeout(() => resolve(products), 1000));

export const getProductById = (id) =>
  new Promise(resolve =>
    setTimeout(() => resolve(products.find(p => p.id === id)), 1000)
  );

export const getProductsByCategory = (categoryId) =>
  new Promise(resolve =>
    setTimeout(() => resolve(products.filter(p => p.category === categoryId)), 1000)
  );

export const getCategories = () => {
  const categories = [...new Set(products.map(p => p.category))];
  return categories.map(category => ({
    id: category,
    name: category.charAt(0).toUpperCase() + category.slice(1)
  }));
};