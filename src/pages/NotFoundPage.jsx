import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page">
      <div className="state-card">
        <h1>Página no encontrada</h1>
        <p>La ruta que buscas no existe.</p>
        <Link className="button" to="/">Volver al catálogo</Link>
      </div>
    </section>
  );
}
