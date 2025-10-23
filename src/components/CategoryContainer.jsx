import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductByCategory } from "../data/firebase";

function CategoryContainer() {
  const { itemCategoria } = useParams(); // esto devuelve "accesorios", "papeleria", etc.
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    getProductByCategory(itemCategoria).then((data) => setProductos(data));
  }, [itemCategoria]);

  if (productos.length === 0) return <p>Cargando productos...</p>;

  return (
    <div>
      <h2>Categoría: {itemCategoria}</h2>
      <div className="productos-grid">
        {productos.map((item) => (
          <div key={item.id} className="item-card">
            <Link to={`/item/${item.id}`}>
              <h3>{item.title}</h3>
              <img src={item.img} height="200" />
              <p>Precio: ${item.precio}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryContainer;
