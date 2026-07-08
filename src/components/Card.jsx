/**
 * Card
 * ------------------------------------------------------------
 * Contenedor con efecto "glassmorphism" (vidrio esmerilado).
 * Todas las pantallas de ejercicios envuelven su contenido
 * en un <Card> para mantener un estilo visual consistente.
 */
function Card({ children, title, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {title && <h3 className="card-title">{title}</h3>}
      {children}
    </div>
  );
}

export default Card;
