import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const FRASES_INICIALES = [
  'El código limpio siempre parece que fue escrito por alguien a quien le importa.',
  'Primero resuelve el problema, luego escribe el código.',
  'La simplicidad es la sofisticación máxima.',
];

/**
 * Ejercicio 8: Frases
 * ------------------------------------------------------------
 * "frases" (persistido) empieza con la lista inicial la primera
 * vez, y luego el usuario puede agregar nuevas.
 * "frase" es solo el índice mostrado al presionar "Nueva frase".
 */
function Frases({ showToast }) {
  const [frases, setFrases] = useLocalStorage('frases', FRASES_INICIALES);
  const [indiceActual, setIndiceActual] = useState(0);
  const [nuevaFrase, setNuevaFrase] = useState('');

  const mostrarNuevaFrase = () => {
    // Elegimos un índice aleatorio distinto al actual (si hay más de una frase)
    let nuevoIndice = Math.floor(Math.random() * frases.length);
    if (frases.length > 1 && nuevoIndice === indiceActual) {
      nuevoIndice = (nuevoIndice + 1) % frases.length;
    }
    setIndiceActual(nuevoIndice);
  };

  const agregarFrase = (e) => {
    e.preventDefault();
    const texto = nuevaFrase.trim();
    if (!texto) return;

    setFrases((prev) => [...prev, texto]);
    setNuevaFrase('');
    showToast?.('Frase agregada', 'success');
  };

  return (
    <div className="page">
      <Card title="8️⃣ Frases motivacionales">
        <blockquote className="quote-box">
          "{frases[indiceActual]}"
        </blockquote>

        <div className="button-row">
          <Button variant="primary" onClick={mostrarNuevaFrase}>🔁 Nueva frase</Button>
        </div>

        <form onSubmit={agregarFrase} className="inline-form">
          <Input
            value={nuevaFrase}
            onChange={(e) => setNuevaFrase(e.target.value)}
            placeholder="Escribe tu propia frase..."
          />
          <Button type="submit" variant="ghost">Agregar</Button>
        </form>
      </Card>
    </div>
  );
}

export default Frases;
