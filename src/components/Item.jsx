import ButtonAddToCart from "./buttonAddToCart";
import "./Item.css";

function Item({ title, price, img }) {
  return (
    <div className="card">
      <h2 className="card-title">Producto {title}</h2>
      <img width="300" className="card-img" src={img} alt="Producto" />
      <h3 className="card-price">precio: ${price}</h3>
      <ButtonAddToCart />
    </div>
  );
}
export default Item;
