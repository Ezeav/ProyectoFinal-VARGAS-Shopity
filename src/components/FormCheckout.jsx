import { useState } from "react";

export default function FormCheckout(props) {
  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    email: "",
  });

  function handleSubmit(event) {
    event.preventDefault();
    props.handleCheckout(formData);
  }

  function handleImputChange(event) {
    const value = event.target.value;
    const inputName = event.target.name;
    const newFormData = { ...formData };
    newFormData[inputName] = value;
    setFormData(newFormData);
  }

  function resetForm() {
    setFormData({
      username: "",
      phone: "",
      email: "",
    });
  }

  return (
    <div>
      <h4>Completa tus datos</h4>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            value={formData.username}
            onChange={handleImputChange}
            name="username"
            type="text"
            placeholder="Ezequiel"
            required
          />
        </label>
        <label>
          Email
          <input
            value={formData.email}
            onChange={handleImputChange}
            name="email"
            type="text"
            placeholder="Ezequiel@gmail.com"
            required
          />
        </label>
        <label>
          Telefono
          <input
            value={formData.phone}
            onChange={handleImputChange}
            name="phone"
            type="tel"
            placeholder="123"
            required
          />
        </label>
        <button type="submit">Enviar</button>
        <button type="button" onClick={resetForm}>
          Reiniciar formulario
        </button>
      </form>
    </div>
  );
}
