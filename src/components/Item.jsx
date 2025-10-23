import { Link } from "react-router-dom";
import "./Item.css";
import StateComponent from "./StateComponent";

function Item({ id, title, precio, img }) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <img width="300" className="card-img" src={img} alt="Producto" />
      <h3 className="card-price">precio: ${precio}</h3>
      <div>
        <Link to={`/detalle/${id}`}>
          <button>Ver Detalle</button>
        </Link>
      </div>
      <StateComponent />
    </div>
  );
}
export default Item;
