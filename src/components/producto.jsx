// src/components/producto.jsx
export default function Producto({ nombre, precio }) {
  return (
    <article className="producto">
      <img src="/producto-demo.png" alt={nombre} />
      <h2>{nombre}</h2>
      <p>Producto para catálogo de belleza.</p>
      <strong>${precio}</strong>
    </article>
  );
}