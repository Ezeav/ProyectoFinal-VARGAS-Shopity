import { useState } from "react";

export default function StateComponent() {
  const [color, setColor] = useState("#000000");

  return (
    <div>
      <p>
        Selecciona tu color - Color activo:{" "}
        <span
          style={{
            display: "inline-block",
            width: "12px",
            height: "12px",
            backgroundColor: color,
          }}
        ></span>
      </p>

      <button onClick={() => setColor("#000000")}>Negro</button>
      <button onClick={() => setColor("#6370ff")}>Azul</button>
      <button onClick={() => setColor("#e64545")}>Rojo</button>
    </div>
  );
}
