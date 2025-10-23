import { useState, createContext } from "react";

const cartContext = createContext();

export function CartProvider(props) {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(newItem) {
    // Clonamos el carrito actual (forma segura)
    const newCartItems = structuredClone(cartItems);
    const index = newCartItems.findIndex((item) => item.id === newItem.id);

    if (index !== -1) {
      // Si el producto ya está, sumamos uno
      newCartItems[index].count++;
    } else {
      // Si no está, lo agregamos con count = 1
      newCartItems.push({ ...newItem, count: 1 });
    }

    setCartItems(newCartItems); // ✅ ahora React detecta el cambio
    alert(`Agregaste ${newItem.title} al carrito`);
  }

  function removeItems(id) {
    // 1. Clonar el carrito
    const newCartItems = structuredClone(cartItems);

    // 2. Buscar el índice
    const index = newCartItems.findIndex((item) => item.id === id);

    if (index !== -1) {
      // 3. Lógica Condicional
      if (newCartItems[index].count > 1) {
        // Caso 1: Decrementar la unidad
        newCartItems[index].count--;
      } else {
        // Caso 2: Eliminar el objeto completo (usamos splice en la copia)
        newCartItems.splice(index, 1);
      }

      // 4. Actualizar el estado con la copia modificada
      setCartItems(newCartItems);
    }
  }

  function countItems() {
    // Devuelve la cantidad total de productos
    return cartItems.reduce((acc, item) => acc + item.count, 0);
  }

  function clearCart() {
    setCartItems([]);
  }

  return (
    <cartContext.Provider
      value={{ cartItems, addToCart, countItems, removeItems, clearCart }}
    >
      {props.children}
    </cartContext.Provider>
  );
}

export default cartContext;
