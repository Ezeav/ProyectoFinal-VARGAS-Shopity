import "./App.css";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import "./components/NavBar.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ItemDetailContainer from "./components/ItemDetailContainer";
import CategoryContainer from "./components/CategoryContainer";
import { CartProvider } from "./components/context/cartContext";
import CartContainer from "./components/CartContainer";
import app from "./data/firebase";

function App() {
  console.log(app);
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route
            path="/detalle/:itemId"
            element={
              <h1>
                <ItemDetailContainer />
              </h1>
            }
          />
          <Route
            path="/Categoria/:itemCategoria"
            element={<CategoryContainer />}
          />
          <Route path="*" element={<h1>Error 404</h1>} />
          <Route path="/Carrito" element={<CartContainer />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
