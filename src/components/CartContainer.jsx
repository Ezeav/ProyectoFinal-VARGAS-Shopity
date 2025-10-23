import { useContext } from "react";
import cartContext from "./context/cartContext";
import { createOrder } from "../data/firebase";
import FormCheckout from "./FormCheckout";

function CartContainer() {
  const { cartItems, removeItems, clearCart } = useContext(cartContext);
  const orderData = {
    buyer: { name: "", email: "", phone: "" },
    items: cartItems,
    price: 999,
    date: new Date(),
  };

  async function handleCheckout(formData) {
    const newOrder = await createOrder(orderData);
    console.log("llamando a firebase, datos del comprador", formData);
    alert(`Compra realizada con Exito! Tu ID de orden es: ${newOrder.id}`);
    clearCart();
  }

  return (
    <div>
      <h3>Tu Carrito</h3>
      <div>
        {cartItems.map((item) => (
          <div>
            <img width="100" src={item.img} alt=""></img>
            <h4>{item.title}</h4>
            <p>Precio: ${item.precio}</p>
            <p>Cantidad: {item.count}</p>
            <button onClick={() => removeItems(item.id)}>
              Quitar del carrito
            </button>
          </div>
        ))}
      </div>
      <button onClick={handleCheckout}>Ir a pagar</button>
      <FormCheckout handleCheckout={handleCheckout} />
    </div>
  );
}
export default CartContainer;
