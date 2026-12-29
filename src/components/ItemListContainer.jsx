import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ItemList from './ItemList';
import Loader from './Loader';
import { getProducts } from '../services/products';

const titles = {
  alimento: 'Alimento para tu mascota',
  juguetes: 'Juguetes para jugar y aprender',
  cuidado: 'Cuidado y bienestar',
};

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getProducts(categoryId)
      .then((result) => {
        if (active) setProducts(result);
      })
      .catch((err) => {
        if (active) setError(err.message || 'No se pudieron cargar los productos.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [categoryId]);

  return (
    <section className="page">
      <div className="hero">
        <p className="eyebrow">Hecho con React, Firebase y mucho cariño</p>
        <h1>{categoryId ? titles[categoryId] || 'Productos' : 'Todo para tu mejor amigo'}</h1>
        <p>Explora el catálogo, elige una cantidad y completa tu compra en minutos.</p>
      </div>

      {loading && <Loader message="Cargando productos desde Firestore..." />}
      {!loading && error && (
        <div className="state-card state-error" role="alert">
          <h2>No pudimos cargar el catálogo</h2>
          <p>{error}</p>
        </div>
      )}
      {!loading && !error && products.length === 0 && (
        <div className="state-card">
          <h2>No hay productos en esta categoría</h2>
          <p>Prueba con otra categoría del menú.</p>
        </div>
      )}
      {!loading && !error && products.length > 0 && <ItemList products={products} />}
    </section>
  );
}
