import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format';

export default function Item({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} loading="lazy" />
      <div className="product-card-body">
        <span className="category-label">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-meta">
          <strong>{formatPrice(product.price)}</strong>
          <span>{product.stock > 0 ? `Stock: ${product.stock}` : 'Sin stock'}</span>
        </div>
        <Link className="button button-block" to={`/item/${product.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
