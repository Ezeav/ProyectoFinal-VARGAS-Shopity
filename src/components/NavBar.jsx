import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <div className="navbar">
      <nav>
        <ul>
          <h1>ShopiTy</h1>
          <Link to="/">Home</Link>
          <Link to="/Categoria/Accesorios">Electrónica</Link>
          <Link to="/Categoria/Electrodomésticos">Electrodomésticos</Link>
          <Link to="/Categoria/Electrónica">Electrónica</Link>
          <Link to="/Carrito">
            <CartWidget />
          </Link>
        </ul>
      </nav>
    </div>
  );
}
