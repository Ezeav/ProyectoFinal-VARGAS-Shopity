import { useContext } from "react";
import cartContext from "./context/cartContext";

export default function CartWidget() {
  const { countItems } = useContext(cartContext);
  return (
    <div>
      <h1>{countItems()}</h1>
      <img
        className="cart-img"
        src="https://media.istockphoto.com/id/1987775073/es/vector/icono-de-dibujo-de-l%C3%ADnea-negra-del-carrito-de-la-compra.jpg?s=612x612&w=0&k=20&c=_zNOhjCgZf82ZJlE1-eU-8XV5Zc6qeQp0_eMPJszj7Q="
        alt="Carrito"
        style={{ width: "40px", cursor: "pointer" }}
      />
    </div>
  );
}
