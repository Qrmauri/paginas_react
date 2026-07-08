import useLocalStorage from '../hooks/useLocalStorage';
import Card from '../components/Card';
import Button from '../components/Button';

const PRODUCTOS = [
  { id: 1, nombre: 'Capuccino', precio: 2500, emoji: '☕' },
  { id: 2, nombre: 'Latte', precio: 2800, emoji: '🥛' },
  { id: 3, nombre: 'Espresso', precio: 2000, emoji: '⚫' },
];

/**
 * Ejercicio 6: Cafetería
 * ------------------------------------------------------------
 * "carrito" es un arreglo de productos agregados (puede repetirse
 * el mismo producto varias veces, cada click agrega una unidad).
 */
function Cafe({ showToast }) {
  const [carrito, setCarrito] = useLocalStorage('carrito', []);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => [...prev, { ...producto, itemId: Date.now() + Math.random() }]);
    showToast?.(`${producto.nombre} agregado al carrito`, 'success');
  };

  const eliminarDelCarrito = (itemId) => {
    setCarrito((prev) => prev.filter((item) => item.itemId !== itemId));
  };

  const total = carrito.reduce((acc, item) => acc + item.precio, 0);

  return (
    <div className="page">
      <Card title="6️⃣ Cafetería">
        <div className="products-grid">
          {PRODUCTOS.map((producto) => (
            <Card key={producto.id} className="product-card">
              <span className="product-emoji">{producto.emoji}</span>
              <strong>{producto.nombre}</strong>
              <span className="product-price">${producto.precio.toLocaleString('es-CL')}</span>
              <Button variant="primary" onClick={() => agregarAlCarrito(producto)}>Agregar</Button>
            </Card>
          ))}
        </div>
      </Card>

      <Card title={`Carrito (${carrito.length})`}>
        {carrito.length === 0 ? (
          <p className="empty-message">El carrito está vacío.</p>
        ) : (
          <ul className="list">
            {carrito.map((item) => (
              <li key={item.itemId} className="list-item">
                <span>{item.emoji} {item.nombre} — ${item.precio.toLocaleString('es-CL')}</span>
                <Button variant="danger" onClick={() => eliminarDelCarrito(item.itemId)}>Quitar</Button>
              </li>
            ))}
          </ul>
        )}
        <div className="cart-total">Total: <strong>${total.toLocaleString('es-CL')}</strong></div>
      </Card>
    </div>
  );
}

export default Cafe;
