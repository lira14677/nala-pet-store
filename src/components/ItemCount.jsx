import { useState } from 'react';

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [quantity, setQuantity] = useState(initial);
  const max = Math.max(stock, 0);

  if (max === 0) return <p className="notice">Este producto no tiene stock disponible.</p>;

  return (
    <div className="item-count">
      <div className="quantity-control" aria-label="Seleccionar cantidad">
        <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1}>
          −
        </button>
        <strong>{quantity}</strong>
        <button type="button" onClick={() => setQuantity((value) => Math.min(max, value + 1))} disabled={quantity >= max}>
          +
        </button>
      </div>
      <span className="stock-note">Máximo disponible para ti: {max}</span>
      <button className="button" type="button" onClick={() => onAdd(quantity)}>
        Agregar al carrito
      </button>
    </div>
  );
}
