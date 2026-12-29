import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ItemCount from '../components/ItemCount';
import Loader from '../components/Loader';
import { useCart } from '../context/CartContext';
import { getProduct } from '../services/products';
import { formatPrice } from '../utils/format';

export default function ItemDetailContainer() {
  const { id } = useParams();
  const { addItem, quantityInCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setAdded(false);
    getProduct(id)
      .then((result) => {
        if (active) setProduct(result);
      })
      .catch((err) => {
        if (active) setError(err.message || 'No se pudo cargar el producto.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <section className="page"><Loader message="Cargando detalle..." /></section>;
  if (error) {
    return (
      <section className="page">
        <div className="state-card state-error" role="alert">
          <h1>No pudimos cargar este producto</h1>
          <p>{error}</p>
          <Link className="button" to="/">Volver al catálogo</Link>
        </div>
      </section>
    );
  }
  if (!product) {
    return (
      <section className="page">
        <div className="state-card">
          <h1>Producto no encontrado</h1>
          <p>El producto que buscas no existe o ya no está disponible.</p>
          <Link className="button" to="/">Volver al catálogo</Link>
        </div>
      </section>
    );
  }

  const available = Math.max(product.stock - quantityInCart(product.id), 0);

  const handleAdd = (quantity) => {
    addItem(product, quantity);
    setAdded(true);
  };

  return (
    <section className="page detail-layout">
      <img className="detail-image" src={product.image} alt={product.name} />
      <div className="detail-body">
        <span className="category-label">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="detail-description">{product.description}</p>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <p>Stock total: <strong>{product.stock}</strong></p>
        {quantityInCart(product.id) > 0 && (
          <p className="notice">Ya tienes {quantityInCart(product.id)} en tu carrito.</p>
        )}
        {added ? (
          <div className="added-actions">
            <p className="success-message">Producto agregado correctamente.</p>
            <Link className="button" to="/cart">Ir al carrito</Link>
            <Link className="button button-secondary" to="/">Seguir comprando</Link>
          </div>
        ) : (
          <ItemCount stock={available} onAdd={handleAdd} />
        )}
      </div>
    </section>
  );
}
