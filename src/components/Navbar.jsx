import { Link, NavLink, useNavigate } from 'react-router-dom';
import CartWidget from './CartWidget';
import { useAuth } from '../context/AuthContext';

const categories = [
  { id: 'alimento', label: 'Alimento' },
  { id: 'juguetes', label: 'Juguetes' },
  { id: 'cuidado', label: 'Cuidado' },
];

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark" aria-hidden="true">🐾</span>
        <span>Nala Pet Store</span>
      </Link>

      <nav className="nav-links" aria-label="Categorías">
        <NavLink to="/">Catálogo</NavLink>
        {categories.map((category) => (
          <NavLink key={category.id} to={`/category/${category.id}`}>
            {category.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        {!loading && user ? (
          <>
            <span className="user-email" title={user.email}>{user.email}</span>
            <button className="button button-ghost" type="button" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link className="nav-login" to="/login">Iniciar sesión</Link>
            <Link className="button button-small" to="/register">Registrarse</Link>
          </>
        )}
        <CartWidget />
      </div>
    </header>
  );
}
