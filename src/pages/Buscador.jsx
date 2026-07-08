import { useState } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';

const PELICULAS = ['Interstellar', 'Inception', 'Matrix', 'Gladiador', 'Batman'];

/**
 * Ejercicio 7: Buscador
 * ------------------------------------------------------------
 * "busqueda" guarda lo que el usuario escribe. El filtrado se
 * hace en cada render con .filter(), sin necesidad de un botón
 * "Buscar" (filtra mientras escribes).
 */
function Buscador() {
  const [busqueda, setBusqueda] = useState('');

  const resultados = PELICULAS.filter((peli) =>
    peli.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="page">
      <Card title="7️⃣ Buscador de películas">
        <Input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Escribe para buscar..."
        />

        {resultados.length === 0 ? (
          <p className="empty-message">Sin resultados 🔍</p>
        ) : (
          <ul className="list">
            {resultados.map((peli) => (
              <li key={peli} className="list-item">🎬 {peli}</li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

export default Buscador;
