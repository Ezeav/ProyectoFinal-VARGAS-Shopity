import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <div className="navbar">
      <nav>
        <ul>
          <h1>ShopiTy</h1>
          <li>
            <a href="">Remeras</a>
          </li>
          <li>
            <a href="">Bermudas</a>
          </li>
          <li>
            <CartWidget />
          </li>
        </ul>
      </nav>
    </div>
  );
}
