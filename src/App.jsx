import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Item from "./components/item";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import "./components/NavBar.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <NavBar />
      <ItemListContainer />
      <div className="root">
        <Item
          title="Remera Crepúsculo"
          price="5000"
          img="https://d22fxaf9t8d39k.cloudfront.net/85d08effdf8428b4e701b635de737508e861ab8456a120bdbfa83fad65a9ca9e5603.jpg"
        />
        <Item
          title="Gorra Streetwear"
          price="2000"
          img="https://www.newera.com.ar/cdn/shop/files/11591122_59FIFTY_MELTON_NEYYAN_SCA_3QL.jpg?v=1746047082"
        />
        <Item
          title="Buzo Negro"
          price="12000"
          img="https://acdn-us.mitiendanube.com/stores/953/334/products/buzo-balenciaga-negro-f211-79f59531c9aae6d0ad16802186879970-1024-1024.jpg"
        />
      </div>
      <p className="read-the-docs">
        Hola estás en la app creada con Vite + React de Tato
      </p>
    </>
  );
}

export default App;
