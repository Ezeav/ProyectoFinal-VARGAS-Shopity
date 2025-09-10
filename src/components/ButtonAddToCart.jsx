import { useState } from "react";

export default function ButtonAddToCart() {
  let [StatusInCart, setStatusInCart] = useState(
    "No agregaste este Item al carrito"
  );

  function handleclick() {
    alert("Gracias por agregar este Item al carrito");
    setStatusInCart("Item agregado al carrito");
  }

  return (
    <div>
      <button onClick={handleclick}>Agregar al carrito</button>
      <br />
      <small>{StatusInCart}</small>
    </div>
  );
}
