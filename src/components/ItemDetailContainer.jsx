import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { getProductByID } from "../data/firebase";
import StateComponent from "./StateComponent";
import cartContext from "./context/cartContext";

function ItemDetailContainer() {
  const { itemId, categoryRequest } = useParams(); // ✅ obtiene el id desde la URL
  const [item, setItem] = useState(null);
  const context = useContext(cartContext);

  useEffect(() => {
    // ✅ carga el producto según el id
    getProductByID(itemId).then((data) => {
      setItem(data);
      [itemId];
    });
  });

  if (!item) {
    return <p>Cargando producto...</p>; // muestra esto mientras espera los datos
  }

  return (
    <div className="item-card">
      <h2 className="item-card-title">{item.title}</h2>
      <img
        className="item-card-img"
        height="300"
        src={item.img}
        alt={item.title}
      />
      <h3 className="item-card-price">Precio: ${item.precio}</h3>
      <StateComponent />
      <button onClick={() => context.addToCart(item)}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemDetailContainer;
