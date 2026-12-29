import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authErrorMessage, useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (isRegister) await register(email.trim(), password);
      else await login(email.trim(), password);
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page auth-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>{isRegister ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
        <p>{isRegister ? 'Regístrate para completar tu compra.' : 'Bienvenida de nuevo a Nala Pet Store.'}</p>
        <label>
          Correo electrónico
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
        </label>
        <label>
          Contraseña
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete={isRegister ? 'new-password' : 'current-password'} />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-block" type="submit" disabled={submitting}>
          {submitting ? 'Procesando...' : isRegister ? 'Registrarse' : 'Iniciar sesión'}
        </button>
        <p className="form-switch">
          {isRegister ? '¿Ya tienes cuenta?' : '¿Todavía no tienes cuenta?'}{' '}
          <Link to={isRegister ? '/login' : '/register'} state={location.state}>
            {isRegister ? 'Inicia sesión' : 'Regístrate'}
          </Link>
        </p>
      </form>
    </section>
  );
}
