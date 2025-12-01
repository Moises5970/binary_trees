const ArbolInventarioAVL = require("../ejercicio10/ArbolInventarioAVL");

//instaciar nodo
const arbol = new ArbolInventarioAVL();

try {
  //ingresar datos
  const productos = [
    { id: 50, nombre: "Laptop Gamer", precio: 1500, cantidad: 10 },
    { id: 20, nombre: "Mouse Óptico", precio: 20, cantidad: 100 }, //mayor stock
    { id: 80, nombre: "Teclado Mec.", precio: 50, cantidad: 5 },
    { id: 10, nombre: "USB 64GB", precio: 15, cantidad: 50 },
    { id: 30, nombre: "Monitor 24p", precio: 200, cantidad: 2 }, //menor stock
    { id: 70, nombre: "Silla Erg.", precio: 300, cantidad: 15 },
    { id: 90, nombre: "Webcam HD", precio: 40, cantidad: 8 },
  ];

  productos.forEach((p) => {
    arbol.insertar(p.id, p.nombre, p.precio, p.cantidad);
  });

  //mostrar arbol
  arbol.mostrar();
  console.log(" ");

  //producto con menos stock
  console.log("Stock min.:", arbol.obtenerMin());

  //producto con mas stock
  console.log("Stock max.:", arbol.obtenerMax());
  console.log(" ");

  //mostrar los productos que ahy (in-orden)
  arbol.inorden();
  console.log(" ");

  //eliminar
  console.log("Eliminar 20 y 30");
  arbol.eliminar(20);
  arbol.eliminar(30);
  console.log(" ");

  //mostrar otra vez el arbol
  arbol.mostrar();
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
