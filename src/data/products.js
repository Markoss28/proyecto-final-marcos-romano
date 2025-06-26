const products = [
  { id: '1', name: 'Producto 1', category: 'ropa', description: 'Descripción 1' },
  { id: '2', name: 'Producto 2', category: 'tecnologia', description: 'Descripción 2' },
  // ...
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