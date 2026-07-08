import Button from './Button';

/**
 * Modal
 * ------------------------------------------------------------
 * Modal genérico de confirmación. Se usa antes de eliminar
 * usuarios, tareas, gastos, frases, etc. (requisito "extra":
 * confirmación al eliminar).
 *
 * isOpen   -> controla si se muestra (useState en el padre)
 * onConfirm -> función que se ejecuta si el usuario confirma
 * onCancel  -> función que cierra el modal sin hacer nada
 */
function Modal({ isOpen, title, message, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      {/* stopPropagation evita que el click DENTRO de la tarjeta cierre el modal */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h4 className="modal-title">{title}</h4>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
          <Button variant="danger" onClick={onConfirm}>Sí, eliminar</Button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
