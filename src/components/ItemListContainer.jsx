import Item from "./Item";
import { getProducts } from "../data/firebase";
import { useState, useEffect } from "react";

export default function ItemListContainer({ title }) {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    getProducts()
      .then((productoList) => {
        console.log("Promesa terminada");
        setProductos(productoList);
      })
      .catch((error) => {
        console.log("Error solicitando los datos", error);
        alert("Algo salió mal buscando los productos");
      })
      .finally(() => {
        console.log("Esto se ejecuta siempre");
      });
  }, []);

  return (
    <div>
      <h2>{title}</h2>

      {productos.length === 0 ? (
        <p>Cargando...</p>
      ) : (
        <div>
          <h4>Nuestros Productos</h4>
          {productos.map((item) => (
            <Item key={item.id} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}
