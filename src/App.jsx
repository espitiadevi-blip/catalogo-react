import Producto from "./components/Producto";

function App() {
  return (
    <main className="app">
      <h1>Wonder Beauty Shop</h1>
      <section className="catalogo">
        <Producto />
        <Producto />
        <Producto />
      </section>
    </main>
  );
}

export default App;
