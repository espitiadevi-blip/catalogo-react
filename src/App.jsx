// App.jsx
import Producto from "./components/producto.jsx";

const productos = [
  { id: 1, nombre: "Labial mate", precio: 18000 },
  { id: 2, nombre: "Crema facial", precio: 26000 },
  { id: 3, nombre: "Perfume", precio: 42000 },
  { id: 4, nombre: "Set de brochas", precio: 35000 },
  { id: 5, nombre: "Sombra", precio: 22000 }
];
function App() {
  return (
    <main className="app">
      <h1>Wonder Beauty Shop</h1>
      <section className="catalogo">
        {/* Usamos .map() para transformar cada elemento del arreglo */}
        {productos.map((producto) => (
          <Producto
            key={producto.id}         /* REGLA OBLIGATORIA: identificador único (Diapositiva 18) */
            nombre={producto.nombre}  /* Prop de nombre */
            precio={producto.precio}  /* Prop de precio */
          />
        ))}
      </section>
    </main>
  );
}

export default App;