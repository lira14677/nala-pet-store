import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function CartPage() {
  const { cart, removeItem, clearCart, totalQuantity, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <section className="page">
        <div className="state-card">
          <h1>Tu carrito está vacío</h1>
          <p>Agrega un producto del catálogo para comenzar tu compra.</p>
          <Link className="button" to="/">Ver catálogo</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <h1>Tu carrito</h1>
      <div className="cart-list">
        {cart.map((item) => (
          <article className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <h2>{item.name}</h2>
              <p>{formatPrice(item.price)} × {item.quantity}</p>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </div>
            <button className="button button-danger" type="button" onClick={() => removeItem(item.id)}>
              Eliminar
            </button>
          </article>
        ))}
      </div>
      <aside className="summary-card">
        <p>Productos: <strong>{totalQuantity}</strong></p>
        <p className="summary-total">Total: <strong>{formatPrice(totalPrice)}</strong></p>
        <div className="summary-actions">
          <button className="button button-secondary" type="button" onClick={clearCart}>
            Vaciar carrito
          </button>
          <Link className="button" to="/checkout">Continuar compra</Link>
        </div>
      </aside>
    </section>
  );
}
