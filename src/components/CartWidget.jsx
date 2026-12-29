import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartWidget() {
  const { totalQuantity } = useCart();
  return (
    <Link className="cart-widget" to="/cart" aria-label={`Carrito con ${totalQuantity} productos`}>
      <span aria-hidden="true">🛒</span>
      {totalQuantity > 0 && <strong>{totalQuantity}</strong>}
    </Link>
  );
}
