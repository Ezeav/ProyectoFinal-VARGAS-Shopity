import productos from "./productos";

function getMockAPIData() {
  const promiseProductos = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("devolviendo datos...");
      resolve(productos);
      //reject("Servicio/Base de Datos caída")
    }, 2000);
  });

  return promiseProductos;
}

//esto es una funcion que no tiene nada que ver con MockAPIData, puede ser otro componente tranquilamente pero lo hicimos acá
export function getProductById(idRequest) {
  const reqItem = productos.find((item) => item.id === Number(idRequest));
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(reqItem);
    }, 1000);
  });
}

export function getProductsByCategory(categoryRequest) {
  const productosfilter = productos.filter(
    (item) => item.categoria === categoryRequest
  );
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productosfilter);
    }, 1000);
  });
}

export default getMockAPIData;
