import Producto from "./components/producto.jsx";

function App() {
  const nombre = "Catálogo Sena";

  return (
    <main className="contenedor">
      <h1>{nombre}</h1>
      <p>Productos destacados</p>
      
      {/* Llamada al componente */}
      <Producto />
    </main>
  );
}

export default App;