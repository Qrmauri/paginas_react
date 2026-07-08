# React useState Dashboard — 10 Ejercicios

Dashboard con navegación por pestañas construido **100% con `useState`**
(sin Redux, Context API, `useReducer`, Zustand ni MobX).

---

## 🚀 Cómo ejecutar el proyecto

```bash
npm install     # instala dependencias
npm run dev     # levanta el servidor de desarrollo (Vite)
npm run build   # genera la versión de producción en /dist
```

Abre la URL que muestre la terminal (normalmente `http://localhost:5173`).

---

## 📁 Estructura del proyecto

```
src/
├── components/       Piezas reutilizables (no dependen de un ejercicio)
│   ├── Header.jsx     Logo + título + descripción
│   ├── Sidebar.jsx     Contenedor de pestañas
│   ├── Tabs.jsx        Un botón de pestaña individual
│   ├── Button.jsx      Botón con variantes (primary/danger/ghost)
│   ├── Input.jsx       Input con label y mensaje de error
│   ├── Card.jsx        Tarjeta con efecto glassmorphism
│   ├── Modal.jsx       Modal de confirmación (usado al eliminar)
│   └── Toast.jsx       Notificación flotante hecha a mano
├── pages/            Un archivo por ejercicio (11 en total, incluyendo Inicio)
├── hooks/
│   └── useLocalStorage.js   Hook que sincroniza useState <-> localStorage
├── styles/
│   ├── variables.css   Paleta de colores y tipografías (3 temas)
│   └── App.css         Todo el CSS del layout y componentes
├── App.jsx            Orquesta la navegación y pasa datos globales
└── main.jsx            Punto de entrada de React
```

---

## 🧠 Explicación de cada componente

- **Header.jsx**: barra superior fija, con el logo de React dibujado en SVG.
- **Sidebar.jsx / Tabs.jsx**: `Sidebar` recibe la lista de pestañas y las
  recorre con `.map()`, dibujando un `Tabs` por cada una. `Sidebar` no tiene
  estado propio: recibe `activeTab` y `onChangeTab` como props desde
  `App.jsx` (patrón "componente controlado").
- **Card.jsx**: envoltorio visual reutilizado en todas las páginas para
  mantener el mismo estilo de "vidrio esmerilado" (glassmorphism).
- **Button.jsx**: en vez de repetir clases CSS en cada botón, se usa
  `<Button variant="danger">` y el componente arma la clase final.
- **Input.jsx**: input con label y manejo de errores integrado, para no
  repetir el mismo bloque HTML en cada formulario.
- **Modal.jsx**: modal de confirmación genérico. Se le pasa `isOpen`,
  el mensaje, y dos funciones (`onConfirm` / `onCancel`). Se usa antes de
  eliminar usuarios, tareas y gastos.
- **Toast.jsx**: notificación temporal "hecha a mano", sin librerías como
  `react-toastify`. Su visibilidad se controla con un `useState` en
  `App.jsx` y un `setTimeout` que la oculta a los 2.5 segundos.

---

## ⚛️ Uso de `useState` en el proyecto

Cada ejercicio es independiente y usa `useState` para su propio estado local:

| Ejercicio     | Qué guarda con useState                                  |
|---------------|-----------------------------------------------------------|
| Contador      | Valor numérico y color elegido                            |
| Registro      | Valores del formulario y errores de validación             |
| Tareas        | Texto de la tarea nueva mientras se escribe                |
| Conversor     | Los dos valores de entrada (km y °C)                       |
| Calculadora   | Los dos operandos, el resultado y el mensaje de error       |
| Cafetería     | -                                                           |
| Buscador      | El texto de búsqueda                                       |
| Frases        | El índice de la frase mostrada y el texto de la frase nueva |
| Gastos        | Descripción, monto y errores del formulario                 |
| Temas         | -                                                           |
| App.jsx       | Pestaña activa (`activeTab`) y el estado del toast          |

Además, **`App.jsx` es el único lugar que sabe qué pestaña está activa**.
Cuando el usuario hace clic en el Sidebar, se llama a `setActiveTab(id)`, el
componente `App` se vuelve a renderizar, y `renderPagina()` (un `switch`)
decide qué página mostrar. Así se logra "navegación por pestañas" sin
ninguna librería de rutas (como React Router).

---

## 💾 Explicación del LocalStorage

Se creó un hook personalizado, **`useLocalStorage.js`**, que se comporta
igual que `useState` pero además:

1. Al montarse, intenta leer el valor guardado en `localStorage`. Si existe,
   lo usa como estado inicial. Si no, usa el valor por defecto.
2. Cada vez que el estado cambia, un `useEffect` lo vuelve a guardar en
   `localStorage` automáticamente (convertido a JSON con `JSON.stringify`).

Esto evita escribir manualmente `localStorage.getItem` / `setItem` en cada
uno de los 10 ejercicios. Se reutiliza así:

```js
const [contador, setContador] = useLocalStorage('contador', 0);
```

Llaves que se guardan en el proyecto: `contador`, `usuarios`, `tareas`,
`frases`, `carrito`, `gastos`, `tema`. Al recargar la página, todo se
restaura automáticamente porque el hook lee `localStorage` en el momento
de inicializar el `useState`.

---

## ✅ Buenas prácticas aplicadas

- **Un componente, una responsabilidad**: cada archivo hace una sola cosa
  (por ejemplo, `Button.jsx` solo dibuja un botón; no sabe nada del carrito
  de compras ni de las tareas).
- **DRY (No te repitas)**: la lógica de localStorage vive en un solo hook,
  y los estilos repetidos (botones, tarjetas, inputs) están centralizados
  en clases CSS reutilizables.
- **Componentes controlados**: los inputs de formularios siempre reciben su
  `value` desde `useState` y actualizan mediante `onChange`, nunca leen el
  DOM directamente.
- **Validaciones explícitas**: cada formulario valida antes de guardar
  (campos obligatorios, formato de correo, números mayores a 0, división
  por cero) y muestra el error específico junto al campo.
- **Confirmación antes de eliminar**: se usa el `Modal` reutilizable para
  evitar borrados accidentales.
- **Comentarios explicativos**: cada archivo tiene un bloque de comentario
  arriba explicando su propósito, pensado para un contexto de aprendizaje.
- **Variables CSS (tokens de diseño)**: los 3 temas (Claro/Oscuro/Colorido)
  solo cambian variables CSS, no duplican estilos.

---

## 🎨 Sobre el diseño

Se usó **CSS puro** (no Tailwind) con variables CSS para poder cambiar los
3 temas en tiempo real sin duplicar reglas. El estilo general es un
"dashboard tipo editor de código": tipografía `Space Grotesk` para títulos,
`Inter` para texto y `JetBrains Mono` para las pestañas (ya que el proyecto
está hecho por y para un estudiante de programación). Se optó por íconos
emoji en vez de la librería `react-icons` para mantener el proyecto sin
dependencias extra de íconos, cumpliendo igual el requisito visual.
