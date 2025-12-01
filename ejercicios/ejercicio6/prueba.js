const ArbolOperacion = require("../ejercicio6/ArbolOperacion");

//instancear arbol
const arbolOp = new ArbolOperacion();
const arbolOp2 = new ArbolOperacion();

try {
  //crear arbol
  console.log("(3 + 5) * (2 - 4)"); // -16

  //raiz
  const raiz1 = arbolOp.insertarRaiz("*");

  //(3 + 5)
  const nodoM = arbolOp.insertarHijoIzq(raiz1, "+");
  arbolOp.insertarHijoIzq(nodoM, 3);
  arbolOp.insertarHijoDer(nodoM, 5);

  //(2 - 4)
  const nodoMe = arbolOp.insertarHijoDer(raiz1, "-");
  arbolOp.insertarHijoIzq(nodoMe, 2);
  arbolOp.insertarHijoDer(nodoMe, 4);

  //mostrar arbol
  arbolOp.mostrar();

  //recorridos
  console.log("Pre-orden:", arbolOp.preOrden());
  console.log("In-orden:", arbolOp.inOrden());
  console.log("Post-orden:", arbolOp.postOrden());

  console.log("Resultado: ", arbolOp.evaluar());
  console.log(" ");

  //crear arbol
  console.log("(9 + 20) / (52 + 60)"); // 0.2589

  //raiz
  const raiz12 = arbolOp2.insertarRaiz("/");

  //(9 + 20)
  const nodoM2 = arbolOp2.insertarHijoIzq(raiz12, "+");
  arbolOp2.insertarHijoIzq(nodoM2, 9);
  arbolOp2.insertarHijoDer(nodoM2, 20);

  //(52 + 60)
  const nodoMe2 = arbolOp2.insertarHijoDer(raiz12, "+");
  arbolOp2.insertarHijoIzq(nodoMe2, 52);
  arbolOp2.insertarHijoDer(nodoMe2, 60);

  //mostrar arbol
  arbolOp2.mostrar();

  //recorridos
  console.log("Pre-orden:", arbolOp2.preOrden());
  console.log("In-orden:", arbolOp2.inOrden());
  console.log("Post-orden:", arbolOp2.postOrden());

  console.log("Resultado: ", arbolOp2.evaluar());
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
