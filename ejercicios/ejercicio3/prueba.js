const ArbolInventario = require("../ejercicio3/ArbolInventario");

//instanciar arbol
const abb = new ArbolInventario();

//insertra valores
const valores = [
  { id: 50, nombre: "Laptop", precio: 20000 },
  { id: 20, nombre: "Teclado", precio: 500 },
  { id: 70, nombre: "Monitor", precio: 2600 },
  { id: 40, nombre: "Mouse", precio: 550 },
  { id: 30, nombre: "Auriculares", precio: 910 },
];

//en vez de for
valores.forEach((v) => abb.insertar(v.id, v.nombre, v.precio));

try {
  //mostrar arbol
  abb.mostrar();

  // Mostrar recorridos
  console.log("\nRecorrido Preorden:");
  console.log(
    abb
      .preOrden()
      .map((v) => `(${v.id}-${v.nombre}-${v.precio})`)
      .join(", ")
  );

  console.log("\nRecorrido Inorden:");
  console.log(
    abb
      .inOrden()
      .map((v) => `(${v.id}-${v.nombre}-${v.precio})`)
      .join(", ")
  );

  console.log("\nRecorrido Postorden:");
  console.log(
    abb
      .postOrden()
      .map((v) => `(${v.id}-${v.nombre}-${v.precio})`)
      .join(", ")
  );

  //buscar
  console.log("Buscar 40: ", abb.buscar(40));
  console.log("Buscar 70: ", abb.buscar(70));
  console.log("Buscar 20: ", abb.buscar(20));

  //eiliminar 40
  console.log("Eliminar 70 y 20");
  abb.eliminar(70);
  abb.eliminar(20);
  abb.mostrar();

  console.log("\nRecorrido Inorden:");
  console.log(
    abb
      .inOrden()
      .map((v) => `(${v.id}-${v.nombre}-${v.precio})`)
      .join(", ")
  );
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
