// src/App.jsx
import Producto from "./components/producto.jsx";
import labial from "./assets/labial_mate.jpg";
import crema from "./assets/crema_facial.jpg";
import perfume from "./assets/perfume.jpg";
import brochas from "./assets/set_brochas.jpg";
import sombras from "./assets/sombras.jpg";

const productos = [
  {
    id: 1,
    nombre: "Labial mate",
    precio: 18000,
    descripcion: "Larga duración y alta pigmentación",
    imagen: labial
  },
  {
    id: 2,
    nombre: "Crema facial",
    precio: 26000,
    descripcion: "Hidratación profunda con colágeno",
    imagen: crema
  },
  {
    id: 3,
    nombre: "Perfume",
    precio: 42000,
    descripcion: "Fragancia floral elegante y duradera",
    imagen: perfume
  },
  {
    id: 4,
    nombre: "Set de brochas",
    precio: 35000,
    descripcion: "Kit completo de 12 brochas profesionales",
    imagen: brochas
  },
  {
    id: 5,
    nombre: "Paleta de sombras",
    precio: 28000,
    descripcion: "12 tonos para crear looks diversos",
    imagen: sombras
  }
];

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1 className="logo">Wonder Beauty Shop</h1>
      </header>

      <section className="hero">
        <h2>Belleza que Inspira</h2>
        <p>Descubre tu resplandor interior con nuestra selección exclusiva.</p>
        <button className="btn-hero">Explorar Colección</button>
      </section>

      <main className="main-content">
        <section className="catalogo">
          {productos.map((producto) => (
            <Producto
              key={producto.id}
              nombre={producto.nombre}
              precio={producto.precio}
              descripcion={producto.descripcion}
              imagen={producto.imagen}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;