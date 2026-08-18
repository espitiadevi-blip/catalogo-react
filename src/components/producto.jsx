// src/components/producto.jsx
export default function Producto({ nombre, precio, descripcion, imagen }) {
  return (
    <article className="tarjeta-producto">
      <div className="contenedor-imagen">
        <img src={imagen} alt={nombre} />
      </div>
      <div className="info-producto">
        <h3>{nombre}</h3>
        <p>{descripcion}</p>
        <div className="footer-producto">
          <span className="precio">${precio} COP.</span>
          <button className="btn-comprar" aria-label="Agregar producto">Comprar</button>
        </div>
      </div>
    </article>
  );
}