import { useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { authErrorMessage, useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/orders';
import { formatPrice } from '../utils/format';

function CheckoutLogin() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h1>Inicia sesión para continuar</h1>
      <p>Tu carrito se conservará mientras te autenticas.</p>
      <label>
        Correo electrónico
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
      </label>
      <label>
        Contraseña
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-block" type="submit" disabled={submitting}>
        {submitting ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </button>
      <p className="form-switch">
        ¿No tienes cuenta? <Link to="/register" state={{ from: '/checkout' }}>Regístrate aquí</Link>
      </p>
    </form>
  );
}

export default function CheckoutPage() {
  const { user, loading } = useAuth();
  const { cart, clearCart, totalQuantity, totalPrice } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (loading) return <section className="page"><Loader message="Validando tu sesión..." /></section>;

  if (orderId) {
    return (
      <section className="page">
        <div className="state-card success-card">
          <h1>¡Compra confirmada!</h1>
          <p>Tu orden se guardó correctamente en Firestore.</p>
          <p>ID de orden:</p>
          <strong className="order-id">{orderId}</strong>
          <Link className="button" to="/">Volver al catálogo</Link>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="page">
        <div className="state-card">
          <h1>No hay productos para comprar</h1>
          <p>Agrega productos al carrito antes de ir al checkout.</p>
          <Link className="button" to="/">Ver catálogo</Link>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="page auth-page">
        <CheckoutLogin />
      </section>
    );
  }

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      setError('Completa todos los datos de entrega.');
      return;
    }
    setSubmitting(true);
    try {
      const id = await createOrder({
        user,
        buyer: {
          name: form.name.trim(),
          email: user.email,
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
        },
        cart,
        total: totalPrice,
      });
      setOrderId(id);
      clearCart();
    } catch (err) {
      setError(err.message || 'No se pudo generar la orden. Tu carrito se conservó.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page checkout-layout">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>Datos de entrega</h1>
        <p>Sesión iniciada como <strong>{user.email}</strong></p>
        <label>
          Nombre completo
          <input value={form.name} onChange={updateField('name')} required autoComplete="name" />
        </label>
        <label>
          Teléfono
          <input type="tel" value={form.phone} onChange={updateField('phone')} required autoComplete="tel" />
        </label>
        <label>
          Dirección
          <input value={form.address} onChange={updateField('address')} required autoComplete="street-address" />
        </label>
        <label>
          Ciudad
          <input value={form.city} onChange={updateField('city')} required autoComplete="address-level2" />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-block" type="submit" disabled={submitting}>
          {submitting ? 'Generando orden...' : 'Confirmar compra'}
        </button>
      </form>

      <aside className="summary-card checkout-summary">
        <h2>Resumen</h2>
        {cart.map((item) => (
          <p key={item.id}>
            {item.name} × {item.quantity}
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </p>
        ))}
        <p>Productos: <strong>{totalQuantity}</strong></p>
        <p className="summary-total">Total: <strong>{formatPrice(totalPrice)}</strong></p>
      </aside>
    </section>
  );
}
